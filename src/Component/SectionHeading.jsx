function SectionHeading({ eyebrow, title, description }) {
  return (
    <div data-reveal className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base text-zinc-400 sm:text-lg">{description}</p>}
    </div>
  )
}

export default SectionHeading
