import SectionHeading from '../Component/SectionHeading'
import { services } from '../data'

function Services() {
  return (
    <section id="services" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="What I do"
          description="From the database to the last pixel, I build complete, responsive web applications."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item, i) => (
            <article
              key={item.title}
              data-reveal
              style={{ '--delay': `${(i % 3) * 120}ms` }}
              className="card group p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-ink-850"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-xl text-accent transition group-hover:bg-accent group-hover:text-white">
                <i className={item.icon} />
              </span>
              <h3 className="mt-6 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-zinc-400">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
