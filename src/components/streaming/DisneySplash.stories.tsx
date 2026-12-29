import type { Meta, StoryObj } from '@storybook/react-vite'
import { DisneySplash } from './DisneySplash'

const meta = {
  title: 'Streaming/DisneySplash',
  component: DisneySplash,
  parameters: { layout: 'fullscreen' },
  args: {
    lang: 'en',
    variant: 'fullscreen',
    celebration: 'nye',
  },
} satisfies Meta<typeof DisneySplash>

export default meta
type Story = StoryObj<typeof meta>

export const NewYear: Story = {}

export const Birthday: Story = {
  args: { celebration: 'birthday', lang: 'sk' },
}

export const Inline: Story = {
  args: { variant: 'inline', celebration: 'nye' },
}

export const BirthdayInline: Story = {
  args: { variant: 'inline', celebration: 'birthday', lang: 'sk' },
}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
