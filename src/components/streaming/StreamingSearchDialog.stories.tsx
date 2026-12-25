import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { StreamingSearchDialog } from './StreamingSearchDialog'

function SearchPlayground({ lang }: { lang: 'en' | 'sk' }) {
  const [open, setOpen] = useState(true)

  return (
    <div
      className="streaming-app"
      style={{
        display: 'flex',
        minHeight: 320,
        alignItems: 'flex-start',
        justifyContent: 'center',
        background: 'var(--background)',
        padding: '2rem',
      }}
    >
      <Button onClick={() => setOpen(true)}>{lang === 'sk' ? 'Hľadať' : 'Search'}</Button>
      <StreamingSearchDialog
        lang={lang}
        open={open}
        onOpenChange={setOpen}
        onNavigate={fn()}
        actions={{
          theme: 'dark',
          animations: 'on',
          onToggleTheme: fn(),
          onToggleLang: fn(),
          onToggleAnimations: fn(),
        }}
      />
    </div>
  )
}

const meta = {
  title: 'Shell/StreamingSearchDialog',
  component: StreamingSearchDialog,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    lang: 'en',
    open: true,
    onOpenChange: fn(),
    onNavigate: fn(),
    actions: {
      theme: 'dark',
      animations: 'on',
      onToggleTheme: fn(),
      onToggleLang: fn(),
      onToggleAnimations: fn(),
    },
  },
} satisfies Meta<typeof StreamingSearchDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  render: () => <SearchPlayground lang="en" />,
}

export const Slovak: Story = {
  args: { lang: 'sk' },
  render: () => <SearchPlayground lang="sk" />,
}
