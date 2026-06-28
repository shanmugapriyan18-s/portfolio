function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            A personal portfolio website built using React and Vite.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>CSS</span>
            <span>Vite</span>
          </div>

          <div className="project-buttons">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">Live Demo</a>
          </div>
        </div>

        <div className="project-card">
          <h3>Weather App</h3>
          <p>
            A weather application that fetches real-time weather data.
          </p>

          <div className="tech-stack">
            <span>React</span>
            <span>API</span>
            <span>CSS</span>
          </div>

          <div className="project-buttons">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">Live Demo</a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;