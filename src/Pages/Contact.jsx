import { useState } from 'react'
import SectionHeading from '../Component/SectionHeading'
import { profile, socials } from '../data'

const inputClass =
  'w-full rounded-xl border border-white/10 bg-ink-950 px-4 py-3 text-white placeholder:text-zinc-600 transition outline-none focus:border-accent/60 focus:ring-4 focus:ring-accent/10'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // There's no backend, so open the visitor's email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = form.subject || `Message from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 md:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title="Let's work together" description="Have a project in mind or an idea to discuss? I'd love to hear about it." />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <aside data-reveal="left" className="card flex flex-col p-7 sm:p-8">
            <h3 className="text-2xl font-bold text-white">{profile.name}</h3>
            <p className="mt-3 leading-relaxed text-zinc-400">
              I&apos;m open to freelance projects and new opportunities. Reach out by email or phone — I usually reply within a day.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <i className="fa-solid fa-envelope" />
                </span>
                <div>
                  <p className="text-sm text-zinc-500">Email</p>
                  <a href={`mailto:${profile.email}`} className="font-medium break-all text-white hover:text-accent">
                    {profile.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <i className="fa-solid fa-phone" />
                </span>
                <div>
                  <p className="text-sm text-zinc-500">Phone</p>
                  {profile.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block font-medium text-white hover:text-accent">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <i className="fa-solid fa-location-dot" />
                </span>
                <div>
                  <p className="text-sm text-zinc-500">Location</p>
                  <p className="font-medium text-white">{profile.location}</p>
                </div>
              </li>
            </ul>

            <div className="mt-auto pt-8">
              <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">Find me on</p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-zinc-400 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-white"
                  >
                    <i className={s.icon} />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <form data-reveal="right" style={{ '--delay': '120ms' }} onSubmit={onSubmit} className="card p-7 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-300">Your name</label>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="John Doe" value={form.name} onChange={update} className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-300">Your email</label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="john@example.com" value={form.email} onChange={update} className={inputClass} />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-zinc-300">Subject</label>
              <input id="subject" name="subject" type="text" placeholder="Project inquiry" value={form.subject} onChange={update} className={inputClass} />
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-300">Message</label>
              <textarea id="message" name="message" rows="7" required placeholder="Tell me about your project…" value={form.message} onChange={update} className={`${inputClass} resize-y`} />
            </div>
            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent-soft sm:w-auto"
            >
              Send message <i className="fa-solid fa-paper-plane text-sm" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
