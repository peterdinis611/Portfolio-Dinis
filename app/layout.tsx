import type { Metadata } from 'next'
import { Montserrat, Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
import '@/index.css'
import { introBootScript } from '@/lib/intro-boot'
import { getSiteUrl, seoCopy } from '@/lib/seo'

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  variable: '--font-montserrat',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: 'variable',
  variable: '--font-jakarta',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: seoCopy.sk.title,
  description: seoCopy.sk.description,
}

/** Streaming UI defaults to dark navy; still respects saved preference. */
const themeBootScript = `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t!=='dark'&&t!=='light'){var m=document.cookie.match(/(?:^|; )portfolio-theme=(dark|light)/);t=m?m[1]:'dark'}var a=localStorage.getItem('portfolio-animations')||'on';var r=document.documentElement;r.dataset.theme=t;r.classList.toggle('dark',t==='dark');r.dataset.animations=a}catch(e){}})();${introBootScript()}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="sk"
      className={`${montserrat.variable} ${jakarta.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        <link rel="preload" as="image" href="/profile/avatar-256.webp" type="image/webp" />
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBootScript}
        </Script>
        {children}
      </body>
    </html>
  )
}
