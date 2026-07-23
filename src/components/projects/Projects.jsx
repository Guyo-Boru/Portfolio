import "./projects.css";

import loan from "../../assets/projects/loan.jpg";
import travel from "../../assets/projects/travel.jpg";
import portfolio from "../../assets/projects/portfolio.png";

import { FaGithub, FaExternalLinkAlt, FaLaptopCode } from "react-icons/fa";

const projects = [
  {
  title: "Digital Archive System",
  image: null,
  description:
    "A digital archive and records management system designed to securely store, organize, search, and manage organizational records. The backend is currently under development using Java Spring Boot, PostgreSQL, Docker, and Keycloak. The frontend will be developed using React.",
  technologies: [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "React",
    "Docker",
    "Keycloak",
  ],
  status: "In Progress",
  github: "#",
  demo: "#",
},

  {
    title: "Loan Case Retrieval System",
    image: loan,
    description:
      "A web application that retrieves similar loan cases using TF-IDF and Cosine Similarity techniques to support efficient case analysis.",
    technologies: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Pandas",
    ],
    status: "Completed",
    github: "#",
    demo: "#",
  },

  {
    title: "Tour & Travel Guide Website",
    image: travel,
    description:
      "A responsive travel website showcasing destinations, services, and travel packages using a modern React interface.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
    ],
    status: "Completed",
    github: "#",
    demo: "#",
  },

  {
    title: "Portfolio Website",
    image: portfolio,
    description:
      "A modern responsive portfolio website showcasing my skills, projects, education, and experience.",
    technologies: [
      "React",
      "CSS",
      "Vite",
    ],
    status: "Completed",
    github: "#",
    demo: "#",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-title">
        <h2>Featured Projects</h2>
        <p>Projects that demonstrate my technical skills and experience.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>

       {
  project.image ? (
    <img src={project.image} alt={project.title} />
  ) : (
    <div className="project-placeholder">
      <FaLaptopCode />
    </div>
  )
}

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

              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub />
                  GitHub
                </a>

                <a href={project.demo} target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt />
                  Live Demo
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;