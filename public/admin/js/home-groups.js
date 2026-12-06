/**
 * @file The groups of options on Balam Admin's home screen. Only data:
 * the screen walks through this list and draws one card per group.
 */

/**
 * One row of the home screen.
 * @typedef {object} HomeRow
 * @property {string} action - Name of the function that opens the screen, e.g. `onStudents`.
 * @property {import('../../js/icons.js').IconName} icon - Icon at the start of the row.
 * @property {string} text - Key of the label in the catalog, for `t()`.
 */

/**
 * One group: a title and its rows.
 * @typedef {object} HomeGroup
 * @property {string} title - Key of the group title in the catalog.
 * @property {HomeRow[]} rows - Rows of the group, in display order.
 */

/** @type {HomeGroup[]} */
export const homeGroups = [
  {
    title: 'admin.home.group-students',
    rows: [
      { action: 'onStudents', icon: 'search', text: 'admin.home.students' },
      { action: 'onEnroll', icon: 'user-plus', text: 'admin.home.enroll' },
      {
        action: 'onAddChild',
        icon: 'users-plus',
        text: 'admin.home.add-child',
      },
      { action: 'onLink', icon: 'id', text: 'admin.home.link' },
      { action: 'onAccounts', icon: 'key', text: 'admin.home.accounts' },
    ],
  },
  {
    title: 'admin.home.group-grades',
    rows: [
      { action: 'onGrades', icon: 'edit', text: 'admin.home.grades' },
      {
        action: 'onPersonality',
        icon: 'square-check',
        text: 'admin.home.personality',
      },
      {
        action: 'onGradesReport',
        icon: 'file-text',
        text: 'admin.home.grades-report',
      },
      { action: 'onHonorRoll', icon: 'award', text: 'admin.home.honor-roll' },
      {
        action: 'onFailingList',
        icon: 'alert-triangle',
        text: 'admin.home.failing-list',
      },
    ],
  },
  {
    title: 'admin.home.group-reports',
    rows: [
      {
        action: 'onAttendance',
        icon: 'calendar',
        text: 'admin.home.attendance',
      },
      { action: 'onAges', icon: 'chart-bar', text: 'admin.home.ages' },
    ],
  },
  {
    title: 'admin.home.group-backup',
    rows: [{ action: 'onPhotos', icon: 'photo', text: 'admin.home.photos' }],
  },
];
