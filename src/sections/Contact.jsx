import { useEffect, useState } from "react"
import emailjs from "@emailjs/browser"
import Alert from "../components/Alert"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  // Hide the alert after a few seconds
  useEffect(() => {
    if (!alert) return
    const timer = setTimeout(() => setAlert(null), 4000)
    return () => clearTimeout(timer)
  }, [alert])

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await emailjs.send(
        "service_ffv2uja",
        "template_5ntq5sb",
        {
          from_name: formData.name,
          to_name: "João",
          from_email: formData.email,
          to_email: "joaopedronf6b@gmail.com",
          message: formData.message
        },
        "7u_tGg-sY7aBGcZjp"
      )

      setIsLoading(false)
      setFormData({ name: "", email: "", message: "" })
      setAlert({ type: "success", text: "Your message has been sent successfully!" })
    } catch (error) {
      console.error("EmailJS:", error?.text ?? error)
      setIsLoading(false)
      setAlert({ type: "danger", text: "Failed to send your message. Please try again." })
    }
  }

  return (
    <section className="relative mt-20 flex min-h-[calc(100svh-71px)] items-start justify-center c-space md:mt-30">
      <Alert alert={alert} />

      <div className="flex flex-col items-center justify-center max-w-md p-5 mx-auto border border-white/10 rounded-2xl bg-midnight/60">
        <div className="flex flex-col items-start w-full gap-5 mb-10">
          <h2 className="text-heading">Let's Talk</h2>
          <p className="font-normal text-neutral-400">
            I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. 
            Feel free to reach out to me. I look forward to connecting with you!
          </p>
          <p className="font-normal text-neutral-400">
            You can also read{" "}
            <a
              href="/Joao-Ferreira-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-white underline underline-offset-4 focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-aqua"
            >
              my CV
            </a>.
          </p>
        </div>

        <form className="w-full" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="name" className="field-label">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className="field-input field-input-focus"
              placeholder="Enter your full name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="field-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="field-input field-input-focus"
              placeholder="Enter your email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="message" className="field-label">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              className="field-input field-input-focus"
              placeholder="Share your thoughts..."
              autoComplete="off"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="disabled:cursor-wait disabled:opacity-60 w-full px-1 py-3 text-lg text-center rounded-md cursor-pointer bg-radial from-lavender to-royal hover-animation"
          >
            {isLoading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
