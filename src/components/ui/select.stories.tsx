import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select'

const styles = stylex.create({
  trigger: {
    minWidth: '9.5rem',
  },
})

const meta = {
  title: 'UI/Select',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj

export const NotionSort: Story = {
  render: () => (
    <Select defaultValue="newest">
      <SelectTrigger aria-label="Sort" className={sx(styles.trigger).className}>
        <SelectValue placeholder="Sort" />
      </SelectTrigger>
      <SelectContent align="end">
        <SelectItem value="newest">Newest</SelectItem>
        <SelectItem value="reading">Reading time</SelectItem>
        <SelectItem value="az">A–Z</SelectItem>
      </SelectContent>
    </Select>
  ),
}
