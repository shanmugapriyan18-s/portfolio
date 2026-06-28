import profile from "./assets/profile.jpg";
import resume from "./assets/resume.png";
import { FaDownload, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <section id="home">
      <div className="home-content">
        <div className="home-text">
          <h2 className="intro">Hello, I'm PRIYAN</h2>

         

          <h2>Frontend Developer & AI Enthusiast</h2>

          <p className="description">
            Passionate about building responsive web applications using
            React and exploring Artificial Intelligence technologies.
          </p>

          <div>

           
          </div>
        </div>

        <div className="home-image">
          <img src={profile} alt="Profile" />
        </div>
        <div className="home-buttons">
            <a href={resume} download className="btn primary-btn">
              <button><FaDownload /> Download Resume</button>
            </a>
        </div>
      </div>
    </section>
  );
}

export default Home;