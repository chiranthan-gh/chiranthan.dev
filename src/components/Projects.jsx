import weatherImage from "../assets/ChatGPT Image Aug 6, 2026, 12_35_59 PM.png"
import calculatorImage from "../assets/ChatGPT Image Aug 6, 2026, 12_36_20 PM.png"

function Projects() {
  const projects = [
    {
      title: "Weather App",
      description: "Real Time Weather Dashboard",
      image: weatherImage,
      alt: "Weather app preview",
    },

    {
      title: "Calculator App",
      description: "Calculator Dashboard",
      image: calculatorImage,
      alt: "Calculator app preview",
    },
  ]

  return (
    <section className="project-section" id="project">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.title}
          >
            <img
              width="300"
              height="400"
              src={project.image}
              alt={project.alt}
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tags">
              <span className="tag">React</span>
              <span className="tag">API</span>
            </div>

            <a href="#" className="button">
              Live Demo
            </a>

            <a href="#" className="button">
              GitHub
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects