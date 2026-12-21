import { MARQUEE_ITEMS } from '../data/content'

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <section
      aria-label="Industries and capabilities"
      className="marquee-shell relative overflow-hidden border-y border-white/10 bg-[#0F1C2E]/85 py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0F1C2E] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0F1C2E] to-transparent sm:w-28"
      />

      <div className="marquee-track items-center gap-8 pr-8">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="text-sm font-semibold tracking-wide text-[#F7F5EF]/90 sm:text-[15px]">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#F2A64A]"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
