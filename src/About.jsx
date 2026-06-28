import { FaUserGraduate, FaBriefcase, FaBullseye } from "react-icons/fa";

function About() {
  return (
    <section id="about">
      <h2>About Me</h2>

      <p className="about-text">
        I am a passionate Frontend Developer and AI enthusiast. Currently, I am
        pursuing my studies and working as an AI Intern. I enjoy building modern
        web applications and continuously learning new technologies.
      </p>

      <div className="about-container">

        <div className="about-card">
          <FaUserGraduate />
          <h3>Education</h3>
          <p>B.TECH Artificial Intelligence And Data Science</p>
        </div>

        <div className="about-card">
          <FaBriefcase />
          <h3>Internship</h3>
          <p>AI Frontend Development Intern</p>
        </div>

        <div className="about-card">
          <FaBullseye />
          <h3>Career Goal</h3>
          <p>To become a skilled Full Stack Developer and AI Engineer.</p>
        </div>

      </div>
    </section>
  );
}

export default About;