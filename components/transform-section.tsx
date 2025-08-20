"use client"

import { useEffect, useRef } from "react"

export default function TransformSection() {
  const gridCanvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = gridCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Setup and animate grid based on current canvas size
    const setupAndAnimate = () => {
      // Get container width or fallback to window width
      const containerWidth = canvas.parentElement?.clientWidth || window.innerWidth
      // Fixed height or calculate dynamically as needed
      const containerHeight = 600

      canvas.width = containerWidth
      canvas.height = containerHeight

      const gridSize = 50
      const cols = Math.floor(canvas.width / gridSize)
      const rows = Math.floor(canvas.height / gridSize)

      // Initialize grid cells with random active states and icons
      const grid: Array<Array<{ active: boolean; opacity: number; icon: string }>> = []

      for (let i = 0; i < rows; i++) {
        grid[i] = []
        for (let j = 0; j < cols; j++) {
          const icons = ["AI", "X", "#", "+", "{}", "⚡"]
          grid[i][j] = {
            active: Math.random() > 0.7,
            opacity: Math.random(),
            icon: icons[Math.floor(Math.random() * icons.length)],
          }
        }
      }

      // Animation loop for grid cells
      const animateGrid = () => {
        ctx.fillStyle = "#000000"
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        for (let i = 0; i < rows; i++) {
          for (let j = 0; j < cols; j++) {
            const cell = grid[i][j]
            const x = j * gridSize
            const y = i * gridSize

            if (cell.active) {
              ctx.fillStyle = `rgba(34, 197, 94, ${cell.opacity})`
              ctx.fillRect(x + 2, y + 2, gridSize - 4, gridSize - 4)

              ctx.fillStyle = "#000000"
              ctx.font = `20px monospace`
              ctx.textAlign = "center"
              ctx.fillText(cell.icon, x + gridSize / 2, y + gridSize / 2 + 7)
            } else {
              ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
              ctx.strokeRect(x, y, gridSize, gridSize)
            }

            // Occasionally toggle cell active state randomly
            if (Math.random() > 0.995) {
              cell.active = !cell.active
              cell.opacity = Math.random()
            }
          }
        }

        requestAnimationFrame(animateGrid)
      }

      animateGrid()
    }

    setupAndAnimate()

    // Redraw grid on window resize
    const handleResize = () => {
      setupAndAnimate()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 text-white bg-neutral-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="mb-12 sm:mb-16">
          <div className="text-green-400 text-3xl font-semibold mb-3 sm:mb-4">
            INTRODUCING TRAE
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            The Smartest Way To Build With AI
          </h2>
        </div>

        <div className="relative mx-auto" style={{ maxWidth: "100%", height: "auto", maxHeight: 600 }}>
          <canvas
            ref={gridCanvasRef}
            className="mx-auto rounded-lg block"
            style={{ width: "100%", height: "auto", maxHeight: 600 }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
            <iframe
              src="https://www.youtube.com/embed/fsQTHUnWnAk"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-lg max-w-full"
              style={{
                width: "90%",           // wide for mobile
                maxWidth: 960,          // max width for desktop
                height: "auto",
                aspectRatio: "16 / 9",  // maintain rectangular aspect ratio
                maxHeight: "60vh",      // max height on small screens
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
