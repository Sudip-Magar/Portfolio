import SectionHeading from '../Component/SectionHeading'
import { projects, socials } from '../data'

const github = socials.find((s) => s.label === 'GitHub')

function Project() {
  return (
    <section id="projects" className="border-t border-white/[0.06] bg-ink-900/40 py-20 md:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Portfolio" title="Selected projects" description="A few websites I've designed and built. Visit them and let me know what you think." />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((item, i) => (
            <article key={item.title} data-reveal style={{ '--delay': `${(i % 2) * 150}ms` }} className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/15">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
                <img
                  src={item.img}
                  alt={`Screenshot of the ${item.title} website`}
                  loading="lazy"
                  width="1600"
                  height="800"
                  className="aspect-[16/10] w-full object-cover object-left-top transition duration-500 group-hover:scale-105"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-zinc-300">{item.category}</span>
                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-zinc-400">{item.description}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-accent transition hover:gap-3"
                >
                  Live demo <i className="fa-solid fa-arrow-up-right-from-square text-sm" />
                  <span className="sr-only">of {item.title} (opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 text-center">
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            <i className="fa-brands fa-github" /> See more on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

export default Project
