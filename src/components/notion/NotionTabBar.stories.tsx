import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { NotionTabBar } from './NotionTabBar'

const styles = stylex.create({
  frame: {
    width: '100%',
    maxWidth: '48rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
})

const meta = {
  title: 'Notion/Legacy/TabBar',
  component: NotionTabBar,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    route: { page: 'about' } satisfies PortfolioRoute,
  },
  decorators: [
    (Story) => (
      <div {...sx(styles.frame)}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof NotionTabBar>

export default meta
type Story = StoryObj<typeof meta>

export const About: Story = {}

export const ProjectFile: Story = {
  args: {
    route: { page: 'projects', projectId: 'scribe-notes' },
  },
}
