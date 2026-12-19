import type { Meta, StoryObj } from '@storybook/react-vite'
import { DisneySplash } from './DisneySplash'

const meta = {
  title: 'Streaming/DisneySplash',
  component: DisneySplash,
  parameters: { layout: 'fullscreen' },
  args: {
    lang: 'en',
    variant: 'fullscreen',
    festive: true,
  },
} satisfies Meta<typeof DisneySplash>

export default meta
type Story = StoryObj<typeof meta>

export const Festive: Story = {}

export const Inline: Story = {
  args: { variant: 'inline', festive: true },
}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
