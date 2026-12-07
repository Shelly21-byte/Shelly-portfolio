import Section from './ui/Section'

const CERTIFICATES = [
  { title: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)', issuer: 'Microsoft', date: 'Dec 6, 2026', image: '/cert-pl300.webp' },
  { title: 'Google Data Analytics Professional Certificate', issuer: 'Google, via Coursera', date: 'Aug 2026', image: '/cert-google-data-analytics.jpg' },
  { title: 'SQL (Intermediate)', issuer: 'HackerRank', date: 'Nov 2026', image: '/cert-hackerrank-sql-intermediate.jpg' },
  { title: 'Google IT Support Professional Certificate', issuer: 'Google, via Coursera', date: 'Mar 2026', image: '/cert-google-it-support.jpg' },
  { title: 'Marketing Analytics (Elite, 86%)', issuer: 'NPTEL, IIT Kharagpur', date: 'Jan - Apr 2026', image: '/cert-nptel-marketing-analytics.jpg' },
]

export default function Certifications() {
  return (
    <Section
      id="certifications"
      label="Certifications"
      title="Credentials & learning."
      lede="Courses and certificates that built my data analytics foundation."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {CERTIFICATES.map((c) => (
          <a
            key={c.title}
            href={c.image}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-hairline"
          >
            <img
              src={c.image}
              alt={c.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="border-t border-hairline p-5">
              <p className="text-[15px] font-medium text-ink">{c.title}</p>
              <p className="mt-1 text-[13px] text-ink-soft">{c.issuer}</p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-label text-ink-mute">{c.date}</p>
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}
