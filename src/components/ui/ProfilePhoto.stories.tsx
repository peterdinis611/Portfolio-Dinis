import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { ProfilePhoto } from './ProfilePhoto'

const styles = stylex.create({
  photo: {
    overflow: 'hidden',
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: colors.border,
  },
  default: {
    height: '6rem',
    width: '6rem',
    borderRadius: 18,
    boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
  },
  large: {
    height: '10rem',
    width: '10rem',
    borderRadius: 28,
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
  },
  circle: {
    height: '5rem',
    width: '5rem',
    borderRadius: 9999,
  },
})

const meta = {
  title: 'UI/ProfilePhoto',
  component: ProfilePhoto,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ProfilePhoto>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    className: sx(styles.photo, styles.default).className,
  },
}

export const Large: Story = {
  args: {
    className: sx(styles.photo, styles.large).className,
    priority: true,
  },
}

export const Circle: Story = {
  args: {
    className: sx(styles.photo, styles.circle).className,
  },
}
