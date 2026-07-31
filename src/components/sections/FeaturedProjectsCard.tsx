
import "../../styles/featured-project-card.css";

const projects = [
  {
    title: "MediSlot",
    stack: "Spring Boot • JWT • PostgreSQL • Docker",
    github: "https://github.com/Ankit-code02",
    live: "#",
  },
  {
    title: "SecureAuth API",
    stack: "Spring Security • JWT • BCrypt",
    github: "https://github.com/Ankit-code02",
    live: "#",
  },
  {
    title: "Car Rental System",
    stack: "React • TypeScript • Spring Boot",
    github: "https://github.com/Ankit-code02",
    live: "#",
  },
];

export default function FeaturedProjectsCard() {
  return (
    <div className="featured-project-card">

      <div className="featured-header">
        <span>FEATURED WORK</span>
      </div>

        {projects.map((project, index) => (
          <div
            className={`project-item ${index === 0 ? "featured" : ""}`}
            key={project.title}
          >
            <div className="project-content">
              <h4>{project.title}</h4>
              <p>{project.stack}</p>
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>

              {project.live !== "#" && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live
                </a>
              )}
            </div>
          </div>
        ))}

    </div>
  );
}