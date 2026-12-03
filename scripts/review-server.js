// Local server for the lesson review (dev tool). Run with `npm run review`.
// Serves public/ like Live Server, plus the teacher guides from
// docs/teacher-guides/ under /teacher-guides/. The guides stay out of public/,
// so `firebase deploy` can never publish them.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { schoolYearProblems } from '../public/js/school-calendar.js';

const PORT = 5600;
const PUBLIC = 'public';
const GUIDES = 'docs/teacher-guides';
/** What has been reviewed, saved by the review page. */
const CHECKS = 'public/review/checks.json';
/** The school year's dates, saved by the calendar review page. */
const SCHOOL_YEAR = 'public/js/school-year.js';

/**
 * Writes the school year as a JS module. It is .js and not .json because
 * older Android phones cannot import JSON (ADR 0025).
 * @param {import('../public/js/school-calendar.js').SchoolYear} year - Already checked.
 * @returns {Promise<void>} Fulfills when the file is written.
 */
async function saveSchoolYear(year) {
  const sorted = {
    startDate: year.startDate,
    lastDay: year.lastDay,
    offWeeks: [...year.offWeeks]
      .sort((a, b) => a.monday.localeCompare(b.monday))
      .map(({ monday, kind, name }) => ({ monday, kind, name: name.trim() })),
  };
  const code = `/**
 * @file The school year's dates (ADR 0025). The calendar review page
 * (\`npm run review\` → /review/calendar.html) rewrites this file when you
 * save; it can also be edited by hand. Dates are 'YYYY-MM-DD' text, and
 * \`startDate\` and every \`monday\` must be a Monday.
 */

/** @type {import('./school-calendar.js').SchoolYear} */
export const SCHOOL_YEAR = ${JSON.stringify(sorted)};
`;
  // The project's Prettier settings, so the file looks hand-written
  const options = await resolveConfig(SCHOOL_YEAR);
  const text = await format(code, { ...options, filepath: SCHOOL_YEAR });
  await writeFile(SCHOOL_YEAR, text);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

/**
 * Finds the file on disk for a URL path, without leaving its folder.
 * @param {string} path - URL path, e.g. "/review/" or "/teacher-guides/grade-7/".
 * @returns {string} Path on disk.
 */
function diskPath(path) {
  const inGuides = path.startsWith('/teacher-guides/');
  const root = inGuides ? GUIDES : PUBLIC;
  const rest = inGuides ? path.slice('/teacher-guides'.length) : path;
  // normalize() removes "../", so a URL cannot reach files outside the root
  return join(root, normalize(rest));
}

createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  try {
    // The review page saves its checks here; nothing else can be written
    if (request.method === 'POST' && path === '/review/checks.json') {
      let body = '';
      for await (const chunk of request) body += chunk;
      JSON.parse(body); // refuse anything that is not JSON
      await writeFile(CHECKS, body);
      response.writeHead(204);
      response.end();
      return;
    }
    // The calendar page saves the school year here, only if it is valid
    if (request.method === 'POST' && path === '/review/school-year') {
      let body = '';
      for await (const chunk of request) body += chunk;
      const year = JSON.parse(body);
      const problems = schoolYearProblems(year);
      if (problems.length > 0) {
        response.writeHead(400, { 'Content-Type': TYPES['.json'] });
        response.end(JSON.stringify(problems));
        return;
      }
      await saveSchoolYear(year);
      response.writeHead(204);
      response.end();
      return;
    }
    const file = path.endsWith('/') ? `${path}index.html` : path;
    const body = await readFile(diskPath(file));
    const type = TYPES[extname(file)] ?? 'application/octet-stream';
    response.writeHead(200, { 'Content-Type': type });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
}).listen(PORT, 'localhost', () => {
  console.log(`Lesson review: http://localhost:${PORT}/review/`);
  console.log(`Calendar: http://localhost:${PORT}/review/calendar.html`);
});
