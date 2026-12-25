import { useEffect, useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import { useCursor } from "@react-three/drei"
import { easing } from "maath"
import { MathUtils, Vector3 } from "three"
import { Astronaut } from "./Astronaut"

// Distances from the astronaut's centre, as a fraction of the screen height:
// full reaction inside NEAR, fading to none at FAR.
const NEAR = 0.35
const FAR = 0.6
const center = new Vector3()

// Leans towards the pointer when it comes close, and does a flip when clicked.
// The pointer is read from the window, so it also works over the hero text.
const InteractiveAstronaut = ({ isMobile, still }) => {
  const pivot = useRef()
  const pointer = useRef(null)
  const flips = useRef(0)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)

  useEffect(() => {
    const onMove = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY }
    }
    const onLeave = () => {
      pointer.current = null
    }
    // A finger leaves no cursor behind, so let go when the touch ends
    const onUp = (e) => {
      if (e.pointerType !== "mouse") onLeave()
    }
    const root = document.documentElement
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onLeave)
    root.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onLeave)
      root.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  // Visual centre of the figure, so it turns around its body
  const [cx, cy] = isMobile ? [0, -0.1] : [1.26, 0.25]

  useFrame(({ camera, size }, delta) => {
    let x = 0
    let y = 0
    if (pointer.current && !still) {
      center.set(cx, cy, 0).project(camera)
      const dx = pointer.current.x - ((center.x + 1) / 2) * size.width
      const dy = pointer.current.y + window.scrollY - ((1 - center.y) / 2) * size.height
      const distance = Math.hypot(dx, dy) / size.height
      const pull = 1 - MathUtils.smoothstep(distance, NEAR, FAR)
      const reach = NEAR * size.height
      x = MathUtils.clamp(dx / reach, -1, 1) * pull
      y = MathUtils.clamp(-dy / reach, -1, 1) * pull
    }
    const { position, rotation, scale } = pivot.current
    // Drifts less to the left, where the hero text is
    easing.damp3(position, [cx + x * (x < 0 ? 0.08 : 0.28), cy + y * 0.2, 0], 0.35, delta)
    easing.damp(rotation, "x", -y * 0.45, 0.3, delta)
    easing.damp(rotation, "y", x * (x < 0 ? 0.55 : 0.75), 0.3, delta)
    easing.damp(rotation, "z", -x * 0.12 - flips.current * Math.PI * 2, 0.4, delta)
    easing.damp3(scale, hovered ? 1.06 : 1, 0.2, delta)
  })

  return (
    <group ref={pivot} position={[cx, cy, 0]}>
      <group position={[-cx, -cy, 0]}>
        <Astronaut
          scale={isMobile && 0.23}
          position={isMobile && [0, -1.5, 0]}
        />
      </group>
      {/* Simple hit area: cheaper than testing the animated model */}
      <mesh
        visible={false}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          if (!still) flips.current += 1
        }}
      >
        <sphereGeometry args={[isMobile ? 0.9 : 1.15, 16, 16]} />
      </mesh>
    </group>
  )
}

export default InteractiveAstronaut
