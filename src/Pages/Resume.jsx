import SectionHeading from '../Component/SectionHeading'
import { profile, experience, education, training } from '../data'

function Timeline({ title, icon, items }) {
  return (
    <div>
      <h3 data-reveal className="mb-8 flex items-center gap-3 text-xl font-bold text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <i className={icon} />
        </span>
        {title}
      </h3>
      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {items.map((item, i) => (
          <li key={item.title} data-reveal style={{ '--delay': `${i * 100}ms` }} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-7 -left-[1.95rem] h-3.5 w-3.5 rounded-full border-2 border-accent bg-ink-950 sm:-left-[2.45rem]"
            />
            <article className="card p-6 transition hover:border-white/15 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-white">{item.title}</h4>
                  <p className="mt-1 text-sm text-zinc-400">{item.place}</p>
                </div>
                {item.badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.badge === 'Current' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-accent/10 text-accent'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm font-medium text-zinc-500">{item.period}</p>
              <p className="mt-3 leading-relaxed text-zinc-400">{item.description}</p>
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Resume() {
  return (
    <section id="resume" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Resume" title="Experience & education" description="Where I've worked, where I studied, and what I've been learning along the way." />
        <div data-reveal style={{ '--delay': '100ms' }} className="-mt-4 mb-14 flex flex-col items-center justify-center gap-3 sm:flex-row md:-mt-8 md:mb-16">
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent-soft"
          >
            <i className="fa-solid fa-download text-sm" /> Download CV (PDF)
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            <i className="fa-regular fa-eye text-sm" /> View online
          </a>
        </div>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-14">
            <Timeline title="Work Experience" icon="fa-solid fa-briefcase" items={experience} />
            <Timeline title="Training & Learning" icon="fa-solid fa-certificate" items={training} />
          </div>
          <Timeline title="Education" icon="fa-solid fa-graduation-cap" items={education} />
        </div>
      </div>
    </section>
  )
}

export default Resume
