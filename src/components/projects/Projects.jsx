import "./projects.css";

import loan from "../../assets/projects/loan.jpg";
import travel from "../../assets/projects/travel.jpg";
import portfolio from "../../assets/projects/portfolio.png";

import { FaLaptopCode } from "react-icons/fa";

const projects = [
  {
    title: "Digital Archive System",
    image: null,
    description:
      "A digital archive and records management system for securely storing, organizing, searching, and managing organizational records. The backend is currently under development using Java Spring Boot, PostgreSQL, Docker, and Keycloak, while the frontend will be developed with React.",
    technologies: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Keycloak",
      "React",
    ],
    status: "In Progress",
  },

  {
    title: "Loan Case Retrieval System",
    image: loan,
    description:
      "A web application that retrieves similar loan cases using TF-IDF and Cosine Similarity to support efficient case analysis.",
    technologies: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Pandas",
    ],
    status: "Completed",
  },

  {
    title: "Tour & Travel Guide Website",
    image: travel,
    description:
      "A responsive travel website showcasing destinations, travel packages, and services with a modern user interface.",
    technologies: [
      "React",
      "JavaScript",
    ],
    status: "Completed",
  },

  {
    title: "Portfolio Website",
    image: portfolio,
    description:
      "A responsive portfolio website showcasing my education, skills, projects, and experience.",
    technologies: [
      "React",
      "Vite",
    ],
    status: "Completed",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="projects"
      data-aos="zoom-in"
    >
      <div className="section-title">
        <h2>Featured Projects</h2>
        <p>
          Projects that demonstrate my technical skills and experience.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
              />
            ) : (
              <div className="project-placeholder">
                <FaLaptopCode />
              </div>
            )}

            <div className="project-content">
              <h3>{project.title}</h3>

              <span
                className={
                  project.status === "Completed"
                    ? "status completed"
                    : "status progress"
                }
              >
                {project.status}
              </span>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;