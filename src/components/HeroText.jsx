import { FlipWords } from "./FlipWords"
import {motion} from "motion/react"

const HeroText = () => {
  const words = ["Every Day", "Every Week", "Every Month"];
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 }
  }
  // Desktop keeps the same staggered timing but just fades in, no side slide.
  const desktopVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
  return (
    <div className="z-10 mt-20 text-center md:mt-40
    md:text-left rounded-3xl bg-clip-text">
        {/* Desktop View */}
        <div className="flex-col hidden md:flex c-space">
            <motion.h1
                className="text-4xl font-medium"
                variants={desktopVariants}
                initial="hidden"
                animate="visible"
                transition={{delay:1}}>
                Hi, I'm João
            </motion.h1>
            <div className="flex flex-col items-start">
                <motion.p
                    className="text-5xl font-medium
                    text-neutral-300"
                    variants={desktopVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.2}}>
                    An Engineering Student <br />
                    Eager to Grow
                </motion.p>
                <motion.div
                    variants={desktopVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.5}}
                >
                    <FlipWords words={words}
                        className="font-black text-white text-8xl"/>
                </motion.div>
                <motion.p
                    className="text-4xl font-medium
                    text-neutral-100"
                    variants={desktopVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.8}}>
                    And Learn Even More
                </motion.p>
            </div>
        </div>
        {/* Mobile View */}
        <div className="flex flex-col space-y-6 md:hidden">
            <motion.h1 
                className="text-4xl font-medium"
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{delay:1}}>
                Hi, I'm João
            </motion.h1>
            <div>
                <motion.p 
                    className="text-5xl font-black
                    text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.2}}>
                    Studying
                </motion.p>
                <motion.div
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.5}}
                >
                    <FlipWords words={words}
                        className="font-bold text-white text-5xl whitespace-nowrap"/>
                </motion.div>
                <motion.p 
                    className="text-4xl font-black 
                    text-neutral-300"
                    variants={variants}
                    initial="hidden"
                    animate="visible"
                    transition={{delay:1.8}}>
                    To Become Even Better
                </motion.p>
            </div>
        </div>
    </div>
  )
}

export default HeroText