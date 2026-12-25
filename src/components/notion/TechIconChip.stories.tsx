import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { techCategories } from '@/data/technologies'
import { sx } from '@/lib/sx'
import { TechIconChip } from './TechIconChip'

const styles = stylex.create({
  list: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
})

const frontend = techCategories.find((c) => c.id === 'frontend')!.items
const backend = techCategories.find((c) => c.id === 'backend')!.items

const meta = {
  title: 'Notion/TechIconChip',
  component: TechIconChip,
  args: {
    item: frontend[5],
  },
} satisfies Meta<typeof TechIconChip>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {}

export const Frontend: Story = {
  args: { item: frontend[0] },
  render: () => (
    <ul {...sx(styles.list)}>
      {frontend.map((item) => (
        <TechIconChip key={item.id} item={item} />
      ))}
    </ul>
  ),
}

export const Backend: Story = {
  args: { item: backend[0] },
  render: () => (
    <ul {...sx(styles.list)}>
      {backend.map((item) => (
        <TechIconChip key={item.id} item={item} />
      ))}
    </ul>
  ),
}
