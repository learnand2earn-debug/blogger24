import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'UbaidBlogs — Knowledge • Technology • Success',
    short_name: 'UbaidBlogs',
    description:
      'Your premier tech destination for Artificial Intelligence, Web Development, SEO, Digital Marketing, and Productivity tutorials.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07090D',
    theme_color: '#FFD21F',
    icons: [
      {
        src: '/favicon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
