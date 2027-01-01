import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { visibleSections } from './sections.mjs';

const sections = visibleSections(process.argv.includes('dev'));

export default defineConfig({
  site: 'https://learn.bayaninstitute.net',
  // Hidden pages: old links still land somewhere useful.
  redirects: {
    '/competition-prep/join-the-competition': '/competition-prep/',
    '/competition-prep/focus-12-and-over': '/competition-prep/12-and-over/',
  },
  integrations: [
    starlight({
      title: 'Bayan Learn',
      logo: { src: './src/assets/bayan-logo.png', alt: '' },
      favicon: '/favicon.png',
      pagination: false,
      description: 'Open learning resources from Bayan Institute.',
      sidebar: [
        { label: 'Home', link: '/' },
        ...sections.map(({ dir, label }) => ({ label, items: [{ autogenerate: { directory: dir } }] })),
      ],
      components: { Footer: './src/components/Footer.astro' },
      head: [
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter:wght@400;500;600;700&display=swap' } },
        { tag: 'link', attrs: { rel: 'alternate', type: 'application/rss+xml', title: 'Bayan Learn', href: '/rss.xml' } }],
      customCss: ['./src/styles/custom.css'],
    }),
  ],
});
