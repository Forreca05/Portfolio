import { twMerge } from "tailwind-merge"

// For the projects without a good screenshot: just the tools they use.
const LogoCover = ({ tags }) => (
  <div className="flex size-full items-center justify-center gap-10 bg-storm">
    {tags.map((tag) => (
      <img key={tag.id} src={tag.path} alt="" className="size-14 lg:size-20" />
    ))}
  </div>
)

export const TagList = ({ tags, className }) => (
  <ul className={twMerge("flex flex-wrap gap-2", className)}>
    {tags.map((tag) => (
      <li
        key={tag.id}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10
        bg-white/5 px-2.5 py-1 text-xs text-neutral-200"
      >
        <img src={tag.path} alt="" className="size-3.5" />
        {tag.name}
      </li>
    ))}
  </ul>
)

const ProjectCard = ({ project, onOpen }) => {
  const { title, description, cover, tags } = project
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10
      bg-midnight/60 transition-colors duration-300 hover:border-lavender/60
      focus-within:border-lavender lg:flex-row"
    >
      <div className="relative aspect-16/10 shrink-0 overflow-hidden lg:w-3/5">
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-500
            group-hover:scale-103 motion-reduce:transform-none"
          />
        ) : (
          <LogoCover tags={tags} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 lg:justify-center lg:p-10">
        <h3 className="text-2xl font-bold text-white lg:text-4xl">
          {/* The button covers the whole card, so all of it can be clicked */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="cursor-pointer text-left outline-none after:absolute after:inset-0"
          >
            {title}
          </button>
        </h3>
        <p className="mt-2 line-clamp-3 text-neutral-400 lg:mt-4 lg:line-clamp-6 lg:text-lg">{description}</p>
        <TagList tags={tags} className="mt-5 lg:mt-8" />
      </div>
    </article>
  )
}

export default ProjectCard
