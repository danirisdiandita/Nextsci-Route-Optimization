import { MapPin, Route, Sparkles, UsersRound, Warehouse, type LucideIcon } from 'lucide-react'
import type { ScreenTitle } from '@/app/shell/messages'

// The sidebar lists these in order. Each path needs a route in src/app/router.tsx: the sidebar links to it,
// so a path without a route fails the typecheck. Each label is in shellMessages.sections, keyed by path.
type SectionShape = { path: `/${string}`; icon: LucideIcon }

export const sections = [
  { path: '/today', icon: Sparkles },
  { path: '/routes', icon: Route },
  { path: '/stops', icon: MapPin },
  { path: '/drivers', icon: UsersRound },
  { path: '/depots', icon: Warehouse },
] as const satisfies readonly SectionShape[]

export type Section = (typeof sections)[number]

/** One of the four setup steps that the onboarding checklist links to. */
export type SetupStep = 1 | 2 | 3 | 4

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    /** The screen's name after its section in the header, such as "New depot", or the whole title outside a section. */
    title?: ScreenTitle
    /** Shows "Setup step N of 4" in the header until setup is complete. */
    setupStep?: SetupStep
  }
}

type Match = { fullPath: string; staticData: { title?: ScreenTitle; setupStep?: SetupStep } }

/**
 * The section of the current screen: the one whose path starts the matched route's path, so /depots/new is
 * under Depots. Undefined outside the sections, such as on the not-found page or the setup checklist.
 */
export const matchedSection = (matches: readonly Match[]) => {
  const leaf = matches.at(-1)?.fullPath ?? ''
  return sections.find((section) => leaf === section.path || leaf.startsWith(`${section.path}/`))
}

/** The current screen: its section, its own title when it has one, and its setup step. */
export const screenOf = (matches: readonly Match[]) => {
  const { title, setupStep } = matches.at(-1)?.staticData ?? {}
  return { section: matchedSection(matches), title, setupStep }
}
