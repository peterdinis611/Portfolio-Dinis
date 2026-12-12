import type { Meta, StoryObj } from '@storybook/react-vite'
import { PreloadScreen } from './PreloadScreen'

const meta = {
  title: 'Chrome/PreloadScreen',
  component: PreloadScreen,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    lang: 'en',
    force: true,
  },
} satisfies Meta<typeof PreloadScreen>

export default meta
type Story = StoryObj<typeof meta>

export const ChristmasIntro: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk', force: true },
}
