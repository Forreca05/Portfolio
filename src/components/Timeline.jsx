import { useRef } from "react"
import { MotionConfig, motion, useScroll, useSpring } from "motion/react"

// The line fills up to the middle of the screen, and each dot lights up as
// the line reaches it.
const Entry = ({ date, job, institution, contents }) => (
  <li className="relative pl-10 md:pl-16">
    <motion.span
      aria-hidden="true"
      className="absolute left-0 top-1.5 size-4 rounded-full border-2 border-lavender md:top-2.5"
      initial={{ backgroundColor: "#161a31" }}
      whileInView={{ backgroundColor: "#7a57db" }}
      viewport={{ margin: "0px 0px -50% 0px" }}
      transition={{ duration: 0.35 }}
    />
    <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12">
      <div className="font-bold">
        <p className="text-xl text-neutral-300 md:text-3xl">{date}</p>
        <h3 className="mt-1 text-xl text-white md:text-2xl">{job}</h3>
        <p className="mt-1 text-lg text-neutral-400 md:text-xl">{institution}</p>
      </div>
      <div className="space-y-3 text-neutral-400 md:pt-1.5">
        {contents.map((content) => (
          <p key={content}>{content}</p>
        ))}
      </div>
    </div>
  </li>
)

export const Timeline = ({ data }) => {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 50%", "end 50%"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })

  return (
    <MotionConfig reducedMotion="user">
      <div className="c-space section-spacing">
        <h2 className="text-heading">My Work Experiences</h2>
        <div ref={listRef} className="relative mt-12 md:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-0.5 overflow-hidden rounded-full
            bg-white/10 mask-[linear-gradient(black_90%,transparent)]"
          >
            <motion.div
              style={{ scaleY: progress }}
              className="h-full w-full origin-top bg-lavender"
            />
          </div>
          <ol className="space-y-16 pb-16 md:space-y-24">
            {data.map((item) => (
              <Entry key={`${item.institution}-${item.date}`} {...item} />
            ))}
          </ol>
        </div>
      </div>
    </MotionConfig>
  )
}
