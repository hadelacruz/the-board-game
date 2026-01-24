"use client"

import { useTranslations } from "next-intl"
import Image from "next/image"

const sponsors = [
  { name: "Sponsor 1", logo: "/uno.svg" },
  { name: "Sponsor 2", logo: "/monopoly.png" },
  { name: "Sponsor 3", logo: "/clue.png" },
  { name: "Sponsor 4", logo: "/scrabble.png" },
]

export default function PromotedGames() {
  const duplicatedSponsors = [...sponsors, ...sponsors]

  const t = useTranslations("Landing")

  return (
    <section className="w-full py-8 px-5 overflow-hidden my-15 sm:my-20">
      <h2 className="text-title mb-15 text-3xl font-extrabold sm:text-5xl">
        {t('promotedGamesTitle')}
      </h2>
      <div className="relative flex">
        <div className="flex animate-scroll-left gap-8 px-4">
          {duplicatedSponsors.map((sponsor, index) => (
            <div
              key={index}
              className="flex items-center justify-center flex-shrink-0"
            >
              <div className="relative w-32 h-20 md:w-40 md:h-24 grayscale hover:grayscale-0 transition-all duration-300">
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex animate-scroll-left gap-8 px-4" aria-hidden="true">
          {duplicatedSponsors.map((sponsor, index) => (
            <div
              key={`duplicate-${index}`}
              className="flex items-center justify-center flex-shrink-0"
            >
              <div className="relative w-32 h-20 md:w-40 md:h-24 grayscale hover:grayscale-0 transition-all duration-300">
                <Image
                  src={sponsor.logo}
                  alt={sponsor.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}