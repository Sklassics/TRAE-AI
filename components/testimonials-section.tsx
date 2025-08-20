"use client"

import { useEffect, useRef, useMemo, useState } from "react"
import one from "../public/testiOne.png"
import { StaticImageData } from "next/image"
import Image from "next/image"

interface Testimonial {
  id: number
  name: string
  avatar: StaticImageData
  content: string
}

const testimonials: Testimonial[] =[
  { id: 1,
     name: "Aldino Kemal",
     avatar: one,
      content: "TRAE, the real AI partner! It's been such a huge help in getting my tasks done—no stress coding at all. Plus, I've got to say, this is the best code editor UI I've ever used!"
    },
  { id: 2,
     name: "Alex",
     avatar: one,
      content: "I just built a RAG app in under 30min using https://trae.ai and I did not write a single character of code."
    },
  { id: 3, name: "Carlos Nexans", avatar: one, content: "@trae_ai is definitely a game changer. It feels like you have a real assistant that does the heavy lifting for you. The UI stands out among other IDEs." },
  { id: 4, name: "James Conlon", avatar: one, content: "Switching from VS Code to TRAE is super smooth." },
  { id: 5, name: "sapienapo", avatar: one, content: "TRAE is hands down my favorite AI IDE—smarter, sleeker, and outpacing Cursor and Windsurf every time. Just waiting on those model settings for new and local models to unlock its full potential. Ps: Love the UI/UX" },
  { id: 6, name: "Nikita Kakuev", avatar: one, content: "You know what, @Trae_ai is my best mate now! He's teaching me Rust and it's the best experience I've had so far with AIs!" },
  { id: 7, name: "Matthew Chen", avatar:one, content: "I can't imagine working without TRAE anymore. The AI features have made development so much more efficient and enjoyable." },
  { id: 8, name: "Sydney Kim", avatar: one, content: "Wow, they have created an amazing experience around the Builder mode. This is the future of product development." }
]


const ROW_CARD_COUNT = 6

function TestimonialCard({
  testimonial,
  onHover
}: {
  testimonial: Testimonial
  onHover: (hovering: boolean) => void
}) {
  return (
    <div
      className="bg-gray-1000 rounded-lg p-4 sm:p-6 min-w-[340px] sm:min-w-[400px] lg:min-w-[460px] 
        mx-2 sm:mx-4 border-4 border-gray-400 transition-all duration-300 transform-gpu
        hover:shadow-xl hover:border-green-500 hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-green-500"
      style={{ boxSizing: "border-box" }}
      tabIndex={0}
      role="article"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      <p className="text-gray-100 text-sm leading-relaxed mb-4">{testimonial.content}</p>
      <div className="flex items-center space-x-3">
        <Image
          src={testimonial.avatar}
          alt={`Avatar of ${testimonial.name}`}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border border-gray-700"
          loading="lazy"
          width={40}
          height={40}
        />
        <span className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</span>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  const row1AnimRef = useRef<number>()
  const row2AnimRef = useRef<number>()

  const [pauseRow1, setPauseRow1] = useState(false)
  const [pauseRow2, setPauseRow2] = useState(false)

  useEffect(() => {
    const baseSpeedPx = 0.18

    const animateRow = (
      ref: React.RefObject<HTMLDivElement>,
      direction: 1 | -1,
      speedPx: number,
      pauseCheck: () => boolean,
      animRef: React.MutableRefObject<number | undefined>
    ) => {
      let position = direction > 0 ? -100 : 0

      const animate = () => {
        if (!pauseCheck()) {
          position += direction * speedPx
          if (direction > 0 && position > 100) {
            position = -100
          } else if (direction < 0 && position < -100) {
            position = 100
          }
          if (ref.current) {
            ref.current.style.transform = `translate3d(${position}vw, 0, 0)`
          }
        }
        animRef.current = requestAnimationFrame(animate)
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animateRow(row1Ref, 1, baseSpeedPx, () => pauseRow1, row1AnimRef)
    animateRow(row2Ref, -1, baseSpeedPx, () => pauseRow2, row2AnimRef)

    return () => {
      if (row1AnimRef.current) cancelAnimationFrame(row1AnimRef.current)
      if (row2AnimRef.current) cancelAnimationFrame(row2AnimRef.current)
    }
  }, [pauseRow1, pauseRow2])

  const getRowTestimonials = (startIdx: number): Testimonial[] => {
    const cards = []
    for (let i = 0; i < ROW_CARD_COUNT; ++i) {
      cards.push(testimonials[(startIdx + i) % testimonials.length])
    }
    return [...cards, ...cards]
  }

  const row1Testimonials = useMemo(() => getRowTestimonials(0), [])
  const row2Testimonials = useMemo(() => getRowTestimonials(ROW_CARD_COUNT), [])

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-2 sm:px-4 lg:px-8 text-white overflow-hidden bg-black relative">
      <div className="max-w-7xl mx-auto relative">
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
            Loved by Devs
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            TRAE is popular among developers worldwide.
          </p>
        </div>

        {/* Rows */}
        <div className="space-y-8">
          {/* Row 1 */}
          <div className="overflow-visible w-full">
            <div
              ref={row1Ref}
              className="flex flex-nowrap transition-transform duration-100 ease-linear will-change-transform"
            >
              {row1Testimonials.map((testimonial, idx) => (
                <TestimonialCard
                  testimonial={testimonial}
                  onHover={(hovering) => setPauseRow1(hovering)}
                  key={`row1-${testimonial.id}-${idx}`}
                />
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-visible w-full">
            <div
              ref={row2Ref}
              className="flex flex-nowrap transition-transform duration-100 ease-linear will-change-transform"
            >
              {row2Testimonials.map((testimonial, idx) => (
                <TestimonialCard
                  testimonial={testimonial}
                  onHover={(hovering) => setPauseRow2(hovering)}
                  key={`row2-${testimonial.id}-${idx}`}
                />
              ))}
            </div>
          </div>
        </div>
        {/* Gradient overlays for mirrors effect*/}
        {/* <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-black to-transparent pointer-events-none z-20"></div>
        <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-black to-transparent pointer-events-none z-20"></div> */}
      </div>
    </section>
  )
}
