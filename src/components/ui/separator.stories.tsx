import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { Separator } from './separator'

const styles = stylex.create({
  horizontal: {
    width: '100%',
    maxWidth: '24rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  caption: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  vertical: {
    display: 'flex',
    height: '3rem',
    alignItems: 'center',
    gap: '0.75rem',
  },
  label: {
    fontSize: 14,
  },
})

const meta = {
  title: 'UI/Separator',
  component: Separator,
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div {...sx(styles.horizontal)}>
      <p {...sx(styles.caption)}>Above</p>
      <Separator />
      <p {...sx(styles.caption)}>Below</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div {...sx(styles.vertical)}>
      <span {...sx(styles.label)}>SK</span>
      <Separator orientation="vertical" />
      <span {...sx(styles.label)}>EN</span>
    </div>
  ),
}
