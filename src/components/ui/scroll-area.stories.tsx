import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { ScrollArea } from './scroll-area'

const styles = stylex.create({
  area: {
    height: '12rem',
    width: '18rem',
    borderRadius: '0.375rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    padding: '0.75rem',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    paddingRight: '0.75rem',
    fontSize: 13,
    color: colors.foreground,
  },
})

const meta = {
  title: 'UI/ScrollArea',
  component: ScrollArea,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ScrollArea className={sx(styles.area).className}>
      <div {...sx(styles.list)}>
        {Array.from({ length: 24 }, (_, index) => `row-${index + 1}`).map((id, index) => (
          <p key={id}>Sidebar row #{index + 1}</p>
        ))}
      </div>
    </ScrollArea>
  ),
}
