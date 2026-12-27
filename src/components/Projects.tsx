import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import {
  isRepoLink,
  pad,
  projects,
  shortTitle,
  type Project,
} from '../lib/data'
import Section from './ui/Section'

function ProjectImage({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false)
  const isWideCaseStudyCover = [
    'The Small Cart Dilemma',
    'How Myntra’s Pricing May Shape AOV and Conversion',
  ].includes(project.title)

  return (
    <div
      className={`w-full overflow-hidden border border-hairline ${isWideCaseStudyCover ? 'aspect-[16/9] bg-[#fce4e8]' : 'aspect-[4/3] bg-surface'}`}
    >
      <img
        src={failed ? '/placeholder.svg' : project.image}
        alt={project.title}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full ${isWideCaseStudyCover ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  )
}

function ProjectRow({
  project,
  index,
  isOpen,
  onToggle,
}: {
  project: Project
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  const panelId = `project-panel-${index}`
  const actionLabel = isRepoLink(project.link) ? 'Repository' : 'Live site'

  return (
    <div className="border-b border-hairline">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex w-full items-start gap-4 py-6 text-left sm:gap-8 sm:py-8"
        >
          <span className="w-6 shrink-0 pt-1.5 font-mono text-[10px] text-ink-mute">{pad(index)}</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[clamp(1.15rem,2.6vw,1.75rem)] font-medium leading-tight tracking-[-0.02em] text-ink transition-opacity group-hover:opacity-60">
              {shortTitle(project.title)}
            </span>
            <span className="mt-2 block max-w-[54ch] text-[14px] leading-relaxed text-ink-mute line-clamp-2">
              {project.description}
            </span>
          </span>
          <span
            className={`mt-1 shrink-0 text-ink-mute transition-all duration-300 ease-editorial group-hover:text-ink ${
              isOpen ? 'rotate-45' : ''
            }`}
          >
            <Plus className="h-5 w-5" />
          </span>
        </button>
      </h3>

      <div
        className={`grid transition-all duration-500 ease-editorial ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div
            id={panelId}
            aria-hidden={!isOpen}
            className="grid gap-8 pb-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-12 lg:pl-14"
          >
            <div className="min-w-0">
              {project.title !== shortTitle(project.title) ? (
                <h4 className="max-w-[46ch] text-[19px] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {project.title}
                </h4>
              ) : null}

              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{project.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="pill bg-surface">{project.category}</span>
                {project.collaboration ? (
                  <span className="pill bg-surface">{project.collaboration}</span>
                ) : null}
              </div>

              <dl className="mt-8 space-y-5 border-t border-hairline pt-6">
                <div>
                  <dt className="eyebrow">Problem</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-ink-soft">{project.problem}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Approach</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-ink-soft">{project.solution}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Outcome</dt>
                  <dd className="mt-2 text-[14px] leading-relaxed text-ink-soft">{project.result}</dd>
                </div>
              </dl>

              {project.technologies.length > 0 ? <div className="mt-8">
                <p className="eyebrow">{project.tagsLabel ?? 'Built with'}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="pill">
                      {technology}
                    </li>
                  ))}
                </ul>
              </div> : null}

              {project.link || project.contribution_link ? (
                <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isOpen ? 0 : -1}
                      className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium text-ink"
                    >
                      {actionLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}
                  {project.contribution_link ? (
                    <a
                      href={project.contribution_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isOpen ? 0 : -1}
                      className="group inline-flex items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium text-ink"
                    >
                      My merged PR
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}
                </div>
              ) : (
                <p className="mt-9 font-mono text-[11px] uppercase tracking-label text-ink-mute">Upcoming project</p>
              )}
            </div>

            <div className="flex items-start justify-center lg:order-last">
              {project.title === 'How Myntra’s Pricing May Shape AOV and Conversion' ||
              project.title === 'The Small Cart Dilemma' ? (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="block h-auto max-h-[22rem] w-auto max-w-full object-contain"
                  style={{ objectFit: 'contain', objectPosition: 'center' }}
                />
              ) : (
                <ProjectImage project={project} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

type WorkFilter = 'all' | 'projects' | 'case-studies'

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('all')

  const caseStudies = projects.filter((project) =>
    project.category.toLowerCase().includes('case study'),
  )
  const regularProjects = projects.filter(
    (project) => !project.category.toLowerCase().includes('case study'),
  )
  const visibleProjects =
    activeFilter === 'projects'
      ? regularProjects
      : activeFilter === 'case-studies'
        ? caseStudies
        : projects

  const filters: { id: WorkFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: projects.length },
    { id: 'projects', label: 'Projects', count: regularProjects.length },
    { id: 'case-studies', label: 'Case Studies', count: caseStudies.length },
  ]

  return (
    <Section
      id="work"
      label="Work"
      title="Projects & Case Studies."
      lede="Analytics projects and case studies — each one started with a question worth exploring."
      action={<span className="eyebrow">{visibleProjects.length} shown</span>}
    >
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter work">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => {
              setActiveFilter(filter.id)
              setOpenIndex(0)
            }}
            aria-pressed={activeFilter === filter.id}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] transition-colors duration-200 ${
              activeFilter === filter.id
                ? 'border-ink bg-ink text-white'
                : 'border-hairline bg-transparent text-ink-soft hover:border-ink hover:text-ink'
            }`}
          >
            {filter.label}
            <span className={`font-mono text-[10px] ${
              activeFilter === filter.id ? 'text-white/70' : 'text-ink-mute'
            }`}>
              {String(filter.count).padStart(2, '0')}
            </span>
          </button>
        ))}
      </div>

      <div className="border-t border-hairline">
        {visibleProjects.map((project, index) => (
          <ProjectRow
            key={project.title}
            project={project}
            index={index}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
          />
        ))}
      </div>

    </Section>
  )
}
