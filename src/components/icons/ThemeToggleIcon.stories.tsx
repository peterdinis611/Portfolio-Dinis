import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { ThemeToggleIcon } from './ThemeToggleIcon'

const styles = stylex.create({
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    color: colors.foreground,
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
  },
  label: {
    fontSize: 11,
    color: colors.mutedForeground,
  },
})

const meta = {
  title: 'Icons/ThemeToggleIcon',
  component: ThemeToggleIcon,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    theme: {
      control: 'select',
      options: ['light', 'dark'],
    },
  },
} satisfies Meta<typeof ThemeToggleIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {
  args: { theme: 'light' },
}

export const Dark: Story = {
  args: { theme: 'dark' },
}

export const Both: Story = {
  args: { theme: 'light' },
  render: () => (
    <div {...sx(styles.row)}>
      <div {...sx(styles.item)}>
        <ThemeToggleIcon theme="light" />
        <span {...sx(styles.label)}>light → moon</span>
      </div>
      <div {...sx(styles.item)}>
        <ThemeToggleIcon theme="dark" />
        <span {...sx(styles.label)}>dark → sun</span>
      </div>
    </div>
  ),
}
