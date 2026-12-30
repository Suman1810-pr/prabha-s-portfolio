import { site } from '@/data/content';

export default function manifest() {
  return {
    name: `${site.name} | Portfolio`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#080412',
    theme_color: '#A855F7',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
