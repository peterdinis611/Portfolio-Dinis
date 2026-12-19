import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Peter Dinis — Portfolio',
    short_name: 'Peter Dinis',
    description: 'Medior Full-Stack Developer portfolio',
    start_url: '/',
    display: 'standalone',
    background_color: '#040714',
    theme_color: '#040714',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  }
}
