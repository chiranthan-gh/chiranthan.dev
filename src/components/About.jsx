import profileImage from "../assets/IMG-20251011-WA0015~2.jpg"

function About() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <figure className="profile-figure">
          <img
            width="300"
            height="400"
            src={profileImage}
            alt="Chiranthan profile picture"
          />

          <figcaption>
            Chiranthan - Web Developer
          </figcaption>
        </figure>

        <div className="about-text">
          <p>
            I'm a passionate Web Developer.
            A Mathematics and Computing student at RUAS
            with a strong interest in software development,
            AI, FinTech, and emerging technologies.
            I enjoy turning ideas into practical
            projects and exploring how technology
            can solve real-world problems.
          </p>

          <p>
            I'm currently building my foundation in full-stack
            development, working with technologies like HTML,
            CSS, JavaScript, React, and Python.
            Beyond coding, I love experimenting with
            creative projects, building applications,
            and learning about areas such as artificial
            intelligence and quantum computing.
          </p>

          <p>
            I'm always curious to learn, create, and
            improve—one project at a time.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About