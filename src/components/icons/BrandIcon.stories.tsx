import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { BrandIcon } from './BrandIcon'

const styles = stylex.create({
  icon: {
    height: '2rem',
    width: '2rem',
  },
  stack: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '1rem',
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.375rem',
  },
  label: {
    fontSize: 11,
    color: colors.mutedForeground,
  },
})

const meta = {
  title: 'Icons/BrandIcon',
  component: BrandIcon,
  args: {
    slug: 'react',
    label: 'React',
    className: sx(styles.icon).className,
  },
  argTypes: {
    slug: {
      control: 'select',
      options: [
        'react',
        'typescript',
        'nextdotjs',
        'tanstack',
        'reactquery',
        'drizzle',
        'authjs',
        'nodedotjs',
        'nestjs',
        'postgresql',
        'docker',
        'github',
      ],
    },
  },
} satisfies Meta<typeof BrandIcon>

export default meta
type Story = StoryObj<typeof meta>

export const React: Story = {}

export const Stack: Story = {
  render: () => (
    <div {...sx(styles.stack)}>
      {[
        'react',
        'typescript',
        'nextdotjs',
        'tanstack',
        'reactquery',
        'drizzle',
        'authjs',
        'nodedotjs',
        'nestjs',
        'postgresql',
        'docker',
        'github',
      ].map((slug) => (
        <div key={slug} {...sx(styles.item)}>
          <BrandIcon slug={slug} className={sx(styles.icon).className} label={slug} />
          <span {...sx(styles.label)}>{slug}</span>
        </div>
      ))}
    </div>
  ),
}
