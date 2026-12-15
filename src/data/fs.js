// The site's file system: one tree drives folders, Find, Run and MS-DOS.
// Item types: folder (children), doc (opens in Notepad), app (opens a window), link (opens a website).
import {
  LINKS, RESUME, HIDAYAH_README, FINDUSTAD_README, ML_NOTE, SPACEX_NOTE,
  IRONPULSE_NOTE, FILMHEX_NOTE, HELP_TEXT, RECYCLE_NOTES,
} from './content';

export const icon = (name) => `icons/${name}.png`;
export const HIDAYAH_ICON = 'apps/hidayah/favicon.ico';

const doc = (name, text, ic = 'notepad-5') => ({ name, type: 'doc', text, icon: icon(ic) });
const link = (name, href) => ({ name, type: 'link', href, icon: icon('world-0') });

export const PROJECTS = {
  name: 'My Projects',
  type: 'folder',
  children: [
    {
      name: 'Hidayah',
      type: 'folder',
      children: [
        doc('README.txt', HIDAYAH_README),
        { name: 'Hidayah.exe', type: 'app', window: 'hidayahApp', icon: HIDAYAH_ICON },
        link('Source code', LINKS.hidayah),
      ],
    },
    {
      name: 'Findustad',
      type: 'folder',
      children: [doc('README.txt', FINDUSTAD_README)],
    },
    {
      name: 'Data Science',
      type: 'folder',
      children: [
        doc('ML Specialization.txt', ML_NOTE),
        doc('SpaceX Falcon 9.txt', SPACEX_NOTE),
        doc('IronPulse.txt', IRONPULSE_NOTE),
        link('Notebooks on GitHub', LINKS.github + '?tab=repositories'),
      ],
    },
    link('More on GitHub', LINKS.github),
  ],
};

export const DOCUMENTS = {
  name: 'My Documents',
  type: 'folder',
  children: [doc('Resume.txt', RESUME), doc('Help.txt', HELP_TEXT, 'help_book_small-0')],
};

export const FILMHEX = {
  name: 'FilmHex',
  type: 'folder',
  children: [doc('About FilmHex.txt', FILMHEX_NOTE), link('filmhex.com', LINKS.filmhex)],
};

export const RECYCLE_BIN = {
  name: 'Recycle Bin',
  type: 'folder',
  children: [
    doc('LUTs.zip', RECYCLE_NOTES.luts, 'file_set-0'),
    doc('bugs.txt', RECYCLE_NOTES.bugs),
    doc('portfolio_FINAL_final_v7.html', RECYCLE_NOTES.final, 'html-0'),
  ],
};

export const ROOT = {
  name: 'C:',
  type: 'folder',
  children: [PROJECTS, DOCUMENTS, FILMHEX, RECYCLE_BIN],
};

// Every item with its full path, for Find, Run and MS-DOS.
export function flatten(node = ROOT, path = []) {
  const here = [...path, node.name];
  const self = { ...node, path: here.join('\\') };
  if (node.type !== 'folder') return [self];
  return [self, ...node.children.flatMap((c) => flatten(c, here))];
}

// Look up a folder by a list of names below ROOT.
export function findFolder(names) {
  let node = ROOT;
  for (const n of names) {
    node = node.children?.find((c) => c.type === 'folder' && c.name.toLowerCase() === n.toLowerCase());
    if (!node) return null;
  }
  return node;
}
