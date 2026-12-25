import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { Button } from './button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from './dialog'

const styles = stylex.create({
  content: {
    padding: '1.25rem',
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
  },
  description: {
    marginTop: '0.25rem',
    fontSize: 13,
    color: colors.mutedForeground,
  },
  actions: {
    marginTop: '1rem',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '0.5rem',
  },
})

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent className={sx(styles.content).className}>
        <DialogTitle className={sx(styles.title).className}>Quick find</DialogTitle>
        <DialogDescription className={sx(styles.description).className}>
          Search pages, projects, and technologies.
        </DialogDescription>
        <div {...sx(styles.actions)}>
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Continue</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  ),
}
