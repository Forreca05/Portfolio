import { useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"
import ProjectCard from "./ProjectCard"

const SLIDE_SECONDS = 7

// One card that keeps moving through every project, with their names below to
// jump to any of them. It waits while the visitor points at the card, tabs
// through it, has a project open, or can't see it. The line under the current
// name is the timer itself, so the two never disagree.
const ProjectCarousel = ({ projects, isDialogOpen, onOpen }) => {
  const root = useRef(null)
  const [current, setCurrent] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const inView = useInView(root, { amount: 0.4 })
  const autoplay = !useReducedMotion()
  const paused = stopped || hovered || focused || isDialogOpen || !inView

  return (
    <div
      ref={root}
      role="group"
      aria-label="Projects"
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {/* All slides share one grid cell, so the tallest one sets the height
      and the page below never jumps. */}
      <div
        className="grid"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            inert={index !== current}
            className={`min-w-0 [grid-area:1/1] transition-opacity duration-700 ease-out motion-reduce:transition-none
            ${index === current ? "z-1 opacity-100" : "opacity-0"}`}
          >
            <ProjectCard project={project} onOpen={() => onOpen(project)} />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-4">
        <ul className="flex flex-1 flex-wrap gap-x-5 md:gap-x-7">
          {projects.map((project, index) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-current={index === current}
                className={`relative cursor-pointer py-2.5 text-left text-sm transition-colors hover:text-white
                focus-visible:outline-2 focus-visible:outline-aqua md:text-base
                ${index === current ? "text-white" : "text-neutral-500"}`}
              >
                {project.shortTitle ?? project.title}
                {index === current && (
                  <span
                    onAnimationEnd={() => setCurrent((current + 1) % projects.length)}
                    style={{
                      animationDuration: `${SLIDE_SECONDS}s`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    className={`absolute inset-x-0 bottom-1.5 h-px origin-left bg-white ${autoplay ? "animate-slide-progress" : ""}`}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {autoplay && (
          <button
            type="button"
            onClick={() => setStopped(!stopped)}
            aria-label={stopped ? "Resume rotation" : "Pause rotation"}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full
            text-neutral-400 transition-colors hover:text-white
            focus-visible:outline-2 focus-visible:outline-aqua"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" className="size-4" aria-hidden="true">
              {stopped ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default ProjectCarousel
