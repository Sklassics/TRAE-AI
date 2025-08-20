"use client"

import { AppWindow, ArrowRight } from 'lucide-react'

export default function GetStartedSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6 sm:gap-12 px-4">
        
        {/* Left side: Heading and subtitle */}
        <div className="flex flex-col justify-start text-center sm:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Get Started with TRAE
          </h2>
          <p className="text-xl sm:text-2xl text-gray-400 mt-2">
            Try it for Free
          </p>
        </div>

        {/* Right side: Download button */}
        <div className="flex-shrink-0">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-md bg-green-500 text-black font-semibold text-base sm:text-lg hover:bg-green-400 transition-colors"
            aria-label="Download TRAE for Windows"
          >
            <AppWindow className="w-5 h-5" aria-hidden="true" />
            Download TRAE
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>

      </div>
    </section>
  )
}
