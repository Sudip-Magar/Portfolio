import { profile } from '../data'

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">
          Back to top <i className="fa-solid fa-arrow-up" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
