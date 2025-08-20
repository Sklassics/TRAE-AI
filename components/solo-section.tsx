"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import solopage from "../public/solopage.png"

export default function SoloSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 text-white bg-black">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title & Description */}
        <div className="mb-12 sm:mb-16">
          <div className="text-green-400 text-sm font-semibold mb-3 sm:mb-4">
            TRAE 2.0
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
            Go <span className="text-green-400">SOLO</span> with TRAE
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-3 sm:mt-4 max-w-3xl mx-auto">
            More than a <span className="text-green-400">coding assistant</span>, TRAE SOLO Mode is built for AI Software Development.
          </p>
        </div>

        {/* Explore SOLO Button */}
        <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold mb-8 sm:mb-12 px-6 py-3 rounded-md">
          🚀 Explore SOLO
        </Button>

        {/* Responsive Image */}
        <div className="px-4 sm:px-6">
          <Image
            src={solopage}
            alt="SOLO page interface"
            width={1200}
            height={700}
            className="mx-auto rounded-lg w-full h-auto max-w-full"
            priority
          />
        </div>
      </div>
    </section>
  )
}
