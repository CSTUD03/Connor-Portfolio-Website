'use client'

import Image from 'next/image'

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10">
      <Image
        src="/background.jpg"
        alt="Isle of Skye, Scotland"
        fill
        priority
        quality={90}
        className="object-cover scale-105 blur-[3px] brightness-[0.85]"
      />
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(93, 122, 106, 0.15) 0%, rgba(139, 115, 85, 0.1) 50%, rgba(45, 55, 50, 0.2) 100%)'
        }}
      />
    </div>
  )
}
