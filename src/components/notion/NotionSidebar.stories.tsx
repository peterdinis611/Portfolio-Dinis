import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { fn } from 'storybook/test'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { NotionSidebar } from './NotionSidebar'

const styles = stylex.create({
  frame: {
    display: 'flex',
    height: 640,
    width: 260,
    borderRightWidth: 1,
    borderRightStyle: 'solid',
    borderRightColor: colors.sidebarBorder,
    backgroundColor: colors.sidebar,
  },
})

const meta = {
  title: 'Notion/Legacy/Sidebar',
  component: NotionSidebar,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    lang: 'en',
    route: { page: 'about' } satisfies PortfolioRoute,
    onNavigate: fn(),
    onCollapse: fn(),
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
  },
} satisfies Meta<typeof NotionSidebar>

export default meta
type Story = StoryObj<typeof meta>

export const About: Story = {}

export const ProjectsExpanded: Story = {
  args: {
    route: { page: 'projects' },
  },
}

export const ProjectDetail: Story = {
  args: {
    route: { page: 'projects', projectId: 'boom-scope' },
  },
}

export const Contact: Story = {
  args: {
    route: { page: 'contact' },
  },
}

export const Slovak: Story = {
  args: {
    lang: 'sk',
    route: { page: 'experience' },
  },
}
