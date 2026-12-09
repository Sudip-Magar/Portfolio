import SectionHeading from '../Component/SectionHeading'
import { skillGroups } from '../data'

function Skills() {
  return (
    <section id="skills" className="border-t border-white/[0.06] bg-ink-900/40 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="My toolkit"
          description="The languages, frameworks and tools I use to bring ideas to life."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <div key={group.title} data-reveal style={{ '--delay': `${i * 120}ms` }} className="card p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-accent">
                  <i className={group.icon} />
                </span>
                <h3 className="text-lg font-bold text-white">{group.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-ink-850 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-accent/50 hover:text-white"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
