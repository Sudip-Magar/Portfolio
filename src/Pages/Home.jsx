import { useTypewriter, Cursor } from 'react-simple-typewriter'
import photo from '../assets/Img/profile.webp'
import { profile, socials, techStack } from '../data'

function Home() {
  const [text] = useTypewriter({ words: profile.roles, loop: 0, typeSpeed: 70, deleteSpeed: 40 })

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Background glow and grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] bg-[size:56px_56px]" />
      </div>

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p data-reveal className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Junior PHP Developer at Diyalo Technologies
          </p>

          <h1 data-reveal style={{ '--delay': '100ms' }} className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {profile.name}
          </h1>
          <p data-reveal style={{ '--delay': '200ms' }} className="mt-4 h-9 text-xl font-semibold text-zinc-300 sm:text-2xl lg:text-3xl" aria-label={profile.roles.join(' ')}>
            <span aria-hidden="true">
              <span className="text-accent">{text}</span>
              <Cursor cursorColor="#ff014f" />
            </span>
          </p>
          <p data-reveal style={{ '--delay': '300ms' }} className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0">{profile.intro}</p>

          <div data-reveal style={{ '--delay': '400ms' }} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition hover:-translate-y-0.5 hover:bg-accent-soft sm:w-auto"
            >
              View my work <i className="fa-solid fa-arrow-right text-sm" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/5 sm:w-auto"
            >
              <i className="fa-solid fa-download text-sm" /> Download CV
            </a>
          </div>

          <div data-reveal style={{ '--delay': '500ms' }} className="mt-9 flex items-center justify-center gap-3 lg:justify-start">
            {socials.slice(0, 4).map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div data-reveal="zoom" style={{ '--delay': '250ms' }} className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-accent/40 via-violet-500/20 to-transparent blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 p-2">
            <img
              src={photo}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[42%_center]"
              width="797"
              height="800"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-850/90 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <i className="fa-solid fa-graduation-cap" />
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-white">BCA Graduate</p>
              <p className="text-xs text-zinc-400">Class of 2026</p>
            </div>
          </div>

          <div className="absolute -top-4 -right-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/90 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
            <i className="fa-brands fa-laravel text-lg text-[#ff2d20]" />
            <p className="text-sm font-semibold text-white">TALL Stack</p>
          </div>
        </div>
      </div>

      {/* Tech strip */}
      <div data-reveal className="container-page relative mt-20 md:mt-24">
        <p className="mb-5 text-center text-xs font-semibold tracking-[0.25em] text-zinc-500 uppercase">Technologies I work with</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base font-semibold text-zinc-500 sm:text-lg">
          {techStack.map((t) => (
            <li key={t} className="transition-colors hover:text-zinc-200">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Home
