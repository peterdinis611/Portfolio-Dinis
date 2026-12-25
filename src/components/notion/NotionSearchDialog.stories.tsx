import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { sx } from '@/lib/sx'
import { NotionSearchDialog } from './NotionSearchDialog'

const styles = stylex.create({
  stage: {
    display: 'flex',
    minHeight: 240,
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: '2rem',
  },
})

function SearchPlayground({
  lang,
  initialOpen = true,
}: {
  lang: 'en' | 'sk'
  initialOpen?: boolean
}) {
  const [open, setOpen] = useState(initialOpen)

  return (
    <div {...sx(styles.stage)}>
      <Button onClick={() => setOpen(true)}>Open search</Button>
      <NotionSearchDialog
        lang={lang}
        open={open}
        onOpenChange={setOpen}
        onNavigate={fn()}
        actions={{
          theme: 'light',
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
  title: 'Notion/Legacy/SearchDialog',
  component: NotionSearchDialog,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof NotionSearchDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  args: {
    lang: 'en',
    open: true,
    onOpenChange: fn(),
    onNavigate: fn(),
    actions: {
      theme: 'light',
      animations: 'on',
      onToggleTheme: fn(),
      onToggleLang: fn(),
      onToggleAnimations: fn(),
    },
  },
  render: (args) => <SearchPlayground lang={args.lang} initialOpen />,
}

export const Slovak: Story = {
  args: {
    lang: 'sk',
    open: true,
    onOpenChange: fn(),
    onNavigate: fn(),
    actions: {
      theme: 'light',
      animations: 'on',
      onToggleTheme: fn(),
      onToggleLang: fn(),
      onToggleAnimations: fn(),
    },
  },
  render: (args) => <SearchPlayground lang={args.lang} initialOpen />,
}
