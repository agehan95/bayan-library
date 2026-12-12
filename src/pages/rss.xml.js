import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const pages = await getCollection('docs', (e) => !e.data.draft && e.data.date);
  const items = pages.sort((a, b) => +b.data.date - +a.data.date).map((e) => ({
    title: e.data.title,
    pubDate: e.data.date,
    description: e.data.description ?? '',
    link: `/${e.id}/`,
  }));
  return rss({ title: 'Bayan Learn', description: 'Open learning resources from Bayan Institute', site: context.site, items });
}
