"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { StaticImageData } from "next/image"
import one from "../public/one.png"
import two from "../public/two.png"
import three from "../public/three.png"
import four from "../public/four.png"

interface UnlockFeature {
  id: number
  title: string
  description: string
  image: StaticImageData
}

const allUnlockFeatures: UnlockFeature[] = [
  {
    id: 1,
    title: "From Idea to Launch: AI Integrated Into the Entire Development Lifecycle",
    description:
      "TRAE understands your vision, plans the development workflow, utilizes the right tools, executes with precision and deploys production-ready code, turning your ideas into software.",
    image: one,
  },
  {
    id: 2,
    title: "Ship Autonomously: SOLO, Your Context Engineer",
    description:
      "We built the Context Engineer into your daily development workflow. Delegate tasks to SOLO and it 'just ships' for you with the right information and tools. You can just 'Accept or Reject'.",
    image: two,
  },
  {
    id: 3,
    title: "Two Dev Modes: Seamless Switching Between IDE and SOLO Mode",
    description:
      "We give you granular control over how you work with your context engineer. IDE mode preserves your existing workflow for greater control, while SOLO mode lets AI take the lead to complete the entire development process.",
    image: three,
  },
  {
    id: 4,
    title: "AI-Powered Code Generation",
    description:
      "Generate boilerplate, complex functions, or entire components with AI, significantly speeding up your development process.",
    image: four,
  },
  {
    id: 5,
    title: "Intelligent Debugging & Fixes",
    description:
      "TRAE's AI identifies bugs, suggests fixes, and can even implement them automatically, reducing debugging time.",
    image: one,
  },
  {
    id: 6,
    title: "Automated Testing & Quality Assurance",
    description:
      "Automatically generate and run tests, ensuring your code is robust and meets quality standards before deployment.",
    image: two,
  },
  {
    id: 7,
    title: "Seamless Deployment Pipelines",
    description:
      "Integrate with your CI/CD workflows to deploy applications effortlessly, from development to production.",
    image: three,
  },
  {
    id: 8,
    title: "Real-time Collaboration",
    description:
      "Work with your team in real-time within the TRAE environment, sharing insights and code instantly.",
    image: four,
  },
  {
    id: 9,
    title: "Version Control Integration",
    description:
      "Full support for Git and other version control systems, making it easy to manage your codebase and track changes.",
    image: one,
  },
]

export default function UnlockSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const animationFrameId = useRef<number | null>(null)
  const [scrollX, setScrollX] = useState(0)
  const [shuffleOffset, setShuffleOffset] = useState(0)

  useEffect(() => {
    const scrollSpeed = 0.3
    let lastTimestamp: DOMHighResTimeStamp | null = null

    const animateScroll = (timestamp: DOMHighResTimeStamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp
      const deltaTime = timestamp - lastTimestamp
      lastTimestamp = timestamp

      setScrollX((prevScrollX) => {
        if (scrollContainerRef.current) {
          const cardWidth = 320 // responsive average
          const gapWidth = 32 // gap between cards
          const totalSetWidth = (cardWidth + gapWidth) * allUnlockFeatures.length
          let newScrollX = prevScrollX - scrollSpeed * (deltaTime / 16)
          if (Math.abs(newScrollX) >= totalSetWidth) {
            newScrollX = 0
          }
          return newScrollX
        }
        return prevScrollX
      })

      animationFrameId.current = requestAnimationFrame(animateScroll)
    }

    animationFrameId.current = requestAnimationFrame(animateScroll)

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
    }
  }, [])

  // Shuffle on page scroll
  useEffect(() => {
    const handlePageScroll = () => {
      // Create a small offset based on scroll
      const offset = (window.scrollY % 50) / 2 // adjust intensity
      setShuffleOffset(offset)
    }
    window.addEventListener("scroll", handlePageScroll)
    return () => {
      window.removeEventListener("scroll", handlePageScroll)
    }
  }, [])

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 text-white bg-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            What You&apos;ll Unlock with TRAE
          </h2>
        </div>

        <div className="relative w-full bg-neutral-900">
          <div
            ref={scrollContainerRef}
            className="flex flex-nowrap gap-8 sm:gap-10 md:gap-12 pb-4 transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(${scrollX + shuffleOffset}px)`,
            }}
          >
            {allUnlockFeatures.concat(allUnlockFeatures).map((feature, index) => (
              <div
                key={`${feature.id}-${index}`}
                className="
                  flex-shrink-0
                  min-w-[220px] xs:min-w-[250px] sm:min-w-[280px] md:min-w-[320px] lg:min-w-[360px]
                  max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] md:max-w-[380px] lg:max-w-[420px]
                  bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-800
                  rounded-[20px]
                  border border-neutral-700
                  shadow-lg
                  p-4 sm:p-6
                  flex flex-col justify-between
                  relative
                  group
                  transition-all duration-300
                  hover:border-green-400 hover:shadow-green-400
                "
                style={{
                  boxShadow: "0 4px 32px 0 rgba(34,197,94,0.12)",
                }}
              >
                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-green-400 bg-green-900 bg-opacity-20 px-3 py-1 rounded-full text-xs font-mono font-extrabold tracking-widest drop-shadow">
                    [{String((index % allUnlockFeatures.length) + 1).padStart(2, "0")}]
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-neutral-100 mt-10 mb-2 text-left leading-snug">
                  {feature.title}
                </h3>

                {/* Image */}
                <div className="w-full flex items-center justify-center py-2">
                  <div className="bg-neutral-800 rounded-lg border border-neutral-700 p-2 w-full flex items-center justify-center min-h-[90px] sm:min-h-[120px] md:min-h-[140px] lg:min-h-[150px]">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      width={280}
                      height={150}
                      className="rounded-md object-contain"
                      priority={index < 4}
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mt-2">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
