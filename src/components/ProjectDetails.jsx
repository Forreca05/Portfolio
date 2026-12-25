import { useEffect, useRef, useState } from "react"
import { TagList } from "./ProjectCard"

const ARROW_BUTTON = `absolute top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center
  justify-center rounded-full bg-midnight/80 transition-colors hover:bg-royal`

// A native modal dialog: focus trapping and Escape come from the browser.
const ProjectDetails = ({ project, onClose }) => {
  const { title, description, subDescription, href, liveHref, image, tags } = project
  const dialog = useRef(null)
  const [current, setCurrent] = useState(0)

  const media = [image].flat().filter(Boolean)
  const src = media[current]
  const step = (by) => setCurrent((i) => (i + by + media.length) % media.length)

  useEffect(() => {
    const page = document.documentElement
    dialog.current.showModal()
    page.style.overflow = "hidden"
    return () => {
      page.style.overflow = ""
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      aria-labelledby="project-title"
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl
      border border-white/10 bg-midnight text-white shadow-2xl shadow-black scheme-dark
      [scrollbar-color:#5c33cc_#06091f] [scrollbar-width:thin]
      backdrop:bg-black/60 backdrop:backdrop-blur-sm
      transition duration-300 starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
    >
      <button
        type="button"
        onClick={() => dialog.current.close()}
        aria-label="Close"
        className="absolute right-4 top-4 z-10 flex size-10 cursor-pointer items-center
        justify-center rounded-full bg-midnight/80 transition-colors hover:bg-royal"
      >
        <img src="/assets/close.svg" alt="" className="size-5" />
      </button>

      {src && (
        <div className="relative aspect-video bg-black/50">
          {src.endsWith(".mp4") ? (
            <video key={src} src={src} controls autoPlay muted loop playsInline className="size-full object-contain" />
          ) : (
            <img src={src} alt={`${title} screenshot`} className="size-full object-contain" />
          )}
          {media.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`left-3 ${ARROW_BUTTON}`}>
                <img src="/assets/arrow-right.svg" alt="" className="w-4 rotate-180" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className={`right-3 ${ARROW_BUTTON}`}>
                <img src="/assets/arrow-right.svg" alt="" className="w-4" />
              </button>
              <span className="absolute left-4 top-4 rounded-full bg-midnight/80 px-3 py-1 text-xs tabular-nums">
                {current + 1} / {media.length}
              </span>
            </>
          )}
        </div>
      )}

      <div className="p-6 md:p-8">
        <h3 id="project-title" className={`text-2xl font-bold md:text-3xl ${src ? "" : "pr-12"}`}>
          {title}
        </h3>
        <p className="mt-3 text-neutral-300">{description}</p>
        <TagList tags={tags} className="mt-5" />

        <ul className="mt-6 list-disc space-y-3 border-t border-white/10 pl-5 pt-6 text-neutral-400 marker:text-lavender">
          {subDescription.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {liveHref && (
            <a
              href={liveHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 font-medium transition-colors hover:bg-lavender"
            >
              Live demo
              <img src="/assets/arrow-up.svg" alt="" className="size-4" />
            </a>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-medium transition-colors hover:border-white/50 hover:bg-white/5"
            >
              View code
              <img src="/assets/arrow-up.svg" alt="" className="size-4" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default ProjectDetails
