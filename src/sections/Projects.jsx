import { useState } from "react"
import ProjectCarousel from "../components/ProjectCarousel"
import ProjectDetails from "../components/ProjectDetails"
import { myProjects } from "../constants"

// Fisher-Yates: every order is equally likely
const shuffle = (items) => {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Opens with a different featured project on each visit. The rest keep their
// order in the list, from most to least relevant.
const createOrder = () => [
  ...shuffle(myProjects.filter((project) => project.featured)),
  ...myProjects.filter((project) => !project.featured),
]

const Projects = () => {
  const [projects] = useState(createOrder)
  const [selected, setSelected] = useState(null)

  return (
    <section className="c-space mt-20 md:mt-30">
      <h2 className="text-heading">My Selected Projects</h2>

      <div className="mt-12">
        <ProjectCarousel projects={projects} isDialogOpen={selected !== null} onOpen={setSelected} />
      </div>

      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

export default Projects
