import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Button } from '@/components/ui/button'
import { ProfileDialog } from './ProfileDialog'

function ProfilePlayground({ lang }: { lang: 'en' | 'sk' }) {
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
      <Button onClick={() => setOpen(true)}>{lang === 'sk' ? 'Profil' : 'Profile'}</Button>
      <ProfileDialog lang={lang} open={open} onOpenChange={setOpen} />
    </div>
  )
}

const meta = {
  title: 'Streaming/ProfileDialog',
  component: ProfileDialog,
  parameters: { layout: 'fullscreen', pathname: '/en' },
  args: {
    lang: 'en',
    open: true,
    onOpenChange: fn(),
  },
} satisfies Meta<typeof ProfileDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  render: () => <ProfilePlayground lang="en" />,
}

export const Slovak: Story = {
  args: { lang: 'sk' },
  render: () => <ProfilePlayground lang="sk" />,
}
