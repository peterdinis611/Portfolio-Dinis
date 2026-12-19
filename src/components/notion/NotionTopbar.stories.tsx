import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import type { PortfolioRoute } from '@/lib/portfolio-route'
import { NotionTopbar } from './NotionTopbar'

const meta = {
  title: 'Notion/Legacy/Topbar',
  component: NotionTopbar,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    lang: 'en',
    theme: 'light',
    animations: 'on',
    route: { page: 'about' } satisfies PortfolioRoute,
    sidebarCollapsed: false,
    onMenu: fn(),
    onOpenSidebar: fn(),
    onOpenSearch: fn(),
    onLang: fn(),
    onTheme: fn(),
    onAnimations: fn(),
  },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
    theme: { control: 'select', options: ['light', 'dark'] },
    animations: { control: 'select', options: ['on', 'off'] },
  },
} satisfies Meta<typeof NotionTopbar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SidebarCollapsed: Story = {
  args: {
    sidebarCollapsed: true,
  },
}

export const ProjectRoute: Story = {
  args: {
    route: { page: 'projects', projectId: 'scribe-notes' },
  },
}

export const DarkTheme: Story = {
  args: {
    theme: 'dark',
    route: { page: 'tech' },
  },
}
