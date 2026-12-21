import { Globe } from 'lucide-react'

function getHostLabel(url) {
  if (!url) return 'Interactive Demo'
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'Live Site'
  }
}

function getInitials(title = 'MR') {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || '')
    .join('')
}

export default function ProjectThumbnail({
  project,
  className = 'aspect-video',
  compact = false,
}) {
  if (project.thumbnail) {
    return (
      <img
        src={project.thumbnail}
        alt={project.title}
        className={`${className} w-full object-cover object-top transition duration-500 group-hover:scale-105`}
        loading="lazy"
      />
    )
  }

  return (
    <div
      className={`${className} relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#14243A] text-center ${
        compact ? 'px-2' : 'px-6'
      }`}
      style={{
        background:
          'radial-gradient(circle at 20% 15%, rgba(242,166,74,0.22), transparent 52%), radial-gradient(circle at 85% 90%, rgba(35,61,97,0.95), #14243A)',
      }}
    >
      <div
        className={`flex items-center justify-center border border-[#F2A64A]/40 bg-[#1D3352] font-extrabold tracking-tight text-[#F2A64A] shadow-lg shadow-black/30 ${
          compact
            ? 'h-9 w-9 rounded-xl text-sm'
            : 'mb-3 h-14 w-14 rounded-2xl text-xl'
        }`}
      >
        {getInitials(project.title)}
      </div>
      {!compact && (
        <>
          <p className="text-sm font-extrabold tracking-tight text-[#F7F5EF]">
            {project.title}
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#14243A]/85 px-3 py-1 text-[11px] font-medium text-[#B8C4D4]">
            <Globe className="h-3 w-3 text-[#F2A64A]" />
            {getHostLabel(project.liveUrl)}
          </p>
        </>
      )}
    </div>
  )
}
