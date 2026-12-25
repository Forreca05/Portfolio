import { lazy, Suspense } from "react"
import { useMediaQuery } from "react-responsive"
import HeroText from "../components/HeroText"

const HeroScene = lazy(() => import("../components/HeroScene"))

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 })
  const still = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" })
  return (
    <section className="flex items-start justify-center 
    md:items-start md:justify-start min-h-screen
    overflow-hidden c-space">
      <HeroText />
      <figure
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-screen mask-[linear-gradient(black_85%,transparent)]"
      >
        <Suspense fallback={null}>
          <HeroScene isMobile={isMobile} still={still} />
        </Suspense>
      </figure>
    </section>
  )
}

export default Hero
