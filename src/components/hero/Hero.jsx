import "./hero.css";
import profile from "../../assets/profile.jpg";
import resume from "../../assets/resume.pdf";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Hero() {
  return (
    <section
  id="home"
  className="hero"
  data-aos="fade-up"
>

      <div className="hero-content">

        <p className="intro">Hello, I'm</p>

        <h1>Guyo Boru</h1>

        <h2>Java & React Full Stack Developer</h2>

        <p className="description">
          Passionate Information System student focused on
          building scalable web applications using Java,
          Spring Boot, React, PostgreSQL, Docker, and modern
          web technologies.
        </p>

        <div className="hero-buttons">
          <a href={resume} download className="btn">
            Download CV
          </a>

          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-icons">

          <a
            href="https://github.com/guyo-boru"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/guyo-boru"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:guyoboru414@email.com">
            <FaEnvelope />
          </a>

        </div>

      </div>

      <div className="hero-image">
        <img src={profile} alt="Guyo Boru" />
      </div>

    </section>
  );
}

export default Hero;