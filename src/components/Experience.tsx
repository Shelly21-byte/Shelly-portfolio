import { experiences, pad } from '../lib/data'
import RoleIndex from './ui/RoleIndex'

export default function Experience() {
  return (
    <RoleIndex
      id="experience"
      label="Experience"
      title="Where I have put it to work."
      lede="Data analyst internships where I turned raw records into reliable insights."
      items={experiences}
      prefix="role"
      listLabel="Roles"
      marker="year"
      noun="roles"
      action={(active, total) => (
        <span className="eyebrow">
          {pad(active)} / {String(total).padStart(2, '0')}
        </span>
      )}
    />
  )
}