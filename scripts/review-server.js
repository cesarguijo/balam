// Local server for the lesson review (dev tool). Run with `npm run review`.
// Serves public/ like Live Server, plus the teacher guides from
// docs/teacher-guides/ under /teacher-guides/. The guides stay out of public/,
// so `firebase deploy` can never publish them.
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const PORT = 5600;
const PUBLIC = 'public';
const GUIDES = 'docs/teacher-guides';
/** What has been reviewed, saved by the review page. */
const CHECKS = 'public/review/checks.json';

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
});
