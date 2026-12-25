import { Suspense, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { Float } from "@react-three/drei"
import { useInView } from "motion/react"
import InteractiveAstronaut from "./InteractiveAstronaut"
import Loader from "./Loader"
import SpaceScene from "./SpaceScene"

// Loaded on its own, so the text shows up without waiting for the 3D code.
const HeroScene = ({ isMobile, still }) => {
  const container = useRef(null)
  // Stop drawing once the hero is scrolled away: it leaves the rest of the
  // page the whole frame budget.
  const visible = useInView(container)

  return (
    <div ref={container} className="size-full">
      <Canvas camera={{ position: [0, 1, 3] }} dpr={[1, 2]} frameloop={visible ? "always" : "never"}>
        <SpaceScene isMobile={isMobile} still={still} />
        <Suspense fallback={<Loader />}>
          <Float speed={still ? 0 : 1}>
            <InteractiveAstronaut isMobile={isMobile} still={still} />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  )
}

export default HeroScene
