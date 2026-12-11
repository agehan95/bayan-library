import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const k = (await getCollection('khutbahs', e => !e.data.draft)).map(e => ({ ...e, base: 'khutbahs' }));
  const p = (await getCollection('prep', e => !e.data.draft)).map(e => ({ ...e, base: 'prep' }));
  const items = [...k, ...p].sort((a, b) => +b.data.date - +a.data.date).map(e => ({
    title: e.data.title,
    pubDate: e.data.date,
    description: e.data.summary ?? '',
    link: `/${e.base}/${e.id}/`,
  }));
  return rss({ title: 'Bayan Library', description: 'Khutbahs and competition prep from Bayan Institute', site: context.site, items });
}
