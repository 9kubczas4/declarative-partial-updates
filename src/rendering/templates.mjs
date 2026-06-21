import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const pagesDir = join(process.cwd(), 'pages');

export async function readPage(name) {
  return readFile(join(pagesDir, name), 'utf8');
}

export function fillTemplate(template, replacements) {
  return Object.entries(replacements).reduce(
    (html, [name, value]) => html.replaceAll(`{{${name}}}`, value),
    template,
  );
}

export function splitTemplate(template, marker) {
  const markerIndex = template.indexOf(marker);
  if (markerIndex === -1) {
    throw new Error(`Template marker not found: ${marker}`);
  }

  return [
    template.slice(0, markerIndex),
    template.slice(markerIndex + marker.length),
  ];
}
