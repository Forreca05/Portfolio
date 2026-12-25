import { useEffect, useRef } from "react"
import { twMerge } from "tailwind-merge"

const EDGE_FADE = 20

const createStar = (width, height) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  shiftX: 0,
  shiftY: 0,
  size: Math.floor(Math.random() * 2) + 0.4,
  alpha: 0,
  targetAlpha: Math.random() * 0.6 + 0.1,
  dx: (Math.random() - 0.5) * 0.1,
  dy: (Math.random() - 0.5) * 0.1,
  magnetism: 0.1 + Math.random() * 4,
})

// Drifting stars that lean slightly towards the pointer. Everything lives in
// the canvas loop, so moving the mouse never re-renders React.
export const Particles = ({ className = "", quantity = 100, staticity = 50, ease = 50 }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mouse = { x: 0, y: 0 }
    let stars = []
    let width = 0
    let height = 0
    let frame = 0

    const resize = () => {
      const { offsetWidth, offsetHeight } = canvas.parentElement
      // Mobile browsers resize when the address bar hides: keep the stars
      if (offsetWidth !== width) {
        stars = Array.from({ length: quantity }, () => createStar(offsetWidth, offsetHeight))
      }
      width = offsetWidth
      height = offsetHeight
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      stars.forEach((star, i) => {
        if (!still.matches) {
          star.x += star.dx
          star.y += star.dy
          star.shiftX += ((mouse.x * star.magnetism) / staticity - star.shiftX) / ease
          star.shiftY += ((mouse.y * star.magnetism) / staticity - star.shiftY) / ease
        }
        const x = star.x + star.shiftX
        const y = star.y + star.shiftY
        const edge = Math.min(x, width - x, y, height - y)
        star.alpha = Math.min(star.alpha + 0.02, star.targetAlpha)

        context.beginPath()
        context.arc(x, y, star.size, 0, 2 * Math.PI)
        context.fillStyle = `rgba(255, 255, 255, ${star.alpha * Math.min(Math.max(edge / EDGE_FADE, 0), 1)})`
        context.fill()

        if (star.x < 0 || star.x > width || star.y < 0 || star.y > height) {
          stars[i] = createStar(width, height)
        }
      })
      frame = requestAnimationFrame(draw)
    }

    const onPointerMove = (e) => {
      if (e.pointerType !== "mouse") return
      mouse.x = e.clientX - width / 2
      mouse.y = e.clientY - height / 2
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas.parentElement)
    resize()
    draw()
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
    }
  }, [quantity, staticity, ease])

  return (
    <div className={twMerge("pointer-events-none", className)} aria-hidden="true">
      <canvas ref={canvasRef} className="size-full" />
    </div>
  )
}
