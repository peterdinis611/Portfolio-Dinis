import type { Meta, StoryObj } from '@storybook/react-vite'
import { DisneySplash } from './DisneySplash'

const meta = {
  title: 'Streaming/DisneySplash',
  component: DisneySplash,
  parameters: { layout: 'fullscreen' },
  args: {
    lang: 'en',
    variant: 'fullscreen',
    newYear: true,
  },
} satisfies Meta<typeof DisneySplash>

export default meta
type Story = StoryObj<typeof meta>

export const NewYear: Story = {}

export const Inline: Story = {
  args: { variant: 'inline', newYear: true },
}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
