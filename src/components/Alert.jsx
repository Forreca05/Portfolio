import { AnimatePresence, motion } from "motion/react"

const variants = {
  hidden: { opacity: 0, y: 50, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -50, scale: 0.8 },
}

// Always mounted: the presence wrapper has to outlive the message for its
// exit animation to play, and screen readers need the live region up front.
const Alert = ({ alert }) => (
  <div role="status" className="fixed bottom-5 right-5 left-5 z-50 flex justify-end pointer-events-none">
    <AnimatePresence>
      {alert && (
        <motion.div
          key="alert"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`flex items-center rounded-2xl p-4 text-indigo-100
          ${alert.type === "danger" ? "bg-red-800" : "bg-royal"}`}
        >
          <p
            className={`mr-3 rounded-full px-2 py-1 text-xs font-semibold uppercase
            ${alert.type === "danger" ? "bg-red-600" : "bg-lavender"}`}
          >
            {alert.type === "danger" ? "Failed" : "Success"}
          </p>
          <p>{alert.text}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
)

export default Alert
