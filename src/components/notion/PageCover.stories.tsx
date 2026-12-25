import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { PageCover } from './PageCover'

const styles = stylex.create({
  stack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    backgroundColor: colors.background,
    padding: '1rem',
  },
  label: {
    marginBottom: '0.25rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
})

const meta = {
  title: 'Notion/PageCover',
  component: PageCover,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['about', 'tech', 'experience', 'projects', 'contact'],
    },
    projectId: {
      control: 'select',
      options: [undefined, 'scribe-notes', 'boom-scope', 'pulse-apiclient', 'spst-kniznica'],
    },
  },
} satisfies Meta<typeof PageCover>

export default meta
type Story = StoryObj<typeof meta>

export const About: Story = {
  args: { variant: 'about' },
}

export const Projects: Story = {
  args: { variant: 'projects' },
}

export const Experience: Story = {
  args: { variant: 'experience' },
}

export const ProjectDetail: Story = {
  args: { projectId: 'boom-scope' },
}

export const AllVariants: Story = {
  args: { variant: 'about' },
  render: () => (
    <div {...sx(styles.stack)}>
      {(['about', 'tech', 'experience', 'projects', 'contact'] as const).map((variant) => (
        <div key={variant}>
          <p {...sx(styles.label)}>{variant}</p>
          <PageCover variant={variant} />
        </div>
      ))}
    </div>
  ),
}
