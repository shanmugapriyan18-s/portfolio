import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact">
      <h2>Get In Touch</h2>


      <div className="contact-container">

        <div className="contact-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>shanmugapriyan3107@gmail.com</p>
        </div>

        <div className="contact-card">
          <FaPhone />
          <h3>Phone</h3>
          <p>9345442991</p>
        </div>

        <div className="contact-card">
          <FaLinkedin />
          <h3>LinkedIn</h3>
          <a
            href="https://linkedin.com/in/shanmugapriyan-prabakaran"
            target="_blank"
            rel="noreferrer"
          >
            Visit Profile
          </a>
        </div>

        <div className="contact-card">
          <FaGithub />
          <h3>GitHub</h3>
          <a
            href="https://github.com/shanmugapriyan18-s"
            target="_blank"
            rel="noreferrer"
          >
            Visit Profile
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;