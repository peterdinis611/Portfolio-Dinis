import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'
import { EmailDisplay } from './EmailDisplay'
import { ExternalLink } from './ExternalLink'
import { MailtoLink } from './MailtoLink'

const styles = stylex.create({
  emailStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    fontSize: 15,
  },
  medium: {
    fontWeight: 500,
  },
  link: {
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  external: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: 15,
  },
})

const meta = {
  title: 'UI/Links',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Email: Story = {
  render: () => (
    <div {...sx(styles.emailStack)}>
      <p>
        Display: <EmailDisplay className={sx(styles.medium).className} />
      </p>
      <p>
        Mailto:{' '}
        <MailtoLink className={sx(styles.link).className}>
          <EmailDisplay />
        </MailtoLink>
      </p>
    </div>
  ),
}

export const External: Story = {
  render: () => (
    <div {...sx(styles.external)}>
      <ExternalLink href="https://github.com/peterdinis611" className={sx(styles.link).className}>
        GitHub
      </ExternalLink>
      <ExternalLink
        href="https://www.linkedin.com/in/peter-dinis-58520b214/"
        className={sx(styles.link).className}
      >
        LinkedIn
      </ExternalLink>
    </div>
  ),
}
