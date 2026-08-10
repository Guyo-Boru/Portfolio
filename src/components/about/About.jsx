import "./about.css";
import { FaUserGraduate, FaBriefcase } from "react-icons/fa";

function About() {
  return (
    <section
  id="about"
  className="about"
  data-aos="fade-up"
>

      <div className="section-title">
        <h2>About Me</h2>
        <p>Get to know me</p>
      </div>

      <div className="about-content">

        <div className="about-text">

          <h3>Who am I?</h3>

          <p>
            I'm <strong>Guyo Boru</strong>, a Information System student
            passionate about designing and developing modern web
            applications. I enjoy solving real-world problems through
            clean, efficient, and scalable software solutions.
          </p>

          <p>
            My primary technologies include Java, Spring Boot,
            React, PostgreSQL, JavaScript, HTML, CSS, Docker,
            and Keycloak. I enjoy learning new technologies and
            continuously improving my development skills.
          </p>

        </div>

        <div className="about-cards">

          <div className="card">

            <FaUserGraduate className="card-icon" />

            <h3>Education</h3>

            <p>
              BSc in Information System 
            </p>

            <span>Hawassa University</span>

          </div>

          <div className="card">

            <FaBriefcase className="card-icon" />

            <h3>Experience</h3>

            <p>
              Full Stack Development Intern
            </p>

            <span>INSA (Information Network Security Administration) Ethiopia</span>

          </div>

        </div>

      </div>

    </section>
  );
}


export default About;