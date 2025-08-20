"use client"

import Link from "next/link"
import { X } from "lucide-react"
import { FaDiscord, FaReddit } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="py-10 px-4 bg-black text-white">
      <hr className="mb-6 border-gray-800" />
      <div className="max-w-7xl mx-auto">
        {/* 2 columns on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 xl:gap-x-20">
          
          {/* Brand/About (spans both columns on mobile) */}
          <div className="col-span-2 lg:col-span-1">
            <div className="text-2xl font-bold mb-3">TRAE</div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              The AI-powered development platform that transforms how you build software.
            </p>
          </div>

          {/* Terms */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-400">Terms</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-green-400">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-green-400">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-green-400">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-3 text-gray-400">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-green-400">Docs</Link></li>
              <li><Link href="#" className="hover:text-green-400">Blog</Link></li>
            </ul>
          </div>

          {/* Connect + Social icons as a flex row */}
          <div className="flex flex-row gap-2 items-start">
            <div className="flex-1">
              <h4 className="font-semibold mb-3 text-gray-400">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-green-400">Feedback</Link></li>
                <li><Link href="#" className="hover:text-green-400">Discord</Link></li>
                <li><Link href="#" className="hover:text-green-400">Reddit</Link></li>
                <li><Link href="#" className="hover:text-green-400">Partnerships</Link></li>
              </ul>
            </div>
           {/* Social icons (row on mobile) */}
            <div className="flex flex-row space-x-3 justify-start items-center pl-8">
              <Link
                href="#"
                className="group rounded-full bg-gray-800 p-2 flex items-center justify-center hover:bg-green-500"
                aria-label="Twitter (X)"
              >
                <X className="w-5 h-5 text-gray-300 group-hover:text-black" />
              </Link>
              <Link
                href="#"
                className="group rounded-full bg-gray-800 p-2 flex items-center justify-center hover:bg-green-500"
                aria-label="Reddit"
              >
                <FaReddit className="w-5 h-5 text-gray-300 group-hover:text-black" />
              </Link>
              <Link
                href="#"
                className="group rounded-full bg-gray-800 p-2 flex items-center justify-center hover:bg-green-500"
                aria-label="Discord"
              >
                <FaDiscord className="w-5 h-5 text-gray-300 group-hover:text-black" />
              </Link>
            </div>

          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col items-center mt-10 space-y-3">
          <p className="text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} TRAE. All rights reserved.
          </p>
          <Link href="#" className="text-xs text-gray-400 hover:text-green-400 text-center">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  )
}
