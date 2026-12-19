import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'
import { notes } from '@/data/notes'
import { StreamingStage } from '@/storybook/streaming-stage'
import { NoteDetailPage } from './NoteDetailPage'

const pageDecorator: Decorator = (Story) => (
  <StreamingStage>
    <Story />
  </StreamingStage>
)

const meta = {
  title: 'Pages/NoteDetail',
  component: NoteDetailPage,
  parameters: { layout: 'fullscreen', pathname: '/en/notes/design-systems' },
  decorators: [pageDecorator],
  args: {
    lang: 'en',
    noteId: 'design-systems',
  },
  argTypes: {
    lang: { control: 'select', options: ['en', 'sk'] },
    noteId: {
      control: 'select',
      options: notes.map((note) => note.id),
    },
  },
} satisfies Meta<typeof NoteDetailPage>

export default meta
type Story = StoryObj<typeof meta>

export const DesignSystems: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk', noteId: 'design-systems' },
  parameters: { pathname: '/sk/notes/design-systems' },
}

export const NotFound: Story = {
  args: { noteId: 'missing-note' },
  parameters: { pathname: '/en/notes/missing-note' },
}
