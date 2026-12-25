import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { Badge } from './badge'

const styles = stylex.create({
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
})

const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: {
    children: 'Open to work',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outline', 'success'],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: 'outline', children: 'Outline' },
}

export const Success: Story = {
  args: { variant: 'success', children: 'Success' },
}

export const AllVariants: Story = {
  render: () => (
    <div {...sx(styles.row)}>
      <Badge>Default</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success">Success</Badge>
    </div>
  ),
}
