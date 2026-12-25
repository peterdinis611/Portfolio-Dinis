import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { Spinner } from './spinner'

const styles = stylex.create({
  muted: {
    borderRadius: '0.5rem',
    backgroundColor: colors.muted,
    paddingInline: '2rem',
    paddingBlock: '1.5rem',
  },
})

const meta = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }

export const OnMuted: Story = {
  render: () => (
    <div {...sx(styles.muted)}>
      <Spinner size="lg" label="Loading" />
    </div>
  ),
}
