import { skillGroups } from '../lib/data'
import Section from './ui/Section'

const COLORS: Record<string, [string, string]> = {
  C: ['#a8b9cc', '#000'], 'C++': ['#00599c', '#fff'], Python: ['#3776ab', '#fff'], SQL: ['#4479a1', '#fff'],
  MySQL: ['#4479a1', '#fff'], Pandas: ['#150458', '#fff'], NumPy: ['#013243', '#fff'], 'Scikit-learn': ['#f7931e', '#fff'],
  Git: ['#f05032', '#fff'], GitHub: ['#181717', '#fff'], 'Power BI': ['#f2c811', '#000'], DAX: ['#f2c811', '#000'],
  'Power Query': ['#742774', '#fff'], 'Report Builder': ['#742774', '#fff'], 'Advanced Excel': ['#217346', '#fff'],
  Matplotlib: ['#11557c', '#fff'], Seaborn: ['#4c72b0', '#fff'], 'Microsoft Fabric': ['#742774', '#fff'],
  'Microsoft Azure': ['#0078d4', '#fff'], HTML5: ['#e34f26', '#fff'], CSS3: ['#1572b6', '#fff'],
  JavaScript: ['#f7df1e', '#000'], Bootstrap: ['#7952b3', '#fff'], Canva: ['#00c4cc', '#fff'],
  Figma: ['#f24e1e', '#fff'], Notion: ['#000000', '#fff'], Framer: ['#0055ff', '#fff'],
  n8n: ['#ea4b71', '#fff'], 'Google Apps Script': ['#4285f4', '#fff'], 'Gemini API': ['#8e75b2', '#fff'],
  'ChatGPT API': ['#412991', '#fff'], 'Prompt Engineering': ['#5a4fcf', '#fff'],
}

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Technical Skills"
      title="The tools I reach for."
      lede="Languages, BI tools and platforms, grouped the way I actually use them."
    >
      <div className="space-y-10">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="text-lg font-medium text-ink">{group.category}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => {
                const [bg, fg] = COLORS[item] ?? ['#e5e7eb', '#111']
                return (
                  <li
                    key={item}
                    style={{ backgroundColor: bg, color: fg }}
                    className="px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider"
                  >
                    {item}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
