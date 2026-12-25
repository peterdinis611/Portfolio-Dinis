import type { Meta, StoryObj } from '@storybook/react-vite'
import * as stylex from '@stylexjs/stylex'
import { sx } from '@/lib/sx'
import { colors } from '@/styles/tokens.stylex'

import {
  BlockBullets,
  BlockCallout,
  BlockDivider,
  BlockHeading,
  BlockText,
  NotionDatabase,
  PageTitle,
  PropertyRow,
  PropertyTable,
  StatGrid,
  TagList,
} from './blocks'
import { ProjectIcon } from './ProjectIcon'

const styles = stylex.create({
  sideProject: {
    display: 'inline-flex',
    borderRadius: 3,
    backgroundColor: 'rgba(105,64,165,0.16)',
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 12,
    fontWeight: 500,
    color: {
      default: '#6940a5',
      [stylex.when.ancestor('[class~="dark"]')]: '#9a6dd7',
    },
  },
  stack: {
    maxWidth: '36rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  muted: {
    color: colors.mutedForeground,
  },
})

const meta = {
  title: 'Notion/Blocks',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const PageTitleDefault: Story = {
  render: () => (
    <PageTitle
      icon="🚀"
      description="Personal and open-source projects — desktop apps, full-stack tools, and student products."
    >
      Projects
    </PageTitle>
  ),
}

export const PageTitleWithMeta: Story = {
  render: () => (
    <PageTitle
      icon={<ProjectIcon projectId="boom-scope" size="lg" />}
      meta={<span {...sx(styles.sideProject)}>SIDE PROJECT</span>}
    >
      Boom Scope
    </PageTitle>
  ),
}

export const Stats: Story = {
  render: () => (
    <StatGrid
      items={[
        { value: 'AI', label: 'design generator' },
        { value: 'Live', label: 'Convex real-time' },
        { value: '1', label: 'workspace app' },
      ]}
    />
  ),
}

export const Tags: Story = {
  render: () => (
    <TagList tags={['React', 'TypeScript', 'Next.js', 'Tailwind', 'PostgreSQL', 'Docker']} />
  ),
}

export const Properties: Story = {
  render: () => (
    <PropertyTable>
      <PropertyRow label="Role">
        <TagList tags={['Full-Stack Developer']} />
      </PropertyRow>
      <PropertyRow label="Date">Jun 2026</PropertyRow>
      <PropertyRow label="Tools">
        <TagList tags={['Next.js', 'Convex', 'TipTap']} />
      </PropertyRow>
    </PropertyTable>
  ),
}

export const CalloutAndLists: Story = {
  render: () => (
    <div {...sx(styles.stack)}>
      <BlockHeading>Solution</BlockHeading>
      <BlockText>
        Next.js dashboard with TipTap, Konva canvas, OpenAI generator, and Convex Auth.
      </BlockText>
      <BlockCallout icon="💡">Prefer short iterations and transparent delivery.</BlockCallout>
      <BlockBullets
        items={[
          'Projects, notes, and infinite canvas',
          'AI design system generation',
          'Pomodoro timer and dark mode',
        ]}
      />
      <BlockDivider />
      <BlockText className={sx(styles.muted).className}>End of section</BlockText>
    </div>
  ),
}

export const Database: Story = {
  render: () => (
    <NotionDatabase
      columns={['Name', 'Type', 'Stack']}
      rows={[
        {
          id: 'boom-scope',
          href: '/projects/boom-scope',
          icon: <ProjectIcon projectId="boom-scope" size="sm" />,
          cells: ['Boom Scope', 'SIDE PROJECT', 'Next.js · Convex · TipTap'],
        },
        {
          id: 'scribe-notes',
          href: '/projects/scribe-notes',
          icon: <ProjectIcon projectId="scribe-notes" size="sm" />,
          cells: ['Scribe Notes', 'DESKTOP APP', 'Tauri · TipTap · SQLite'],
        },
        {
          id: 'pulse-apiclient',
          href: '/projects/pulse-apiclient',
          icon: <ProjectIcon projectId="pulse-apiclient" size="sm" />,
          cells: ['Pulse API Client', 'DESKTOP APP', 'Tauri · React · Rust'],
        },
      ]}
    />
  ),
}
