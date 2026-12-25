import { useState } from "react"
import { motion, useMotionValue } from "motion/react"

const Card = ({ style, text, image, containerRef }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [limits, setLimits] = useState(null)

  // Measured when the card is picked up. Handing Motion the container ref
  // makes it re-place every card on each window resize, which on phones also
  // happens when the address bar hides, and the cards end up out of place.
  const measureLimits = (e) => {
    const card = e.currentTarget.getBoundingClientRect()
    const box = containerRef.current.getBoundingClientRect()
    setLimits({
      left: x.get() + box.left - card.left,
      right: x.get() + box.right - card.right,
      top: y.get() + box.top - card.top,
      bottom: y.get() + box.bottom - card.bottom,
    })
  }

  const dragProps = {
    drag: true,
    dragConstraints: limits ?? undefined,
    dragElastic: 0.5,
    whileHover: { scale: 1.05 },
    onPointerDownCapture: measureLimits,
    style: { ...style, x, y },
  }

  return image && !text ? (
    <motion.img {...dragProps} className="absolute w-15 cursor-grab" src={image} alt="" />
  ) : (
    <motion.div
      {...dragProps}
      className="absolute px-1 py-4 text-xl text-center
        rounded-full ring ring-gray-700 font-extralight bg-storm 
        w-48 cursor-grab"
    >
      {text}
    </motion.div>
  )
}

export default Card
