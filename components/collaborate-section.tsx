"use client"

import { useState, useRef, useEffect } from "react"
import Image, { StaticImageData } from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

import one from "../public/col_one.png"
import two from "../public/col_two.png"
import three from "../public/col_three.png"
import four from "../public/col_four.png"

interface CarouselItem {
  id: number
  title: string
  description: string
  image: StaticImageData
}

export default function CollaborateSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [itemWidth, setItemWidth] = useState(700) // Responsive width
  const gap = 32 // space between cards

  const carouselItems: CarouselItem[] = [
    {
      id: 1,
      title: "Customize your own AI Agents",
      description:
        "TRAE introduces a powerful, fully configurable agent system designed for developers. Use Builder, the built-in agent to execute comprehensive development tasks, or create your own AI team by customizing tools, skills, and logic.",
      image: one,
    },
    {
      id: 2,
      title: "More tools, more capabilities",
      description:
        "TRAE supports integration with various external tools and enables agents to use them. Currently, it supports the Model Context Protocol (MCP), enabling AI to directly access external resources.",
      image: two,
    },
    {
      id: 3,
      title: "More context, more accuracy",
      description:
        "TRAE can deeply understand your development context through your code repositories, online searches, and documents — with custom rules to fit your workflow.",
      image: three,
    },
    {
      id: 4,
      title: "Predicts your next edit with a single Tab",
      description:
        "CUE anticipates your intent and next changes. Just hit Tab for smart multi-line suggestions, optimized to think ahead with you.",
      image: four,
    },
  ]

  // Adjust item width based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemWidth(window.innerWidth * 0.85) // Mobile: nearly full width
      } else if (window.innerWidth < 1024) {
        setItemWidth(600) // Tablet
      } else {
        setItemWidth(700) // Desktop
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length)
  }

  const getTransformValue = () => {
    if (!carouselRef.current) return "translateX(0)"
    const containerWidth = carouselRef.current.clientWidth
    const totalItemWidth = itemWidth + gap
    const offset = currentIndex * totalItemWidth
    const centeredOffset = offset - containerWidth / 2 + itemWidth / 2
    const maxOffset = (carouselItems.length - 1) * totalItemWidth
    const clampedOffset = Math.min(Math.max(centeredOffset, 0), maxOffset)
    return `translateX(-${clampedOffset}px)`
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-gray-1000 text-white">
      <div className="max-w-7xl mx-auto relative">
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Collaborate with Intelligence
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-3 sm:mt-4">
            TRAE IDE integrates seamlessly into your workflow,
            <br className="hidden sm:block" /> boosting performance and efficiency.
          </p>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-end space-x-2 mb-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition text-white"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-green-500 hover:bg-green-600 transition text-black"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        <hr className="border-gray-700 mb-6" />

        {/* Carousel */}
        <div ref={carouselRef} className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out py-8"
            style={{ transform: getTransformValue() }}
          >
            {carouselItems.map((item, idx) => {
              const isActive = idx === currentIndex
              return (
                <div
                  key={item.id}
                  className="flex-shrink-0 mx-4 cursor-pointer"
                  onClick={() => setCurrentIndex(idx)}
                  style={{
                    width: `${itemWidth}px`,
                    height: "auto",
                    transform: isActive ? "scale(1)" : "scale(0.9)",
                    transition: "transform 0.4s",
                    filter: isActive
                      ? "drop-shadow(0 0 15px rgba(34,197,94,0.65))"
                      : "none",
                  }}
                >
                  <div className="bg-gray-800 rounded-lg border border-gray-700 h-full flex flex-col p-4 sm:p-6">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={itemWidth - 48}
                      height={300}
                      className="rounded-md object-contain mx-auto"
                      priority={idx < 2}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Slide content below */}
        <div className="text-center mt-8 sm:mt-12 max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">
            {carouselItems[currentIndex].title}
          </h3>
          <p className="text-gray-400 text-base sm:text-lg">
            {carouselItems[currentIndex].description}
          </p>
        </div>
      </div>
    </section>
  )
}
