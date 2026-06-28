import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt } from "react-icons/fa";

function Skills() {
  return (
    <section id="skills">
      <h2>My Skills</h2>

      <div className="skills-container">
        <div className="skill-card">
          <FaHtml5 />
          <h3>HTML</h3>
        </div>

        <div className="skill-card">
          <FaCss3Alt />
          <h3>CSS</h3>
        </div>

        <div className="skill-card">
          <FaJs /> <h3>JavaScript</h3>
        </div>

        <div className="skill-card">
          <FaReact /> <h3>React</h3>
        </div>

        <div className="skill-card">
          <FaPython /> <h3>Python</h3>
        </div>

        <div className="skill-card">
          <FaGitAlt /> <h3>Git&GitHub</h3>
        </div>
      </div>
    </section>
  );
}

export default Skills;