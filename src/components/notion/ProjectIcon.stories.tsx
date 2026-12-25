import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { ProjectIcon } from './ProjectIcon'

const styles = stylex.create({
  row: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: '0.75rem',
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.375rem',
  },
  label: {
    fontSize: 11,
    color: colors.mutedForeground,
  },
})

const meta = {
  title: 'Notion/ProjectIcon',
  component: ProjectIcon,
  args: {
    projectId: 'boom-scope',
    size: 'md',
  },
  argTypes: {
    projectId: {
      control: 'select',
      options: ['scribe-notes', 'boom-scope', 'pulse-apiclient', 'spst-kniznica'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof ProjectIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Large: Story = {
  args: { size: 'lg' },
}

export const AllProjects: Story = {
  render: () => (
    <div {...sx(styles.row)}>
      {(['scribe-notes', 'boom-scope', 'pulse-apiclient', 'spst-kniznica'] as const).map((id) => (
        <div key={id} {...sx(styles.item)}>
          <ProjectIcon projectId={id} size="md" />
          <span {...sx(styles.label)}>{id}</span>
        </div>
      ))}
    </div>
  ),
}
