const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICONS = {
  kok: svg('<path d="M3 7l18-4M12 5v4"/><rect x="6" y="9" width="12" height="9" rx="2"/><path d="M6 13h12"/>'),
  dombra: svg('<path d="M14 10 20 4M19 3l2 2M9 9c3-1 6 2 5 5-1 5-8 9-10 7s2-11 5-12z"/>'),
  park: svg('<path d="M12 2v5M10.5 4h3M7 21V12c0-3 5-5 5-5s5 2 5 5v9M4 21h16M10.5 21v-4a1.5 1.5 0 0 1 3 0v4"/>'),
  bazar: svg('<path d="M12 8c-3-3-8-1-8 5 0 5 4 8 6 8 1 0 1-.6 2-.6s1 .6 2 .6c2 0 6-3 6-8 0-6-5-8-8-5zM12 8c0-3 1-5 4-5"/>'),
  cafe: svg('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
  metro: svg('<path d="M4 19 8 6l4 8 4-8 4 13M2 19h5M17 19h5"/>'),
  medeu: svg('<path d="M7 3v9h7l4 3v2H5V3zM4 21h16M8 17v4M15 17v4"/>'),
  shym: svg('<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>'),
  lake: svg('<path d="M3 17c3-2 5 2 9 0s6 2 9 0M5 12l5-8 4 6 2-3 3 5"/>'),
  arrow: svg('<path d="M12 21V4M5 11l7-7 7 7"/>'), book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 8h7M8 12h5"/>'), photo: svg('<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.5" r="3.5"/>'),
  sound: svg('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'), mute: svg('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>'), help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.3a2.6 2.6 0 1 1 3.6 2.6c-.8.4-1.1.9-1.1 1.8M12 17v.01"/>'),
  auto: svg('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'), boost: svg('<path d="m5 13 7-7 7 7M5 19l7-7 7 7"/>'), close: svg('<path d="M6 6l12 12M18 6 6 18"/>'), lock: svg('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), star: svg('<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>'),
};
export const Icon = ({ name }) => <span className="icon" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
