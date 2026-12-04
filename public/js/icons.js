/**
 * @file Icons: draws the requested icon as an inline SVG.
 */

import { html } from '../teachers/js/html.js';

/**
 * Holds only the inside of each icon, because the <svg> tag is the same for
 * all of them and icon() adds it.
 */
const icons = {
  megaphone: /* HTML */ `
    <path d="M18 8a3 3 0 0 1 0 6" />
    <path d="M10 8v11a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1v-5" />
    <path
      d="M12 8l4.524 -3.77a.9 .9 0 0 1 1.476 .692v12.156a.9 .9 0 0 1 -1.476 .692l-4.524 -3.77h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h8"
    />
  `,
  calculator: /* HTML */ `
    <path
      d="M4 5a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -14"
    />
    <path
      d="M8 8a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v1a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -1"
    />
    <path d="M8 14l0 .01" />
    <path d="M12 14l0 .01" />
    <path d="M16 14l0 .01" />
    <path d="M8 17l0 .01" />
    <path d="M12 17l0 .01" />
    <path d="M16 17l0 .01" />
  `,
  map: /* HTML */ `
    <path d="M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13" />
    <path d="M9 4v13" />
    <path d="M15 7v13" />
  `,
  lock: /* HTML */ `
    <path
      d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6"
    />
    <path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" />
    <path d="M8 11v-4a4 4 0 1 1 8 0v4" />
  `,
  dots: /* HTML */ `
    <path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  `,
  'dots-vertical': /* HTML */ `
    <path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M11 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
    <path d="M11 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
  `,
  share: /* HTML */ `
    <path
      d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1"
    />
    <path d="M12 14v-11" />
    <path d="M9 6l3 -3l3 3" />
  `,
  'square-plus': /* HTML */ `
    <path d="M9 12h6" />
    <path d="M12 9v6" />
    <path
      d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14"
    />
  `,
  menu: /* HTML */ `
    <path d="M4 6l16 0" />
    <path d="M4 12l16 0" />
    <path d="M4 18l16 0" />
  `,
  'app-install': /* HTML */ `
    <path d="M11 3H3V18H21V16M17 3V14M21 8L17 14L13 8M8 21H16" />
  `,
  check: /* HTML */ `
    <path d="M9 11l3 3l8 -8" />
    <path
      d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"
    />
  `,
  // A plain check mark, with no box around it
  checkmark: /* HTML */ `<path d="M5 12l5 5l10 -10" />`,
  'brand-chrome': /* HTML */ `
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M12 9h8.4" />
    <path d="M14.598 13.5l-4.2 7.275" />
    <path d="M9.402 13.5l-4.2 -7.275" />
  `,
  'square-rounded-arrow-down': /* HTML */ `
    <path d="M8 12l4 4l4 -4" />
    <path d="M12 8v8" />
    <path
      d="M12 3c7.2 0 9 1.8 9 9c0 7.2 -1.8 9 -9 9c-7.2 0 -9 -1.8 -9 -9c0 -7.2 1.8 -9 9 -9"
    />
  `,
  'device-mobile': /* HTML */ `
    <path
      d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-14"
    />
    <path d="M11 4h2" />
    <path d="M12 17v.01" />
  `,
  user: /* HTML */ `
    <path
      d="M8 7C8 8.06087 8.42143 9.07828 9.17157 9.82843C9.92172 10.5786 10.9391 11 12 11C13.0609 11 14.0783 10.5786 14.8284 9.82843C15.5786 9.07828 16 8.06087 16 7C16 5.93913 15.5786 4.92172 14.8284 4.17157C14.0783 3.42143 13.0609 3 12 3C10.9391 3 9.92172 3.42143 9.17157 4.17157C8.42143 4.92172 8 5.93913 8 7Z"
    />
    <path
      d="M6 21V19C6 17.9391 6.42143 16.9217 7.17157 16.1716C7.92172 15.4214 8.93913 15 10 15H14C15.0609 15 16.0783 15.4214 16.8284 16.1716C17.5786 16.9217 18 17.9391 18 19V21"
    />
  `,
  'alert-triangle': /* HTML */ `
    <path d="M12 9V13" />
    <path
      d="M10.363 3.59095L2.257 17.1249C2.0899 17.4143 2.00147 17.7424 2.00051 18.0766C1.99955 18.4108 2.0861 18.7393 2.25155 19.0297C2.41699 19.32 2.65557 19.562 2.94354 19.7315C3.23152 19.901 3.55886 19.9922 3.893 19.9959H20.107C20.441 19.9921 20.7682 19.9009 21.056 19.7314C21.3438 19.562 21.5823 19.3201 21.7477 19.0299C21.9132 18.7397 21.9998 18.4113 21.9989 18.0773C21.9981 17.7433 21.9099 17.4153 21.743 17.1259L13.637 3.58994C13.4665 3.30845 13.2262 3.07569 12.9395 2.91414C12.6527 2.7526 12.3291 2.66772 12 2.66772C11.6709 2.66772 11.3473 2.7526 11.0606 2.91414C10.7738 3.07569 10.5335 3.30845 10.363 3.58994"
    />
    <path d="M12 16H12.01" />
  `,
  eye: /* HTML */ `
    <path
      d="M10 12C10 12.5304 10.2107 13.0391 10.5858 13.4142C10.9609 13.7893 11.4696 14 12 14C12.5304 14 13.0391 13.7893 13.4142 13.4142C13.7893 13.0391 14 12.5304 14 12C14 11.4696 13.7893 10.9609 13.4142 10.5858C13.0391 10.2107 12.5304 10 12 10C11.4696 10 10.9609 10.2107 10.5858 10.5858C10.2107 10.9609 10 11.4696 10 12Z"
    />
    <path
      d="M21 12C18.6 16 15.6 18 12 18C8.4 18 5.4 16 3 12C5.4 8 8.4 6 12 6C15.6 6 18.6 8 21 12Z"
    />
  `,
  'eye-off': /* HTML */ `
    <path
      d="M10.585 10.5869C10.21 10.9621 9.99936 11.4708 9.99945 12.0013C9.99954 12.5317 10.2104 13.0404 10.5855 13.4154C10.9607 13.7904 11.4694 14.0011 11.9999 14.001C12.5303 14.0009 13.039 13.7901 13.414 13.4149"
    />
    <path
      d="M16.681 16.673C15.2782 17.5507 13.6547 18.0109 12 18C8.4 18 5.4 16 3 12C4.272 9.88003 5.712 8.32203 7.32 7.32603M10.18 6.18003C10.779 6.05876 11.3888 5.99845 12 6.00003C15.6 6.00003 18.6 8.00003 21 12C20.334 13.11 19.621 14.067 18.862 14.87"
    />
    <path d="M3 3L21 21" />
  `,
  'wifi-off': /* HTML */ `
    <path d="M12 18H12.01" />
    <path
      d="M9.172 15.1721C9.92211 14.4222 10.9393 14.001 12 14.001C13.0607 14.001 14.0779 14.4222 14.828 15.1721"
    />
    <path
      d="M6.343 12.3429C7.40343 11.2795 8.74297 10.5376 10.207 10.2029M14.37 10.3579C15.6126 10.7459 16.7412 11.4326 17.657 12.3579"
    />
    <path
      d="M3.515 9.515C4.53844 8.48943 5.73915 7.65767 7.059 7.06M10.16 6.14C12.0251 5.8508 13.9321 6.00562 15.7261 6.59187C17.5201 7.17811 19.1506 8.17927 20.485 9.514"
    />
    <path d="M3 3L21 21" />
  `,
  clock: /* HTML */ `
    <path
      d="M5 13C5 13.9193 5.18106 14.8295 5.53284 15.6788C5.88463 16.5281 6.40024 17.2997 7.05025 17.9497C7.70026 18.5998 8.47194 19.1154 9.32122 19.4672C10.1705 19.8189 11.0807 20 12 20C12.9193 20 13.8295 19.8189 14.6788 19.4672C15.5281 19.1154 16.2997 18.5998 16.9497 17.9497C17.5998 17.2997 18.1154 16.5281 18.4672 15.6788C18.8189 14.8295 19 13.9193 19 13C19 12.0807 18.8189 11.1705 18.4672 10.3212C18.1154 9.47194 17.5998 8.70026 16.9497 8.05025C16.2997 7.40024 15.5281 6.88463 14.6788 6.53284C13.8295 6.18106 12.9193 6 12 6C11.0807 6 10.1705 6.18106 9.32122 6.53284C8.47194 6.88463 7.70026 7.40024 7.05025 8.05025C6.40024 8.70026 5.88463 9.47194 5.53284 10.3212C5.18106 11.1705 5 12.0807 5 13Z"
    />
    <path d="M12 10V13H14" />
    <path d="M7 4L4.25 6" />
    <path d="M17 4L19.75 6" />
  `,
  'user-off': /* HTML */ `
    <path
      d="M8 7C8 8.06087 8.42143 9.07828 9.17157 9.82843C9.92172 10.5786 10.9391 11 12 11C13.0609 11 14.0783 10.5786 14.8284 9.82843C15.5786 9.07828 16 8.06087 16 7C16 5.93913 15.5786 4.92172 14.8284 4.17157C14.0783 3.42143 13.0609 3 12 3C10.9391 3 9.92172 3.42143 9.17157 4.17157C8.42143 4.92172 8 5.93913 8 7Z"
    />
    <path
      d="M6 21V19C6 17.9391 6.42143 16.9217 7.17157 16.1716C7.92172 15.4214 8.93913 15 10 15H13.5"
    />
    <path
      d="M16 19C16 19.7956 16.3161 20.5587 16.8787 21.1213C17.4413 21.6839 18.2044 22 19 22C19.7956 22 20.5587 21.6839 21.1213 21.1213C21.6839 20.5587 22 19.7956 22 19C22 18.2044 21.6839 17.4413 21.1213 16.8787C20.5587 16.3161 19.7956 16 19 16C18.2044 16 17.4413 16.3161 16.8787 16.8787C16.3161 17.4413 16 18.2044 16 19Z"
    />
    <path d="M17 21L21 17" />
  `,
  'shield-exclamation': /* HTML */ `
    <path
      d="M15.04 19.745C14.098 20.296 13.076 20.721 12 21C10.4432 20.5962 8.98347 19.8836 7.70753 18.9045C6.4316 17.9254 5.3655 16.6998 4.57258 15.3005C3.77967 13.9013 3.27612 12.3569 3.09186 10.7592C2.9076 9.16147 3.04639 7.54302 3.49999 6C6.61551 6.14257 9.66416 5.06658 12 3C14.3358 5.06658 17.3845 6.14257 20.5 6C21.0749 7.95589 21.142 10.026 20.695 12.015"
    />
    <path d="M19 16V19" />
    <path d="M19 22V22.01" />
  `,
  books: /* HTML */ `
    <path
      d="M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"
    />
    <path
      d="M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"
    />
    <path d="M5 8h4" />
    <path d="M9 16h4" />
    <path
      d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041"
    />
    <path d="M14 9l4 -1" />
    <path d="M16 16l3.923 -.98" />
  `,
  'user-circle': /* HTML */ `
    <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
  `,
  'device-mobile-down': /* HTML */ `
    <path
      d="M12.5 21h-4.5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v7"
    />
    <path d="M11 4h2" />
    <path d="M12 17v.01" />
    <path d="M19 16v6" />
    <path d="M22 19l-3 3l-3 -3" />
  `,
  x: /* HTML */ `
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  `,
  'arrow-left': /* HTML */ `
    <path d="M5 12l14 0" />
    <path d="M5 12l6 6" />
    <path d="M5 12l6 -6" />
  `,
  refresh: /* HTML */ `
    <path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" />
    <path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" />
  `,
  bell: /* HTML */ `
    <path
      d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6"
    />
    <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
  `,
  send: /* HTML */ `
    <path d="M3 7h3" />
    <path d="M3 11h2" />
    <path
      d="M9.02 8.801l-.6 6a2 2 0 0 0 1.99 2.199h7.98a2 2 0 0 0 1.99 -1.801l.6 -6a2 2 0 0 0 -1.99 -2.199h-7.98a2 2 0 0 0 -1.99 1.801"
    />
    <path d="M9.8 7.5l2.982 3.28a3 3 0 0 0 4.238 .202l3.28 -2.982" />
  `,
  logout: /* HTML */ `
    <path
      d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"
    />
    <path d="M9 12h12l-3 -3" />
    <path d="M18 15l3 -3" />
  `,
  'brand-whatsapp': /* HTML */ `
    <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
    <path
      d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"
    />
  `,
  groups: /* HTML */ `
    <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
    <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
  `,
  edit: html`
    <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
    <path
      d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415"
    />
    <path d="M16 5l3 3" />
  `,
  trash: html`
    <path d="M4 7l16 0" />
    <path d="M10 11l0 6" />
    <path d="M14 11l0 6" />
    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
  `,
  'send-notice': html`
    <path
      d="M4.698 4.034l16.302 7.966l-16.302 7.966a.503 .503 0 0 1 -.546 -.124a.555 .555 0 0 1 -.12 -.568l2.468 -7.274l-2.468 -7.274a.555 .555 0 0 1 .12 -.568a.503 .503 0 0 1 .546 -.124"
    />
    <path d="M6.5 12h14.5" />
  `,
  'only-check': html` <path d="M5 12l5 5l10 -10" /> `,
  copy: html`
    <path
      d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666"
    />
    <path
      d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"
    />
  `,
  'clipboard-check': html`
    <path
      d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"
    />
    <path
      d="M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2"
    />
    <path d="M9 14l2 2l4 -4" />
  `,
  'calendar-check': html`
    <path
      d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"
    />
    <path d="M16 3v4" />
    <path d="M8 3v4" />
    <path d="M4 11h16" />
    <path d="M15 19l2 2l4 -4" />
  `,
  school: html`
    <path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" />
    <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />
  `,
  'ek-star': html`
    <path
      d="M12 3c1.2 4.2 4.8 7.8 9 9c-4.2 1.2 -7.8 4.8 -9 9c-1.2 -4.2 -4.8 -7.8 -9 -9c4.2 -1.2 7.8 -4.8 9 -9z"
    />
    <path d="M12 12h.01" />
  `,
  'pop-weave': html`
    <path
      d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12"
    />
    <path d="M7 7l10 10" />
    <path d="M17 7l-10 10" />
    <path d="M12 12h.01" />
  `,
  'chevron-right': html` <path d="M9 6l6 6l-6 6" /> `,
  'chevron-down': html` <path d="M6 9l6 6l6 -6" /> `,
  bulb: html`
    <path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7" />
    <path
      d="M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"
    />
    <path d="M9.7 17l4.6 0" />
  `,
  'circle-check': html`
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M9 12l2 2l4 -4" />
  `,
};

/**
 * A valid icon name, such as 'user' or 'lock'. Names describe the drawing,
 * not what it is used for.
 * @typedef {keyof typeof icons} IconName
 */

/**
- @typedef {Object} IconOptions
- @property {number|string} [strokeWidth] - Custom stroke width for detailed glyphs.
- @property {string} [className] - Extra CSS classes for the SVG element.
 */

/**
- Returns the SVG of the given icon, ready to be inserted in a template.
- @param {IconName} name - The icon name.
- @param {IconOptions} [options] - Optional overrides for stroke or classes.
- @returns {string} The icon's SVG markup.
- @throws {RangeError} If there is no icon with that name.
 */
export function icon(name, options = {}) {
  checkIconName(name);

  const strokeWidth = options.strokeWidth ?? 2;
  const classes = ['icon', options.className].filter(Boolean).join(' ');

  return /* HTML */ `<svg
    class="${classes}"
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="${strokeWidth}"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${icons[name]}
  </svg>`;
}

/**
 * Tells whether an icon with that name exists. Useful for names that come
 * from outside the code, such as an HTML attribute.
 * @param {string} name - The icon name.
 * @returns {boolean} `true` if the icon exists.
 */
export function isAnIcon(name) {
  return iconNames.includes(name);
}

/**
 * Stops with an error if the icon does not exist, so a misspelled name
 * fails loudly instead of drawing an empty icon.
 * @param {string} name - The icon name.
 * @throws {RangeError} If there is no icon with that name.
 */
export function checkIconName(name) {
  if (!isAnIcon(name)) {
    throw new RangeError(`Icon ${name} does not exist`);
  }
}

// TODO: use iconNames in an icon catalog page.
/**
 * Names of every available icon.
 * Exported so the tests can go through each icon.
 */
export const iconNames = Object.keys(icons);
