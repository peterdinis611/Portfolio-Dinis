import type { Decorator, Preview } from '@storybook/react-vite'
import { type ReactNode, useRef } from 'react'
import { RoutePendingProvider } from '../src/components/notion/RoutePending'
import { AppProviders } from '../src/context/AppProviders'
import {
  introSessionKey,
  readCelebrationOverride,
  resolveCelebration,
} from '../src/lib/celebration'
import { CONTINUE_RESTORE_KEY, CONTINUE_STORAGE_KEY } from '../src/lib/continue-browsing'
import { setMockLocation } from './mocks/navigation'
import { disneyTheme } from './theme'
import '../src/index.css'

type StoryFrameProps = {
  children: ReactNode
  storyId: string
  pathname: string
  skipIntro: boolean
  keepContinue: boolean
  padded: boolean
}

function StoryFrame({
  children,
  storyId,
  pathname,
  skipIntro,
  keepContinue,
  padded,
}: StoryFrameProps) {
  const appliedKey = useRef<string | null>(null)
  const setupKey = `${storyId}|${pathname}|${skipIntro}|${keepContinue}`

  if (appliedKey.current !== setupKey) {
    appliedKey.current = setupKey
    setMockLocation(pathname)
    try {
      const celebration = resolveCelebration(
        new Date(),
        readCelebrationOverride(window.location.search),
      )
      const introKey = introSessionKey(celebration)
      if (skipIntro) sessionStorage.setItem(introKey, '1')
      else sessionStorage.removeItem(introKey)
      if (!keepContinue) {
        localStorage.removeItem(CONTINUE_STORAGE_KEY)
        sessionStorage.removeItem(CONTINUE_RESTORE_KEY)
        window.dispatchEvent(new Event('portfolio:continue'))
      }
    } catch {
      /* ignore */
    }
  }

  return (
    <AppProviders>
      <RoutePendingProvider>
        {padded ? (
          <div
            style={{
              minHeight: 160,
              background: 'var(--background)',
              padding: '1.5rem',
              color: 'var(--foreground)',
            }}
          >
            {children}
          </div>
        ) : (
          <div
            style={{
              minHeight: '100dvh',
              background: 'var(--background)',
              color: 'var(--foreground)',
            }}
          >
            {children}
          </div>
        )}
      </RoutePendingProvider>
    </AppProviders>
  )
}

const withProviders: Decorator = (Story, context) => {
  const layout = context.parameters.layout
  const padded = !(layout === 'fullscreen' || context.parameters.bare === true)
  const pathname = (context.parameters.pathname as string | undefined) ?? '/en'
  const skipIntro = context.parameters.skipIntro !== false
  const keepContinue = context.parameters.keepContinue === true

  return (
    <StoryFrame
      storyId={context.id}
      pathname={pathname}
      skipIntro={skipIntro}
      keepContinue={keepContinue}
      padded={padded}
    >
      <Story />
    </StoryFrame>
  )
}

const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme as 'light' | 'dark') ?? 'dark'
  document.documentElement.dataset.theme = theme
  document.documentElement.dataset.animations = 'on'
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.setProperty(
    '--font-montserrat',
    '"Montserrat", ui-sans-serif, sans-serif',
  )
  document.documentElement.style.setProperty(
    '--font-jakarta',
    '"Plus Jakarta Sans", ui-sans-serif, sans-serif',
  )
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {
    /* ignore */
  }
  return <Story />
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'padded',
    backgrounds: { disable: true },
    docs: {
      theme: disneyTheme,
    },
    options: {
      storySort: {
        order: [
          'Shell',
          [
            'PortfolioApp',
            [
              'About',
              'Projects',
              'Project Detail',
              'Notes',
              'Note Detail',
              'Tech',
              'Experience',
              'Cv',
              'Contact',
              'Slovak Dark',
            ],
            'StreamingHeader',
            'StreamingSidebar',
            'StreamingSearchDialog',
            'ScrollToTop',
          ],
          'Streaming',
          'Pages',
          [
            'About',
            'Projects',
            'ProjectDetail',
            'Notes',
            'NoteDetail',
            'Tech',
            'Experience',
            'CV',
            'Contact',
            'Error',
            'NotFound',
          ],
          'Notion',
          ['PageCover', 'ProjectIcon', '*'],
          'UI',
          'Icons',
          'Chrome',
        ],
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Streaming navy / light theme',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'light', title: 'Light', icon: 'sun' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
  },
  decorators: [withTheme, withProviders],
  tags: ['autodocs'],
}

export default preview
