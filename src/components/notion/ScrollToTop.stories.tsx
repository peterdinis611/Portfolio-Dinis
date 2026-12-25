import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { ScrollToTop } from './ScrollToTop'

const styles = stylex.create({
  stage: {
    position: 'relative',
    height: 480,
  },
  pane: {
    height: '100%',
    overflowY: 'auto',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
    backgroundColor: colors.background,
    padding: '1.5rem',
  },
  hint: {
    marginBottom: '1rem',
    fontSize: 14,
    color: colors.mutedForeground,
  },
  row: {
    marginBottom: '0.75rem',
    fontSize: 15,
    lineHeight: 1.625,
    color: colors.foreground,
  },
})

const meta = {
  title: 'Shell/ScrollToTop',
  component: ScrollToTop,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    lang: 'en',
    targetId: 'story-scroll-pane',
  },
  decorators: [
    (Story) => (
      <div {...sx(styles.stage)}>
        <div id="story-scroll-pane" {...sx(styles.pane)}>
          <p {...sx(styles.hint)}>Scroll down to reveal the floating button.</p>
          {Array.from({ length: 40 }, (_, index) => `row-${index + 1}`).map((id, index) => (
            <p key={id} {...sx(styles.row)}>
              Portfolio section placeholder #{index + 1}. Keep scrolling past 320px.
            </p>
          ))}
        </div>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ScrollToTop>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Slovak: Story = {
  args: { lang: 'sk' },
}
