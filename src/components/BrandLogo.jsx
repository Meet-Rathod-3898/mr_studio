import { useState } from 'react'
import { SITE } from '../config/site'

export function MrMonogram({ className = 'w-10 h-10' }) {
  return (
    <svg
      viewBox="0 0 100 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MR Studio monogram"
    >
      <path
        d="M14 76V40C14 23 25 12 39 12C53 12 58 23 58 40V76"
        stroke="#F2A64A"
        strokeWidth="4.8"
        strokeLinecap="square"
      />
      <path
        d="M42 76V40C42 23 53 12 67 12C81 12 87 22 87 34C87 46 79 53 70 54C79 56 85 63 85 76"
        stroke="#F2A64A"
        strokeWidth="4.8"
        strokeLinecap="square"
      />
    </svg>
  )
}

export default function BrandLogo({
  imgClassName = 'h-9 w-auto object-contain rounded-lg',
  fallbackClassName = 'h-9 w-11',
  alt = 'MR Studio',
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className="inline-flex items-center justify-center rounded-lg bg-[#14243A] p-1">
        <MrMonogram className={fallbackClassName} />
      </span>
    )
  }

  return (
    <img
      src={SITE.logoPath}
      alt={alt}
      onError={() => setFailed(true)}
      className={imgClassName}
      loading="eager"
      decoding="async"
    />
  )
}
