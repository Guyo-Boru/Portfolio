import "./skills.css";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaJava,
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import {
  SiJavascript,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiKeycloak,
} from "react-icons/si";

function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="section-title">
        <h2>My Skills</h2>
        <p>Technologies I work with</p>
      </div>

      <div className="skills-grid">

        <div className="skill-card">
          <h3>Frontend</h3>

          <div className="skill">
            <FaReact /> React
          </div>

          <div className="skill">
            <SiJavascript /> JavaScript
          </div>

          <div className="skill">
            <FaHtml5 /> HTML5
          </div>

          <div className="skill">
            <FaCss3Alt /> CSS3
          </div>

        </div>

        <div className="skill-card">

          <h3>Backend</h3>

          <div className="skill">
            <FaJava /> Java
          </div>

          <div className="skill">
            <SiSpringboot /> Spring Boot
          </div>

        </div>

        <div className="skill-card">

          <h3>Database</h3>

          <div className="skill">
            <SiPostgresql /> PostgreSQL
          </div>

          <div className="skill">
            <SiMysql /> MySQL
          </div>

        </div>

        <div className="skill-card">

          <h3>Tools</h3>

          <div className="skill">
            <FaGitAlt /> Git
          </div>

          <div className="skill">
            <FaGithub /> GitHub
          </div>

          <div className="skill">
            <FaDocker /> Docker
          </div>

          <div className="skill">
            <SiKeycloak /> Keycloak
          </div>

          <div className="skill">
            <VscVscode /> VS Code
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;