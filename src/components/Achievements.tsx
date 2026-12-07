import { achievements, pad } from '../lib/data'
import Section from './ui/Section'

export default function Achievements() {
  return (
    <Section
      id="achievements"
      label="Achievements & Leadership"
      title="Roles and recognition."
      lede="Leadership roles at VIT Bhopal clubs, with moments from the events."
      action={<span className="eyebrow">{achievements.length} highlights</span>}
    >
      <ol className="border-t border-hairline">
        {achievements.map((item, index) => (
          <li
            key={item.title}
            className="grid gap-2 border-b border-hairline py-7 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-8 lg:py-8"
          >
            <p className="font-mono text-[10px] text-ink-mute">{pad(index)}</p>
            <div className="min-w-0">
              <h3 className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-ink">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[68ch] text-[14px] leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ['/notion-community.webp', 'Notion Community event photograph'],
          ['/eureka-id.jpg', 'Eureka Club board member ID, President'],
          ['/central-id.jpg', 'Central India Club ID, Operational Manager'],
          ['/central-group.jpg', 'Central India Club event group photo'],
          ['/eureka-group.jpg', 'Eureka Club event group photo'],
        ].map(([src, alt]) => (
          <img key={src} src={src} alt={alt} loading="lazy" className="aspect-[4/5] w-full rounded-2xl border border-hairline object-cover" />
        ))}
      </div>
    </Section>
  )
}
