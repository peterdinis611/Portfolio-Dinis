import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { NotionSidebar } from '@/components/notion/NotionSidebar'
import { sx } from '@/lib/sx'
import { Button } from './button'
import { Sheet, SheetContent, SheetTrigger } from './sheet'

const styles = stylex.create({
  stage: {
    display: 'flex',
    minHeight: 360,
    alignItems: 'flex-start',
    padding: '1.5rem',
  },
  content: {
    padding: 0,
  },
  sidebar: {
    width: '100%',
    borderWidth: 0,
  },
})

const meta = {
  title: 'UI/Sheet',
  component: Sheet,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const MobileSidebar: Story = {
  render: () => {
    const [open, setOpen] = useState(true)

    return (
      <div {...sx(styles.stage)}>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button onClick={() => setOpen(true)}>Open mobile sidebar</Button>
          </SheetTrigger>
          <SheetContent side="left" className={sx(styles.content).className}>
            <NotionSidebar
              lang="en"
              route={{ page: 'projects' }}
              onNavigate={fn()}
              className={sx(styles.sidebar).className}
            />
          </SheetContent>
        </Sheet>
      </div>
    )
  },
}
