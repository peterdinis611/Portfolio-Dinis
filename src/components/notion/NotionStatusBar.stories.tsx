import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { NotionStatusBar } from './NotionStatusBar'

const styles = stylex.create({
  frame: {
    width: '100%',
    maxWidth: '48rem',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
  },
})

const meta = {
  title: 'Notion/Legacy/StatusBar',
  component: NotionStatusBar,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    lang: 'en',
    theme: 'light',
    route: { page: 'about' } satisfies PortfolioRoute,
  },
  decorators: [
    (Story) => (
      <div {...sx(styles.frame)}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
    theme: { control: 'select', options: ['light', 'dark'] },
  },
} satisfies Meta<typeof NotionStatusBar>

export default meta
type Story = StoryObj<typeof meta>

export const About: Story = {}

export const ProjectDetail: Story = {
  args: {
    route: { page: 'projects', projectId: 'boom-scope' },
  },
}

export const Dark: Story = {
  args: {
    theme: 'dark',
    route: { page: 'contact' },
  },
}
