import { useEffect, useState } from "react"
import { MotionConfig, motion } from "motion/react"

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"

// Tracks whether the page has left the top and which section is being read.
function useScrollState() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = LINKS.filter(({ id }) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= line
      })

      setScrolled(window.scrollY > 24)
      setActive(atBottom ? LINKS.at(-1).id : passed.at(-1)?.id ?? null)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return { scrolled, active }
}

// The browser does the scrolling. This only checks where it stopped, and goes
// again if something on the page changed size on the way there. Any input from
// the visitor calls it off.
let cancelCheck = () => {}

function checkLanding(id) {
  cancelCheck()
  const section = document.getElementById(id)
  if (!section) return

  const inputs = ["wheel", "touchstart", "pointerdown", "keydown"]
  const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  let lastY = window.scrollY
  let stillSince = performance.now()
  let retries = 2
  let frame = 0

  const stop = () => {
    cancelAnimationFrame(frame)
    inputs.forEach((name) => window.removeEventListener(name, stop))
  }
  const check = (now) => {
    if (window.scrollY !== lastY) {
      lastY = window.scrollY
      stillSince = now
    } else if (now - stillSince > 200) {
      const isOff = Math.abs(section.getBoundingClientRect().top - offset) > 2
      if (!isOff || retries === 0) return stop()
      retries -= 1
      stillSince = now
      section.scrollIntoView()
    }
    frame = requestAnimationFrame(check)
  }

  inputs.forEach((name) => window.addEventListener(name, stop, { passive: true }))
  frame = requestAnimationFrame(check)
  cancelCheck = stop
}

// The planet opens the CV and the name goes back to the top.
function Brand({ onClick }) {
  return (
    <div className="flex items-center gap-1 text-lg font-bold text-white">
      <a
        href="/Joao-Ferreira-CV.pdf"
        target="_blank"
        rel="noreferrer"
        title="Open my CV"
        aria-label="Open my CV (PDF)"
        className={`group -ml-2 flex size-11 items-center justify-center rounded-full ${FOCUS_RING}`}
      >
        <span
          className="relative flex size-7 items-center justify-center rounded-full
          border border-white/20 transition-colors duration-300 group-hover:border-white/70"
        >
          <span className="size-2.5 rounded-full bg-linear-to-br from-white to-neutral-500" />
          <span
            style={{ "--radius": 14, "--angle": 0 }}
            className={`absolute size-1.5 animate-orbit rounded-full bg-aqua
            [animation-duration:12s] motion-reduce:animate-none`}
          />
        </span>
      </a>
      <a href="#home" onClick={onClick} className={`rounded-full py-2 ${FOCUS_RING}`}>
        João Ferreira
      </a>
    </div>
  )
}

function MenuToggle({ isOpen }) {
  const bar = "block h-0.5 w-6 rounded-full bg-current"
  return (
    <div className="relative flex h-4 w-6 flex-col justify-between pointer-events-none">
      <motion.span
        className={bar}
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
      <motion.span
        className={bar}
        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className={bar}
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
    </div>
  )
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { scrolled, active } = useScrollState()
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  return (
    <MotionConfig reducedMotion="user">
      <header className="pointer-events-none fixed inset-x-0 top-3 z-45">
        <div className="mx-auto max-w-7xl c-space">
          <div className="pointer-events-auto relative">
            {/* The glass sits behind the content and reaches past it, so the
            name and links stay aligned with the page as it fades in. */}
            <div
              aria-hidden="true"
              className={`absolute -inset-x-3 inset-y-0 rounded-[1.75rem] border
              border-white/10 shadow-lg shadow-black/30 backdrop-blur-lg
              transition-opacity duration-300 sm:-inset-x-5
              ${isOpen ? "bg-midnight" : "bg-midnight/70"}
              ${scrolled || isOpen ? "opacity-100" : "opacity-0"}`}
            />

            <div className="relative flex h-14 items-center justify-between">
              <Brand onClick={() => { cancelCheck(); closeMenu() }} />

              <nav aria-label="Main" className="hidden md:block">
                <ul className="flex items-center gap-1 lg:gap-3">
                  {LINKS.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => checkLanding(id)}
                        aria-current={active === id ? "location" : undefined}
                        className={`relative block rounded-full px-3 py-2 transition-colors
                        duration-200 hover:text-white ${FOCUS_RING}
                        ${active === id ? "text-white" : "text-neutral-400"}`}
                      >
                        {label}
                        {active === id && (
                          <motion.span
                            layoutId="nav-active"
                            layoutDependency={active}
                            className={`absolute inset-x-3 bottom-0.5 h-px bg-white`}
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                className={`-mr-2 flex size-11 cursor-pointer items-center justify-center
                rounded-full text-neutral-300 transition-colors hover:text-white md:hidden ${FOCUS_RING}`}
              >
                <MenuToggle isOpen={isOpen} />
              </button>
            </div>

            {/* Opened with a CSS grid transition: Motion's height animation
            restores the scroll position when it measures, which cancelled the
            jump to the section that was just tapped. */}
            <nav
              id="mobile-menu"
              aria-label="Main"
              inert={!isOpen}
              className={`relative grid transition-[grid-template-rows,opacity] duration-300
              ease-out motion-reduce:transition-none md:hidden
              ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <ul className="border-t border-white/10 pt-2 pb-4">
                  {LINKS.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => {
                          closeMenu()
                          checkLanding(id)
                        }}
                        aria-current={active === id ? "location" : undefined}
                        className={`flex items-center gap-4 py-3 text-xl font-medium
                        transition-colors focus-visible:text-white focus-visible:underline
                        focus-visible:outline-none
                        ${active === id ? "text-white" : "text-neutral-400"}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-0.5 rounded-full bg-white transition-all duration-300
                          ${active === id ? "w-7" : "w-3 opacity-50"}`}
                        />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </MotionConfig>
  )
}

export default Navbar
