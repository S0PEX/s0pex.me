export interface TimelineBulletPart {
  text: string
  strong?: boolean
  italic?: boolean
  link?: string
}

export type TimelineBullet = TimelineBulletPart[]

export interface TimelinePhase {
  from: string
  label: string
}

export interface TimelineEntryContent {
  title: string
  subTitle?: string
  dateFrom: string
  dateTo?: string
  /** employment phases, shown as a row above the bullets */
  phases?: TimelinePhase[]
  bullets: TimelineBullet[]
}

export interface TimelineContent {
  experience: TimelineEntryContent[]
  internships: TimelineEntryContent[]
  education: TimelineEntryContent[]
}

export interface ProjectEntryContent {
  slug: string
  heading: string
  /** e.g. the official thesis title, shown on the card */
  title?: string
  subTitle?: string
  dateFrom: string
  dateTo?: string
  bullets: TimelineBullet[]
  details: string[]
  skills: string[]
}

export interface ProjectsContent {
  commercial: ProjectEntryContent[]
  nonCommercial: ProjectEntryContent[]
}

export interface SiteContent {
  meta: { description: string }
  timeline: TimelineContent
  projects: ProjectsContent
}
