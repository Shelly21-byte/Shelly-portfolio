/* Activities & Leadership, modelled the way a grouped professional profile
   reads: one entry per organisation, each holding the positions held there.

   Provenance. Every organisation below already existed in this project, either
   in the previous activities list or in portfolio_data.json achievements and
   projects. Nothing is invented, and no date has been added that the project
   did not already record:

     Notion Community VIT Bhopal  previous activities list, dated leadership roles
     AdVITya                      achievements: Technical Lead AdVITya '26 and '25
     Health Hackathon             achievements: Lead Event Coordinator, Health Hack '25
     VIT Bhopal AI Innovators Hub previous activities list, Project Collaborator
     VIT Bhopal University        previous activities list, Event Coordinator
     buildspace                   previous activities list, Member
     E-Cell VIT Bhopal            previous activities list, Technical Team Co-Lead

   Durations are never stored. They are derived from the periods by
   src/lib/duration.ts, so a header cannot drift away from its positions.

   The professional Community Manager role at Notion stays in Professional
   Experience and is deliberately not repeated here. */

import { recencyOf } from './duration'

export interface ActivityPosition {
  title: string
  /** "Apr 2025 - Dec 2025", or a bare year when that is all the data records. */
  period?: string
  /**
   * Only for periods that cannot yield one themselves, such as a single named
   * month or an open-ended "Present". Anything with two month-precise endpoints
   * is derived instead, so an override can never contradict its own period.
   */
  duration?: string
  location?: string
  mode?: string
  skills?: string[]
  description?: string
}

export interface ActivityOrganization {
  organization: string
  /** Engagement type shown on the organisation header, e.g. "Part-time". */
  type?: string
  /** Parent body or event series, e.g. "VIT Bhopal University". */
  context?: string
  logo?: string
  /** Public site only. Private or edit-form URLs are never stored. */
  link?: string
  positions: ActivityPosition[]
}

const VIT_SEAL = 'https://upload.wikimedia.org/wikipedia/en/c/cf/Vellore_Institute_of_Technology_seal_2017.svg'

const Bhopal = 'Bhopal, India'

const rawOrganizations: ActivityOrganization[] = [
  {
    organization: 'Eureka Club',
    type: 'Leadership',
    context: 'VIT Bhopal University',
    logo: VIT_SEAL,
    positions: [
      { title: 'President', period: 'Apr 2026 - Jul 2026', location: Bhopal, description: 'Led 60+ members to deliver 12+ events and managed team workflows.' },
      { title: 'Vice President', period: 'Feb 2026 - Apr 2026', location: Bhopal },
      { title: 'Joint Secretary', period: 'Aug 2025 - Feb 2026', location: Bhopal },
    ],
  },
  {
    organization: 'Central India Club',
    type: 'Leadership',
    context: 'VIT Bhopal University',
    logo: VIT_SEAL,
    positions: [
      { title: 'Operations Manager', location: Bhopal, description: 'Ran daily operations, task allocation and team tracking.' },
    ],
  },
]

/* Ordering is derived rather than hand-maintained.

   Groups sort by their most recent involvement, so a new position moves its
   organisation to the top on its own. Positions inside a group sort newest
   first. Organisations whose positions carry no usable date, such as E-Cell,
   sort last instead of being treated as current. */
const latestOf = (organization: ActivityOrganization) =>
  recencyOf(organization.positions.map((position) => position.period ?? ''))

export const activityOrganizations: ActivityOrganization[] = [...rawOrganizations]
  .sort((a, b) => latestOf(b) - latestOf(a))
  .map((organization) => ({
    ...organization,
    positions: [...organization.positions].sort((a, b) => {
      const left = recencyOf([a.period ?? ''])
      const right = recencyOf([b.period ?? ''])
      return right - left
    }),
  }))
