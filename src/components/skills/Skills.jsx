import "./skills.css";

import {
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaJava,
} from "react-icons/fa";

import {
  SiJavascript,
  SiSpringboot,
  SiPostgresql,
  SiMysql,
  SiKeycloak,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

function Skills() {
  return (
    <section id="skills" className="skills" data-aos="fade-up">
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
            <SiNextdotjs /> Next.js
          </div>

          <div className="skill">
            <SiJavascript /> JavaScript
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

          <div className="skill">
            <SiNodedotjs /> Node.js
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

          <div className="skill">
            <SiMongodb /> MongoDB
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