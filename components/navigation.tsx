"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { FaCode, FaRobot, FaPlug } from "react-icons/fa";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-4 sm:space-x-8">
          <Link href="/" className="text-xl sm:text-2xl font-bold text-white">
            TRAE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="flex space-x-6">
                {/* Product */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-white hover:text-green-400 data-[state=open]:text-green-400">
                    Product
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-gray-900 border-gray-800 shadow-md rounded">
                    <div className="p-4 w-72 space-y-4">
                      <a href="#" className="flex items-center gap-3 hover:text-green-400 transition cursor-pointer">
                        <FaCode className="text-2xl" />
                        <div>
                          <div className="font-semibold text-white">TRAE IDE</div>
                          <div className="text-xs text-gray-400">AI-native IDE</div>
                        </div>
                      </a>
                      <a href="#" className="flex items-center gap-3 hover:text-green-400 transition cursor-pointer">
                        <FaRobot className="text-2xl" />
                        <div>
                          <div className="flex items-center gap-2 font-semibold text-white">
                            <span>TRAE SOLO</span>
                            <span className="bg-green-700 text-white text-xs px-2 py-0.5 rounded">New</span>
                          </div>
                          <div className="text-xs text-gray-400">Your Context Engineer</div>
                        </div>
                      </a>
                      <a href="#" className="flex items-center gap-3 hover:text-green-400 transition cursor-pointer">
                        <FaPlug className="text-2xl" />
                        <div>
                          <div className="font-semibold text-white">TRAE Plugin</div>
                          <div className="text-xs text-gray-400">Embedded AI coding assistant</div>
                        </div>
                      </a>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Static Links */}
                {["Pricing", "Blog", "Docs"].map((item) => (
                  <NavigationMenuItem key={item}>
                    <Link href="#" className="text-white hover:text-green-400 transition-colors">
                      {item}
                    </Link>
                  </NavigationMenuItem>
                ))}

                {/* Community */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-white hover:text-green-400 data-[state=open]:text-green-400">
                    Community
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="bg-gray-900 border-gray-800">
                    <div className="p-4 w-48">
                      <Link href="#" className="block py-2 hover:text-green-400">Discord</Link>
                      <Link href="#" className="block py-2 hover:text-green-400">GitHub</Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button variant="ghost" className="text-white hover:text-green-400 hover:bg-transparent">
            Log in
          </Button>
          <Button className="bg-green-500 hover:bg-green-600 text-black font-semibold">
            Download
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-sm border-t border-gray-800">
          <div className="px-4 py-6 space-y-2">
            {/* Product (collapsible) */}
            <div>
              <button
                onClick={() => setProductOpen(!productOpen)}
                className="flex items-center justify-between w-full text-white hover:text-green-400 py-2"
              >
                <span>Product</span>
                {productOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {productOpen && (
                <div className="pl-4 space-y-3 mt-2">
                  <a href="#" className="flex items-center gap-3 text-gray-300 hover:text-green-400 transition">
                    <FaCode className="text-lg" />
                    <div>
                      <div className="font-medium text-sm">TRAE IDE</div>
                      <div className="text-xs text-gray-500">AI-native IDE</div>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 text-gray-300 hover:text-green-400 transition">
                    <FaRobot className="text-lg" />
                    <div>
                      <div className="flex items-center gap-1 font-medium text-sm">
                        <span>TRAE SOLO</span>
                        <span className="bg-green-700 text-white text-[10px] px-1 rounded">New</span>
                      </div>
                      <div className="text-xs text-gray-500">Your Context Engineer</div>
                    </div>
                  </a>
                  <a href="#" className="flex items-center gap-3 text-gray-300 hover:text-green-400 transition">
                    <FaPlug className="text-lg" />
                    <div>
                      <div className="font-medium text-sm">TRAE Plugin</div>
                      <div className="text-xs text-gray-500">Embedded AI coding assistant</div>
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* Pricing, Blog, Docs */}
            {["Pricing", "Blog", "Docs"].map((item) => (
              <Link
                key={item}
                href="#"
                className="block text-white hover:text-green-400 py-2"
              >
                {item}
              </Link>
            ))}

            {/* Community (collapsible) */}
            <div>
              <button
                onClick={() => setCommunityOpen(!communityOpen)}
                className="flex items-center justify-between w-full text-white hover:text-green-400 py-2"
              >
                <span>Community</span>
                {communityOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {communityOpen && (
                <div className="pl-4 mt-2 space-y-1">
                  <Link href="#" className="block text-gray-300 hover:text-green-400">Discord</Link>
                  <Link href="#" className="block text-gray-300 hover:text-green-400">GitHub</Link>
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="pt-4 space-y-2">
              <Button variant="ghost" className="w-full text-white hover:text-green-400 hover:bg-transparent">
                Log in
              </Button>
              <Button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold">
                Download
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
