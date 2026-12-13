// Sections of the site, in menu order. A section appears only once it has a published page.
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const all = [
  { dir: 'khutbahs', label: 'Khutbahs', about: 'Friday khutbah texts and their sources.' },
  { dir: 'quran', label: 'Quran', about: 'Surah studies: context, lessons and practice.' },
  { dir: 'hadith', label: 'Hadith', about: 'Al-Nawawi’s Forty and other hadith, explained.' },
  { dir: 'seerah', label: 'Seerah', about: 'The life of the Prophet, peace be upon him.' },
  { dir: 'companions', label: 'Companions', about: 'Lives and lessons of the Companions.' },
  { dir: 'competition-prep', label: 'Competition Prep', about: 'Study guides for youth competitions.' },
];

const isPublished = (file) => {
  const front = readFileSync(file, 'utf8').split(/^---\s*$/m)[1] ?? '';
  return !/^draft:\s*true\s*$/m.test(front);
};

// includeDrafts is for local preview (npm run dev), so unfinished pages can be seen.
export function visibleSections(includeDrafts = false) {
  return all.filter(({ dir }) => {
    const path = `./src/content/docs/${dir}`;
    if (!existsSync(path)) return false;
    return readdirSync(path, { recursive: true })
      .filter((f) => /\.mdx?$/.test(f))
      .filter((f) => !/^index\.mdx?$/.test(f)) // a list page alone is not material
      .some((f) => includeDrafts || isPublished(`${path}/${f}`));
  });
}
