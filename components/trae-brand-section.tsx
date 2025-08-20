"use client"

import { useEffect, useRef, useState } from "react"

export default function TraeBrandSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Mouse/Touch interactions
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!textRef.current) return
      const rect = textRef.current.getBoundingClientRect()
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = e.clientX - window.innerWidth / 2
        const y = e.clientY - window.innerHeight / 2
        setMousePosition({ x, y })
        if (!isHovering) setIsHovering(true)
      } else {
        if (isHovering) setIsHovering(false)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (!textRef.current) return
      const touch = e.touches[0]
      const rect = textRef.current.getBoundingClientRect()
      if (
        touch.clientX >= rect.left &&
        touch.clientX <= rect.right &&
        touch.clientY >= rect.top &&
        touch.clientY <= rect.bottom
      ) {
        const x = touch.clientX - window.innerWidth / 2
        const y = touch.clientY - window.innerHeight / 2
        setMousePosition({ x, y })
        setIsHovering(true)
      }
    }

    const handleTouchEnd = () => {
      setIsHovering(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("touchstart", handleTouchStart)
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [isHovering])

  // Same number of fragments for desktop & mobile
  const fragments = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    width: Math.random() * 150 + 50,
    height: Math.random() * 100 + 30,
    rotation: Math.random() * 360,
  }))

  return (
    <section
      ref={containerRef}
      className={`relative py-8 sm:py-12 lg:py-16 px-4 sm:px-3 bg-green-400 text-black h-[120px] sm:h-[400px] flex items-center justify-center ${
  isMobile ? "overflow-visible" : "overflow-hidden"
} ${isHovering ? "cursor-none" : ""}`}
    >
      {/* Animated fragments */}
      {isHovering &&
        fragments.map((fragment) => (
          <div
            key={fragment.id}
            className="absolute bg-black opacity-60 sm:opacity-80 transition-all duration-300 ease-out"
            style={{
              left: `${fragment.x}%`,
              top: `${fragment.y}%`,
              width: `${fragment.width}px`,
              height: `${fragment.height}px`,
              transform: `rotate(${fragment.rotation}deg) translate(${
                mousePosition.x * 0.02
              }px, ${mousePosition.y * 0.02}px)`,
              clipPath: "polygon(0% 0%, 100% 0%, 85% 100%, 15% 100%)",
            }}
          />
        ))}

      {/* Custom cursor */}
      {isHovering && (
        <div
          className="fixed w-4 h-4 bg-black rounded-full pointer-events-none z-50 transition-all duration-100 ease-out"
          style={{
            left: mousePosition.x + window.innerWidth / 2 - 8,
            top: mousePosition.y + window.innerHeight / 2 - 8,
            transform: "translate3d(0, 0, 0)",
          }}
        />
      )}

      {/* Main TRAE text */}
      <div
        ref={textRef}
        className="relative z-10 text-center transition-transform duration-100 ease-out select-none"
        style={{
          transform: isHovering
            ? `translate3d(${mousePosition.x * 0.05}px, ${
                mousePosition.y * 0.05
              }px, 0)`
            : "translate3d(0, 0, 0)",
        }}
      >
        <div
          className="font-black leading-none tracking-tighter text-black select-none"
          style={{
            fontSize: isMobile
              ? "clamp(2rem, 45vw, 8rem)"
              : "clamp(33rem, 30vw, 40rem)",
            textShadow: "none",
            whiteSpace: "nowrap",
          }}
        >
          TRAE
        </div>

        {/* Glitch overlay text */}
        <div
          className="absolute inset-0 font-black leading-none tracking-tighter opacity-20 text-black select-none"
          style={{
            fontSize: isMobile
              ? "clamp(4rem, 20vw, 8rem)"
              : "clamp(33rem, 30vw, 40rem)",
            transform: isHovering
              ? `translate3d(${Math.sin(Date.now() * 0.01) * 5}px, ${
                  Math.cos(Date.now() * 0.01) * 3
                }px, 0)`
              : "translate3d(0, 0, 0)",
            mixBlendMode: "multiply",
            filter: "none",
            whiteSpace: "nowrap",
          }}
        >
          TRAE
        </div>
      </div>

      {/* Animated particles */}
      {isHovering && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-black rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}
