export type IconNode = { tag: string; attrs: Record<string, string> };

/**
 * Iconos SVG (estilo Lucide, MIT) usados en el portafolio.
 * Se mantienen inline para evitar dependencias con peer ranges incompatibles
 * y para que el bundle solo incluya los iconos realmente utilizados.
 */
export const ICONS: Record<string, IconNode[]> = {
  menu: [
    { tag: 'path', attrs: { d: 'M4 5h16' } },
    { tag: 'path', attrs: { d: 'M4 12h16' } },
    { tag: 'path', attrs: { d: 'M4 19h16' } },
  ],
  x: [
    { tag: 'path', attrs: { d: 'M18 6 6 18' } },
    { tag: 'path', attrs: { d: 'm6 6 12 12' } },
  ],
  github: [
    {
      tag: 'path',
      attrs: {
        d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4',
      },
    },
    { tag: 'path', attrs: { d: 'M9 18c-4.51 2-5-2-7-2' } },
  ],
  linkedin: [
    {
      tag: 'path',
      attrs: {
        d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z',
      },
    },
    { tag: 'rect', attrs: { width: '4', height: '12', x: '2', y: '9' } },
    { tag: 'circle', attrs: { cx: '4', cy: '4', r: '2' } },
  ],
  'arrow-right': [
    { tag: 'path', attrs: { d: 'M5 12h14' } },
    { tag: 'path', attrs: { d: 'm12 5 7 7-7 7' } },
  ],
  'arrow-up-right': [
    { tag: 'path', attrs: { d: 'M7 7h10v10' } },
    { tag: 'path', attrs: { d: 'M7 17 17 7' } },
  ],
  download: [
    { tag: 'path', attrs: { d: 'M12 15V3' } },
    { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
    { tag: 'path', attrs: { d: 'm7 10 5 5 5-5' } },
  ],
  'map-pin': [
    {
      tag: 'path',
      attrs: {
        d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0',
      },
    },
    { tag: 'circle', attrs: { cx: '12', cy: '10', r: '3' } },
  ],
  briefcase: [
    {
      tag: 'path',
      attrs: { d: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' },
    },
    { tag: 'rect', attrs: { width: '20', height: '14', x: '2', y: '6', rx: '2' } },
  ],
  'graduation-cap': [
    {
      tag: 'path',
      attrs: {
        d: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z',
      },
    },
    { tag: 'path', attrs: { d: 'M22 10v6' } },
    { tag: 'path', attrs: { d: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' } },
  ],
  'shield-check': [
    {
      tag: 'path',
      attrs: {
        d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
      },
    },
    { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } },
  ],
  'code-xml': [
    { tag: 'path', attrs: { d: 'm18 16 4-4-4-4' } },
    { tag: 'path', attrs: { d: 'm6 8-4 4 4 4' } },
    { tag: 'path', attrs: { d: 'm14.5 4-5 16' } },
  ],
  server: [
    {
      tag: 'rect',
      attrs: { width: '20', height: '8', x: '2', y: '2', rx: '2', ry: '2' },
    },
    {
      tag: 'rect',
      attrs: { width: '20', height: '8', x: '2', y: '14', rx: '2', ry: '2' },
    },
    { tag: 'line', attrs: { x1: '6', x2: '6.01', y1: '6', y2: '6' } },
    { tag: 'line', attrs: { x1: '6', x2: '6.01', y1: '18', y2: '18' } },
  ],
  database: [
    { tag: 'ellipse', attrs: { cx: '12', cy: '5', rx: '9', ry: '3' } },
    { tag: 'path', attrs: { d: 'M3 5V19A9 3 0 0 0 21 19V5' } },
    { tag: 'path', attrs: { d: 'M3 12A9 3 0 0 0 21 12' } },
  ],
  wrench: [
    {
      tag: 'path',
      attrs: {
        d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z',
      },
    },
  ],
  'book-open': [
    { tag: 'path', attrs: { d: 'M12 5v16' } },
    {
      tag: 'path',
      attrs: {
        d: 'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
      },
    },
  ],
  check: [{ tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' } }],
  star: [
    {
      tag: 'path',
      attrs: {
        d: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
      },
    },
  ],
  clock: [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
    { tag: 'path', attrs: { d: 'M12 6v6l4 2' } },
  ],
  house: [
    {
      tag: 'path',
      attrs: { d: 'M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8' },
    },
    {
      tag: 'path',
      attrs: {
        d: 'M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
      },
    },
  ],
  'building-2': [
    { tag: 'path', attrs: { d: 'M10 12h4' } },
    { tag: 'path', attrs: { d: 'M10 8h4' } },
    { tag: 'path', attrs: { d: 'M14 21v-3a2 2 0 0 0-4 0v3' } },
    {
      tag: 'path',
      attrs: {
        d: 'M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2',
      },
    },
    {
      tag: 'path',
      attrs: { d: 'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16' },
    },
  ],
  globe: [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
    {
      tag: 'path',
      attrs: { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' },
    },
    { tag: 'path', attrs: { d: 'M2 12h20' } },
  ],
  languages: [
    { tag: 'path', attrs: { d: 'm5 8 6 6' } },
    { tag: 'path', attrs: { d: 'm4 14 6-6 2-3' } },
    { tag: 'path', attrs: { d: 'M2 5h12' } },
    { tag: 'path', attrs: { d: 'M7 2h1' } },
    { tag: 'path', attrs: { d: 'm22 22-5-10-5 10' } },
    { tag: 'path', attrs: { d: 'M14 18h6' } },
  ],
  container: [
    {
      tag: 'path',
      attrs: {
        d: 'M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z',
      },
    },
    { tag: 'path', attrs: { d: 'M10 21.9V14L2.1 9.1' } },
    { tag: 'path', attrs: { d: 'm10 14 11.9-6.9' } },
    { tag: 'path', attrs: { d: 'M14 19.8v-8.1' } },
    { tag: 'path', attrs: { d: 'M18 17.5V9.4' } },
  ],
  bug: [
    { tag: 'path', attrs: { d: 'M12 20v-9' } },
    {
      tag: 'path',
      attrs: { d: 'M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z' },
    },
    { tag: 'path', attrs: { d: 'M14.12 3.88 16 2' } },
    { tag: 'path', attrs: { d: 'M21 21a4 4 0 0 0-3.81-4' } },
    { tag: 'path', attrs: { d: 'M21 5a4 4 0 0 1-3.55 3.97' } },
    { tag: 'path', attrs: { d: 'M22 13h-4' } },
    { tag: 'path', attrs: { d: 'M3 21a4 4 0 0 1 3.81-4' } },
    { tag: 'path', attrs: { d: 'M3 5a4 4 0 0 0 3.55 3.97' } },
    { tag: 'path', attrs: { d: 'M6 13H2' } },
    { tag: 'path', attrs: { d: 'm8 2 1.88 1.88' } },
    { tag: 'path', attrs: { d: 'M9 7.13V6a3 3 0 1 1 6 0v1.13' } },
  ],
  lock: [
    {
      tag: 'rect',
      attrs: { width: '18', height: '11', x: '3', y: '11', rx: '2', ry: '2' },
    },
    { tag: 'path', attrs: { d: 'M7 11V7a5 5 0 0 1 10 0v4' } },
  ],
  'file-down': [
    {
      tag: 'path',
      attrs: {
        d: 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z',
      },
    },
    { tag: 'path', attrs: { d: 'M14 2v5a1 1 0 0 0 1 1h5' } },
    { tag: 'path', attrs: { d: 'M12 18v-6' } },
    { tag: 'path', attrs: { d: 'm9 15 3 3 3-3' } },
  ],
  cpu: [
    { tag: 'path', attrs: { d: 'M12 20v2' } },
    { tag: 'path', attrs: { d: 'M12 2v2' } },
    { tag: 'path', attrs: { d: 'M17 20v2' } },
    { tag: 'path', attrs: { d: 'M17 2v2' } },
    { tag: 'path', attrs: { d: 'M2 12h2' } },
    { tag: 'path', attrs: { d: 'M2 17h2' } },
    { tag: 'path', attrs: { d: 'M2 7h2' } },
    { tag: 'path', attrs: { d: 'M20 12h2' } },
    { tag: 'path', attrs: { d: 'M20 17h2' } },
    { tag: 'path', attrs: { d: 'M20 7h2' } },
    { tag: 'path', attrs: { d: 'M7 20v2' } },
    { tag: 'path', attrs: { d: 'M7 2v2' } },
    { tag: 'rect', attrs: { x: '4', y: '4', width: '16', height: '16', rx: '2' } },
    { tag: 'rect', attrs: { x: '8', y: '8', width: '8', height: '8', rx: '1' } },
  ],
  layers: [
    {
      tag: 'path',
      attrs: {
        d: 'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z',
      },
    },
    {
      tag: 'path',
      attrs: {
        d: 'M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12',
      },
    },
    {
      tag: 'path',
      attrs: {
        d: 'M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17',
      },
    },
  ],
  terminal: [
    { tag: 'path', attrs: { d: 'M12 19h8' } },
    { tag: 'path', attrs: { d: 'm4 17 6-6-6-6' } },
  ],
  'external-link': [
    { tag: 'path', attrs: { d: 'M15 3h6v6' } },
    { tag: 'path', attrs: { d: 'M10 14 21 3' } },
    {
      tag: 'path',
      attrs: { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' },
    },
  ],
  'circle-check': [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
    { tag: 'path', attrs: { d: 'm16 9-5.5 5.5L8 12' } },
  ],
  user: [
    {
      tag: 'path',
      attrs: { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' },
    },
    { tag: 'circle', attrs: { cx: '12', cy: '7', r: '4' } },
  ],
  target: [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '10' } },
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '6' } },
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '2' } },
  ],
  'layout-dashboard': [
    { tag: 'rect', attrs: { width: '7', height: '9', x: '3', y: '3', rx: '1' } },
    { tag: 'rect', attrs: { width: '7', height: '5', x: '14', y: '3', rx: '1' } },
    { tag: 'rect', attrs: { width: '7', height: '9', x: '14', y: '12', rx: '1' } },
    { tag: 'rect', attrs: { width: '7', height: '5', x: '3', y: '16', rx: '1' } },
  ],
  calendar: [
    { tag: 'path', attrs: { d: 'M8 2v3' } },
    { tag: 'path', attrs: { d: 'M16 2v3' } },
    { tag: 'rect', attrs: { x: '3', y: '3', width: '18', height: '18', rx: '2' } },
    { tag: 'path', attrs: { d: 'M3 9h18' } },
  ],
  'git-branch': [
    { tag: 'path', attrs: { d: 'M15 6a9 9 0 0 0-9 9V3' } },
    { tag: 'circle', attrs: { cx: '18', cy: '6', r: '3' } },
    { tag: 'circle', attrs: { cx: '6', cy: '18', r: '3' } },
  ],
  cloud: [
    {
      tag: 'path',
      attrs: { d: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z' },
    },
  ],
  monitor: [
    {
      tag: 'rect',
      attrs: { width: '20', height: '14', x: '2', y: '3', rx: '2' },
    },
    { tag: 'line', attrs: { x1: '8', x2: '16', y1: '21', y2: '21' } },
    { tag: 'line', attrs: { x1: '12', x2: '12', y1: '17', y2: '21' } },
  ],
  sun: [
    { tag: 'circle', attrs: { cx: '12', cy: '12', r: '4' } },
    { tag: 'path', attrs: { d: 'M12 2v2' } },
    { tag: 'path', attrs: { d: 'M12 20v2' } },
    { tag: 'path', attrs: { d: 'm4.93 4.93 1.41 1.41' } },
    { tag: 'path', attrs: { d: 'm17.66 17.66 1.41 1.41' } },
    { tag: 'path', attrs: { d: 'M2 12h2' } },
    { tag: 'path', attrs: { d: 'M20 12h2' } },
    { tag: 'path', attrs: { d: 'm6.34 17.66-1.41 1.41' } },
    { tag: 'path', attrs: { d: 'm19.07 4.93-1.41 1.41' } },
  ],
  moon: [
    {
      tag: 'path',
      attrs: {
        d: 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
      },
    },
  ],
};
