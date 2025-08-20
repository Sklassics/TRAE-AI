"use client"

import { Database, Shield, Globe } from "lucide-react"

export default function PrivacySection() {
  const cards = [
    {
      title: "Local Data Storage",
      content:
        "Codebase files are stored locally on your devices. For indexing, files may be temporarily uploaded for embedding. After processing, all plaintext is deleted.",
      icon: <Database className="w-8 h-8 text-green-500" />,
    },
    {
      title: "Secure Data Access",
      content:
        "Strict access control and encrypted transmission are enforced to prevent unauthorized access and secure sensitive data.",
      icon: <Shield className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Regional Deployment",
      content:
        "User data and infrastructure are deployed based on account location, stored in the United States, Europe, or Asia to comply with local data regulations.",
      icon: <Globe className="w-8 h-8 text-red-500" />,
    },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 bg-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="mb-12 sm:mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Privacy and Security
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mt-3 sm:mt-4 max-w-3xl mx-auto">
            TRAE prioritizes protecting users' privacy and data security, adhering to the{" "}
            <span className="text-green-400 font-semibold">local-first</span> and{" "}
            <span className="text-green-400 font-semibold">minimal data collection</span> principles.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative bg-gray-900 rounded-xl border border-gray-800 p-6 sm:p-8 shadow-lg 
              hover:shadow-green-500/20 transition-all duration-300 hover:border-green-500
              flex flex-col justify-between min-h-[240px] group"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {card.content}
                </p>
              </div>

              {/* Icon */}
              <div className="absolute left-6 bottom-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 ease-out">
                {card.icon}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative gradient edges for style */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 translate-y-1/2" />
      </div>
    </section>
  )
}
