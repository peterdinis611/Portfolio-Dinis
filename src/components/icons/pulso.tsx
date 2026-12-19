'use client'

import {
  ArrowUp as ArrowUpIcon,
  ArrowUpRight as ArrowUpRightIcon,
  BookMarked as BookMarkedIcon,
  BookOpen as BookOpenIcon,
  Briefcase as BriefcaseIcon,
  Building2 as Building2Icon,
  Check as CheckIcon,
  ChevronDown as ChevronDownIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ChevronUp as ChevronUpIcon,
  ClipboardList as ClipboardListIcon,
  Code2 as Code2Icon,
  Copy as CopyIcon,
  Download as DownloadIcon,
  FileText as FileTextIcon,
  FlaskConical as FlaskConicalIcon,
  GraduationCap as GraduationCapIcon,
  HeartPulse as HeartPulseIcon,
  Home as HomeIcon,
  type IconHandle,
  type IconProps,
  Info as InfoIcon,
  KeyRound as KeyRoundIcon,
  Languages as LanguagesIcon,
  Leaf as LeafIcon,
  Link2 as Link2Icon,
  Mail as MailIcon,
  MapPin as MapPinIcon,
  Menu as MenuIcon,
  Moon as MoonIcon,
  NotebookPen as NotebookPenIcon,
  NotepadText as NotepadTextIcon,
  PanelLeftClose as PanelLeftCloseIcon,
  PanelLeft as PanelLeftIcon,
  Phone as PhoneIcon,
  Play as PlayIcon,
  Printer as PrinterIcon,
  type PulsoIcon,
  Radio as RadioIcon,
  Rocket as RocketIcon,
  Rss as RssIcon,
  Search as SearchIcon,
  SearchX as SearchXIcon,
  Settings as SettingsIcon,
  Share2 as Share2Icon,
  Sparkles as SparklesIcon,
  Sun as SunIcon,
  Wrench as WrenchIcon,
  X as XIcon,
  Zap as ZapIcon,
} from 'pulsoicon-react'
import { forwardRef, useSyncExternalStore } from 'react'

export type { IconProps, PulsoIcon }

const listeners = new Set<() => void>()
let started = false

function emitIconMotion() {
  for (const listener of listeners) listener()
}

function subscribeIconMotion(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {}
  listeners.add(onStoreChange)
  if (!started) {
    started = true
    const observer = new MutationObserver(emitIconMotion)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-animations'],
    })
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', emitIconMotion)
  }
  return () => {
    listeners.delete(onStoreChange)
  }
}

function getIconMotionDisabled() {
  return (
    document.documentElement.dataset.animations === 'off' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function getIconMotionDisabledServer() {
  return false
}

function gate(Icon: PulsoIcon): PulsoIcon {
  const Gated = forwardRef<IconHandle, IconProps>(function GatedIcon(props, ref) {
    const disabled = useSyncExternalStore(
      subscribeIconMotion,
      getIconMotionDisabled,
      getIconMotionDisabledServer,
    )
    if (disabled || props.animated === false) {
      const { play: _play, autoAnimated: _autoAnimated, animated: _animated, ...rest } = props
      return <Icon ref={ref} {...rest} animated={false} />
    }
    return <Icon ref={ref} {...props} />
  })
  Gated.displayName = Icon.displayName
  return Gated
}

export const ArrowUp = gate(ArrowUpIcon)
export const ArrowUpRight = gate(ArrowUpRightIcon)
export const BookMarked = gate(BookMarkedIcon)
export const BookOpen = gate(BookOpenIcon)
export const Briefcase = gate(BriefcaseIcon)
export const Building2 = gate(Building2Icon)
export const Check = gate(CheckIcon)
export const ChevronDown = gate(ChevronDownIcon)
export const ChevronLeft = gate(ChevronLeftIcon)
export const ChevronRight = gate(ChevronRightIcon)
export const ChevronUp = gate(ChevronUpIcon)
export const ClipboardList = gate(ClipboardListIcon)
export const Code2 = gate(Code2Icon)
export const Copy = gate(CopyIcon)
export const Download = gate(DownloadIcon)
export const FileText = gate(FileTextIcon)
export const FlaskConical = gate(FlaskConicalIcon)
export const GraduationCap = gate(GraduationCapIcon)
export const HeartPulse = gate(HeartPulseIcon)
export const Home = gate(HomeIcon)
export const Info = gate(InfoIcon)
export const KeyRound = gate(KeyRoundIcon)
export const Languages = gate(LanguagesIcon)
export const Leaf = gate(LeafIcon)
export const Link2 = gate(Link2Icon)
export const Mail = gate(MailIcon)
export const MapPin = gate(MapPinIcon)
export const Menu = gate(MenuIcon)
export const Moon = gate(MoonIcon)
export const NotebookPen = gate(NotebookPenIcon)
export const NotepadText = gate(NotepadTextIcon)
export const PanelLeft = gate(PanelLeftIcon)
export const PanelLeftClose = gate(PanelLeftCloseIcon)
export const Phone = gate(PhoneIcon)
export const Play = gate(PlayIcon)
export const Printer = gate(PrinterIcon)
export const Radio = gate(RadioIcon)
export const Rocket = gate(RocketIcon)
export const Rss = gate(RssIcon)
export const Search = gate(SearchIcon)
export const SearchX = gate(SearchXIcon)
export const Settings = gate(SettingsIcon)
export const Share2 = gate(Share2Icon)
export const Sparkles = gate(SparklesIcon)
export const Sun = gate(SunIcon)
export const Wrench = gate(WrenchIcon)
export const X = gate(XIcon)
export const Zap = gate(ZapIcon)
