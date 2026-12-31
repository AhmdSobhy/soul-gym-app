// Coach side of the Soul Gym app. Loaded by index.html after the member app, and built on its data.
// The laptop layout (1024 px and wider) is in coach-desk.js and uses the same data and actions.
// Screens: V (pages), MT (member tabs), X (sheets). Actions: A. State: S. Sample members: M0.
(function () {
'use strict';
// Lucide icons (ISC)
const IC = {
 "classes": "<path d=\"M6.500 21l3.500-5M5 11l7-2M16 21l-4-7V9l7-4M9 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0\" />", // Tabler stretching-2 (MIT), the same icon as on the member side
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />",
 "calendar-days": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />",
 "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />",
 "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />",
 "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-down": "<path d=\"m6 9 6 6 6-6\" />",
 "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />",
 "minus": "<path d=\"M5 12h14\" />",
 "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "search": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />",
 "dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /> <path d=\"m2.5 21.5 1.4-1.4\" /> <path d=\"m20.1 3.9 1.4-1.4\" /> <path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /> <path d=\"m9.6 14.4 4.8-4.8\" />",
 "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />",
 "arrow-up-down": "<path d=\"m21 16-4 4-4-4\" /> <path d=\"M17 20V4\" /> <path d=\"m3 8 4-4 4 4\" /> <path d=\"M7 4v16\" />",
 "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />",
 "arrow-down": "<path d=\"M12 5v14\" /> <path d=\"m19 12-7 7-7-7\" />",
 "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\" /> <circle cx=\"19\" cy=\"12\" r=\"1\" /> <circle cx=\"5\" cy=\"12\" r=\"1\" />",
 "trash-2": "<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
 "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />",
 "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />",
 "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />",
 "clock": "<path d=\"M12 6v6l4 2\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />",
 "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />",
 "scale": "<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" /> <path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" /> <path d=\"M7 21h10\" /> <path d=\"M12 3v18\" /> <path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\" />",
 "trending-up": "<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />",
 "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
 "log-out": "<path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />",
 "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
 "flag-triangle-right": "<path d=\"M6 22V2.8a.8.8 0 0 1 1.17-.71l11.38 5.69a.8.8 0 0 1 0 1.44L6 15.5\" />",
 "undo-2": "<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />",
 "calendar-plus": "<path d=\"M16 19h6\" /> <path d=\"M16 2v4\" /> <path d=\"M19 16v6\" /> <path d=\"M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5\" /> <path d=\"M3 10h18\" /> <path d=\"M8 2v4\" />",
 "rotate-cw": "<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" />",
 "bookmark-plus": "<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\" /> <line x1=\"12\" x2=\"12\" y1=\"7\" y2=\"13\" /> <line x1=\"15\" x2=\"9\" y1=\"10\" y2=\"10\" />",
 "user-plus": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <line x1=\"19\" x2=\"19\" y1=\"8\" y2=\"14\" /> <line x1=\"22\" x2=\"16\" y1=\"11\" y2=\"11\" />",
 "wheat-off": "<path d=\"m2 22 10-10\" /> <path d=\"m16 8-1.17 1.17\" /> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97\" /> <path d=\"M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62\" /> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\" /> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" /> <path d=\"m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98\" /> <path d=\"M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28\" /> <line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\" />",
 "list-ordered": "<path d=\"M11 5h10\" /> <path d=\"M11 12h10\" /> <path d=\"M11 19h10\" /> <path d=\"M4 4h1v5\" /> <path d=\"M4 9h2\" /> <path d=\"M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02\" />",
 "activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />",
 "sliders-horizontal": "<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />",
 "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />",
 "phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />",
 "heart-pulse": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />",
 "calendar-x": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"m14 14-4 4\" /> <path d=\"m10 14 4 4\" />",
 "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />",
 "arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />",
 "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />",
 "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"6\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" />",
 "users-round": "<path d=\"M18 21a8 8 0 0 0-16 0\" /> <circle cx=\"10\" cy=\"8\" r=\"5\" /> <path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />",
 "notebook-pen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />",
 "coffee": "<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />",
 "salad": "<path d=\"M7 21h10\" /> <path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\" /> <path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\" /> <path d=\"m13 12 4-4\" /> <path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\" />",
 "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />",
 "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />",
 "apple": "<path d=\"M12 6.528V3a1 1 0 0 1 1-1h0\" /> <path d=\"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21\" />",
 "calendar-clock": "<path d=\"M16 14v2.2l1.6 1\" /> <path d=\"M16 2v4\" /> <path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M3 10h5\" /> <path d=\"M8 2v4\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />"
};
const LOGO = '<svg role="img" aria-label="Soul Gym" height="36" viewBox="0 0 553 118" style="flex: none; display: block"><g fill="#F2B740" fill-rule="evenodd"><path transform="scale(1.25)" d="M49.7 0.0L153.9 0.0L141.7 12.0L54.7 12.0L11.7 49.2L11.7 56.2L43.2 80.6L119.7 80.6L145.7 57.9L125.7 39.2L164.0 39.2L173.7 48.7L123.0 93.7L38.2 93.7L0.0 62.4L0.0 43.2ZM58.2 15.7L139.7 15.7L125.2 28.0L62.4 28.0L53.7 34.5L63.2 40.9L120.2 40.9L139.7 57.9L117.7 76.7L44.7 76.7L31.2 65.2L109.2 65.2L120.2 59.0L109.2 52.7L55.7 52.7L34.7 35.2Z"></path><path transform="translate(224.5,4.2) scale(2)" d="M31.5 0.0L50.5 0.0L50.5 7.0L29.0 7.0L24.5 11.0L46.7 11.0L39.0 21.7L29.2 28.7L0.0 28.7L6.8 21.7L30.5 21.7L35.2 17.7L10.8 17.7L23.0 5.5ZM64.0 0.0L82.5 0.0L83.2 6.3L72.5 22.0L63.5 28.7L43.5 28.7L42.7 21.7L55.0 5.5ZM61.0 7.0L50.0 21.7L65.2 21.7L75.5 7.0ZM90.0 0.0L97.3 0.0L83.0 21.7L98.2 21.7L112.5 0.0L119.8 0.0L105.8 21.7L95.5 28.7L76.5 28.7L75.8 21.7ZM123.0 0.0L130.2 0.0L116.3 21.7L164.0 21.7L154.5 28.7L110.0 28.7L109.2 21.7ZM37.7 38.5L60.5 38.5L65.0 42.5L58.0 42.5L56.8 41.3L43.5 41.3L43.5 48.7L59.5 48.7L59.5 46.7L52.5 46.7L52.5 44.0L65.5 44.0L65.5 51.7L37.7 51.7ZM65.0 38.5L73.2 38.5L77.2 42.5L81.2 38.5L89.2 38.5L80.5 46.7L80.5 51.7L73.5 51.7L73.5 46.7ZM91.0 38.5L101.8 38.5L106.5 45.3L111.2 38.5L122.0 38.5L122.0 51.7L115.2 51.7L115.2 41.7L109.0 51.7L103.5 51.7L97.5 41.7L97.5 51.7L91.0 51.7Z"></path></g></svg>';

// Sample data for the coach side. Dates are offsets from today, so the demo is always alive.
// Exercises, ingredients and dishes come from the member app (SESS_ALL, MACHINES, FOODS, DISHES), so a gym photo or a new machine shows on both sides.
const CX = {}; // exercise library: id -> { n, m muscle, g group, img, kg, st step, s sets }
const GRP = { Chest: 'Chest', 'Upper chest': 'Chest', Shoulders: 'Shoulders', Triceps: 'Arms', Biceps: 'Arms', Back: 'Back', Lats: 'Back', 'Rear delts': 'Back', 'Lower back': 'Back', Quads: 'Legs', Hamstrings: 'Legs', Calves: 'Legs', Glutes: 'Legs', 'Inner thighs': 'Legs', 'Warm-up': 'Legs' };
Object.keys(SESS_ALL).forEach((k) => SESS_ALL[k].forEach((e, i) => { const m = MUSC_FULL[k][i]; CX[k + i] = { n: e[0], m, g: GRP[m] || 'Legs', img: e[6], kg: e[3], st: e[4], s: e[2] }; }));
const EQKG = { 'eq-chest-press': 35, 'eq-incline-press': 30, 'eq-smith': 40, 'eq-pullup': 0, 'eq-biceps': 20, 'eq-preacher': 15, 'eq-triceps': 25, 'eq-dip': 40, 'eq-leg-press': 100, 'eq-hack-squat': 60, 'eq-lying-curl': 30, 'eq-abductor': 40, 'eq-adductor': 40, 'eq-standing-calf': 50 };
MACHINES.forEach((q) => { if (q[3].indexOf('eq-')) return; const m = q[4].split(', ')[0]; CX[q[3]] = { n: q[0], m, g: GRP[m] || 'Legs', img: q[3], kg: EQKG[q[3]] == null ? 20 : EQKG[q[3]], st: 5, s: 3 }; });
Object.keys(FOODS).forEach((k) => { if (!I[k]) { const r = FOODS[k].slice(0, 10); r[2] = 'Pantry'; I[k] = r; } });

const REPS = ['6–8', '8–10', '10–12', '12–15', '15–20'];
let UID = 1;
const exOf = (x, o) => Object.assign({ u: UID++, x, s: CX[x].s, r: CX[x].m === 'Warm-up' ? '15–20' : '10–12', kg: CX[x].kg, rest: 90, note: '' }, o);
const TW = [
  { id: 'w1', n: 'Push Pull Legs', s: 'Build muscle', art: 'Push', weeks: 8, days: [['Push', [0, 1, 2, 3, 4, 5, 6].map((i) => 'Push' + i)], ['Pull', [0, 1, 2, 3, 4, 5, 6].map((i) => 'Pull' + i)], ['Leg', [0, 1, 2, 3, 4, 5].map((i) => 'Leg' + i)]] },
  { id: 'w2', n: 'Machine Starter', s: 'New to the gym', art: 'Leg', weeks: 4, days: [['Push', ['eq-chest-press', 'Push4', 'eq-triceps']], ['Pull', ['Pull0', 'Pull1', 'eq-biceps']], ['Leg', ['eq-leg-press', 'Leg2', 'Leg3', 'Leg4']]] },
  { id: 'w3', n: 'Full Body', s: 'Lose fat, 3 days', art: 'Pull', weeks: 6, days: [['Full Body A', ['eq-leg-press', 'eq-chest-press', 'Pull1', 'Push4', 'Pull6']], ['Full Body B', ['Leg3', 'Pull0', 'eq-incline-press', 'eq-abductor', 'Pull5']], ['Full Body C', ['eq-smith', 'Push1', 'Pull2', 'Push3', 'Leg4']]] },
  { id: 'w4', n: 'Upper Lower', s: 'Strength, 2 days', art: 'Push', weeks: 6, days: [['Upper', ['eq-chest-press', 'Pull1', 'Push4', 'Pull0', 'Push6', 'eq-preacher']], ['Lower', ['eq-hack-squat', 'eq-leg-press', 'eq-lying-curl', 'eq-standing-calf']]] },
  { id: 'w5', n: 'Glutes and Legs', s: 'Lower body focus', art: 'Leg', weeks: 8, days: [['Glutes', ['eq-abductor', 'eq-smith', 'Leg1', 'Leg5']], ['Upper', ['Pull0', 'Pull1', 'Push4', 'Push3']], ['Legs', ['eq-leg-press', 'Leg2', 'Leg3', 'eq-adductor', 'Leg4']]] }
].map((t) => ({ id: t.id, n: t.n, s: t.s, art: t.art, wk: { weeks: t.weeks, week: 1, days: t.days.map((d) => ({ n: d[0], wd: [], ex: d[1].map((x) => exOf(x)) })) } }));

const SLOT_N = { m1: 'Breakfast', m2: 'Lunch', snack: 'Snack', pre: 'Pre-workout Meal', m4: 'Dinner' };
const SLOT_K = ['m1', 'm2', 'snack', 'pre', 'm4'];
const FIXED = (k) => I[k][4] === 'cup' || k === 'sugar' || k === 'oil' || k === 'salad';
const ingK = (l) => l.reduce((a, g) => a + kcalOf(g[0], g[1]), 0);
function scaleIngs(l, target) { // same foods, amounts moved to a calorie target, in steps people can weigh
  const fx = ingK(l.filter((g) => FIXED(g[0]))), sc = ingK(l.filter((g) => !FIXED(g[0]))); if (!sc) return;
  const f = Math.max(0.1, (target - fx) / sc);
  l.forEach((g) => { if (!FIXED(g[0])) { const st = I[g[0]][5]; g[1] = Math.max(st, Math.round(g[1] * f / st) * st); } });
  for (let n = 0; n < 40; n++) {
    const d = target - ingK(l); let best = null, bd = Math.abs(d);
    l.forEach((g) => { if (FIXED(g[0])) return; const st = I[g[0]][5]; [st, -st].forEach((v) => { if (g[1] + v < st) return; const nd = Math.abs(d - (kcalOf(g[0], g[1] + v) - kcalOf(g[0], g[1]))); if (nd < bd - 0.5) { bd = nd; best = [g, v]; } }); });
    if (!best) break; best[0][1] += best[1];
  }
}
const mealOf = (id) => ({ n: DISHES[id].name, ings: DISH_ING[id].map((g) => [g[0], g[1]]) });
const menuK = (m) => SLOT_K.reduce((a, s) => a + (m[s] ? ingK(m[s].ings) : 0), 0);
function scaleMenu(m, target) { const now = menuK(m); if (!now) return; SLOT_K.forEach((s) => { if (m[s]) scaleIngs(m[s].ings, target * ingK(m[s].ings) / now); }); }
const BASE_K = SLOTS.reduce((a, s) => a + ingK(DISH_ING[s[0] + 'a']), 0);
function dietOf(target, weeks, no) {
  const menus = ['a', 'b', 'c'].map((v) => { const m = {}; SLOTS.forEach((s) => { m[s[0]] = mealOf(s[0] + v); }); return m; });
  (no || []).forEach((k) => menus.forEach((m) => SLOT_K.forEach((s) => { if (m[s]) m[s].ings = m[s].ings.filter((g) => g[0] !== k); })));
  if (target !== BASE_K || no) menus.forEach((m) => scaleMenu(m, target));
  return { on: true, weeks, week: 1, target, menus };
}
const TD = [['d1', 'Muscle Gain', 'High protein, more carbs', 2800], ['d2', 'Balanced', 'Keep weight, build slowly', 2200], ['d3', 'Fat Loss', 'High protein, lower calories', 1800], ['d4', 'Light Fat Loss', 'Smaller portions, same foods', 1500]].map((t) => ({ id: t[0], n: t[1], s: t[2], diet: dietOf(t[3], 8) }));

const AV = ['#F2B740', '#A78BFA', '#22D3EE', '#4AD991', '#F472B6', '#E8C27A', '#FF8A3D'];
const J = (o) => JSON.parse(JSON.stringify(o));
function wkFrom(tid, wds, week, weeks, f) {
  const w = J(TW.find((t) => t.id === tid).wk); w.week = week; w.weeks = weeks;
  w.days.forEach((d, i) => { d.wd = (wds[i] || []).map((o) => (WDAY + o) % 7).sort(); d.ex.forEach((e) => { e.u = UID++; if (f !== 1 && e.kg) { const st = CX[e.x].st; e.kg = Math.max(st, Math.round(e.kg * f / st) * st); } }); });
  return w;
}
// id, name, goal, age, cm, [start kg, now kg, goal kg], template, day offsets per workout, week, weeks, load factor, diet kcal (0 = workout only), avoid foods,
// sessions [left, total], trainer session offsets, hour, last workout days ago, meals logged %, review in days, health note, extra
// A private package is a number of sessions inside a period (owner's rule); what is not used by the end is lost. Only a check-in counts one.
const PACKS = [[10, 1, '1 month'], [30, 3, '3 months'], [60, 6, '6 months']]; // placeholder packages: sessions, months
const seedM = (id, n, goal, age, cm, w, tid, wds0, week, weeks, f, kcal, no, ss, off0, h, last, meals, rev, alert, x, off = noFri(off0), wds = (() => { const a = [].concat(...wds0), b = noFri(a); const fr = a.find((o) => (WDAY + o) % 7 === OFFWD); if (fr == null) return wds0; const to = off.find((o) => off0.indexOf(o) < 0 && a.indexOf(o) < 0), nw = to != null ? to : b.find((o) => a.indexOf(o) < 0); return wds0.map((l) => l.map((o) => (o === fr ? nw : o))); })()) => Object.assign({
  id, n, goal, age, cm, w0: w[0], w: w[1], wg: w[2], wk: tid ? wkFrom(tid, wds, week, weeks, f) : { weeks: 4, week: 1, days: [] }, diet: kcal ? Object.assign(dietOf(kcal, weeks, no), { week }) : { on: false, weeks: 4, week: 1, target: 2000, menus: [] }, avoid: no || [],
  left: ss[0], total: ss[1], ends: ss[2] == null ? 999 : ss[2], off, h, last, meals, rev, alert: alert || '', notes: [], msgs: [], unread: 0, tel: '01' + '0125'[+id.slice(1) % 4] + '0 000 00' + String(+id.slice(1)).padStart(2, '0'), nx: 0, revs: [], hist: [], c: AV[+id.slice(1) % AV.length], joined: week * 7
}, x);
const offT = [0, 1, 2, 3, 4, 5, 6].filter((o) => PT_CAL.TRAIN_ALL.indexOf((PT_CAL.TODAY + o) % 7) > -1);
const OFFWD = 5, SAT7 = [6, 0, 1, 2, 3, 4, 5]; // the coach's day off is Friday (the gym and other coaches work); the week starts on Saturday
const noFri = (l) => { const f = (OFFWD - WDAY + 7) % 7; return l.map((o) => (o !== f ? o : [1, 2, 6, 3, 4, 5].map((k) => (o + k) % 7).find((q) => l.indexOf(q) < 0))).sort((a, b) => a - b); }; // sample sessions that would fall on the day off move to a free day
const M0 = [
  seedM('m1', 'Ahmed Sobhy', 'Build muscle', 27, 178, [70, 70.6, 75], 'w1', offT.map((o) => [o]), 4, 13, 1, BASE_K, null, [30 - PT_CAL.PASTS.length, 30, dDiff(NOW0, addMonths(PT_CAL.PLAN_START, 3))], offT, 19, PT_CAL.PASTS.length ? dDiff(PT_CAL.PASTS[0].d, NOW0) : 2, 45, CI.days, '', { nx: 0, open: true, // trains with the coach every time; they book every time themselves
   
    notes: [['Form on the incline press is much better now.', -10]], msgs: [{ me: 1, t: 'Great work this week. Your lifts are moving up.' }, { me: 0, t: 'Thank you! The last set was tough.' }, { me: 1, t: 'That’s how it should feel. Keep the same weight today.' }], revs: [[-12, 70.2, 'Strong start. Calories stay the same.']] }),
  seedM('m2', 'Nour Samir', 'Lose fat', 31, 165, [74, 69.8, 64], 'w3', [[0], [2], [5]], 7, 12, 0.5, 1650, null, [6, 10, 17], [0, 2], 18, 2, 81, 5, 'Left knee pain. No deep squats or lunges.', { nx: 1,
    notes: [['Prefers machines over free weights.', -30], ['Knee felt better after the warm-up.', -7]], msgs: [{ me: 0, t: 'كابتن الركبة أحسن كتير النهارده' }, { me: 1, t: 'ممتاز. هنبدأ بتسخين أطول ونشوف.' }], revs: [[-9, 70.4, 'Good drop. Keep walking 8,000 steps.'], [-24, 72, 'First two weeks done well.']] }),
  seedM('m3', 'Youssef Tarek', 'Get stronger', 34, 182, [88, 86.4, 85], 'w4', [[0, 3], [1, 5]], 11, 12, 1.4, 2600, null, [5, 30, 13], [0, 3], 20, 1, 74, 4, '', { nx: 0, msgs: [{ me: 0, t: 'Next plan heavier please 💪' }, { me: 1, t: 'Ready for you after this week.' }], revs: [[-11, 86.9, 'Leg press up 20 kg since the start.']] }),
  seedM('m4', 'Salma Wael', 'Lose fat', 29, 160, [68, 63.1, 60], 'w5', [[0], [2], [4]], 9, 12, 0.5, 1500, null, [1, 10, 4], [0], 17, 2, 92, 8, '', { nx: 1, revs: [[-7, 63.6, 'Best month so far.']] }),
  seedM('m5', 'Mostafa Reda', 'Lose fat', 38, 175, [102, 99.5, 88], 'w3', [[1], [3], [6]], 3, 12, 0.8, 2100, null, [8, 10, 6], [1, 4], 18, 8, 35, 6, 'High blood pressure. No breath holding, longer rest.', { nx: 0, notes: [['Travels for work. Send him a short plan when he is away.', -14]] }),
  seedM('m6', 'Mariam Fathy', 'Tone up', 26, 168, [61, 60.2, 59], 'w5', [[1], [3], [5]], 6, 8, 0.5, 1700, null, [7, 10, 18], [1, 3], 17, 2, 86, 0, '', { nx: 2, ans: { slept: 7.4, energy: 'Good', hunger: 'Okay', note: 'الأكل كويس بس الفطار بقى مكرر شوية' }, revs: [[-15, 60.6, 'Added one glute day.']] }),
  seedM('m7', 'Khaled Nabil', 'Build muscle', 24, 180, [76, 78.3, 82], 'w1', [[0], [3], [5]], 5, 8, 1.1, 0, null, [9, 10, 24], [0, 5], 19, 2, 0, 9, 'Right shoulder. No pressing behind the head.', { nx: 0, revs: [[-6, 78, 'Weight is moving up well.']] }),
  seedM('m8', 'Hana Sherif', 'Lose fat', 33, 163, [71, 71, 63], '', [], 1, 4, 1, 0, null, [10, 10, 30], [0, 2], 21, null, 0, 14, '', { fresh: true, joined: 1, msgs: [{ me: 0, t: 'كابتن، أول حصة النهارده الساعة ٩ صح؟' }], unread: 1 }),
  seedM('m9', 'Ziad Hossam', 'Build muscle', 22, 184, [72, 75.1, 80], 'w1', [[0], [2], [4]], 8, 12, 1, 2900, null, [4, 10, 11], [2, 4], 17, 0, 79, 7, '', { nx: 1, msgs: [{ me: 0, t: 'Can I train tomorrow instead of ' + WDFULL[(WDAY + 2) % 7] + '?' }], unread: 1, revs: [[-8, 74.6, 'More rice at lunch.']] }),
  seedM('m10', 'Farida Magdy', 'Get fitter', 41, 166, [66, 65.2, 64], 'w2', [[0], [3], [5]], 4, 6, 0.6, 1800, null, [8, 10, 21], [0, 3, 5], 18.5, 0, 77, -1, '', { nx: 1, ans: { slept: 6.3, energy: 'Okay', hunger: 'Hungry', note: 'Hungry at night, mostly on training days.' } }),
  seedM('m11', 'Sherif Lotfy', 'Stay healthy', 52, 174, [84, 82.7, 80], 'w2', [[1], [4]], 7, 12, 0.7, 0, null, [11, 30, 41], [1, 4], 19, 3, 0, 10, 'Lower back. No heavy rows from the floor.', { nx: 2 }),
  seedM('m12', 'Laila Emad', 'Tone up', 28, 170, [63, 62.1, 61], 'w5', [[0], [2], [5]], 5, 8, 0.5, 1750, ['nuts', 'pb'], [7, 10, 19], [0, 2], 20.5, 0, 90, 3, '', { nx: 1, revs: [[-12, 62.5, 'Great consistency.']] }),
  seedM('m13', 'Marwan Ashraf', 'Get stronger', 36, 179, [81, 81.8, 83], 'w4', [[0, 4], [2]], 3, 8, 1.3, 2700, null, [22, 30, 68], [0, 4], 19.5, 0, 83, 12, '', { nx: 1 }),
  seedM('m14', 'Dina Yasser', 'Lose fat', 30, 158, [70, 66.9, 60], 'w3', [[0], [2], [6]], 5, 12, 0.5, 0, null, [5, 10, 13], [0, 2], 17.5, 0, 0, 9, '', { nx: 1, msgs: [{ me: 0, t: 'التمرين اللي فات كان جامد 🔥' }, { me: 1, t: 'عاش يا دينا. المرة الجاية نزوّد شوية.' }] }),
  seedM('m15', 'Adham Nasser', 'Build muscle', 27, 181, [79, 80.6, 84], 'w1', [[0], [2], [4]], 6, 12, 1.1, 0, null, [14, 30, 45], [0, 3], 21.5, 2, 0, 11, '', { nx: 1, revs: [[-10, 80.1, 'Bench is moving again.']] }),
  // Online Plan members: a plan for 45 days, then a meeting and the next one. on: { k workout / diet / both, d days left, n plan number, all plans paid }
  seedM('m21', 'Tamer Fouad', 'Build muscle', 29, 176, [77, 78.4, 81], 'w1', [[1], [3], [5]], 7, 7, 1, 2700, null, [0, 0], [], 18, 2, 71, 99, '', { on: { k: 'both', d: 2, n: 1, all: 2 }, nx: 1 }),
  seedM('m22', 'Rana Khalil', 'Tone up', 27, 164, [63, 62.2, 60], 'w5', [[0], [2], [4]], 4, 7, 0.5, 0, null, [0, 0], [], 18, 1, 0, 99, '', { on: { k: 'wk', d: 20, n: 2, all: 2 }, nx: 1 }),
  seedM('m23', 'Hossam Adly', 'Lose fat', 44, 173, [94, 91.2, 84], '', [], 7, 7, 1, 2000, null, [0, 0], [], 18, null, 64, 99, '', { on: { k: 'diet', d: 0, n: 1, all: 2 } }),
  seedM('m24', 'Yara Nabil', 'Get fitter', 25, 169, [60, 59.7, 58], 'w3', [[1], [3], [5]], 2, 7, 0.5, 1700, null, [0, 0], [], 18, 2, 82, 99, '', { on: { k: 'both', d: 33, n: 1, all: 2 }, nx: 2 })
];
{ const m = M0.find((x) => x.id === 'm1'), d = m.wk.days, f = PT_CAL.WEEK0.getDay(); m.wk.days = [d[0], d[2], d[1]]; m.wk.days.forEach((x, i) => { x.wd = [(f + PT_CAL.TRAIN_ALL[i]) % 7]; }); m.nx = PT_CAL.PASTT.length % 3;
  const B = window.__onb; if (B) { Object.assign(m, { n: B.n, goal: B.g, age: B.a, cm: B.cm, w0: B.kg, w: B.kg, wg: null, alert: B.h, last: null, meals: 0, notes: [], revs: [], unread: 0, joined: 0, newb: 1, msgs: [{ me: 1, t: 'Welcome to Soul Gym! Book your first session when you are ready.' }] }); m.wk.week = m.diet.week = 1; } } // the new member from First Login // Push on Sunday, Leg on Tuesday, Pull on Thursday
M0.forEach((m) => { if (m.on) { if (m.on.k === 'diet') m.wk = { weeks: 7, week: 1, days: [] }; m.wk.weeks = m.diet.weeks = 7; } m.sent = m.fresh ? '' : JSON.stringify({ wk: m.wk, diet: m.diet }); });
const HRS0 = [17, 22]; // the trainer's usual hours, 5 to 10 PM
// who already trained today depends on the time the demo is opened
const CAME = 0.34; // sample members who started 20 minutes or more before the app was opened are already checked in
M0.forEach((m) => { if (m.last == null || m.on) return; const td = m.off.indexOf(0) > -1 && !m.open, h = clockNow().getHours(); if (td) m.last = m.h + CAME <= h + clockNow().getMinutes() / 60 ? 0 : m.last || 2; else if (!m.last && h < 14) m.last = 1; });
const S0 = () => ({ tab: 'home', st: [], m: J(M0), tw: J(TW), td: J(TD), ov: {}, extra: [], day: 0, q: '', flt: 'All', pt: 'wk', sheet: null, res: {}, dh: {}, avail: [0, 1, 2, 3, 4, 5, 6].map((d) => (d === OFFWD ? null : HRS0.slice())), lim: 3, svc: { onl: 1, pt: 1, diet: 1, wo: 1, inb: 0 }, noti: { msg: 1, rev: 1, miss: 1 } });

// ===== Helpers =====
let S = S0();
const root = document.getElementById('coach');
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const ic = (n, s, c) => `<svg class="ic" width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24"${c ? ` style="color:${c}"` : ''} aria-hidden="true">${IC[n]}</svg>`;
const act = (f, ...v) => ` data-a="${f}" data-v="${esc(JSON.stringify(v))}"`;
const typ = (f, ...v) => ` data-in="${f}" data-v="${esc(JSON.stringify(v))}"`;
const btn = (cls, label, f, ...v) => `<button class="b ${cls}"${act(f, ...v)}>${label}</button>`;
const M = (id) => S.m.find((m) => m.id === id);
const first = (m) => m.n.split(' ')[0];
const num = (n) => Number(n).toLocaleString('en-US');
const hr = (h) => { const q = h % 1 ? ':30' : ':00'; const a = Math.floor(h) % 24; return (a % 12 || 12) + q + (a < 12 ? ' AM' : ' PM'); };
const day = (o) => (o === 0 ? 'Today' : o === 1 ? 'Tomorrow' : o === -1 ? 'Yesterday' : fWDM(dAdd(NOW0, o)));
const packD = (n) => Math.round((dAdd(NOW0, 0).setMonth(NOW0.getMonth() + PACKS.find((p) => p[0] === n)[1]) - NOW0) / 864e5); // days a package lasts from today
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const exName = (e) => CX[e.x].n;
const kgT = (e) => (e.kg ? e.kg + ' kg' : 'Body weight');
const av = (m, s) => `<span class="av" style="--c:${m.c};--s:${s || 44}px">${m.n.split(' ').map((w) => w[0]).join('')}</span>`;
const pic = (x, s) => `<img class="pic" src="./img/g-${x.img}.jpg" alt="" width="${s || 48}" height="${s || 48}">`;
const foodPic = (k, s) => (I[k][9] ? `<img class="pic" src="./img/${I[k][9]}.jpg" alt="" width="${s || 44}" height="${s || 44}">` : `<span class="pic noimg" style="width:${s || 44}px;height:${s || 44}px">${ic(k === 'coffee' ? 'coffee' : 'utensils', 18)}</span>`);
const step = (label, val, f, d, ...v) => `<div class="stp"><span class="mu">${label}</span><div><button aria-label="Less ${esc(label)}"${act(f, -d, ...v)}>${ic('minus', 18)}</button><b>${val}</b><button aria-label="More ${esc(label)}"${act(f, d, ...v)}>${ic('plus', 18)}</button></div></div>`;
const chips = (list, on, f, ...v) => `<div class="chips">${list.map((x) => { const [k, l] = Array.isArray(x) ? x : [x, x]; return `<button class="chip${k === on ? ' on' : ''}" aria-pressed="${k === on}"${act(f, k, ...v)}>${l}</button>`; }).join('')}</div>`;
const row = (o) => `<button class="row"${o.a || ''}>${o.pre || ''}<span class="gr"><b>${o.t}</b>${o.s ? `<small${o.sc ? ` style="color:${o.sc}"` : ''}>${o.s}</small>` : ''}</span>${o.r ? `<span class="r">${o.r}</span>` : ''}${o.end || ic('chevron-right', 18, 'var(--mu)')}</button>`;
const icb = (n, c) => `<span class="icb" style="--c:${c}">${ic(n, 20)}</span>`;
const sw = (on, label, f, ...v) => `<button class="sw${on ? ' on' : ''}" role="switch" aria-checked="${!!on}" aria-label="${esc(label)}"${act(f, ...v)}><i></i></button>`;
const back = (l) => `<button class="back"${act('back')}>${ic('chevron-left', 18)}${l}</button>`;
const eye = (t, r) => `<div class="eye"><h2>${t}</h2>${r || ''}</div>`;
const warn = (t) => `<div class="warn">${ic('triangle-alert', 18)}<span>${esc(t)}</span></div>`;
const find = (id, ph, val, f) => `<label class="find">${ic('search', 18)}<input id="${id}" type="search" placeholder="${ph}" value="${esc(val)}" autocomplete="off"${typ(f)}></label>`;
let tt; function say(t, undo) { S.toast = { t, u: undo || null }; clearTimeout(tt); tt = setTimeout(() => { S.toast = null; render(); }, undo ? 5000 : 2800); }
const top = () => S.st[S.st.length - 1];
const go = (v, id, x) => { S.st.push(Object.assign({ v, id }, x)); S.sheet = null; };
const cur = () => { for (let i = S.st.length - 1; i >= 0; i--) if (S.st[i].v === 'member' || S.st[i].v === 'tpl') return S.st[i]; return {}; };
// The plan being edited: a member's, or a template in the library
const doc = () => { const c = cur(); return c.v === 'tpl' ? (c.k === 'wk' ? S.tw : S.td).find((t) => t.id === c.id) : M(c.id); };

// ===== Members: sessions, needs, changes =====
const wds = (m) => m.wk.days.reduce((a, d) => a.concat(d.wd), []);
const dayOn = (m, o) => (o < 0 && m.wd0 ? m.wd0 : m.wk.days.map((d) => d.wd)).findIndex((d) => d.indexOf(((WDAY + o) % 7 + 7) % 7) > -1);
const iso = (o) => { const d = dAdd(NOW0, o); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
// The trainer's hours: the usual week in S.avail, and S.dh for one date that is different (null = off)
const hoursOn = (o) => { const k = iso(o); return k in S.dh ? S.dh[k] : S.avail[((WDAY + o) % 7 + 7) % 7]; };
// A session has no length (owner, 29 December): the time is when the member arrives and starts, and each one takes as long as their workout takes. Nothing on screen shows an end or time left.
const LAST = 0.5; // the last time to start is half an hour before the coach leaves
const inHrs = (a, h, len) => !!a && h >= a[0] && h + (len || LAST) <= a[1];
const stay = (m) => 1 + (+m.id.slice(1) % 3) * 0.25; // sample data only: when a sample member drops off Now
const isOn = (x) => !x.o && x.h <= NOWH && (x.st === 'done' ? NOWH < x.h + stay(M(x.m)) && !(x.m === 'm1' && window.__ptLog && window.__ptLog.fin) : x.st !== 'wait' && NOWH < x.h + 1); // training with the coach now, or due and not checked in yet
const hrsT = (a) => { if (!a) return 'Off'; const p = (h) => hr(h).replace(':00', ''), x = p(a[0]), y = p(a[1]); return (x.slice(-2) === y.slice(-2) ? x.slice(0, -3) : x) + ' – ' + y; };
// A workout for today only: m.tdw = the day's date, the workout, and which plan workout it came from. The plan stays as it is.
const tdw = (m) => (m.tdw && m.tdw.d === iso(0) ? m.tdw : null);
const nowDay = (m) => { const t = tdw(m), w = m.sent ? JSON.parse(m.sent).wk : m.wk, l = w.days.length ? w.days : m.wk.days; return t ? t.day : l[m.nx % l.length]; };
const justT = (m) => { // the one workout that was changed and could be sent for today only
  if (m.on || !m.sent || !m.wk || !m.wk.days) return -1; const a = JSON.parse(m.sent); if (JSON.stringify(a.diet) !== JSON.stringify(m.diet) || a.wk.weeks !== m.wk.weeks || a.wk.days.length !== m.wk.days.length) return -1;
  const d = m.wk.days.map((x, i) => (JSON.stringify(x) !== JSON.stringify(a.wk.days[i]) ? i : -1)).filter((i) => i > -1); return d.length === 1 && m.wk.days[d[0]].ex.length && JSON.stringify(m.wk.days[d[0]].ex) !== JSON.stringify(a.wk.days[d[0]].ex) ? d[0] : -1; };
function sessOn(o) { // sessions on the day o days from today
  let l = [];
  S.m.forEach((m) => {
    if ((o < 0 && m.off0 || m.off).indexOf(((o % 7) + 7) % 7) < 0 || (m.fresh && o < 0) || (m.open && o >= 0)) return;
    let n = 0; for (let k = 0; k < o; k++) if (m.off.indexOf(k % 7) > -1 && !(k === 0 && stOf(m.id + '@' + iso(0), 0, m.h) !== 'next')) n++;
    const k = m.pk || { n: 0, d: 0 }; if (o > m.ends + k.d) return;
    if (o >= 0 && n >= (o > m.ends ? k.n : m.left + k.n) && !S.ov[m.id + '@' + iso(o)]) return;
    l.push({ id: m.id + '@' + iso(o), m: m.id, h: m.h, o });
  });
  l = l.concat(S.extra.filter((x) => x.iso === iso(o)).map((x) => ({ id: x.id, m: x.m, h: x.h, o })));
  const a = hoursOn(o); // a booked session the hours no longer cover waits for a new time
  return l.map((x) => { const st = stOf(x.id, o, x.h); return Object.assign(x, { st: st === 'next' && !inHrs(a, x.h) ? 'wait' : st }); }).filter((x) => x.st !== 'gone').sort((a, b) => a.h - b.h);
}
const hNow = () => { const n = clockNow(); return n.getHours() + n.getMinutes() / 60; };
let NOWH = hNow(); const LOADH = NOWH; // the real time, moved on every minute (see tick below), and the time the page was opened: sample sessions that were over by then count as attended, later ones wait for the coach
const stOf = (id, o, h) => S.ov[id] || (o < 0 || (o === 0 && h + (id[0] === 'x' ? 1 : CAME) <= LOADH) ? 'done' : 'next');
const nextOf = (m) => { for (let o = 0; o < 21; o++) { const x = sessOn(o).find((q) => q.m === m.id && q.st === 'next'); if (x) return x; } return null; };
// ===== What the member logged in their own app. The trainer confirms who came; the sets come from the member. =====
// Sample members log by the clock (by how long they have been training), or one set every 4 seconds once checked in, so a demo shows it filling up.
// m1 is the real thing: window.__ptLog, written by the member side. m11 never logs.
// Cancelled and Didn't Show Up are offered once the hour is over (a 5 PM session: at 6). LATE_DEMO shows them all day, for the demo only; set it to false for the real rule.
const LATE_DEMO = true;
const late = (x) => x.o === 0 && x.st === 'next' && (LATE_DEMO || NOWH >= x.h + 1);
const OUT = { cxl: ['Cancelled'], noshow: ['Didn’t Show Up'] }; // neither uses a session
const used = (x) => x.st === 'done' && !M(x.m).on;
const dayOf = (x) => { const m = M(x.m); if (S.res[x.id]) return S.res[x.id].day; if (!plans(m)) return null; if (m.id === 'm1' && x.o < 0) { const q = PT_CAL.PASTS.find((y) => dDiff(y.d, NOW0) === -x.o), w = q && (m.sent ? JSON.parse(m.sent).wk : m.wk).days.find((y) => y.n === q.name); if (w) return w; } if (!x.o && x.id !== 'last') return nowDay(m); const l = (m.sent ? JSON.parse(m.sent).wk : m.wk).days; return l[(m.nx - 1 + l.length) % l.length]; };
function logOf(x) { // { n workout, ex: [{ n, img, kg in the plan, s: [[kg, reps, done]] }], ok, all, kg lifted, live } or null
  const m = M(x.m); let d; if (m.id === 'm1' && !x.o) { const L = window.__ptLog; if (!L) return null; d = { n: L.n, ex: L.ex, live: !L.fin }; }
  else { const w = dayOf(x), R = S.res[x.id]; if (!w || !w.ex.length || m.id === 'm11' || (m.fresh && x.o < 0)) return null; const all = w.ex.reduce((a, e) => a + e.s, 0); let n = x.o < 0 ? all : Math.min(all, Math.max(Math.floor((NOWH - x.h) / stay(m) * all), R && R.at ? Math.floor((Date.now() - R.at) / 4000) : 0)); if (n < 1) return null; const live = n < all;
    d = { n: w.n, live, ex: w.ex.map((e) => { const z = lastReps(m, e); return { n: exName(e), img: './img/g-' + CX[e.x].img + '.jpg', kg: e.kg, s: z.map((q) => [e.kg, q, n-- > 0]) }; }) }; }
  const q = d.ex.reduce((a, e) => a.concat(e.s), []), k = q.filter((z) => z[2]); return k.length ? Object.assign(d, { ok: k.length, all: q.length, kg: Math.round(k.reduce((a, z) => a + z[0] * z[1], 0)) }) : null;
}
const resT = (x) => { const L = logOf(x); return L ? L.ok + ' of ' + L.all + ' sets' : 'Nothing logged yet'; };
const lastX = (m) => { const t = sessOn(0).find((x) => x.m === m.id && used(x)); if (t) return t; if (m.id === 'm1' && window.__ptLog) return { id: 'own', m: m.id, o: 0 }; return m.last == null || m.fresh || !plans(m) ? null : { id: 'last', m: m.id, o: -m.last, h: 0 }; }; // the latest workout, with the trainer or alone
const heavier = (x) => { const L = logOf(x), m = M(x.m); if (!L || !m.sent) return []; const pl = JSON.parse(m.sent).wk.days.reduce((a, d) => a.concat(d.ex), []); return L.ex.map((e) => [e.n, Math.max(0, ...e.s.filter((q) => q[2]).map((q) => q[0]))]).filter((q) => pl.some((e) => exName(e) === q[0] && e.kg && e.kg < q[1])); };
const openS = (x) => (used(x) ? act('res', x) : act('ses', x));
const ME = TRAINER.split(' ')[0];
const clsOn = (o) => { const d = dAdd(NOW0, o), B = window.__bk || {}; return CLS[d.getDay()].map((c, i) => ({ n: c[2], h: c[0] + c[1] / 60, min: c[3], all: c[4], in: Math.min(c[4], c[5] + (B[d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '-' + i] ? 1 : 0)), lad: c[6], by: c[7], me: c[7] === ME ? 1 : 0, c: CLS_C[c[2]] })); }; // every class at the gym that day, the same list the members book from
const teach = (o) => { const a = hoursOn(o); if (!a) return []; const busy = sessOn(o).map((x) => x.h); return clsOn(o).filter((c) => c.me && inHrs(a, c.h, c.min / 60) && !busy.some((h) => h < c.h + c.min / 60 && c.h < h + 1)); };
// Half-hour start times on a day. Up to S.lim members start at the same time, so they don't all come at once; who started earlier doesn't count.
// m: whose booking this is (their own session closes the times around it for them), skip: the session being moved
const slotsOn = (o, m, skip) => { const a = hoursOn(o); if (!a || o < 0) return []; const l = sessOn(o).filter((x) => x.id !== skip && x.st !== 'wait' && !OUT[x.st]), t = teach(o), r = [];
  for (let h = a[0]; inHrs(a, h); h += 0.5) if ((o > 0 || h >= NOWH) && !t.some((c) => c.h < h + 0.5 && h < c.h + c.min / 60) && !(m && l.some((x) => x.m === m && Math.abs(x.h - h) < 1))) r.push({ h, full: l.filter((x) => x.h === h).length >= S.lim }); return r; };
const freeOn = (o, m, skip) => (m && M(m) && o > M(m).ends + (M(m).pk ? M(m).pk.d : 0) ? [] : slotsOn(o, m, skip).filter((x) => !x.full).map((x) => x.h));
const MAXS = 'Max sessions starting together'; // the owner's wording for the limit
const limH = (n, h) => `<p class="hint lim">${n === 1 ? 'Only 1 member' : 'Up to ' + n + ' members'} can start at ${hs(h)}</p>`;
const loadF = (m) => { let a = 0, n = 0; if (m.wk && m.sent !== undefined) m.wk.days.forEach((d) => d.ex.forEach((e) => { if (e.kg && CX[e.x].kg) { a += e.kg / CX[e.x].kg; n++; } })); return n ? a / n : m.sent !== undefined ? 0.5 : 1; }; // how strong the member is next to the default weights
const lastOf = (m, e) => { if (!m.sent || m.last == null) return null; let r = null; JSON.parse(m.sent).wk.days.forEach((d) => d.ex.forEach((z) => { if (z.u === e.u && z.x === e.x) r = z; })); return r; }; // the same exercise in the plan the member trained on
const ready = (m, d) => d.ex.filter((e) => { const z = lastOf(m, e); return z && e.kg && e.kg <= z.kg && !e.up && top2(m, z); }); // hit the top of the rep range on every set last time
function top2(m, e) { return m.last != null && (String(e.x).charCodeAt(String(e.x).length - 1) + +m.id.slice(1)) % 4 === 0; }
const lastReps = (m, e) => { const hi = +e.r.split('–')[1], t = top2(m, e); return Array.from({ length: e.s }, (_, i) => (t ? hi : Math.max(1, hi - i))); };
const CYC = 45, KIND = { wk: 'Workout plan', diet: 'Diet plan', both: 'Workout and diet plan' };
const dayN = (m) => Math.min(CYC, CYC - m.on.d + 1);
const sub = (m) => (m.on ? (m.sent ? 'Day ' + dayN(m) + ' of ' + CYC : 'Online Plan') : m.goal + (plans(m) ? ' · week ' + m.wk.week + ' of ' + m.wk.weeks : ''));
const onTag = '<i class="tg on">Online</i>';
const plans = (m) => m.wk.days.length > 0;
function needs(m) { // what the trainer has to do for this member, most urgent first
  const r = []; const b = (k, t, c, i, a) => r.push({ k, t, c, i, a });
  if (m.on) { // online members need the trainer only when a plan starts or ends
    if (!m.sent) b('new', 'New Online Plan member', '#22D3EE', 'clipboard-list', act('open', m.id, m.on.k === 'diet' ? 'di' : 'wk'));
    else if (m.on.d <= 3) b('cyc', m.on.d ? 'Plan ends in ' + plural(m.on.d, 'day') : 'Plan ended, next one due', '#22D3EE', 'calendar-clock', act('open', m.id, 'ov'));
    return r;
  }
  if (!m.sent) b('new', 'Needs a workout plan', '#F2B740', 'clipboard-list', act('open', m.id, 'wk'));
  if (m.unread) b('msg', plural(m.unread, 'new message'), '#22D3EE', 'message-circle', act('chat', m.id));
  if (m.diet.on && m.meals < 50 && !m.fresh && !m.newb && !m.nudged) b('food', 'Few meals logged lately', '#4AD991', 'utensils', act('nudge', m.id));
  if (m.rev <= 0) b('rev', m.rev < 0 ? 'Review is ' + plural(-m.rev, 'day') + ' late' : 'Review due today', '#F472B6', 'scale', act('review', m.id));
  const live = m.sent && JSON.parse(m.sent).wk; if (live && live.week >= live.weeks - 1) b('end', 'Plan ends ' + (live.week >= live.weeks ? 'this week' : 'next week'), '#F2B740', 'layers', act('open', m.id, 'wk'));
  if (m.pk) ; else if (m.left <= 2) b('left', m.left ? plural(m.left, 'session') + ' left' : 'No sessions left', '#F2B740', 'calendar-clock', act('open', m.id, 'ov'));
  else if (m.ends <= 7) b('left', plural(m.left, 'session') + ' left, ' + (m.ends ? plural(m.ends, 'day') + ' to go' : 'last day'), '#F2B740', 'calendar-clock', act('open', m.id, 'ov'));
  if (m.last != null && m.last >= 6) b('away', 'No workout for ' + m.last + ' days', '#FF8A80', 'activity', act('chat', m.id));
  return r;
}
const changed = (m) => JSON.stringify({ wk: m.wk, diet: m.diet }) !== m.sent && (plans(m) || m.diet.on || !!m.sent);
function diff(m) { // plain list of what is different from the plan the member has now
  const out = []; if (!m.sent) { if (plans(m)) out.push('New workout plan, ' + plural(m.wk.days.length, 'workout') + ', ' + (m.on ? CYC + ' days' : m.wk.weeks + ' weeks')); if (m.diet.on) out.push('New diet plan, ' + num(m.diet.target) + ' kcal'); return out; }
  const a = JSON.parse(m.sent), A = a.wk, B = m.wk, W = (l) => l.map((x) => WD3[x]).join(', ') || 'no day';
  if (A.weeks !== B.weeks) out.push('Plan length: ' + A.weeks + ' → ' + B.weeks + ' weeks');
  if (A.week !== B.week) out.push('Plan starts again at week ' + B.week);
  const ids = (w) => { const o = {}; w.days.forEach((d) => d.ex.forEach((e) => { o[e.u] = e; })); return o; }; const p = ids(A), q = ids(B);
  const gone = Object.keys(p).filter((u) => !q[u]), add = Object.keys(q).filter((u) => !p[u]);
  if (gone.length > 5 && add.length > 5) out.push('New exercises in ' + plural(B.days.length, 'workout'));
  else { gone.forEach((u) => out.push('Removed ' + exName(p[u]))); add.forEach((u) => out.push('Added ' + exName(q[u]))); }
  Object.keys(q).forEach((u) => { const x = p[u], y = q[u]; if (!x) return; const n = exName(y);
    if (x.x !== y.x) out.push(exName(x) + ' → ' + n); if (x.s !== y.s) out.push(n + ': ' + x.s + ' → ' + plural(y.s, 'set')); if (x.r !== y.r) out.push(n + ': ' + y.r + ' reps');
    if (x.kg !== y.kg && x.x === y.x) out.push(n + ': ' + x.kg + ' → ' + y.kg + ' kg'); if (x.rest !== y.rest) out.push(n + ': rest ' + mmss(y.rest)); if (x.note !== y.note) out.push(n + ': ' + (y.note ? 'note added' : 'note removed')); });
  const at = (w, u) => w.days.findIndex((d) => d.ex.some((e) => e.u === +u)); if (A.days.length === B.days.length) Object.keys(q).forEach((u) => { if (p[u] && at(A, u) !== at(B, u)) out.push(exName(q[u]) + ' moved to ' + B.days[at(B, u)].n); }); // laptop: dragged to another day
  B.days.forEach((d, i) => { const o = A.days[i]; if (!o) { out.push('Added workout ' + d.n); return; } if (o.n !== d.n) out.push(o.n + ' is now ' + d.n); if (String(o.wd) !== String(d.wd)) out.push(d.n + ' on ' + W(d.wd)); if (o.ex.length === d.ex.length && o.ex.every((e) => d.ex.some((z) => z.u === e.u)) && o.ex.some((e, k) => e.u !== d.ex[k].u)) out.push(d.n + ': new order'); });
  if (A.days.length > B.days.length) out.push(plural(A.days.length - B.days.length, 'workout') + ' removed');
  const X = a.diet, Y = m.diet;
  if (X.on !== Y.on) out.push(Y.on ? 'New diet plan, ' + num(Y.target) + ' kcal' : 'Diet plan off, food log on');
  else if (Y.on) {
    if (X.target !== Y.target) out.push('Daily calories: ' + num(X.target) + ' → ' + num(Y.target)); if (X.weeks !== Y.weeks) out.push('Diet plan: ' + Y.weeks + ' weeks');
    if (X.menus.length !== Y.menus.length) out.push(plural(Y.menus.length, 'menu') + ' in rotation');
    let n = 0; Y.menus.forEach((mn, i) => SLOT_K.forEach((s) => { const x = X.menus[i] && X.menus[i][s], y = mn[s], L = 'Menu ' + 'ABCDE'[i] + ' ' + SLOT_N[s].toLowerCase(); if (!X.menus[i]) return; if (!x && y) out.push(L + ' added'); else if (x && !y) out.push(L + ' removed'); else if (x && x.n !== y.n) out.push(L + ': ' + y.n); else if (x && JSON.stringify(x.ings) !== JSON.stringify(y.ings)) { if (X.target === Y.target) out.push(L + ': new amounts'); n++; } }));
  }
  return out;
}
// Undo works on everything except time passing
function keep(label) { const c = cur(); const d = doc(); const b = JSON.stringify(d); say(label, { c: c.v, k: c.k, id: d.id, b }); }

// ===== Screens =====
const mCard = (m) => { const n = needs(m); return row({ a: act('open', m.id, 'ov'), pre: av(m), t: esc(m.n), s: n.length ? n[0].t : sub(m), sc: n.length ? n[0].c : '', r: m.on ? onTag : n.length > 1 ? `<i class="cnt">+${n.length - 1}</i>` : '' }); };
const V = {};
// ===== Home answers three questions: who is with me, who is next, what can't wait. Details and actions live in the tab each card opens; Check In is in Schedule. =====
// The day in groups by start time: { o day, h, l sessions } or { o, h, c class }
const OFFD = (x) => !!OUT[x.st];
const groups = (o) => { const g = []; sessOn(o).filter((x) => x.st !== 'wait').forEach((x) => { const q = g.find((z) => z.h === x.h); if (q) q.l.push(x); else g.push({ o, h: x.h, l: [x] }); }); return g.filter((q) => q.l.some((x) => !OFFD(x))); };
const inT = (h) => { const m = Math.max(1, Math.round((h - NOWH) * 60)), k = Math.floor(m / 60); return (k ? k + ' h' : '') + (k && m % 60 ? ' ' : '') + (m % 60 || !k ? m % 60 + ' min' : ''); };
const hs = (h) => hr(h).replace(':00', '');
function seat() { // the sample private member started today's workout without booking: the coach sees them training. Otherwise the coach sees only what the member booked
  const m = M('m1'), a = hoursOn(0); if (S.seat || !window.__ptLog || window.__ptLog.fin || !a || m.off.indexOf(0) < 0 || !m.left || NOWH < a[0] - 0.25 || NOWH >= a[1] || sessOn(0).some((x) => x.m === 'm1')) return;
  const h = Math.min(a[1] - LAST, Math.max(a[0], Math.floor(NOWH * 2) / 2)); if (sessOn(0).filter((x) => x.st !== 'wait' && !OFFD(x) && x.h === h).length >= S.lim) return;
  S.seat = 1; S.extra.push({ id: 'x' + UID++, m: 'm1', iso: iso(0), h }); }
const planT = (x) => { const m = M(x.m), l = m.wk.days, d = !plans(m) ? null : x.o > 0 ? l[(m.nx + (S.res[m.id + '@' + iso(0)] ? 0 : 1)) % l.length] : dayOf(x); return d ? esc(d.n) : 'First session'; };
function dayNow() { // on: everyone training now, whenever they started, next: the first time to come when nobody is on, soon: the rest of today, past: started over an hour ago and never checked in, tom: the next day with bookings (once today is over)
  const G = groups(0), on = sessOn(0).filter(isOn).sort((a, b) => (a.st === 'done') - (b.st === 'done') || a.h - b.h), past = G.filter((g) => g.h + 1 <= NOWH && g.l.some((x) => x.st === 'next')).map((g) => Object.assign({ late: 1 }, g, { l: g.l.filter((x) => x.st === 'next') }));
  let soon = G.filter((g) => g.h > NOWH), next = null; if (!on.length && soon.length) { next = soon[0]; soon = soon.slice(1); }
  soon = soon.concat(teach(0).filter((c) => c.h > NOWH).map((c) => ({ o: 0, h: c.h, c }))).sort((a, b) => a.h - b.h);
  let tom = null; if (!soon.length) for (let o = 1; o < 15 && !tom; o++) { const g = groups(o).concat(teach(o).map((c) => ({ o, h: c.h, c }))).sort((a, b) => a.h - b.h); if (g.some((q) => q.l)) tom = { o, g }; }
  return { on, next, soon, past, tom }; }
const needAll = () => { const ord = ['new', 'rev', 'cyc', 'msg', 'food', 'away', 'end', 'left'], l = []; S.m.forEach((m) => needs(m).forEach((n) => l.push({ m, n }))); return l.sort((a, b) => ord.indexOf(a.n.k) - ord.indexOf(b.n.k)); };
const NEED = { new: 'Plans to set', rev: 'Reviews', cyc: 'Online Plan ending', msg: 'Messages', food: 'Few meals logged', away: 'Away for a while', end: 'Plan ending', left: 'Sessions ending' };
const needBy = () => { const r = []; needAll().forEach((x) => { let g = r.find((q) => q.k === x.n.k); if (!g) r.push(g = { k: x.n.k, l: [] }); g.l.push(x); }); return r; };
// What can't wait, one line for each member, whoever trains today first
const urgent = () => { const K = ['new', 'rev', 'cyc', 'away'], r = []; needAll().forEach((x) => { if (r.some((q) => q.m === x.m)) return; const s = sessOn(0).find((q) => q.m === x.m.id && q.st === 'next' && q.h > NOWH);
    r.push({ m: x.m, n: x.n, p: (K.indexOf(x.n.k) < 0 ? 2 : 0) + (s ? 0 : 1), t: x.n.k === 'new' && !x.m.on ? (s ? 'Plan by ' + hs(s.h) : 'Needs a plan') : x.n.k === 'rev' ? x.n.t.replace(' is', '').replace(' due', '') : x.n.t }); }); return r.sort((a, b) => a.p - b.p); };
// The coach's other work today, sample: a weigh-in for someone who trains today, and the coaches' meeting
const ALSO = () => { if (!hoursOn(0)) return []; const x = sessOn(0).filter((q) => !OFFD(q) && !M(q.m).on && q.h <= 19.5).pop(), l = teach(0).map((c) => [c.h, c.n + ' class', c.in + ' of ' + c.all, '#A78BFA', act('cls', c, 0)]);
  if (x) l.push([20.75, 'Weigh-in', M(x.m).n, '#F472B6', act('open', x.m, 'pr')]); l.push([22, 'Coaches’ meeting', 'At reception', '#F2B740', act('sheet', 'meet')]); return l.filter((q) => q[0] > NOWH).sort((a, b) => a[0] - b[0]); };
const hm = (h) => (h % 0.5 ? hr(Math.floor(h)).replace(':00', ':' + Math.round(h % 1 * 60)) : hs(h));
const face = (x, t, ok) => `<span class="${ok ? 'in' : ''}"><span class="rg">${av(M(x.m), 50)}${ok ? `<em>${ic('check', 12)}</em>` : ''}</span><b>${esc(first(M(x.m)))}</b><small>${t}</small></span>`;
const faces = (cls, a, t, r, l) => `<button class="ppc ${cls}"${a}><span class="ln"><b>${t}</b>${r}</span><span class="ppl">${l.join('')}</span></button>`;
const H = {
  now: () => { const D = dayNow(); D.on = D.on.filter((x) => !OFFD(x)); return D; },
  // Sessions today: one slim line before and during work, a short summary once the last one is over
  day: (D) => { const all = sessOn(0).filter((x) => x.st !== 'wait'), n = all.length, a = hoursOn(0), by = (k) => all.filter((x) => x.st === k), late = D.past.reduce((q, g) => q + g.l.length, 0), later = all.filter((x) => x.st === 'next' && x.h > NOWH).length, go0 = act('tab', 'cal'), c = (v, t, k) => `<span class="dct ${k}"><b>${v}</b><small>${t}</small></span>`;
    const wt = sessOn(0).filter((x) => x.st === 'wait').length, al = wt ? `<button class="hal"${go0}>${ic('calendar-clock', 18)}${plural(wt, 'session')} ${wt === 1 ? 'needs' : 'need'} a new time${ic('chevron-right', 18)}</button>` : '', left = `<span class="tot"><b>${n}</b><span>${n === 1 ? 'session' : 'sessions'}<br>today</span></span>`;
    if (!n) return `<button class="dayl"${go0}><span class="tot"><strong>${a ? 'No sessions today' : 'Day off'}</strong></span>${a ? `<small>${hrsT(a)}</small>` : ''}</button>` + al;
    if (!later && !D.on.length) { const line = (l, t, k, i) => (l.length ? `<span class="sl ${k}">${ic(i, 17)}<b>${l.length}</b><span class="gr">${t}</span>${k === 'ok' ? `<span class="avs">${l.slice(0, 5).map((x) => av(M(x.m), 28)).join('')}${l.length > 5 ? `<i>+${l.length - 5}</i>` : ''}</span>` : `<small>${l.map((x) => esc(l.length > 1 ? first(M(x.m)) : M(x.m).n)).join(', ')}</small>`}</span>` : '');
      return `<button class="dayl sum"${go0}><span class="ln">${left}<span class="fin">${late ? '' : 'Day finished'}</span></span>${line(by('done'), 'came', 'ok', 'check')}${line(by('next'), 'not checked in', 'lt', 'clock')}${line(by('cxl'), 'cancelled', 'cx', 'x')}${line(by('noshow'), 'didn’t show up', 'ns', 'calendar-x')}</button>` + al; }
    return `<button class="dayl"${go0}>${left}<span class="cts">${later === n ? c(hs(all[0].h), 'First', 'tm') + (n > 1 ? c(hs(all[n - 1].h), 'Last', 'tm') : '') : c(n - later - D.on.length, 'Done', 'dn') + c(D.on.length, 'Now', 'nw') + c(later, 'Later', 'lt')}</span></button>` + (late ? `<button class="hal"${go0}>${ic('clock', 18)}${late} earlier not checked in${ic('chevron-right', 18)}</button>` : '') + al; },
  // Everyone training now, side by side: gold ring = still to check in
  on: (D) => { const l = D.on, w = l.filter((x) => x.st === 'next').length; return l.length ? faces('now' + (l.length > 4 ? ' many' : ''), act('tab', 'cal'), '<i></i>Training now', w ? `<span class="toci">${w} to check in</span>` : '<span class="mu">All checked in</span>', l.map((x) => { const L = logOf(x), ok = x.st === 'done'; return face(x, ok && L ? L.ok + '/' + L.all + ' sets' : hs(x.h), ok); })) : ''; },
  // The next to come today, or the next working day once nobody else is coming
  next: (D) => { const g = D.next || D.soon.find((q) => q.l), T = D.tom; if (!g && !T) return '';
    if (!g) { const l = T.g.reduce((a, q) => a.concat(q.l || []), []); return faces('nx', act('toCal', T.o), day(T.o), `<span class="mu">${plural(l.length, 'session')}</span>`, l.slice(0, 4).map((x) => face(x, hs(x.h)))); }
    const l = g.l.filter((x) => !OFFD(x)), t = 'in ' + inT(g.h), m = M(l[0].m); return l.length > 1 ? faces('nx' + (l.length > 4 ? ' many' : ''), act('tab', 'cal'), 'Up next', `<span class="mu"><b>${hs(g.h)}</b>${t}</span>`, l.map((x) => face(x, M(x.m).on ? 'Meeting' : planT(x))))
      : `<button class="nx1"${act('tab', 'cal')}>${av(m, 44)}<span class="gr"><small>Up next</small><b>${esc(m.n)}</b></span><span class="tr"><b>${hs(g.h)}</b><small>${t}</small></span></button>`; },
  need: () => { const U = urgent(); return U.length ? `<section class="fol"><div class="ln"><b>Members to follow up</b>${U.length > 2 ? `<button class="lnk"${act('needs')}>See All ${U.length}</button>` : ''}</div><div>${U.slice(0, 2).map((x) => `<button${x.n.a}>${av(x.m, 34)}<span class="gr"><b>${esc(first(x.m))}</b><small style="color:${x.n.c}">${x.t}</small></span></button>`).join('')}</div></section>` : ''; },
  also: (D) => { const l = ALSO(), g = D.next || D.soon.find((q) => q.l); let T = null; if (g) for (let o = 1; o < 15 && !T; o++) { const q = groups(o); if (q.length) T = { o, n: q.reduce((a, z) => a + z.l.filter((x) => !OFFD(x)).length, 0), h: q[0].h }; }
    return l.length ? `<section class="also"><b class="t">Also today</b>${l.map((x) => `<button${x[4]}><b>${hm(x[0])}</b><i style="background:${x[3]}"></i><span class="gr"><b>${x[1]}</b></span><small>${x[2]}</small></button>`).join('')}${T ? `<button class="tmr"${act('toCal', T.o)}><b>${T.o === 1 ? 'Tomorrow' : fWDM(dAdd(NOW0, T.o)).replace(/ \w+$/, '')}</b><i style="background:#FF8A4C"></i><span class="gr"><b>${plural(T.n, 'session')}</b></span><small>From ${hs(T.h)}</small></button>` : ''}</section>` : ''; }
};
V.home = () => { const D = H.now(), un = S.m.reduce((a, q) => a + q.unread, 0);
  return `<header class="hd">${LOGO}<span class="gr"></span><button class="rnd" aria-label="Messages, ${un} new"${act('inbox')}>${ic('message-circle', 20)}${un ? `<i>${un}</i>` : ''}</button></header>
  ${H.day(D)}${H.on(D)}${H.next(D)}${H.need()}${H.also(D)}`; };
V.needs = () => { const g = needBy(); return `${back('Home')}<header class="hd"><h1>Members to follow up</h1></header>${g.map((q) => `<div>${eye(NEED[q.k], `<span class="mu">${q.l.length}</span>`)}<div class="list">${q.l.map((x) => row({ a: x.n.a, pre: av(x.m, 42), t: esc(x.m.n), s: x.n.t, sc: x.n.c })).join('')}</div></div>`).join('') || '<p class="none">Nothing waiting.</p>'}`; };

const FLT = ['All', 'To follow up', 'Private', 'Online', 'Plan ending', 'Diet plan', 'Workout only'];
const F = { 'All': () => 1, 'To follow up': (m) => needs(m).length, 'Private': (m) => !m.on, 'Online': (m) => !!m.on, 'Plan ending': (m) => needs(m).some((n) => n.k === 'end' || n.k === 'left' || n.k === 'cyc'), 'Diet plan': (m) => m.diet.on, 'Workout only': (m) => !m.diet.on && !(m.on && m.on.k === 'diet') };
// Members opens on what there is to know about the people; each line opens only its own people. The whole list is one more tap (All members), or the search.
const onDay = (o) => { const r = []; sessOn(o).forEach((x) => { if (!OFFD(x) && x.st !== 'wait' && !r.some((q) => q.m.id === x.m)) r.push({ m: M(x.m), s: hs(x.h) + (x.st === 'done' ? ' · here' : ''), a: openS(x) }); }); return r; };
const has = (...k) => S.m.reduce((a, m) => { const n = needs(m).find((z) => k.indexOf(z.k) > -1); if (n) a.push({ m, s: n.t, sc: n.c, a: n.a }); return a; }, []);
const PPL = { // key: title, one line, icon, colour, who
  td: ['Training today', '', '', '', () => onDay(0)], tm: ['Training tomorrow', '', '', '', () => onDay(1)],
  // each line says what it means: key: title, function that explains the number, icon, colour, who
  plan: ['Need a new plan', (l) => { const n = l.filter((x) => !x.m.sent).length, e = l.length - n; return [n ? n + ' new' : '', e ? plural(e, 'plan') + ' ending by next week' : ''].filter(Boolean).join(', '); }, 'clipboard-list', '#F2B740', () => has('new', 'cyc', 'end')],
  left: ['Sessions running out', (l) => { const n = l.filter((x) => x.m.left <= 2).length, e = l.length - n; return [n ? n + (n === 1 ? ' has' : ' have') + ' 2 sessions or fewer' : '', e ? plural(e, 'package') + (e === 1 ? ' ends' : ' end') + ' this week' : ''].filter(Boolean).join(', '); }, 'calendar-clock', '#FF8A3D', () => has('left')],
  away: ['Not seen for a while', () => 'No workout for 6 days or more', 'activity', '#FF8A80', () => has('away')],
  up: ['Ready for more weight', () => 'Did every rep in 6 exercises or more', 'trending-up', '#4AD991', () => S.m.filter((m) => !m.on && m.sent && plans(m)).map((m) => { const n = m.wk.days.reduce((a, d) => a + ready(m, d).length, 0); return n >= 6 ? { m, s: plural(n, 'exercise') + ' ready', sc: '#4AD991', a: act('open', m.id, 'wk') } : null; }).filter(Boolean)],
  food: ['Few meals logged', () => 'Logged less than half of their meals', 'utensils', '#A78BFA', () => has('food')]
};
const pRow = (x) => row({ a: x.a, pre: av(x.m, 42), t: esc(x.m.n), s: x.s, sc: x.sc });
const names = (l) => l.slice(0, 3).map((x) => esc(first(x.m))).join(', ') + (l.length > 3 ? ' +' + (l.length - 3) : '');
const pplCards = () => { const h = ['td', 'tm'].map((k, o) => { const l = PPL[k][4](); if (!l.length) return ''; const t = sessOn(o).filter((x) => !OFFD(x) && x.st !== 'wait'), hr1 = t.map((x) => x.h), here = l.filter((x) => t.some((y) => y.m === x.m.id && y.st === 'done')).length;
  return `<button class="card dayc ${k}"${act('people', k)}><span class="cap">${PPL[k][0]}</span><span class="ln base"><b>${l.length}</b><span class="mu">${l.length === 1 ? 'member' : 'members'}</span></span><span class="avs">${l.slice(0, 4).map((x) => av(x.m, 32)).join('')}${l.length > 4 ? `<span class="av mo" style="--s:32px">+${l.length - 4}</span>` : ''}</span><small>${here ? here + ' came, ' + (l.length - here) + ' to come' : 'First at ' + hs(Math.min(...hr1))}</small></button>`; }).filter(Boolean); return `<div class="${h.length > 1 ? 'two' : ''}">${h.join('')}</div>`; };
const pplList = () => `<div class="list foll">${['plan', 'left', 'away', 'up', 'food'].map((k) => { const p = PPL[k], l = p[4](); return l.length ? row({ a: act('people', k), pre: icb(p[2], p[3]), t: p[0], s: p[1](l), r: `<b class="ct" style="--c:${p[3]}">${l.length}</b>` }) : ''; }).join('')}</div>`;
const allRow = () => `<div class="list">${row({ a: act('all'), pre: icb('users', '#A89F8C'), t: 'All members', s: S.m.filter((m) => !m.on).length + ' private · ' + S.m.filter((m) => m.on).length + ' online', r: `<b class="ct">${S.m.length}</b>` })}</div>`;
const memL = (f) => { const q = S.q.trim().toLowerCase(); return S.m.filter((m) => F[f](m) && (!q || (m.n + ' ' + m.goal + ' ' + m.tel).toLowerCase().indexOf(q) > -1)).sort((a, b) => (needs(b).length ? 1 : 0) - (needs(a).length ? 1 : 0) || a.n.localeCompare(b.n)); };
const memRes = (f) => { const l = memL(f); return l.length ? `<div class="list">${l.map(mCard).join('')}</div>` : '<p class="none">No members here.</p>'; };
V.mem = () => `<header class="hd"><h1>Members</h1><span class="gr"></span><button class="rnd gd" aria-label="Add member"${act('sheet', 'addM')}>${ic('user-plus', 20)}</button></header>${find('q-mem', 'Search name, goal or phone', S.q, 'q')}${S.q.trim() ? memRes('All') : pplCards() + pplList() + allRow()}`;
V.people = (t) => { const p = PPL[t.id], l = p[4](); return `${back('Members')}<header class="hd"><span class="gr"><h1>${p[0]}</h1><small>${plural(l.length, 'member')}${p[1] ? ' · ' + p[1](l) : ''}</small></span></header>${l.length ? `<div class="list">${l.map(pRow).join('')}</div>` : '<p class="none">Nobody here now.</p>'}`; };
V.all = () => `${back('Members')}<header class="hd"><h1>All members</h1></header>${find('q-mem', 'Search name, goal or phone', S.q, 'q')}
  <div class="chips scr">${FLT.map((f) => `<button class="chip${S.flt === f ? ' on' : ''}" aria-pressed="${S.flt === f}"${act('flt', f)}>${f} <small>${S.m.filter(F[f]).length}</small></button>`).join('')}</div>${memRes(S.flt)}`;

// One member
const tabsOf = (m) => TABS.filter((x) => !m.on || !(x[0] === 'wk' && m.on.k === 'diet') && !(x[0] === 'di' && m.on.k === 'wk'));
const TABS = [['ov', 'Overview'], ['wk', 'Workout'], ['di', 'Diet'], ['pr', 'Progress']];
V.member = (t) => {
  const m = M(t.id);
  return `${back('Members')}<div class="whb">${av(m, 60)}<span class="gr"><h1>${esc(m.n)}</h1><small>${m.on ? 'Online · ' + KIND[m.on.k].toLowerCase() : sub(m)}</small></span><button class="rnd" aria-label="Message ${esc(first(m))}"${act('chat', m.id)}>${ic('message-circle', 20)}${m.unread ? `<i>${m.unread}</i>` : ''}</button></div>
  <div class="seg" role="tablist" style="grid-template-columns:repeat(${tabsOf(m).length},1fr)">${tabsOf(m).map((x) => `<button role="tab" aria-selected="${t.t === x[0]}"${act('mt', x[0])}>${x[1]}</button>`).join('')}</div>${MT[t.t](m, t)}`;
};
const MT = {};
const alertsOf = (m) => (m.alert ? warn(m.alert) : '') + (m.avoid.length ? warn('Allergy: ' + allergy(m)) : '');
const allergy = (m) => m.avoid.filter((k) => k !== 'pb').map((k) => I[k][0].replace('Mixed ', '')).join(', ');
MT.ov = (m) => {
  const n = needs(m).filter((x) => x.k !== 'left'), nx = nextOf(m), lx = lastX(m);
  const strip = [-6, -5, -4, -3, -2, -1, 0].map((o) => { const p = dayOn(m, o) > -1 && !m.fresh && !(m.newb && o < 0); const ok = p && m.last != null && -o >= m.last; const c = ok ? 'ok' : p && o < 0 ? 'miss' : p ? 'due' : ''; return `<span class="wd ${c}"><small>${WD3[((WDAY + o) % 7 + 7) % 7]}</small><i>${ok ? ic('check', 15) : p && o < 0 ? ic('x', 14) : p ? ic('dumbbell', 14) : ''}</i><em>${ok ? 'Done' : p && o < 0 ? 'Missed' : p ? 'Today' : 'Rest'}</em></span>`; }).join('');
  if (m.on) { const o = m.on, due = o.d <= 3, end = fWDM(dAdd(NOW0, Math.max(0, o.d)));
    return `${alertsOf(m)}<section class="card onc"><div class="ln"><b>${m.sent ? 'Plan ' + o.n + ' of ' + o.all : 'New subscription'}</b><span class="mu">${nx ? 'Meeting ' + day(nx.o) + ', ' + hr(nx.h) : due ? 'No meeting booked' : 'Ends ' + end}</span></div>${m.sent ? `<div class="ln base"><span><b class="xl cy">${o.d}</b> <span class="mu">of ${CYC} days left</span></span></div><div class="bar" style="--c:#22D3EE"><i style="width:${(CYC - o.d) / CYC * 100}%"></i></div>` : `<small>Meet ${esc(first(m))} at the gym, then set the first plan.</small>`}<div class="bts">${due ? btn('', nx ? 'Move Meeting' : 'Book Meeting', nx ? 'move' : 'bookM', nx || m.id) : ''}${m.sent ? (o.n >= o.all && due ? btn('cyb', 'Renew 3 Months', 'onRenew') : due ? btn('cyb', 'Set Plan ' + (o.n + 1), 'review', m.id) : btn('', 'See Progress', 'mt', 'pr')) : btn('cyb', 'Set the First Plan', 'mt', o.k === 'diet' ? 'di' : 'wk')}</div></section>
    <p class="hint">A new plan every ${CYC} days, no daily follow-up.</p><div class="list">${row({ a: act('sheet', 'info'), pre: icb('user', '#E8C27A'), t: 'Details and health', s: m.age + ' years · ' + m.cm + ' cm · ' + m.w + ' kg' })}${row({ a: act('sheet', 'hist'), pre: icb('clock', '#A89F8C'), t: 'Plan history', s: m.hist.length ? 'Last change today' : m.sent ? 'Current plan since ' + fDM(dAdd(NOW0, o.d - CYC)) : 'No plan yet' })}</div>${notesOf(m)}`; }
  return `${alertsOf(m)}${n.length ? `<div class="list">${n.map((x) => row({ a: x.a, pre: icb(x.i, x.c), t: x.t })).join('')}</div>` : ''}
  <section class="card"><div class="ln"><b>Sessions</b><span class="mu">${nx ? 'Next ' + day(nx.o) + ', ' + hr(nx.h) : 'None booked'}</span></div><div class="ln base"><span class="lft"><b class="xl g">${m.left}</b><span class="mu">of ${m.total} left<br>Ends ${day(m.ends)}</span></span>${btn('sm', m.pk ? 'Change' : 'Renew Package', 'sheet', 'pack')}</div>${m.pk ? `<div class="nxpk">${ic('check', 16)}Next package: ${m.pk.n} sessions, ${m.pk.l}</div>` : ''}<div class="pips${m.total > 30 ? ' thn' : ''}">${Array.from({ length: m.total }, (_, i) => `<i class="${i < m.total - m.left ? 'u' : ''}"></i>`).join('')}</div>
  <div class="bts">${btn('', 'Book Session', 'bookM', m.id)}${nx && nx.o === 0 ? btn('pri', 'Check In', 'here', nx) : ''}</div></section>
  ${plans(m) ? `<section class="card"><div class="ln"><b>Last 7 days</b><span class="mu">${m.diet.on ? 'Meals this week ' + m.meals + '%' : 'Workout only'}</span></div><div class="wds">${strip}</div></section>` : ''}
  <div class="list">${lx ? row({ a: act('res', lx), pre: icb('dumbbell', '#F0392B'), t: 'Last workout', s: day(lx.o) + ' · ' + resT(lx) }) : ''}${row({ a: act('review', m.id), pre: icb('scale', '#F472B6'), t: m.id === 'm1' ? 'Diet review' : 'Review', s: m.rev > 0 ? 'Next in ' + plural(m.rev, 'day') : m.rev ? 'Late' : 'Due today' })}${row({ a: act('sheet', 'info'), pre: icb('user', '#E8C27A'), t: 'Details and health', s: m.age + ' years · ' + m.cm + ' cm · ' + m.w + ' kg' })}${row({ a: act('sheet', 'hist'), pre: icb('clock', '#A89F8C'), t: 'Plan history', s: m.hist.length ? 'Last change today' : m.sent ? 'Current plan since ' + fDM(m.newb ? NOW0 : dAdd(NOW0, -(m.wk.week - 1) * 7 - PT_CAL.TODAY)) : 'No plan yet' })}</div>
  ${notesOf(m)}`;
};
const notesOf = (m) => `${eye('Private notes', '<span class="mu">Only you see these</span>')}<section class="card">${m.notes.map((x, i) => `<div class="note"><span dir="auto">${esc(x[0])}</span><small>${day(x[1])}</small><button aria-label="Delete note"${act('noteDel', i)}>${ic('x', 16)}</button></div>`).join('')}<label class="add"><input id="note" dir="auto" placeholder="Add a note" value="${esc(S.note || '')}"${typ('noteT')} data-enter="noteAdd"><button aria-label="Save note"${act('noteAdd')}>${ic('plus', 20)}</button></label></section>`;

const cycP = (m) => `<span class="pill">${ic('calendar-days', 16, '#22D3EE')}${!m.sent ? CYC + '-day plan' : m.on.d <= 3 ? 'Next plan, ' + CYC + ' days' : 'Day ' + dayN(m) + ' of ' + CYC}</span>`;
// Workout plan editor: members and library templates share it
MT.wk = (m, t) => {
  const isT = !m.id.indexOf('w'); const w = m.wk; if (!w.days.length) return `<div class="empty">${icb('dumbbell', '#F0392B')}<b>No workout plan yet</b><small>Start from one of your plans, then change what you like.</small>${btn('pri a-wo', 'Use a Saved Plan', 'sheet', 'useW')}${btn('', 'Build From Scratch', 'dayAdd')}</div>`;
  const i = Math.min(t.d || 0, w.days.length - 1), d = w.days[i], up = isT ? [] : ready(m, d);
  return `<div class="a-wo ed">${isT ? '' : alertsOf(m)}<div class="ln tool">${m.on ? cycP(m) : `<button class="pill"${act('sheet', 'weeks', 'wk')}>${ic('calendar-days', 16)}${isT ? w.weeks + ' weeks' : 'Week ' + w.week + ' of ' + w.weeks}</button>`}<button class="pill"${act('sheet', isT ? 'moreT' : 'moreW')}>${ic('ellipsis', 18)}More</button></div>
  ${isT || m.on || !m.sent ? '' : `<div class="list">${row({ a: act('sheet', 'today'), pre: icb('dumbbell', '#F0392B'), t: 'Today: ' + esc(nowDay(m).n), s: tdw(m) ? 'Just for today' : 'From the plan', r: '<span class="lnk">Change</span>', end: ' ' })}</div>`}
  <div class="days scr">${w.days.map((x, k) => `<button class="${k === i ? 'on' : ''}" aria-pressed="${k === i}"${act('dayTab', k)}><b>${esc(x.n)}</b><small>${plural(x.ex.length, 'exercise')}</small></button>`).join('')}<button class="plus" aria-label="Add workout"${act('dayAdd')}>${ic('plus', 20)}</button></div>
  <section class="card pad0">${isT ? '' : `<div class="wdt"><span class="mu">Train on</span><div>${SAT7.map((k) => { const o = w.days.findIndex((x) => x.wd.indexOf(k) > -1); return `<button class="${o === i ? 'on' : o > -1 ? 'oth' : ''}" aria-pressed="${o === i}" aria-label="${WDFULL[k]}"${act('wd', k)}>${WD3[k].slice(0, 2)}</button>`; }).join('')}</div></div>`}
  ${up.length ? `<div class="up">${ic('trending-up', 20)}<span class="gr"><b>${plural(up.length, 'exercise')} ready for more weight</b><small>Top reps on every set last time</small></span>${btn('sm', 'Raise', 'raise')}</div>` : ''}
  ${d.ex.map((e, k) => (t.o ? `<div class="row">${pic(CX[e.x], 44)}<span class="gr"><b>${exName(e)}</b></span><button class="mv" aria-label="Move ${exName(e)} up"${k ? act('mv', k, -1) : ' disabled'}>${ic('arrow-up', 18)}</button><button class="mv" aria-label="Move ${exName(e)} down"${k < d.ex.length - 1 ? act('mv', k, 1) : ' disabled'}>${ic('arrow-down', 18)}</button></div>`
    : row({ a: act('sheet', 'ex', e.u), pre: pic(CX[e.x], 52), t: exName(e), s: e.s + ' × ' + e.r + ' · ' + kgT(e) + (e.note ? ' · note' : ''), r: up.indexOf(e) > -1 ? ic('trending-up', 18, '#4AD991') : '' }))).join('')}
  <div class="bts pad">${t.o ? btn('pri', 'Done', 'ord') : btn('txt', ic('plus', 18) + 'Add Exercise', 'sheet', 'lib', 0) + (d.ex.length > 1 ? btn('txt q', ic('list-ordered', 18) + 'Edit Order', 'ord') : '')}</div></section>
  <button class="lnk mid"${act('sheet', 'dayEd')}>Rename or Remove ${esc(d.n)}</button></div>`;
};

// Diet plan editor
const mac = (l) => [0, 1, 2].map((i) => Math.round(l.reduce((a, g) => a + macOf(g[0], g[1], i), 0)));
const MC = [['Protein', '#4AD991'], ['Carbs', '#E8C27A'], ['Fat', '#FFC94A']];
MT.di = (m, t) => {
  const isT = !m.id.indexOf('d'); const D = m.diet;
  if (!D.on) return `<div class="empty">${icb('utensils', '#2EC27E')}<b>${m.on ? 'No diet plan yet' : 'Workout only'}</b><small>${m.on ? 'Start from a saved diet, then change what you like.' : esc(first(m)) + ' logs food on their own. Add a diet plan at any time.'}</small>${btn('pri a-diet', 'Use a Saved Diet', 'sheet', 'useD')}${D.menus.length ? btn('', 'Turn the Last Plan Back On', 'dietOn') : ''}</div>`;
  const i = Math.min(t.mn || 0, D.menus.length - 1), mn = D.menus[i]; const all = SLOT_K.reduce((a, s) => a.concat(mn[s] ? mn[s].ings : []), []); const k = ingK(all), mc = mac(all), off = k - D.target; const near = Math.abs(off) <= 40;
  const bad = m.avoid ? all.filter((g) => m.avoid.indexOf(g[0]) > -1) : [];
  return `<div class="a-diet ed">${!isT && m.avoid.length ? warn('Allergy: ' + allergy(m)) : ''}<div class="ln tool">${m.on ? cycP(m) : `<button class="pill"${act('sheet', 'weeks', 'diet')}>${ic('calendar-days', 16)}${isT ? D.weeks + ' weeks' : 'Week ' + D.week + ' of ' + D.weeks}</button>`}<button class="pill"${act('sheet', isT ? 'moreT' : 'moreD')}>${ic('ellipsis', 18)}More</button></div>
  <section class="card kc"><div class="ln"><b>Daily calories</b><span class="mu">All amounts follow</span></div><div class="kst"><button aria-label="50 kcal less"${act('kcal', -50)}>${ic('minus', 22)}</button><span><b>${num(D.target)}</b> kcal</span><button aria-label="50 kcal more"${act('kcal', 50)}>${ic('plus', 22)}</button></div>
  <div class="mcs">${MC.map((c, q) => `<div style="--c:${c[1]}"><small>${c[0]}</small><b>${mc[q]} g</b><i><em style="width:${Math.min(100, mc[q] * (q === 2 ? 9 : 4) / (k || 1) * 100)}%"></em></i></div>`).join('')}</div>${isT ? '' : `<small class="mu ctr">${(mc[0] / m.w).toFixed(1)} g protein per kg of body weight</small>`}</section>
  <div class="days scr">${D.menus.map((x, q) => `<button class="${q === i ? 'on' : ''}" aria-pressed="${q === i}"${act('mnTab', q)}><b>Menu ${'ABCDE'[q]}</b><small>${num(menuK(x))} kcal</small></button>`).join('')}${D.menus.length < 5 ? `<button class="plus" aria-label="Add menu"${act('mnAdd')}>${ic('plus', 20)}</button>` : ''}</div>
  ${near ? '' : `<div class="up ${off > 0 ? 'over' : ''}">${ic('scale', 20)}<span class="gr"><b>${num(Math.abs(off))} kcal ${off > 0 ? 'over' : 'under'} the target</b></span>${btn('sm', 'Match', 'match')}</div>`}
  ${bad.length ? warn(I[bad[0][0]][0] + ' is in this menu') : ''}
  ${SLOT_K.map((s) => { const x = mn[s]; if (!x) return ''; const op = t.op === s; return `<section class="card meal${op ? ' op' : ''}"><button class="hdrow"${act('slot', s)} aria-expanded="${op}"><span class="gr"><span class="cap ac">${SLOT_N[s]}</span><b>${esc(x.n)}</b><small>${num(ingK(x.ings))} kcal${op ? '' : ' · ' + plural(x.ings.length, 'food')}</small></span>${op ? '' : `<span class="stk">${x.ings.filter((g) => I[g[0]][9]).slice(0, 3).map((g) => foodPic(g[0], 32)).join('')}</span>`}${ic('chevron-down', 18, 'var(--mu)')}</button>
    ${op ? x.ings.map((g, q) => `<div class="ing">${foodPic(g[0], 44)}<span class="gr"><b>${I[g[0]][0]}</b><small class="ar" lang="ar" dir="rtl">${I[g[0]][1]}</small></span><span class="q"><button aria-label="Less ${I[g[0]][0]}"${act('ing', s, q, -1)}>${ic('minus', 16)}</button><span><b>${fmtQty(g[0], g[1])}</b><small>${kcalOf(g[0], g[1])} kcal</small></span><button aria-label="More ${I[g[0]][0]}"${act('ing', s, q, 1)}>${ic('plus', 16)}</button></span><button class="mv" aria-label="Alternatives for ${I[g[0]][0]}"${act('sheet', 'alt', s, q)}>${ic('ellipsis', 18)}</button></div>`).join('') + `<div class="bts">${btn('txt', ic('plus', 18) + 'Add Food', 'sheet', 'food', s, -1)}${btn('txt q', 'Change Meal', 'sheet', 'dish', s)}</div>` : ''}</section>`; }).join('')}
  ${SLOT_K.some((s) => !mn[s]) ? `<div class="chips">${SLOT_K.filter((s) => !mn[s]).map((s) => `<button class="chip"${act('sheet', 'dish', s)}>+ ${SLOT_N[s]}</button>`).join('')}</div>` : ''}
  <p class="hint">${D.menus.length > 1 ? 'Menus take turns through the week.' : 'The same menu every day.'}</p></div>`;
};

// Progress
function line(id, v, lb, c, u) {
  const wd = DK && DK.wide(), R = wd ? (id === 'w' && window.innerWidth < 1240 ? 490 : 690) : 310, Q = R - 34, H = wd ? 176 : 112; // right edge, plot width, plot bottom
  const lo = Math.min(...v), hi = Math.max(...v), pd = (hi - lo) * 0.18 || 1, a = lo - pd, b = hi + pd; const X = (i) => 34 + i * (Q / Math.max(1, v.length - 1)), Y = (n) => H - (n - a) / (b - a) * (H - 16); const p = v.map((n, i) => X(i).toFixed(1) + ',' + Y(n).toFixed(1)); const T = S.tip && S.tip[0] === id ? S.tip[1] : v.length - 1; const f = (n) => (Math.round(n * 10) / 10) + '';
  return `<svg class="ch" viewBox="0 0 ${R + 10} ${H + 24}" role="img" aria-label="${f(v[0])} to ${f(v[v.length - 1])} ${u}">${[hi, (hi + lo) / 2, lo].map((n) => `<path d="M34 ${Y(n)}H${R}" stroke="rgba(255,226,160,.1)"/><text x="28" y="${Y(n) + 4}" text-anchor="end">${f(n)}</text>`).join('')}<path d="M${p.join('L')}L${X(v.length - 1)},${H + 2}L34,${H + 2}Z" fill="${c}" opacity=".1"/><path d="M${p.join('L')}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M${X(T)} 12V${H + 2}" stroke="rgba(255,255,255,.18)"/><circle cx="${X(T)}" cy="${Y(v[T])}" r="5" fill="${c}" stroke="#14110B" stroke-width="2"/><text x="34" y="${H + 19}">${lb[0]}</text><text x="${R}" y="${H + 19}" text-anchor="end">${lb[lb.length - 1]}</text>${v.map((n, i) => `<rect x="${X(i) - Q / 2 / Math.max(1, v.length - 1)}" y="0" width="${Q / Math.max(1, v.length - 1)}" height="${H + 8}" fill="transparent"${act('tip', id, i)} data-hov="1"/>`).join('')}</svg><p class="tipl"><b>${f(v[T])} ${u}</b> ${lb[T]}</p>`;
}
const series = (m) => { const n = Math.max(2, Math.min(9, m.wk.week + 1)); const v = Array.from({ length: n }, (_, i) => { const f = i / (n - 1); return i === n - 1 ? m.w : +(m.w0 + (m.w - m.w0) * f + Math.sin(i * 2.1 + +m.id.slice(1)) * 0.25 * (i ? 1 : 0)).toFixed(1); }); return { v, l: v.map((_, i) => (i === n - 1 ? 'Now' : m.newb ? 'Start' : fDM(dAdd(NOW0, (i - m.wk.week + 1) * 7 - PT_CAL.TODAY)))) }; };
MT.pr = (m) => {
  if (m.fresh) return `<div class="empty">${icb('trending-up', '#F472B6')}<b>Progress starts with the first workout</b><small>Add a starting weight or InBody reading now.</small>${btn('pri', 'Add Measurement', 'sheet', 'meas')}</div>`;
  const s = series(m), d = m.w - m.w0, good = Math.sign(d) === Math.sign(m.wg - m.w0), pc = Math.max(0, Math.min(100, Math.round((m.w - m.w0) / (m.wg - m.w0) * 100))); const fat = +(30 - (m.cm - 150) / 4 + (+m.id.slice(1) % 3)).toFixed(1), mus = +(m.w * (1 - fat / 100) * 0.56).toFixed(1);
  const lifts = []; m.wk.days.forEach((x) => x.ex.forEach((e) => { if (e.kg >= 10 && lifts.length < 5 && !lifts.some((q) => q.x === e.x)) lifts.push(e); }));
  return `<section class="card"><div class="ln"><b>Weight</b><span class="mu">${m.wg ? `Goal ${m.wg} kg` : esc(m.goal)}</span></div><div class="ln base"><span><b class="xl">${m.w}</b> <span class="mu">kg</span></span><span style="color:${good || m.newb ? '#4AD991' : '#FFC94A'}">${m.newb && !d ? 'First weigh-in' : (d > 0 ? '+' : '−') + Math.abs(d).toFixed(1) + ' kg since start'}</span></div>${line('w', s.v, s.l, '#F472B6', 'kg')}${m.newb ? '' : `<div class="bar thin" style="--c:#F472B6"><i style="width:${pc}%"></i></div><small class="mu">${pc}% of the way to the goal</small>`}</section>
  <div class="tri">${[['Workouts done', !plans(m) ? '–' : (m.newb && m.last == null ? 0 : m.id === 'm1' ? 100 : m.last >= 6 ? 58 : 91 - +m.id.slice(1) % 7) + '%'], ['Meals logged', m.diet.on ? m.meals + '%' : '–'], m.on ? ['Plan', m.on.n + ' of ' + m.on.all] : ['Plan week', m.wk.week + ' of ' + m.wk.weeks]].map((x) => `<div class="card tight"><b class="n">${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div>
  ${!lifts.length || m.newb ? '' : eye('Lifts', '<span class="mu">Start → now</span>') + `<div class="list">${lifts.map((e) => { const st = CX[e.x].st, a = Math.max(st, Math.round(e.kg * (1 - Math.min(0.28, m.wk.week * 0.03)) / st) * st), df = e.kg - a; return `<div class="row">${pic(CX[e.x], 44)}<span class="gr"><b>${exName(e)}</b><small>${a} → ${e.kg} kg</small></span><span class="r" style="color:${df > 0 ? '#4AD991' : 'var(--mu)'}">${df > 0 ? '+' + +df.toFixed(2) + ' kg' : 'Same'}</span></div>`; }).join('')}</div>`}
  ${eye('InBody', `<button class="lnk"${act('sheet', 'meas')}>Add Measurement</button>`)}<div class="tri">${[['Muscle', m.newb && !m.ib ? '–' : (m.ib ? m.ib.mus : mus) + ' kg'], ['Body fat', m.newb && !m.ib ? '–' : (m.ib ? m.ib.fat : fat) + '%'], ['Taken', m.ib ? 'Today' : m.newb ? 'Not yet' : fDM(dAdd(NOW0, -14))]].map((x) => `<div class="card tight"><b class="n">${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div>
  ${m.revs.length ? eye('Reviews') + `<section class="card">${m.revs.map((r) => `<div class="note"><span dir="auto">${esc(r[2])}</span><small>${day(r[0])} · ${r[1]} kg</small></div>`).join('')}</section>` : ''}`;
};

// Schedule: Training now with its check-ins first, then who is coming; who already left is one line that opens
const ciRow = (x) => { const m = M(x.m), ok = x.st === 'done'; return `<div class="sr"><button class="whb"${ok && !m.on ? act('res', x) : act('ses', x)}>${av(m, 44)}<span class="gr"><b>${esc(m.n)}</b><small>${hs(x.h)} · ${m.on ? 'Online Plan meeting' : ok ? resT(x) : planT(x)}</small></span></button>${ok ? `<span class="hr1">${ic('check', 16)}${m.on ? 'Done' : 'Here'}</span>` : m.on ? btn('sm', 'Open', 'ses', x) : `${late(x) ? `<button class="notin" aria-label="${esc(first(m))} isn’t here"${act('sheet', 'out', x)}>${ic('calendar-x', 20)}</button>` : ''}<button class="cin"${act('here', x)}>Check In</button>`}${m.alert && !ok ? `<small class="al">${esc(m.alert)}</small>` : ''}</div>`; };
const nowCard = () => { const D = H.now(), l = D.on, w = l.filter((x) => x.st === 'next').length, p = D.past.reduce((a, g) => a.concat(g.l), []); return (p.length ? `<section class="snow late"><div class="ln"><b>Not checked in</b><span class="mu">Started over an hour ago</span></div><div class="srs">${p.map(ciRow).join('')}</div></section>` : '') + (l.length ? `<section class="snow"><div class="ln"><b><i></i>Training now</b><span class="${w ? 'g' : 'mu'}">${w ? w + ' to check in' : 'All checked in'}</span></div><div class="srs">${l.map(ciRow).join('')}</div></section>` : ''); };
const lRow = (x) => { const m = M(x.m), c = { done: ['', ''], noshow: ['Didn’t show up', '#FF8A80'], cxl: ['Cancelled', '#A89F8C'], wait: ['', ''] }[x.st]; return `<button class="lr"${openS(x)}><b class="lt">${hs(x.h)}</b>${av(m, 38)}<span class="gr"><b>${esc(m.n)}</b><small${c && c[1] ? ` style="color:${c[1]}"` : ''}>${c && c[0] || (m.on ? 'Online Plan meeting' : x.st === 'done' ? planT(x) + ' · ' + resT(x) : planT(x) + (x.o ? '' : ' · ' + plural(m.left, 'session') + ' left'))}</small></span>${ic('chevron-right', 18, 'var(--mu)')}</button>`; };
const cRow = (c, o) => `<button class="lr"${act('cls', c, o)}><b class="lt">${hs(c.h)}</b><span class="av" style="--c:#A78BFA;--s:38px">${ic('users-round', 18)}</span><span class="gr"><b>${c.n} class</b><small>${c.in} of ${c.all} booked</small></span>${ic('chevron-right', 18, 'var(--mu)')}</button>`;
V.cal = () => {
  const o = S.day, l = sessOn(o), f = freeOn(o), a = hoursOn(o), nc = o ? '' : nowCard(), wt = l.filter((x) => x.st === 'wait'), up = l.filter((x) => x.st !== 'wait' && (o || (x.h > NOWH && x.st !== 'done'))), on = o ? [] : H.now().on.map((x) => x.id);
  const done = o ? [] : l.filter((x) => (x.st === 'done' || OFFD(x)) && x.h <= NOWH && on.indexOf(x.id) < 0), up2 = up.map((x) => [x.h, lRow(x)]).concat(teach(o).filter((c) => o || c.h > NOWH).map((c) => [c.h, cRow(c, o)])).sort((p, q) => p[0] - q[0]), op = S.sdn == null ? !nc && !up2.length : S.sdn, d0 = done.filter((x) => x.st === 'done').length;
  return `<header class="hd"><span class="gr"><h1>Schedule</h1></span><button class="rnd gd" aria-label="Book a session"${act('bookM', '')}>${ic('calendar-plus', 20)}</button></header>
  <div class="cal scr">${Array.from({ length: 14 }, (_, k) => { const d = dAdd(NOW0, k), n = sessOn(k).length; return `<button class="${k === o ? 'on' : ''}" aria-pressed="${k === o}"${act('day', k)}><small>${WD3[d.getDay()]}</small><b>${d.getDate()}</b><i>${n || (hoursOn(k) ? '·' : 'Off')}</i></button>`; }).join('')}</div>
  <div class="shr">${ic('clock', 17, '#F2B740')}<span class="gr">${a ? hrsT(a) : 'Off'}${a ? `<small> · ${S.lim === 1 ? '1 at a time' : S.lim + ' start together'}</small>` : ''}</span><button class="lnk"${act('hdO', o)}>Change</button></div>
  ${done.length ? `<div class="sdone${op ? ' op' : ''}"><button aria-expanded="${!!op}"${act('doneT', !op)}>${ic('check', 17, '#4AD991')}<span class="gr">${d0 === done.length ? d0 + ' done earlier' : d0 ? d0 + ' done, ' + (done.length - d0) + ' didn’t come' : done.length + ' didn’t come'}</span>${op ? '' : `<span class="avs">${done.slice(0, 4).map((x) => av(M(x.m), 26)).join('')}</span>`}${ic('chevron-down', 18, 'var(--mu)')}</button>${op ? done.map(lRow).join('') : ''}</div>` : ''}
  ${nc}${wt.length ? `<section class="slat"><div class="ln"><b>Needs a new time</b><span class="mu">Outside your hours</span></div>${wt.map(lRow).join('')}</section>` : ''}
  ${up2.length ? `<section class="slat"><div class="ln"><b>${o ? day(o) : 'Coming up'}</b><span class="mu">${plural(up.filter((x) => !OFFD(x)).length, 'session')}</span></div>${up2.map((x) => x[1]).join('')}</section>` : done.length || nc || wt.length ? '' : `<p class="none">${a ? 'No sessions yet.' : 'Day off.'}</p>`}
  ${o ? '' : clsCard()}
  ${f.length ? `<div>${eye('Free times')}<div class="chips">${f.map((h) => `<button class="chip"${act('bookH', o, h)}>${hs(h)}</button>`).join('')}</div></div>` : ''}`;
};

// The gym's classes: today first, then the rest of the week, each with its time and who gives it
const clsRowG = (x, o) => { const past = !o && x.h + x.min / 60 <= NOWH, on = !o && !past && x.h <= NOWH; return `<button class="row gcl${past ? ' pst' : ''}"${act('cls', x, o)}><span class="tm1">${hs(x.h)}</span><i class="cb" style="background:${x.c}"></i><span class="gr"><b>${x.n}</b><small${x.me ? ' class="me"' : ''}>${x.me ? 'You give it' : 'Coach ' + x.by}${x.lad ? ' · ' + x.lad : ''}</small></span><span class="r">${past ? 'Finished' : on ? '<b class="on">On now</b>' : x.in >= x.all ? 'Full' : x.in + ' of ' + x.all}</span></button>`; };
const clsDay = (o) => { const l = clsOn(o), me = l.filter((x) => x.me).length; return `<div>${eye(day(o), `<span class="mu">${plural(l.length, 'class').replace('classs', 'classes')}${me ? ' · ' + me + ' yours' : ''}</span>`)}<div class="list">${l.map((x) => clsRowG(x, o)).join('')}</div></div>`; };
const myCls = () => [...new Set(CLS.reduce((a, d) => a.concat(d), []).filter((c) => c[7] === ME).map((c) => c[2]))].join(' and ') || 'Times and who gives each';
const clsCard = () => { const l = clsOn(0), nx = l.find((x) => x.h > NOWH), t = nx || clsOn(1)[0]; return `<button class="card clsc"${act('clss')}>${ic('classes', 22)}<span class="gr"><b>Gym classes</b><small>${nx ? 'Next' : 'Tomorrow'}: ${t.n}, ${hs(t.h)}, ${t.me ? 'with you' : 'Coach ' + t.by}</small></span><span class="n2"><b>${l.length}</b><small>today</small></span>${ic('chevron-right', 18)}</button>`; };
V.clss = () => `${back('Schedule')}<header class="hd"><h1>Gym classes</h1></header><div class="clsw">${[0, 1, 2, 3, 4, 5, 6].map(clsDay).join('')}</div>`;

// Plan library
const lit = (t) => `<img class="lit" src="./img/m-${(t.art || 'Push').toLowerCase()}.png" alt="">`; // today's muscles lit gold, the app's workout pictures
const tplCards = (k) => { const W = k === 'wk', L = W ? S.tw : S.td; return L.map((t) => (W ? `<button class="tpl"${act('tpl', 'wk', t.id)} >${lit(t)}<b>${esc(t.n)}</b><small>${t.s}</small><em>${plural(t.wk.days.length, 'workout')} · ${t.wk.weeks} weeks</em></button>` : `<button class="tpl dt"${act('tpl', 'diet', t.id)}><span class="gr"><b>${esc(t.n)}</b><small>${t.s}</small><em>${num(t.diet.target)} kcal · ${plural(t.diet.menus.length, 'menu')}</em></span><span class="stk">${['beef', 'gyog', 'salad'].map((k) => foodPic(k, 46)).join('')}</span></button>`)).join(''); };
V.lib = () => {
  return `<header class="hd"><h1>Plans</h1><span class="gr"></span><button class="rnd gd" aria-label="New plan"${act('newT')}>${ic('plus', 22)}</button></header><div class="seg two2">${[['wk', 'Workout'], ['diet', 'Diet']].map((x) => `<button aria-pressed="${S.pt === x[0]}" aria-selected="${S.pt === x[0]}"${act('pt', x[0])}>${x[1]}</button>`).join('')}</div>
  <div class="tpls">${tplCards(S.pt)}</div>`;
};
V.tpl = (t) => { const d = doc(); return `${back('Plans')}<div class="whb"><span class="gr"><h1>${esc(d.n)}</h1><small>${d.s}</small></span><button class="rnd" aria-label="Rename plan"${act('sheet', 'tname')}>${ic('pencil', 18)}</button></div>${btn('pri ' + (t.k === 'wk' ? 'a-wo' : 'a-diet'), 'Assign Plan', 'sheet', 'give')}${MT[t.k === 'wk' ? 'wk' : 'di'](d, t)}`; };

// Messages
V.inbox = () => { const l = S.m.filter((m) => m.msgs.length).sort((a, b) => b.unread - a.unread); return `${back('Back')}<header class="hd"><span class="gr"><h1>Messages</h1><small>${l.filter((m) => m.unread).length ? l.filter((m) => m.unread).length + ' waiting for you' : 'All answered'}</small></span><button class="rnd gd" aria-label="New message"${act('sheet', 'cast')}>${ic('pencil', 18)}</button></header><div class="list">${l.map((m) => { const x = m.msgs[m.msgs.length - 1]; return row({ a: act('chat', m.id), pre: av(m), t: esc(m.n), s: `<span dir="auto" class="cut">${x.me ? 'You: ' : ''}${esc(x.t)}</span>`, r: m.unread ? `<i class="dotn">${m.unread}</i>` : '', end: ' ' }); }).join('')}</div>`; };
V.chat = (t) => { const m = M(t.id); const nx = nextOf(m); const q = m.on ? ['Your next plan is ready to set. When can you come?'] : m.last != null && m.last >= 6 ? ['Haven’t seen you this week. All good?', 'Want a shorter plan this week?'] : ['Great work today', 'How do you feel after the session?']; if (nx) q.push('See you ' + day(nx.o).replace('Tod', 'tod').replace('Tom', 'tom') + ' at ' + hr(nx.h));
  return `<div class="chat"><header>${back('')}<button class="hdrow"${act('open', m.id, 'ov')}>${av(m, 40)}<span class="gr"><b>${esc(m.n)}</b><small>${m.goal}</small></span></button></header><div class="msgs mainscroll">${m.msgs.map((x) => `<p class="${x.me ? 'me' : ''}" dir="auto">${esc(x.t)}</p>`).join('') || '<p class="none">No messages yet.</p>'}</div><div class="chips scr">${q.map((x) => `<button class="chip"${act('msg', m.id, x)}>${x}</button>`).join('')}</div><label class="add"><input id="msg" dir="auto" placeholder="Message" autocomplete="off" value="${esc(S.msg || '')}"${typ('msgT')} data-enter="msgS"><button aria-label="Send"${act('msgS')}>${ic('send', 20)}</button></label></div>`; };

// Review: numbers, the member's answers and one decision on a single page
V.review = (t) => {
  const m = M(t.id), R = S.rv || {}, a = m.ans; const s = series(m);
  return `${back(esc(first(m)))}<div class="whb">${av(m, 52)}<span class="gr"><h1>${m.on ? 'Plan ' + m.on.n + ' review' : 'Review'}</h1><small>${esc(m.n)} · ${m.on ? 'day ' + dayN(m) + ' of ' + CYC : m.rev > 0 ? 'early, due in ' + plural(m.rev, 'day') : m.rev ? plural(-m.rev, 'day') + ' late' : 'due today'}</small></span></div>${alertsOf(m)}
  <div class="tri">${[['Weight', m.w + ' kg'], ['Since start', (m.w - m.w0 > 0 ? '+' : m.w - m.w0 < 0 ? '−' : '') + Math.abs(m.w - m.w0).toFixed(1) + ' kg'], ['Meals logged', m.diet.on ? m.meals + '%' : '–']].map((x) => `<div class="card tight"><b class="n">${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div>
  <section class="card"><b>Weight</b>${line('r', s.v, s.l, '#F472B6', 'kg')}</section>
  ${m.on ? '' : a ? `<section class="card"><b>From ${esc(first(m))}</b><div class="tri in">${[['Sleep', a.slept + ' h'], ['Energy', a.energy], ['Hunger', a.hunger]].map((x) => `<div><b>${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div><p class="quo" dir="auto">${esc(a.note)}</p></section>` : `<div class="ln card">${icb('clock', '#A89F8C')}<span class="gr"><b>No answers yet</b><small>Sleep, energy, hunger and a note</small></span>${btn('sm', 'Ask', 'ask', m.id)}</div>`}
  ${m.diet.on ? `<section class="card a-diet kc"><div class="ln"><b>Daily calories</b><span class="mu">Now ${num(m.diet.target)}</span></div><div class="kst"><button aria-label="50 kcal less"${act('rvK', -50)}>${ic('minus', 22)}</button><span><b>${num(m.diet.target + (R.k || 0))}</b> kcal</span><button aria-label="50 kcal more"${act('rvK', 50)}>${ic('plus', 22)}</button></div></section>` : ''}
  ${m.on ? '' : `<section class="card"><b>Next review</b>${chips([[7, '7 days'], [15, '15 days'], [30, '30 days']], R.d || 15, 'rvD')}</section>`}
  <section class="card"><b>Note to ${esc(first(m))}</b><textarea id="rvn" dir="auto" rows="3" placeholder="What went well, what changes"${typ('rvT')}>${esc(R.t || '')}</textarea><div class="chips scr">${['Great progress, keep going.', 'More water, please.', 'Aim for 7 hours of sleep.', 'Walk 8,000 steps a day.'].map((x) => `<button class="chip"${act('rvQ', x)}>${x}</button>`).join('')}</div></section>
  ${m.on ? (m.on.k !== 'diet' ? btn('', 'Change the Workouts', 'open', m.id, 'wk') : '') + (m.diet.on ? btn('', 'Change the Meals', 'open', m.id, 'di') : '') + btn('pri cyb', 'Send Plan ' + (m.on.n + 1), 'rvS', m.id) : btn('pri', 'Send Review', 'rvS', m.id)}`;
};

// Profile
V.prof = () => {
  const wk = S.m.reduce((a, m) => a + m.total - m.left, 0);
  return `<header class="hd"><h1>Profile</h1></header><section class="card goldc"><span class="av" style="--c:#F2B740;--s:60px${TRAINER_PIC ? ';background:' + TR_BG : ''}">${TR_INI}</span><span class="gr"><b class="big">${TRAINER}</b><small>Fitness Manager</small></span></section>
  <div class="tri">${[['Members', S.m.length], ['Sessions given', wk], ['Reviews sent', S.m.reduce((a, m) => a + m.revs.length, 0)]].map((x) => `<div class="card tight"><b class="n">${x[1]}</b><small>${x[0]}</small></div>`).join('')}</div>
  ${eye('What I offer')}<div class="list">${[['pt', 'Private training', 'Packages of ' + PACKS.map((p) => p[0]).join(', ') + ' sessions', 'dumbbell', '#F0392B'], ['onl', 'Online Plan', 'New plan every 45 days, no sessions', 'calendar-clock', '#22D3EE'], ['diet', 'Diet plan', 'Set and followed by you', 'utensils', '#2EC27E'], ['wo', 'Workout plan only', 'The member logs food alone', 'clipboard-list', '#F2B740'], ['inb', 'InBody reading', 'Optional, with each review', 'scale', '#F472B6']].map((x) => `<div class="row">${icb(x[3], x[4])}<span class="gr"><b>${x[1]}</b><small>${x[2]}</small></span>${sw(S.svc[x[0]], x[1], 'tog', 'svc', x[0])}</div>`).join('')}${row({ a: act('tab', 'cal'), pre: icb('classes', '#A78BFA'), t: 'Classes', s: myCls() })}</div>
  ${eye('Usual week')}<div class="list">${SAT7.map((d) => { const a = S.avail[d]; return `<div class="row slim"><button class="hrs gr"${a ? act('sheet', 'hours', d) : ' disabled'}><b>${WDFULL[d]}</b><small>${a ? hr(a[0]) + ' – ' + hr(a[1]) : 'Day off'}</small></button>${sw(a, WDFULL[d], 'avail', d)}</div>`; }).join('')}</div>
  <div class="stps">${step(MAXS, S.lim, 'lim', 1)}</div>${limH(S.lim, 19)}
  ${eye('Notifications')}<div class="list">${[['msg', 'New messages'], ['rev', 'Reviews due'], ['miss', 'Missed workouts']].map((x) => `<div class="row slim"><span class="gr"><b>${x[1]}</b></span>${sw(S.noti[x[0]], x[1], 'tog', 'noti', x[0])}</div>`).join('')}</div>
  <div class="list">${row({ a: act('out'), pre: icb('log-out', '#F87171'), t: '<span style="color:#F87171">Sign Out</span>', end: ' ' })}</div><p class="hint">Exercise drawings: Everkinetic, CC BY-SA 4.0</p>`;
};

// One workout as the member logged it
V.res = (t) => {
  const x = t.x, m = M(x.m), L = logOf(x), d = dayOf(x), live = L && L.live && !x.o, hv = heavier(x), w = L ? L.n : d ? d.n : 'First session'; const set = (e) => { const k = e.s.filter((q) => q[2]); return !k.length ? (live ? 'Not yet' : 'Not logged') : !k.some((q) => q[0]) ? k.map((q) => q[1]).join(', ') + ' reps' : k.every((q) => q[0] === k[0][0]) ? k[0][0] + ' kg × ' + k.map((q) => q[1]).join(', ') : k.map((q) => q[0] + ' × ' + q[1]).join(', '); };
  return `${back('Back')}<div class="whb">${av(m, 52)}<span class="gr"><h1>${esc(m.n)}</h1><small>${esc(w)} · ${day(x.o)}${x.h ? ', ' + hr(x.h) : ''}</small></span>${live ? '<i class="tg">Training</i>' : ''}</div>
  ${L ? `<div class="tri">${[['Sets', L.ok + ' of ' + L.all], ['Lifted', num(L.kg) + ' kg'], ['Sessions left', m.on ? '–' : m.left]].map((q) => `<div class="card tight"><b class="n">${q[1]}</b><small>${q[0]}</small></div>`).join('')}</div>
  ${hv.length ? `<section class="card"><div class="hdrow">${icb('trending-up', '#4AD991')}<span class="gr"><b>Heavier than the plan</b><small>${hv.map((q) => q[0] + ' ' + q[1] + ' kg').join(', ')}</small></span></div>${btn('', 'Use in the Plan', 'heavy', x)}</section>` : ''}
  <div class="list">${L.ex.map((e) => { const k = e.s.filter((q) => q[2]).length; return `<div class="row">${e.img ? `<img class="pic" src="${e.img}" alt="" width="48" height="48">` : icb('dumbbell', '#F0392B')}<span class="gr"><b>${e.n}</b><small>${set(e)}</small></span><span class="r">${k === e.s.length ? ic('check', 18, '#4AD991') : k ? k + ' of ' + e.s.length : ''}</span></div>`; }).join('')}</div>` : `<div class="empty">${icb('dumbbell', '#F0392B')}<b>Nothing logged yet</b><small>The sets show here as ${esc(first(m))} logs them.</small></div>`}
  ${btn('', 'Message ' + esc(first(m)), 'chat', m.id)}${!x.o && x.h && !m.on ? `<button class="lnk mid"${act('unHere', x)}>Undo Check-In</button>` : ''}`;
};

// ===== Bottom sheets =====
const X = {};
const hd = (t, s) => `<header><span class="gr"><h2>${t}</h2>${s ? `<small>${s}</small>` : ''}</span><button class="rnd" aria-label="Close"${act('close')}>${ic('x', 18)}</button></header>`;
const exBy = (u) => { let r; doc().wk.days.forEach((d) => d.ex.forEach((e) => { if (e.u === u) r = e; })); return r; };
X.ex = (u) => {
  const e = exBy(u), x = CX[e.x], c = cur(), m = c.v === 'member' ? doc() : null; const z = m && lastOf(m, e), lr = z ? lastReps(m, z) : null;
  return `<div class="exhd"><img src="./img/g-${x.img}.jpg" alt="">${hd(x.n, x.m)}</div>` + `${lr ? `<div class="ln box"><span class="mu">Last time</span><b>${z.kg ? z.kg + ' kg × ' : ''}${lr.join(', ')}</b></div>` : ''}
  <div class="stps">${step('Sets', e.s, 'exS', 1, u)}${step('Weight', kgT(e), 'exK', x.st, u)}</div><div class="fld"><span class="mu">Reps</span>${chips(REPS, e.r, 'exR', u)}</div><div class="fld"><span class="mu">Rest</span>${chips([[60, '1:00'], [90, '1:30'], [120, '2:00'], [180, '3:00']], e.rest, 'exT', u)}</div>
  <label class="fld"><span class="mu">Note to the member</span><input id="exn" dir="auto" placeholder="Slow on the way down" value="${esc(e.note)}"${typ('exN', u)}></label>
  <div class="bts">${btn('', ic('arrow-up-down', 16) + 'Swap', 'sheet', 'lib', u)}${btn('del', ic('trash-2', 16) + 'Remove', 'exDel', u)}</div>${btn('pri a-wo', 'Done', 'close')}`;
};
X.lib = (u) => {
  const e = u ? exBy(u) : null; const G = S.lg || (e ? CX[e.x].g : 'All'); const q = (S.lq || '').toLowerCase(); const have = doc().wk.days[Math.min(cur().d || 0, doc().wk.days.length - 1)].ex;
  const l = Object.keys(CX).filter((k) => (q ? (CX[k].n + ' ' + CX[k].m).toLowerCase().indexOf(q) > -1 : G === 'All' || CX[k].g === G) && !(e && have.some((z) => z.x === k))); if (e) l.sort((a, b) => (CX[b].m === CX[e.x].m) - (CX[a].m === CX[e.x].m));
  return hd(e ? 'Swap ' + CX[e.x].n : 'Add exercise', e ? 'Same muscle first' : '') + find('q-lib', 'Search exercise or muscle', S.lq || '', 'lq') + `<div class="chips scr">${['All', 'Chest', 'Back', 'Shoulders', 'Arms', 'Legs'].map((g) => `<button class="chip${G === g ? ' on' : ''}" aria-pressed="${G === g}"${act('lg', g)}>${g}</button>`).join('')}</div>
  <div class="list flat">${l.map((k) => { const on = !e && have.some((z) => z.x === k); return row({ a: act(e ? 'swap' : 'addEx', k, u), pre: pic(CX[k], 48), t: CX[k].n, s: CX[k].m, end: on ? ic('check', 20, '#4AD991') : ic(e ? 'arrow-up-down' : 'plus', 20, 'var(--mu)') }); }).join('') || '<p class="none">No exercise found.</p>'}</div>${e ? '' : `<div class="stick">${btn('pri a-wo', 'Done', 'close')}</div>`}`;
};
X.weeks = (k) => { const o = doc()[k], t = cur().v === 'tpl'; return hd('Plan length', t ? '' : 'Week ' + o.week + ' now') + chips([2, 4, 6, 8, 12, 15].map((n) => [n, n + ' weeks']), o.weeks, 'setW', k) + `<div class="stps">${step('Weeks', o.weeks, 'incW', 1, k)}</div>` + (t ? '' : `<div class="ln box"><span class="mu">Ends</span><b>${fWDM(dAdd(WEEK0, (o.weeks - o.week + 1) * 7 - 1))}</b></div>${o.week > 1 ? btn('', ic('rotate-cw', 16) + 'Start Again at Week 1', 'reW', k) : ''}`) + btn('pri', 'Done', 'close'); };
const mn = (i, c, t, s, ...a) => row({ a: act(...a), pre: icb(i, c), t, s });
X.moreW = () => { const m = doc(); return hd('Workout plan') + `<div class="list flat">${mn('layers', '#F2B740', 'Use a saved plan', 'Replaces the workouts', 'sheet', 'useW')}${mn('copy', '#E8C27A', 'Copy from another member', '', 'sheet', 'copy')}${mn('bookmark-plus', '#A78BFA', 'Save as a plan', 'Use it again for others', 'saveT', 'wk')}${mn('trending-up', '#4AD991', 'Raise all weights', 'One step on every exercise', 'allK', 1)}${mn('moon', '#22D3EE', 'Easier week', 'One set less on every exercise', 'easy')}</div>`; };
X.moreD = () => hd('Diet plan') + `<div class="list flat">${mn('layers', '#F2B740', 'Use a saved diet', 'Replaces the menus', 'sheet', 'useD')}${mn('bookmark-plus', '#A78BFA', 'Save as a plan', 'Use it again for others', 'saveT', 'diet')}${doc().diet.menus.length > 1 ? mn('trash-2', '#F87171', 'Remove this menu', 'Menu ' + 'ABCDE'[Math.min(cur().mn || 0, doc().diet.menus.length - 1)], 'mnDel') : ''}${mn('utensils', '#A89F8C', 'Turn the diet plan off', 'The member logs food alone', 'dietOff')}</div>`;
X.moreT = () => { const c = cur(); return hd(esc(doc().n)) + `<div class="list flat">${mn('pencil', '#E8C27A', 'Rename', '', 'sheet', 'tname')}${mn('copy', '#A78BFA', 'Make a copy', '', 'dupT')}${c.k === 'diet' && doc().diet.menus.length > 1 ? mn('trash-2', '#F87171', 'Remove this menu', '', 'mnDel') : ''}${mn('trash-2', '#F87171', 'Delete plan', 'Members keep theirs', 'delT')}</div>`; };
X.useW = () => hd('Saved plans', 'You can change anything after') + `<div class="list flat">${S.tw.map((t) => row({ a: act('useW', t.id), pre: `<span class="pic lits">${lit(t)}</span>`, t: esc(t.n), s: t.s + ' · ' + plural(t.wk.days.length, 'workout') })).join('')}</div>`;
X.useD = () => hd('Saved diets', 'Amounts follow the calories you set') + `<div class="list flat">${S.td.map((t) => row({ a: act('useD', t.id), pre: icb('utensils', '#2EC27E'), t: esc(t.n), s: num(t.diet.target) + ' kcal · ' + t.s })).join('')}</div>`;
X.copy = () => hd('Copy from a member') + `<div class="list flat">${S.m.filter((m) => m !== doc() && plans(m)).map((m) => row({ a: act('copyW', m.id), pre: av(m, 42), t: esc(m.n), s: m.goal + ' · ' + m.wk.days.map((d) => esc(d.n)).join(', ') })).join('')}</div>`;
X.dayEd = () => { const w = doc().wk, i = Math.min(cur().d || 0, w.days.length - 1); return hd('Workout name') + `<label class="fld"><input id="dn" value="${esc(w.days[i].n)}"${typ('dayN', i)} data-enter="close"></label><div class="bts">${btn('', ic('copy', 16) + 'Make a Copy', 'dayDup', i)}${btn('del', ic('trash-2', 16) + 'Remove', 'dayDel', i)}</div>${btn('pri a-wo', 'Done', 'close')}`; };
const menu = () => { const D = doc().diet; return D.menus[Math.min(cur().mn || 0, D.menus.length - 1)]; };
const okFood = (k) => (doc().avoid || []).indexOf(k) < 0;
X.alt = (s, q) => { const g = menu()[s].ings[q]; const k = g[0], kc = kcalOf(k, g[1]); const l = altsOf(k).concat(Object.keys(I).filter((z) => I[z][2] === I[k][2] && I[z][9])).filter((z, i, a) => a.indexOf(z) === i && z !== k && okFood(z) && I[z][3] > 0).slice(0, 6);
  return hd('Alternatives', I[k][0] + ' · ' + kc + ' kcal') + `<div class="list flat">${l.map((z) => { const a = matchAmt(kc, z); return row({ a: act('altS', s, q, z, a), pre: foodPic(z), t: I[z][0], s: fmtQty(z, a) + ' · ' + kcalOf(z, a) + ' kcal' }); }).join('')}</div><div class="bts">${btn('', ic('search', 16) + 'All Foods', 'sheet', 'food', s, q)}${btn('del', ic('trash-2', 16) + 'Remove', 'ingDel', s, q)}</div>`; };
X.food = (s, q) => { const t = (S.lq || '').trim().toLowerCase(); const l = Object.keys(I).filter((k) => k !== 'sweets' && (!t || (I[k][0] + ' ' + I[k][1]).toLowerCase().indexOf(t) > -1)); const old = q > -1 ? menu()[s].ings[q] : null;
  return hd(old ? 'Replace ' + I[old[0]][0] : 'Add food', SLOT_N[s]) + find('q-food', 'Search food, English or عربي', S.lq || '', 'lq') + `<div class="list flat">${l.map((k) => { const a = old && I[k][3] ? matchAmt(kcalOf(old[0], old[1]), k) : FOODS[k][10] || 100; const no = !okFood(k); return row({ a: act(old ? 'altS' : 'foodA', s, old ? q : k, old ? k : a, a), pre: foodPic(k), t: I[k][0] + ` <span class="ar mu" lang="ar">${I[k][1]}</span>`, s: no ? 'Allergy' : fmtQty(k, a) + ' · ' + kcalOf(k, a) + ' kcal', sc: no ? '#FF8A80' : '', end: ic(old ? 'arrow-up-down' : 'plus', 20, 'var(--mu)') }); }).join('') || '<p class="none">No food found.</p>'}</div>`; };
X.dish = (s) => { const x = menu()[s], T = x && x.ings.length ? ingK(x.ings) : Math.round(doc().diet.target * 0.15); const ds = Object.keys(DISHES).filter((id) => DISHES[id].slot === (s === 'snack' ? 'pre' : s));
  return hd(SLOT_N[s], x ? 'Same calories, ' + num(ingK(x.ings)) + ' kcal' : 'About ' + num(T) + ' kcal') + (x ? `<label class="fld"><span class="mu">Meal name</span><input id="mln" dir="auto" value="${esc(x.n)}"${typ('mealN', s)}></label>` : '') + `<div class="list flat">${ds.map((id) => { const p = DISH_ING[id].filter((g) => okFood(g[0])); return row({ a: act('dishS', s, id, T), pre: foodPic(p[0][0], 48), t: DISHES[id].name, s: p.map((g) => I[g[0]][0]).slice(0, 3).join(', ') }); }).join('')}${row({ a: act('dishNew', s), pre: icb('plus', '#2EC27E'), t: 'Build a new meal', s: 'Pick every food' })}</div>${x ? btn('del', ic('trash-2', 16) + 'Remove ' + SLOT_N[s], 'slotDel', s) : ''}`; };
X.pack = () => { const m = doc(), r = m.left && m.ends >= 0; return hd('Renew package', esc(m.n) + (r ? ' · ' + plural(m.left, 'session') + ' left, ends ' + day(m.ends) : '')) + `<div class="bts">${PACKS.map((p) => btn('big2' + (m.pk && m.pk.n === p[0] ? ' cur' : ''), `<b>${p[0]}</b> sessions in ${p[2]}`, 'pack', p[0])).join('')}</div><p class="hint">${r ? 'Starts when this package finishes. ' : ''}Payment stays at reception.</p>`; };
X.book = () => { const b = S.bk, m = b.m && M(b.m), f = freeOn(b.o, b.m, b.mv && b.mv.id);
  return hd((b.mv ? 'Move ' : 'Book ') + (m && m.on ? 'meeting' : 'session'), m ? esc(m.n) + (b.mv || m.on ? '' : ' · ' + plural(m.left, 'session') + ' left') : '') + (m ? '' : `<div class="avs scr">${S.m.map((x) => `<button${act('bkM', x.id)}>${av(x, 52)}<small>${esc(first(x))}</small></button>`).join('')}</div>`) + `<div class="cal scr">${Array.from({ length: 14 }, (_, k) => { const d = dAdd(NOW0, k); return `<button class="${k === b.o ? 'on' : ''}" aria-pressed="${k === b.o}"${act('bkO', k)}><small>${WD3[d.getDay()]}</small><b>${d.getDate()}</b></button>`; }).join('')}</div>${f.length ? chips(f.map((h) => [h, hr(h).replace(':00', '')]), b.h, 'bkH') : '<p class="none">No free time this day.</p>'}<button class="b pri"${m && f.indexOf(b.h) > -1 ? act('bkS') : ' disabled'}>${b.h != null && f.indexOf(b.h) > -1 ? (b.mv ? 'Move to ' : 'Book ') + day(b.o) + ', ' + hr(b.h) : m ? 'Pick a Time' : 'Pick a Member'}</button>`; };
X.ses = (x) => { const m = M(x.m), wt = x.st === 'wait', nx = x.st === 'next' || wt; return hd(esc(m.n), day(x.o) + ', ' + hr(x.h) + (wt ? ' · Outside your hours' : nx ? '' : x.st === 'done' ? ' · Done' : ' · ' + OUT[x.st][0])) + (m.alert ? warn(m.alert) : '') + (m.on ? btn('pri cyb', m.sent ? 'Open the Review' : 'Set the First Plan', m.sent ? 'review' : 'open', ...(m.sent ? [m.id] : [m.id, m.on.k === 'diet' ? 'di' : 'wk'])) : nx && !wt && x.o === 0 ? btn('pri', 'Check In', 'here', x) : '') + `<div class="list flat">${mn('user', '#E8C27A', 'Open member', '', 'open', m.id, 'ov')}${nx ? mn('calendar-clock', '#F2B740', 'Move to another time', '', 'move', x) + (m.on && !wt && !x.o ? mn('circle-check', '#4AD991', 'Mark as done', '', 'mark', x, 'done') : '') + (late(x) ? mn('calendar-x', '#FF8A80', 'Didn’t show up', '', 'mark', x, 'noshow') : '') + mn('x', '#F87171', m.on ? 'Cancel meeting' : 'Cancel session', '', 'mark', x, x.o || wt ? 'gone' : 'cxl') : x.o === 0 ? mn('undo-2', '#A89F8C', 'Change back to booked', '', 'mark', x, 'next') : ''}</div>`; };
X.cls = (c, o) => hd(c.n + ' class', day(o) + ', ' + hr(c.h) + ' · ' + c.min + ' min · ' + (c.me ? 'You give it' : 'Coach ' + c.by) + (c.lad ? ' · ' + c.lad : '')) + `<div class="ln base"><span><b class="xl">${c.in}</b> <span class="mu">of ${c.all} places booked</span></span></div><div class="bar" style="--c:${c.c}"><i style="width:${c.in / c.all * 100}%"></i></div>${c.me ? btn('', 'Message Everyone Booked', 'clsMsg') : ''}`;
X.info = () => { const m = doc(); const f = (l, k, t) => `<label class="fld"><span class="mu">${l}</span><input id="f-${k}" value="${esc(m[k])}"${t || ' dir="auto"'}${typ('inf', k)}></label>`; return hd('Details and health', esc(m.n)) + `<label class="fld"><span class="mu">Injury or health note</span><textarea id="f-alert" dir="auto" rows="2" placeholder="Shown on every workout and session"${typ('inf', 'alert')}>${esc(m.alert)}</textarea></label><div class="fld"><span class="mu">Food allergy</span><div class="chips">${[['nuts', 'Nuts'], ['tuna', 'Fish'], ['gyog', 'Dairy'], ['egg', 'Eggs']].map((x) => `<button class="chip${m.avoid.indexOf(x[0]) > -1 ? ' on' : ''}" aria-pressed="${m.avoid.indexOf(x[0]) > -1}"${act('avoid', x[0])}>${x[1]}</button>`).join('')}</div></div>${f('Goal', 'goal')}<div class="g2">${f('Age', 'age', ' inputmode="numeric"')}${f('Height, cm', 'cm', ' inputmode="numeric"')}${f('Goal weight, kg', 'wg', ' inputmode="decimal"')}${f('Phone', 'tel', ' inputmode="tel"')}</div>${btn('pri', 'Done', 'close')}`; };
X.hist = () => { const m = doc(); return hd('Plan history', esc(m.n)) + (m.hist.length ? m.hist.map((h, i) => `<section class="card"><div class="ln"><b>Today</b>${h.b ? `<button class="lnk"${act('restore', i)}>Bring Back the Old Plan</button>` : ''}</div>${h.l.map((x) => `<small>${esc(x)}</small>`).join('')}</section>`).join('') : `<p class="none">${m.sent ? 'No changes since ' + fDM(dAdd(NOW0, -(m.wk.week - 1) * 7 - PT_CAL.TODAY)) + '.' : 'No plan sent yet.'}</p>`); };
X.meas = () => { const m = doc(), d = S.ms; return hd('Add measurement', 'Today') + `<div class="stps">${step('Weight', d.w + ' kg', 'ms', 0.1, 'w')}${step('Muscle', d.mus + ' kg', 'ms', 0.1, 'mus')}${step('Body fat', d.fat + '%', 'ms', 0.1, 'fat')}</div>${btn('pri', 'Save Measurement', 'msS')}`; };
X.addM = () => { const n = S.nm; return hd('New member') + `<label class="fld"><span class="mu">Name</span><input id="nm-n" dir="auto" autocomplete="off" value="${esc(n.n)}"${typ('nm', 'n')}></label><label class="fld"><span class="mu">Phone</span><input id="nm-t" inputmode="tel" autocomplete="off" value="${esc(n.t)}"${typ('nm', 't')}></label><div class="fld"><span class="mu">Goal</span>${chips(['Lose fat', 'Build muscle', 'Get stronger', 'Get fitter'], n.g, 'nmS', 'g')}</div><div class="fld"><span class="mu">Subscription</span>${chips([['pt', 'Private training'], ['on', 'Online Plan']], n.y, 'nmS', 'y')}</div>${n.y === 'pt' ? `<div class="fld"><span class="mu">Sessions</span>${chips(PACKS.map((p) => [p[0], p[0] + ' in ' + p[2]]), n.p, 'nmS', 'p')}</div>` : `<div class="fld"><span class="mu">Plan</span>${chips([['wk', 'Workout'], ['diet', 'Diet'], ['both', 'Both']], n.k, 'nmS', 'k')}</div>`}${btn('pri', 'Add Member', 'nmA')}`; };
X.tname = () => hd('Plan name') + `<label class="fld"><input id="tn" dir="auto" value="${esc(doc().n)}"${typ('tn')} data-enter="close"></label>${btn('pri', 'Done', 'close')}`;
const pickL = () => S.m.filter((m) => S.sheet.n !== 'give' || !m.on || m.on.k === 'both' || (m.on.k === 'wk') === (cur().k === 'wk')).map((m) => `<button class="row" aria-pressed="${S.pk.indexOf(m.id) > -1}"${act('pk', m.id)}>${av(m, 42)}<span class="gr"><b>${esc(m.n)}</b><small>${m.on ? 'Online · ' : ''}${m.sent ? sub(m) : m.goal + ' · no plan yet'}</small></span><span class="box2${S.pk.indexOf(m.id) > -1 ? ' on' : ''}">${ic('check', 16)}</span></button>`).join('');
X.give = () => hd('Assign ' + esc(doc().n), cur().k === 'wk' ? 'Weights adjust to each member' : 'Allergies are left out') + `<div class="list flat">${pickL()}</div><div class="stick"><button class="b pri"${S.pk.length ? act('give') : ' disabled'}>${S.pk.length ? 'Send to ' + plural(S.pk.length, 'Member') : 'Pick Members'}</button></div>`;
const NUDGE = ['Log your meals this week so we can see your progress 💪', 'How is the food going? Log a meal or two and I’ll take a look.', 'Try logging just lunch and dinner this week. Easy start.'];
X.nudge = (id) => { const m = M(id); return hd('Note to ' + esc(first(m)), 'Few meals logged lately') + `<div class="list flat">${NUDGE.map((t) => `<button class="row" aria-pressed="${S.cst === t}"${act('nudgeT', t)}><span class="gr">${t}</span>${S.cst === t ? ic('check', 18, 'var(--brand)') : ''}</button>`).join('')}</div><label class="fld"><textarea id="cst" dir="auto" rows="2" placeholder="Your own words"${typ('cstT')}>${esc(S.cst || '')}</textarea></label>${btn('pri', 'Send Note', 'nudgeS', id)}`; };
X.cast = () => hd('New message', 'Each member gets it alone') + `<label class="fld"><textarea id="cst" dir="auto" rows="2" placeholder="Message"${typ('cstT')}>${esc(S.cst || '')}</textarea></label><button class="lnk"${act('pkAll')}>${S.pk.length === S.m.length ? 'Clear All' : 'Select All'}</button><div class="list flat">${pickL()}</div><div class="stick"><button class="b pri"${S.pk.length ? act('castS') : ' disabled'}>${S.pk.length ? 'Send to ' + plural(S.pk.length, 'Member') : 'Pick Members'}</button></div>`;
X.hours = (d) => { const a = S.avail[d]; return hd(WDFULL[d]) + `<div class="stps">${step('From', hr(a[0]), 'hrs', 1, d, 0)}${step('To', hr(a[1]), 'hrs', 1, d, 1)}</div>${btn('pri', 'Done', 'close')}`; };
X.hday = () => { const d = S.hd, k = iso(d.o), l = hitBy(d), n = l.length; return hd(day(d.o) === 'Today' ? 'Hours today' : 'Hours on ' + day(d.o), 'Usually ' + (S.avail[(WDAY + d.o) % 7] ? hrsT(S.avail[(WDAY + d.o) % 7]) : 'off')) + `<div class="row slim hdr0"><span class="gr"><b>Working this day</b></span>${sw(d.on, 'Working this day', 'hdT')}</div>${d.on ? `<div class="stps">${step('From', hr(d.a), 'hdS', 1, 0)}${step('To', hr(d.b), 'hdS', 1, 1)}</div><div class="stps">${step(MAXS, d.lim, 'hdL', 1)}</div>${limH(d.lim, Math.min(d.b - 1, Math.max(d.a, 19)))}` : ''}${n ? warn(plural(n, 'session') + (n === 1 ? ' needs' : ' need') + ' a new time: ' + l.map((x) => first(M(x.m)) + ' ' + hr(x.h).replace(':00', '')).join(', ')) : ''}${btn('pri', n ? 'Save and Tell ' + plural(n, 'Member') : 'Save', 'hdG')}${k in S.dh ? btn('', 'Back to Usual Hours', 'hdU') : ''}`; };
// Didn't make it: two outcomes, one tap each
X.meet = () => hd('Coaches’ meeting', 'Today, 10 PM') + `<div class="list flat">${row({ pre: icb('users-round', '#F2B740'), t: 'At reception', s: 'All coaches' })}</div>`;
X.out = (x) => { const m = M(x.m); return hd(esc(m.n), 'Today, ' + hr(x.h)) + `<div class="list flat">${mn('x', '#F2B740', OUT.cxl[0], '', 'mark', x, 'cxl')}${mn('calendar-x', '#FF8A80', OUT.noshow[0], '', 'mark', x, 'noshow')}</div><p class="hint">Only a check-in uses a session.</p>`; };
X.today = () => { const m = doc(), t = tdw(m), l = JSON.parse(m.sent).wk.days, n = m.nx % l.length; return hd('Workout today', esc(first(m)) + '’s plan stays the same') + `<div class="list flat">${l.map((d, i) => { const on = t ? t.i === i && !t.ed : i === n; return `<button class="row" aria-pressed="${on}"${act('todayS', i)}><span class="gr"><b>${esc(d.n)}</b><small>${plural(d.ex.length, 'exercise')}${i === n ? ' · next in the plan' : ''}</small></span>${on ? ic('check', 18, 'var(--brand)') : ''}</button>`; }).join('')}</div>${btn('', ic('pencil', 16) + 'Change Exercises for Today', 'todayE')}${t ? btn('txt', 'Back to the Plan', 'todayS', n) : ''}`; };
X.chg = () => { const m = doc(), l = diff(m); return hd('Changes for ' + esc(first(m)), 'Not sent yet') + `<section class="card">${l.map((x) => `<div class="chl">${ic('check', 16, '#4AD991')}<span>${esc(x)}</span></div>`).join('')}</section>${btn('pri', 'Send to ' + esc(first(m)), 'send')}${justT(m) > -1 ? btn('', 'Just for Today', 'justT') : ''}${m.sent ? btn('del', 'Discard Changes', 'discard') : ''}`; };

// ===== Actions =====
const day0 = () => { const w = doc().wk; return w.days[Math.min(cur().d || 0, w.days.length - 1)]; };
const freshRef = () => { S.ref = null; };
const FAM = { gyog: ['gyog', 'lyog', 'feta', 'areesh', 'milk'], nuts: ['nuts', 'pb'], tuna: ['tuna', 'salmon'], egg: ['egg'] };
const WDS = [[], [0], [0, 3], [0, 2, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4], [0, 1, 2, 3, 4, 6], [0, 1, 2, 3, 4, 5, 6]];
function giveWk(m, w) { // a saved plan on a member: own weights where known, days of the week kept when they fit
  const old = {}; m.wk.days.forEach((d) => d.ex.forEach((e) => { old[e.x] = e.kg; })); const f = loadF(m); const same = m.wk.days.length === w.days.length && m.wk.days.every((d) => d.wd.length);
  const days = J(w.days); days.forEach((d, i) => { d.wd = same ? m.wk.days[i].wd : [WDS[Math.min(7, days.length)][i]].filter((x) => x != null); d.ex.forEach((e) => { e.u = UID++; const st = CX[e.x].st; if (e.kg) e.kg = old[e.x] || Math.max(st, Math.round(e.kg * f / st) * st); }); });
  m.wk = { weeks: m.on ? 7 : w.weeks, week: 1, days }; m.nx = 0;
}
function giveDiet(m, d) { m.diet = Object.assign(J(d), { on: true, week: 1 }, m.on ? { weeks: 7 } : {}); if (m.avoid.length) m.diet.menus.forEach((x) => { SLOT_K.forEach((s) => { if (x[s]) x[s].ings = x[s].ings.filter((g) => m.avoid.indexOf(g[0]) < 0); }); scaleMenu(x, m.diet.target); }); }
function sendPlan(m) { const l = diff(m); m.hist.unshift({ l, b: m.sent }); m.sent = JSON.stringify({ wk: m.wk, diet: m.diet }); m.fresh = false; m.next = 0; if (m.on && m.on.d <= 3) { m.on.n++; m.on.d = CYC; m.wk.week = m.diet.week = 1; m.sent = JSON.stringify({ wk: m.wk, diet: m.diet }); } link(m); return l; }
const link = (m) => { if (m.id === 'm1') S.lpt = 1; if (m.id === 'm40') { S.lon = 1; window.__online = Object.assign(window.__online || { k: m.on.k }, { until: +dAdd(NOW0, m.on.d) }); } };
const closeTo = () => { S.sheet = null; S.lq = ''; S.lg = null; };
const chatPush = (m, t) => { m.msgs.push({ me: 1, t }); m.unread = 0; if (m.id === 'm1') (window.__coachMsgs = window.__coachMsgs || []).push({ me: 0, t }); };
const hitBy = (d) => sessOn(d.o).filter((x) => x.st === 'next' && !inHrs(d.on ? [d.a, d.b] : null, x.h)); // sessions a change of hours leaves without a time
// A running package never grows: the next one waits in m.pk and starts when this one's sessions or time are over. m.was brings the old one back on Undo.
const packOn = (m, n, d) => { m.left = m.total = n; m.ends = d; m.pk = null; };
const renew = (m, n) => { const now = !m.left || m.ends < 0; if (now) packOn(m, n, packD(n)); else m.pk = { n, d: packD(n), l: PACKS.find((p) => p[0] === n)[2] }; if (m.id === 'm1') S.lpt = 1; return now; };
const useOne = (x, st) => { const m = M(x.m), was = stOf(x.id, x.o, x.h), use = (q) => q === 'done'; if (!m.on) { if (use(st) && !use(was)) { m.left = Math.max(0, m.left - 1); if (!m.left && m.pk) { m.was = { id: x.id, total: m.total, ends: m.ends, pk: m.pk }; packOn(m, m.pk.n, m.pk.d); } } if (!use(st) && use(was)) { const w = m.was; if (w && w.id === x.id) { Object.assign(m, { left: 1, total: w.total, ends: w.ends, pk: w.pk }); m.was = null; } else m.left++; }
    if (st === 'done' && was !== 'done') { const p = !tdw(m) && plans(m); S.res[x.id] = { day: plans(m) ? J(nowDay(m)) : null, at: Date.now(), last: m.last, p }; m.last = 0; if (p) m.nx++; } else if (was === 'done' && st !== 'done') { const R = S.res[x.id]; if (R) { m.last = R.last; if (R.p) m.nx--; delete S.res[x.id]; } else m.last = 2; } } S.ov[x.id] = st; if (m.id === 'm1') S.lpt = 1; };
const A = {
  clss: () => go('clss'),
  tab: (t) => { S.tab = t; S.st = []; S.sheet = null; if (t === 'cal') { S.day = S.wo = 0; S.sdn = null; } }, back: () => { S.st.pop(); S.sheet = null; S.rv = null; }, close: closeTo, scrim: closeTo,
  sheet: (n, ...a) => { S.toast = null; S.lq = ''; S.lg = null; S.pk = []; if (n === 'addM') S.nm = { n: '', t: '', g: 'Lose fat', p: 10, y: 'pt', k: 'both' }; if (n === 'meas') { const m = doc(); const fat = +(30 - (m.cm - 150) / 4 + (+m.id.slice(1) % 3)).toFixed(1); S.ms = m.ib ? Object.assign({ w: m.w }, m.ib) : { w: m.w, fat, mus: +(m.w * (1 - fat / 100) * 0.56).toFixed(1) }; } S.sheet = { n, a }; },
  open: (id, t) => { const c = top(); if (c && c.v === 'member' && c.id === id) { c.t = t; S.sheet = null; return; } if (S.st.length > 1 && S.st[S.st.length - 2].id === id && S.st[S.st.length - 2].v === 'member') { S.st.pop(); S.sheet = null; top().t = t; return; } go('member', id, { t, d: M(id).wk.days.length ? M(id).nx % M(id).wk.days.length : 0 }); },
  mt: (t) => { top().t = t; top().o = 0; }, chat: (id) => { M(id).unread = 0; if (top() && top().v === 'chat') return; S.msg = ''; go('chat', id); }, inbox: () => go('inbox'), review: (id) => { S.rv = { k: 0, d: 15, t: '' }; go('review', id); }, needs: () => go('needs'), toCal: (o) => { S.tab = 'cal'; S.st = []; S.day = S.wo = 0; if (o > 6 - PT_CAL.TODAY) S.wo = 7; S.day = o; }, doneT: (on) => { S.sdn = on; }, all: () => { S.flt = 'All'; S.q = ''; go('all'); }, people: (k) => go('people', k), flt: (f) => { S.flt = f; }, pt: (p) => { S.pt = p; }, day: (d) => { S.day = d; }, tip: (id, i) => { S.tip = [id, i]; },
  // workout editor
  dayTab: (k) => { cur().d = k; cur().o = 0; }, ord: () => { cur().o = cur().o ? 0 : 1; },
  dayAdd: () => { const w = doc().wk; w.days.push({ n: 'Workout ' + (w.days.length + 1), wd: [], ex: [] }); cur().d = w.days.length - 1; A.sheet('lib', 0); },
  dayDup: (i) => { const w = doc().wk, d = J(w.days[i]); d.n += ' 2'; d.wd = []; d.ex.forEach((e) => { e.u = UID++; }); w.days.splice(i + 1, 0, d); cur().d = i + 1; closeTo(); },
  dayDel: (i) => { const w = doc().wk; keep(w.days[i].n + ' removed'); w.days.splice(i, 1); cur().d = 0; closeTo(); },
  wd: (k) => { const w = doc().wk, d = day0(), on = d.wd.indexOf(k) > -1; w.days.forEach((x) => { x.wd = x.wd.filter((z) => z !== k); }); if (!on) d.wd = d.wd.concat([k]).sort(); },
  mv: (k, v) => { const l = day0().ex; l.splice(k + v, 0, l.splice(k, 1)[0]); },
  exS: (v, u) => { const e = exBy(u); e.s = Math.max(1, Math.min(8, e.s + v)); }, exK: (v, u) => { const e = exBy(u); e.kg = Math.max(0, +(e.kg + v).toFixed(2)); }, exR: (r, u) => { exBy(u).r = r; }, exT: (r, u) => { exBy(u).rest = r; },
  exDel: (u) => { const d = doc().wk.days.find((x) => x.ex.some((e) => e.u === u)); keep(exName(exBy(u)) + ' removed'); d.ex = d.ex.filter((e) => e.u !== u); closeTo(); },
  addEx: (k) => { const l = day0().ex, i = l.findIndex((e) => e.x === k); if (i > -1) l.splice(i, 1); else { const st = CX[k].st, f = loadF(doc()); l.push(exOf(k, { kg: CX[k].kg ? Math.max(st, Math.round(CX[k].kg * f / st) * st) : 0 })); } }, lg: (g) => { S.lg = g; S.lq = ''; const q = document.getElementById('q-lib'); if (q) q.value = ''; },
  swap: (k, u) => { const e = exBy(u), n = exName(e); keep(n + ' swapped'); e.x = k; e.kg = CX[k].kg; e.note = ''; closeTo(); },
  raise: () => { const m = doc(), l = ready(m, day0()); keep(plural(l.length, 'weight') + ' raised one step'); l.forEach((e) => { e.kg = +(e.kg + CX[e.x].st).toFixed(2); e.up = 1; }); },
  allK: (v) => { keep('Every weight raised one step'); doc().wk.days.forEach((d) => d.ex.forEach((e) => { if (e.kg) e.kg = +(e.kg + v * CX[e.x].st).toFixed(2); })); closeTo(); }, easy: () => { keep('One set less on every exercise'); doc().wk.days.forEach((d) => d.ex.forEach((e) => { e.s = Math.max(1, e.s - 1); })); closeTo(); },
  setW: (n, k) => { doc()[k].weeks = Math.max(doc()[k].week, n); }, incW: (v, k) => { const o = doc()[k]; o.weeks = Math.max(o.week, 1, Math.min(52, o.weeks + v)); }, reW: (k) => { doc()[k].week = 1; },
  useW: (id) => { keep('Plan added. Change anything, then send it.'); giveWk(doc(), S.tw.find((t) => t.id === id).wk); cur().d = 0; closeTo(); }, copyW: (id) => { keep('Copied from ' + first(M(id))); giveWk(doc(), M(id).wk); cur().d = 0; closeTo(); },
  saveT: (k) => { const m = doc(), t = { id: (k === 'wk' ? 'w' : 'd') + (900 + UID++), n: m.goal + ' plan', s: 'From ' + first(m) + '’s plan', art: 'Pull' }; t[k] = J(m[k]); t[k].week = 1; if (k === 'wk') t.wk.days.forEach((d) => { d.wd = []; d.ex.forEach((e) => { e.note = ''; delete e.up; }); }); (k === 'wk' ? S.tw : S.td).unshift(t); closeTo(); say('Saved in Plans as “' + t.n + '”.'); },
  // diet editor
  kcal: (v) => { const d = doc().diet; if (!S.ref || S.ref.id !== doc().id) S.ref = { id: doc().id, t: d.target, j: JSON.stringify(d.menus) }; d.target = Math.max(1000, Math.min(5000, (v > 0 ? Math.floor(d.target / 50 + 1e-9) : Math.ceil(d.target / 50 - 1e-9)) * 50 + v)); d.menus = JSON.parse(S.ref.j); if (d.target !== S.ref.t) d.menus.forEach((m) => scaleMenu(m, d.target)); },
  match: () => { freshRef(); keep('Amounts matched to the target'); scaleMenu(menu(), doc().diet.target); }, mnTab: (q) => { cur().mn = q; }, mnAdd: () => { freshRef(); const D = doc().diet; D.menus.push(J(menu())); cur().mn = D.menus.length - 1; say('Copied into Menu ' + 'ABCDE'[cur().mn] + '. Change its meals.'); }, mnDel: () => { freshRef(); keep('Menu removed'); doc().diet.menus.splice(Math.min(cur().mn || 0, doc().diet.menus.length - 1), 1); cur().mn = 0; closeTo(); },
  slot: (s) => { cur().op = cur().op === s ? '' : s; }, ing: (s, q, v) => { freshRef(); const g = menu()[s].ings[q], st = I[g[0]][5]; g[1] = Math.max(st, g[1] + v * st); }, altS: (s, q, k, a) => { freshRef(); keep('Changed to ' + I[k][0]); menu()[s].ings[q] = [k, a]; closeTo(); }, ingDel: (s, q) => { freshRef(); keep(I[menu()[s].ings[q][0]][0] + ' removed'); menu()[s].ings.splice(q, 1); closeTo(); },
  foodA: (s, k, a) => { freshRef(); const l = menu()[s].ings, h = l.find((g) => g[0] === k); if (h) h[1] += a; else l.push([k, a]); closeTo(); say(I[k][0] + ' added'); }, dishS: (s, id, T) => { freshRef(); keep(SLOT_N[s] + ' changed'); const x = mealOf(id); x.ings = x.ings.filter((g) => okFood(g[0])); scaleIngs(x.ings, T); menu()[s] = x; cur().op = s; closeTo(); }, dishNew: (s) => { freshRef(); menu()[s] = { n: 'New ' + SLOT_N[s].toLowerCase(), ings: [] }; cur().op = s; A.sheet('food', s, -1); }, slotDel: (s) => { freshRef(); keep(SLOT_N[s] + ' removed'); delete menu()[s]; closeTo(); },
  useD: (id) => { freshRef(); keep('Diet added. Change anything, then send it.'); giveDiet(doc(), S.td.find((t) => t.id === id).diet); cur().mn = 0; closeTo(); }, dietOn: () => { doc().diet.on = true; }, dietOff: () => { keep('Diet plan off'); doc().diet.on = false; closeTo(); },
  // sending
  send: () => { const m = doc(); if (!plans(m) && !m.diet.on) return; if (m.on && m.on.d <= 3 && m.on.n >= m.on.all) { closeTo(); say('Renew the subscription first.'); return; } const nw = m.on && m.on.d <= 3; sendPlan(m); if (nw) { closeTo(); say(first(m) + '’s ' + (m.on.n > 1 ? 'next ' : '') + '45 days start today.'); return; } closeTo(); say(first(m) + ' has the new plan now.'); }, discard: () => { const m = doc(); keep('Changes discarded'); Object.assign(m, JSON.parse(m.sent)); freshRef(); cur().d = 0; closeTo(); }, restore: (i) => { const m = doc(); keep('Old plan is back. Send it when ready.'); Object.assign(m, JSON.parse(m.hist[i].b)); cur().d = 0; closeTo(); },
  undo: () => { const u = S.toast.u; if (u.x) { S.toast = null; A.unHere(u.x); return; } if (u.c === 'tpl') { const L = u.k === 'wk' ? S.tw : S.td, i = L.findIndex((t) => t.id === u.id); if (i > -1) L[i] = JSON.parse(u.b); else { L.unshift(JSON.parse(u.b)); } } else S.m[S.m.findIndex((m) => m.id === u.id)] = JSON.parse(u.b); freshRef(); S.toast = null; },
  // library
  tpl: (k, id) => go('tpl', id, { k, d: 0, mn: 0 }), newT: () => { const wk = S.pt === 'wk', id = (wk ? 'w' : 'd') + (900 + UID++); const t = { id, n: wk ? 'New workout plan' : 'New diet plan', s: 'Your own plan', art: 'Push' }; if (wk) t.wk = { weeks: 8, week: 1, days: [] }; else t.diet = dietOf(2000, 8); (wk ? S.tw : S.td).unshift(t); A.tpl(S.pt, id); A.sheet('tname'); },
  dupT: () => { const c = cur(), t = J(doc()); t.id = (c.k === 'wk' ? 'w' : 'd') + (900 + UID++); t.n += ' copy'; (c.k === 'wk' ? S.tw : S.td).unshift(t); c.id = t.id; closeTo(); }, delT: () => { const c = cur(); keep('Plan deleted'); if (c.k === 'wk') S.tw = S.tw.filter((t) => t.id !== c.id); else S.td = S.td.filter((t) => t.id !== c.id); A.back(); },
  pk: (id) => { S.pk = S.pk.indexOf(id) > -1 ? S.pk.filter((x) => x !== id) : S.pk.concat([id]); }, pkAll: () => { S.pk = S.pk.length === S.m.length ? [] : S.m.map((m) => m.id); }, give: () => { const c = cur(), t = doc(); if (c.k === 'wk' && !t.wk.days.length) { closeTo(); say('Add a workout to this plan first.'); return; } S.pk.forEach((id) => { const m = M(id); if (c.k === 'wk') giveWk(m, t.wk); else giveDiet(m, t.diet); sendPlan(m); }); const n = S.pk.length; closeTo(); say(t.n + ' sent to ' + plural(n, 'member') + '.'); },
  nudge: (id) => { A.sheet('nudge', id); S.cst = NUDGE[0]; }, nudgeT: (t) => { S.cst = t; const e = document.getElementById('cst'); if (e) e.value = t; },
  nudgeS: (id) => { const m = M(id), t = (S.cst || '').trim(); if (!t) { say('Write the note first.'); return; } chatPush(m, t); m.nudged = 1; S.cst = ''; if (id === 'm1') { S.lpt = 1; window.__coachNote = t; } closeTo(); say('Note sent to ' + first(m) + '.'); },
  castS: () => { const t = (S.cst || '').trim(); if (!t) { say('Write the message first.'); return; } S.pk.forEach((id) => chatPush(M(id), t)); const n = S.pk.length; S.cst = ''; closeTo(); say('Sent to ' + plural(n, 'member') + '.'); },
  // member
  noteAdd: () => { const t = (S.note || '').trim(); if (!t) return; doc().notes.unshift([t, 0]); S.note = ''; clr('note'); }, noteDel: (i) => { keep('Note deleted'); doc().notes.splice(i, 1); }, pack: (n) => { const m = doc(), now = renew(m, n); closeTo(); say(n + ' sessions, ' + (now ? 'ends ' + day(m.ends) : 'after this package') + '.'); }, avoid: (k) => { const m = doc(), F = FAM[k]; m.avoid = m.avoid.indexOf(k) > -1 ? m.avoid.filter((x) => F.indexOf(x) < 0) : m.avoid.concat(F); }, ms: (v, k) => { S.ms[k] = Math.max(1, +(S.ms[k] + v).toFixed(1)); }, msS: () => { const m = doc(); m.w = S.ms.w; m.ib = { mus: S.ms.mus, fat: S.ms.fat }; closeTo(); say('Measurement saved.'); },
  nmS: (v, k) => { S.nm[k] = v; }, nmA: () => { const n = S.nm, nm = n.n.trim(); if (!nm) { say('Add the name first.'); return; } const id = 'm' + (900 + UID++); const m = seedM(id, nm, n.g, 25, 170, [70, 70, n.g === 'Lose fat' ? 65 : 75], '', [], 1, 4, 1, 0, null, [n.p, n.p, packD(n.p)], [], 18, null, 0, 14, '', { fresh: true, joined: 0 }); m.sent = ''; m.tel = n.t; if (n.y === 'on') setOn(m, n.k); S.m.push(m); go('member', id, { t: n.y === 'on' && n.k === 'diet' ? 'di' : 'wk', d: 0 }); },
  msg: (id, t) => { chatPush(M(id), t); }, msgS: () => { const t = (S.msg || '').trim(); if (!t) return; chatPush(M(top().id), t); S.msg = ''; clr('msg'); }, ask: (id) => { chatPush(M(id), 'Your review is ready. Please add your sleep, energy and hunger in the app.'); say('Asked ' + first(M(id)) + '.'); }, clsMsg: () => { closeTo(); say('Opens a message to everyone booked.'); },
  rvK: (v) => { S.rv.k = (S.rv.k || 0) + v; }, rvD: (d) => { S.rv.d = d; }, rvQ: (t) => { S.rv.t = ((S.rv.t || '') + ' ' + t).trim(); const e = document.getElementById('rvn'); if (e) e.value = S.rv.t; },
  onRenew: () => { const m = doc(); m.on.all += 2; say('3 more months added. Payment stays at reception.'); },
  rvS: (id) => { const m = M(id), R = S.rv; if (m.on) { if (m.on.n >= m.on.all) { say('Renew the subscription first.'); return; } if (R.k && m.diet.on) { m.diet.target += R.k; m.diet.menus.forEach((x) => scaleMenu(x, m.diet.target)); freshRef(); } sendPlan(m); if (!m.hist[0].l.length) m.hist[0].l = ['Plan ' + m.on.n + ', same as before']; m.revs.unshift([0, m.w, R.t || 'Plan ' + m.on.n + ' sent.']); if (R.t) chatPush(m, R.t); S.st.pop(); S.rv = null; say(first(m) + '’s next 45 days start today.'); return; } if (R.k && m.diet.on) { const live = JSON.parse(m.sent); [m.diet, live.diet].forEach((d) => { if (!d.on) return; d.target += R.k; d.menus.forEach((x) => scaleMenu(x, d.target)); }); m.hist.unshift({ l: ['Daily calories: ' + num(m.diet.target - R.k) + ' → ' + num(m.diet.target)], b: m.sent }); m.sent = JSON.stringify(live); link(m); freshRef(); } m.revs.unshift([0, m.w, R.t || 'Plan stays the same.']); m.rev = R.d; m.ans = null; if (R.t) chatPush(m, R.t); S.st.pop(); S.rv = null; say('Review sent to ' + first(m) + '.'); },
  // schedule
  ses: (x) => A.sheet('ses', x), cls: (c, o) => A.sheet('cls', c, o), bookM: (id) => { S.bk = { m: id, o: S.tab === 'cal' && !S.st.length ? S.day : 1, h: null }; if (!freeOn(S.bk.o).length) S.bk.o = 1; S.sheet = { n: 'book', a: [] }; }, bookH: (o, h) => { S.bk = { m: '', o, h }; S.sheet = { n: 'book', a: [] }; }, move: (x) => { S.bk = { m: x.m, o: x.o, h: null, mv: x }; S.sheet = { n: 'book', a: [] }; },
  bkM: (id) => { S.bk.m = id; }, bkO: (o) => { S.bk.o = o; if (freeOn(o, S.bk.m, S.bk.mv && S.bk.mv.id).indexOf(S.bk.h) < 0) S.bk.h = null; }, bkH: (h) => { S.bk.h = h; }, bkS: () => { const b = S.bk; if (b.mv) S.ov[b.mv.id] = 'gone'; S.extra.push({ id: 'x' + UID++, m: b.m, iso: iso(b.o), h: b.h }); if (S.tab === 'cal' && !S.st.length) S.day = b.o; closeTo(); say(first(M(b.m)) + (b.mv ? ' moved to ' : ' booked ') + day(b.o) + ', ' + hr(b.h) + '.'); },
  mark: (x, st) => { const m = M(x.m), n = first(m), k = m.on ? '' : ' Still ' + plural(m.left, 'session') + ' left.'; useOne(x, st); closeTo(); say({ done: 'Marked as done.', noshow: n + ' didn’t show up.' + k, cxl: n + ' cancelled.' + k, gone: 'Session cancelled.', next: 'Back to booked.' }[st], st === 'next' ? null : { x }); },
  tog: (o, k) => { S[o][k] = S[o][k] ? 0 : 1; }, avail: (d) => { S.avail[d] = S.avail[d] ? null : HRS0.slice(); },
  hdO: (o) => { const a = hoursOn(o), u = a || S.avail[(WDAY + o) % 7] || HRS0.slice(); S.hd = { o, on: !!a, a: u[0], b: u[1], lim: S.lim }; A.sheet('hday'); }, hdT: () => { S.hd.on = !S.hd.on; },
  todayS: (i) => { const m = doc(), l = JSON.parse(m.sent).wk.days; m.tdw = i === m.nx % l.length ? null : { d: iso(0), i, day: J(l[i]) }; link(m); closeTo(); say(first(m) + ' has ' + l[i].n + ' today.' + (m.tdw ? ' The plan stays the same.' : '')); },
  todayE: () => { const m = doc(), t = tdw(m), i = t ? t.i : m.nx % m.wk.days.length; if (t && t.ed && !changed(m)) m.wk.days[i] = J(t.day); cur().d = i; closeTo(); say('Change it, then tap Just Today.'); },
  justT: () => { const m = doc(), i = justT(m); if (i < 0) return; m.tdw = { d: iso(0), i, ed: 1, day: J(m.wk.days[i]) }; m.wk = JSON.parse(m.sent).wk; freshRef(); link(m); closeTo(); say(first(m) + ' has it for today. The plan stays the same.'); },
  hdL: (v) => { S.hd.lim = Math.max(1, Math.min(8, S.hd.lim + v)); }, lim: (v) => { S.lpt = 1; S.lim = Math.max(1, Math.min(8, S.lim + v)); },
  hdS: (v, i) => { const d = S.hd; if (i) d.b = Math.max(d.a + 1, Math.min(24, d.b + v)); else d.a = Math.max(5, Math.min(d.b - 1, d.a + v)); },
  hdG: () => { S.lpt = 1; const d = S.hd, l = hitBy(d), u = S.avail[(WDAY + d.o) % 7], n = d.on ? [d.a, d.b] : null; S.lim = d.lim; if (JSON.stringify(u || null) === JSON.stringify(n)) delete S.dh[iso(d.o)]; else S.dh[iso(d.o)] = n;
    l.forEach((x) => { const w = d.o === 0 ? 'today' : 'on ' + day(d.o); chatPush(M(x.m), (n ? 'My hours ' + w + ' are now ' + hrsT(n) : 'I’m off ' + w) + '. Please pick a new time for your ' + hr(x.h) + ' session.'); }); closeTo(); say(day(d.o) + ': ' + (n ? hrsT(n) : 'off') + '.' + (l.length ? ' ' + plural(l.length, 'member') + ' told.' : '')); },
  hdU: () => { S.lpt = 1; delete S.dh[iso(S.hd.o)]; closeTo(); say('Back to your usual hours.'); }, hrs: (v, d, i) => { const a = S.avail[d]; const n = a[i] + v; if (i ? n > a[0] && n <= 24 : n >= 5 && n < a[1]) a[i] = n; }, out: () => { S.sheet = null; window.__role('gate'); },
  // who came, and what they logged
  here: (x) => { const m = M(x.m); useOne(x, 'done'); closeTo(); say(first(m) + ' is here. ' + (m.was && m.was.id === x.id ? 'New package of ' + m.left + ' sessions started.' : m.left ? plural(m.left, 'session') + ' left.' : 'No sessions left.'), { x }); }, unHere: (x) => { useOne(x, 'next'); if (top() && top().v === 'res') S.st.pop(); closeTo(); say('Back to booked.'); },
  res: (x) => go('res', x.m, { x }),
  heavy: (x) => { const m = M(x.m), l = heavier(x), put = (w) => w.days.forEach((d) => d.ex.forEach((e) => { const q = l.find((z) => z[0] === exName(e)); if (q && e.kg && e.kg < q[1]) e.kg = q[1]; })), a = JSON.parse(m.sent); m.hist.unshift({ l: l.map((q) => q[0] + ': ' + q[1] + ' kg'), b: m.sent }); put(m.wk); put(a.wk); m.sent = JSON.stringify(a); link(m); say(plural(l.length, 'weight') + ' updated in the plan.'); }
};
const setOn = (m, k) => { m.on = { k, d: 0, n: 0, all: 2 }; m.left = m.total = 0; m.ends = 999; m.wk.weeks = m.diet.weeks = 7; };
const clr = (id) => { const e = document.getElementById(id); if (e) e.value = ''; };
const N = { // typing
  q: (v) => { S.q = v; }, lq: (v) => { S.lq = v; if (v) S.lg = 'All'; }, note: 0, noteT: (v) => { S.note = v; }, msgT: (v) => { S.msg = v; }, exN: (v, u) => { exBy(u).note = v; }, dayN: (v, i) => { doc().wk.days[i].n = v; }, mealN: (v, s) => { menu()[s].n = v; }, inf: (v, k) => { doc()[k] = ['age', 'cm', 'wg'].indexOf(k) > -1 ? +v || doc()[k] : v; }, nm: (v, k) => { S.nm[k] = v; }, tn: (v) => { doc().n = v; }, cstT: (v) => { S.cst = v; }, rvT: (v) => { S.rv.t = v; }
};

// ===== Drawing: build the HTML, then change only what differs, so pictures, scroll and typing stay put =====
function morph(a, b) {
  for (let i = a.attributes.length - 1; i >= 0; i--) { const n = a.attributes[i].name; if (!b.hasAttribute(n)) a.removeAttribute(n); }
  for (const t of b.attributes) if (a.getAttribute(t.name) !== t.value) { a.setAttribute(t.name, t.value); if (t.name === 'value' && document.activeElement !== a) a.value = t.value; }
  const A1 = Array.from(a.childNodes), B1 = Array.from(b.childNodes);
  if (a.localName === 'textarea') { if (document.activeElement !== a) a.value = b.textContent; return; }
  B1.forEach((y, i) => { const x = A1[i]; if (!x) a.appendChild(y); else if (x.nodeName !== y.nodeName || (x.id || '') !== (y.id || '') || (x.dataset && x.dataset.k !== y.dataset.k)) a.replaceChild(y, x); else if (x.nodeType === 3) { if (x.data !== y.data) x.data = y.data; } else if (x.nodeType === 1) morph(x, y); });
  for (let i = B1.length; i < A1.length; i++) a.removeChild(A1[i]);
  if (a.localName === 'select') a.value = b.value;
}
const NAV = [['home', 'Home', 'house'], ['mem', 'Members', 'users'], ['cal', 'Schedule', 'calendar-days'], ['lib', 'Plans', 'clipboard-list'], ['prof', 'Profile', 'user']];
let DK = null, lastK = '', pos = {}, lastM = 0;
function render() {
  if (root.hidden) return;
  const wide = DK && DK.wide(), t = top(), v = t ? t.v : S.tab; const k = t ? S.st.length + t.v + t.id + (t.t || '') : S.tab;
  const m = t && t.v === 'member' ? M(t.id) : null, ch = m && changed(m) ? diff(m) : null; const full = v === 'chat';
  const sh = S.sheet ? X[S.sheet.n](...S.sheet.a) : '';
  const tail = `${sh ? `<div class="scrim"${act('scrim')}></div><section class="sheet" role="dialog" aria-modal="true" data-k="${S.sheet.n}">${sh}</section>` : ''}${S.toast ? `<div class="toast${ch ? ' hi' : ''}" role="status"><span>${esc(S.toast.t)}</span>${S.toast.u ? `<button${act('undo')}>Undo</button>` : ''}</div>` : ''}`;
  const html = wide ? DK.html(v, t, v === 'chat' || v === 'inbox' ? 'msgs' : k, tail) : `<div class="dk co"><main data-k="${k}" class="${full ? 'full' : 'mainscroll pg'}">${V[v](t)}</main>${full ? '<i hidden></i>' : ch ? `<div class="chbar"><button${act('sheet', 'chg')}><b>${ch.length ? plural(ch.length, 'change') : 'Changes'}</b><small>See ${ch.length === 1 ? 'It' : 'All'}</small></button>${justT(m) > -1 ? btn('jt', 'Just Today', 'justT') : ''}${btn('pri', justT(m) > -1 ? 'Send Plan' : 'Send to ' + esc(first(m)), 'send')}</div>` : `<nav class="glassnav">${NAV.map((n) => `<button${n[0] === S.tab ? ' aria-current="page"' : ''}${act('tab', n[0])}>${ic(n[2], 21)}<span>${n[1]}</span></button>`).join('')}</nav>`}${tail}</div>`;
  const old = root.querySelector('.mainscroll'); if (old && lastK !== k) pos[lastK] = old.scrollTop;
  const b = document.createElement('div'); b.innerHTML = html; if (root.firstElementChild) morph(root.firstElementChild, b.firstElementChild); else root.appendChild(b.firstElementChild);
  const el = root.querySelector('.mainscroll');
  if (el && v === 'chat') { const n = M(t.id).msgs.length; if (lastK !== k || n !== lastM) el.scrollTop = el.scrollHeight; lastM = n; } else if (el && lastK !== k) el.scrollTop = goingBack ? pos[k] || 0 : 0;
  goingBack = false; lastK = k;
}
let goingBack = false;
root.addEventListener('click', (ev) => { const e = ev.target.closest('[data-a]'); if (!e || e.disabled) return; const f = e.dataset.a; if (e.localName === 'button' && e.closest('label')) ev.preventDefault(); goingBack = f === 'back'; if (f !== 'undo') S.toast = null; A[f](...JSON.parse(e.dataset.v)); render(); });
root.addEventListener('mouseover', (ev) => { const e = ev.target.closest('[data-hov]'); if (e) { A.tip(...JSON.parse(e.dataset.v)); render(); } });
root.addEventListener('input', (ev) => { const e = ev.target; if (!e.dataset.in) return; N[e.dataset.in](e.value, ...JSON.parse(e.dataset.v)); render(); });
root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.dataset.enter && !ev.isComposing) { A[ev.target.dataset.enter](); render(); } if (ev.key === 'Escape' && S.sheet) { closeTo(); render(); } });
setInterval(() => { if (!root.hidden && Object.keys(S.res).some((k) => Date.now() - S.res[k].at < 240000)) render(); }, 2000); // sets coming in
const tick = () => { const h = hNow(); if (h === NOWH || +NOW0 !== new Date().setHours(0, 0, 0, 0)) return; NOWH = h; if (!root.hidden) { seat(); render(); } }; // Home follows the real time
setInterval(tick, 3000); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tick(); });

// ===== The sample member of the trainee side in private training is m1: what the coach sends shows there at once =====
const ORIG = J(DISH_ING), ONAME = {}; Object.keys(DISHES).forEach((k) => { ONAME[k] = DISHES[k].name; });
window.__coachPlan = (pt) => { // called by the member app each time it (re)starts a mode
  Object.keys(ORIG).forEach((k) => { DISH_ING[k] = J(ORIG[k]); DISHES[k].name = ONAME[k]; }); window.__coachTgt = null; window.__onlineDiet = null; window.__onlineWk = null; window.__dayNames = null; window.__coachToday = null; SESS.Free = MUSC_ALL.Free = null;
  if (!(pt ? S.lpt : S.lon)) return;
  const p = JSON.parse(M(pt ? 'm1' : 'm40').sent), K = CYCLE;
  const asEx = (e) => { const o = Object.keys(LIB).indexOf(e.x) > -1 ? LIB[e.x].e : null; const x = CX[e.x]; return [x.n, o ? o[1] : x.n.replace(' Machine', ''), e.s, e.kg, x.st, o ? o[5] : [], x.img, e.r, e.note]; };
  const td = pt && tdw(M('m1')); if (td) { SESS.Free = td.day.ex.map(asEx); MUSC_ALL.Free = td.day.ex.map((e) => CX[e.x].m); window.__coachToday = { k: 'coach', n: td.day.n, day: K[td.i] || '' }; }
  if (!pt) { const l = p.wk.days.filter((x) => x.ex.length); window.__onlineWk = l.length ? { src: S.lon + M('m40').sent, days: l.map((x) => ({ n: x.n, ex: x.ex.map((e) => ({ e: asEx(e), m: CX[e.x].m })) })) } : null; }
  else CYCLE.forEach((k, i) => { const days = p.wk.days.filter((x) => x.ex.length), d = days[i % (days.length || 1)]; if (!d) return; if (d.n !== k) (window.__dayNames = window.__dayNames || {})[k] = d.n; SESS[k] = d.ex.map(asEx); MUSC_ALL[k] = d.ex.map((e) => CX[e.x].m); });
  if (p.diet.on) { ['a', 'b', 'c'].forEach((v, i) => { const mn = p.diet.menus[i % p.diet.menus.length]; ['m1', 'm2', 'pre', 'm4'].forEach((s) => { const x = mn[s]; if (!x || !x.ings.length) return; DISHES[s + v].name = x.n; DISH_ING[s + v] = x.ings.map((g) => { const o = ORIG[s + v].find((z) => z[0] === g[0]); return [g[0], g[1], o ? o[2] : altsOf(g[0]).slice(0, 2)]; }); }); });
    const l = SLOTS.reduce((a, s) => a.concat(DISH_ING[s[0] + 'a']), []); const q = mac(l); window.__coachTgt = { k: ingK(l), p: q[0], c: q[1], f: q[2], fib: 31 }; if (!pt) window.__onlineDiet = { weeks: 7, sel: { m1: ['m1a', 'm1b', 'm1c'], m2: ['m2a', 'm2b', 'm2c'], pre: ['prea', 'preb', 'prec'], m4: ['m4a', 'm4b', 'm4c'] } }; }
  if (pt) { PW = Math.max(4, p.wk.weeks); PLAN_END = window.__onb ? dAdd(NOW0, PW * 7 - 1) : dAdd(WEEK0, PW * 7 - 22); }
};
DK = window.__coachDesk && window.__coachDesk({ get S() { return S; }, root, render, LOGO, V, MT, A, N, F, FLT, M, ic, icb, act, typ, btn, esc, av, pic, foodPic, row, eye, back, warn, find, plural, num, hr, day, first, needs, sub, sessOn, nextOf, teach, freeOn, hoursOn, hrsT, justT, nowDay, tdw, diff, changed, plans, ready, CX, doc, cur, exBy, SLOT_K, SLOT_N, ingK, menuK, mac, MC, allergy, alertsOf, OUT, openS, used, resT, tplCards, cycP, dayN, KIND, SAT7, get NOWH() { return NOWH; }, REPS, home: H, nowCard, ppl: { cards: pplCards, list: pplList, all: allRow } });
// A class the coach gives never falls on one of their private sessions: another sample coach gives that one, on both sides
for (let o = -6; o < 14; o++) { const t = teach(o), D = CLS[dAdd(NOW0, o).getDay()]; clsOn(o).forEach((c, i) => { if (c.me && !t.some((q) => q.h === c.h)) D[i][7] = ['Ziad', 'Ramy', 'Malak'].find((n) => !D.some((q) => q[7] === n)) || 'Ramy'; }); }
window.__coach = {
  // the private member's InBody: they enter it, the coach reads it before writing the diet plan
  inb: () => { const m = M('m1'); if (m.ib) return { w: m.w, mus: m.ib.mus, fat: m.ib.fat, when: 'Today' }; if (m.newb || m.fresh) return null; const fat = +(30 - (m.cm - 150) / 4 + (+m.id.slice(1) % 3)).toFixed(1); return { w: m.w, mus: +(m.w * (1 - fat / 100) * 0.56).toFixed(1), fat, when: fDM(dAdd(NOW0, -14)) }; },
  setInb: (r) => { const m = M('m1'); m.w = r.w; m.ib = { mus: r.mus, fat: r.fat }; },
  show: () => { // a member who subscribed to the Online Plan on the member side shows up here as a new one
  const o = window.__online; if (o && !o.until && !M('m40')) { const m = seedM('m40', 'Adam Samy', 'Build muscle', 26, 177, [74, 74, 78], '', [], 1, 7, 1, 0, null, [0, 0], [], 18, null, 0, 99, '', { fresh: true, joined: 0 }); m.sent = ''; setOn(m, o.k); S.m.push(m); }
  const e = window.__ptMeals; if (e) M('m1').meals = e[1] ? Math.round(e[0] / e[1] * 100) : 100;
  root.hidden = false; seat(); render(); },
  // the same schedule, as the sample private member sees it
  hrsT, hr: (h) => hr(h).replace(':00', ''), get nowh() { return NOWH; }, week: () => S.avail,
  day: (o, skip) => ({ h: hoursOn(o), chg: iso(o) in S.dh, slots: slotsOn(o, 'm1', skip), free: freeOn(o, 'm1', skip) }),
  mine: () => { const m = M('m1'), l = []; for (let o = 0; o < 21; o++) l.push(...sessOn(o).filter((x) => x.m === 'm1' && (x.st === 'next' || x.st === 'wait') && (x.o || x.h + 1 > NOWH))); return { left: m.left, total: m.total, ends: m.ends, nextPack: m.pk ? { n: m.pk.n, label: m.pk.l } : null, here: sessOn(0).some((x) => x.m === 'm1' && x.st === 'done'), next: l.filter((x) => x.st === 'next'), wait: l.filter((x) => x.st === 'wait') }; },
  // The sample private member picks their own gym days and books every time. Changing the days books nothing; it cancels what was booked on a day that is no longer a gym day.
  gymDays: (wd) => { const m = M('m1'), off = wd.map((d) => (d - WDAY + 7) % 7).sort((a, b) => a - b), gone = []; if (!m.off0) { m.off0 = m.off; m.wd0 = m.wk.days.map((d) => d.wd.slice()); }
    const out = m.off.filter((d) => off.indexOf(d) < 0); for (let o = 1; o < 21; o++) if (out.indexOf(o % 7) > -1) { const t = iso(o); if (S.extra.some((x) => x.m === 'm1' && x.iso === t)) { S.extra = S.extra.filter((x) => x.m !== 'm1' || x.iso !== t); gone.push(o); } }
    m.off = off; const put = (w) => w.days.forEach((d, i) => { d.wd = off.filter((_, j) => (m.nx + j) % w.days.length === i).map((o) => (WDAY + o) % 7).sort(); }); put(m.wk); if (m.sent) { const a = JSON.parse(m.sent); put(a.wk); m.sent = JSON.stringify(a); }
    return gone; },
  gymMove: (a) => { S.seat = 1; const t = iso(a), n = S.extra.length; S.extra = S.extra.filter((x) => x.m !== 'm1' || x.iso !== t || stOf(x.id, a, x.h) === 'done'); return S.extra.length < n; }, // its workout moved away: the session is cancelled
  onb: () => { const B = window.__onb; Object.assign(M('m1'), { n: B.n, goal: B.g, age: B.a, cm: B.cm, w0: B.kg, w: B.kg, alert: B.h }); }, // the new member changed their details
  packs: PACKS, renew: (n) => renew(M('m1'), n), addPack: (n) => renew(M('m1'), n), // the member renews: true when the new package started now, false when it waits for this one to finish
  book: (o, h, old) => { S.seat = 1; if (old) S.ov[old] = 'gone'; S.extra.push({ id: 'x' + UID++, m: 'm1', iso: iso(o), h }); },
  set: (k) => { const t = iso(0), b = Math.min(21, Math.max(19, Math.ceil(NOWH))); S.seat = 1; S.extra = S.extra.filter((x) => !(x.m === 'm1' && x.iso === t)); delete S.dh[t]; if (k === 'booked' || k === 'moved') S.extra.push({ id: 'x' + UID++, m: 'm1', iso: t, h: b }); if (k === 'off') S.dh[t] = null; if (k === 'moved') S.dh[t] = [17, 19]; }, // one kind of day, for showing Home
 omar: () => { const m = JSON.parse(M('m1').sent); return m.diet.on; } };
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => ({ role: root.hidden ? '' : 'coach', S, UID }));
if (hot && hot.ready) hot.ready((d) => { if (d && d.S) { S = d.S; UID = d.UID; if (d.role) window.__role('coach'); } });
})();
