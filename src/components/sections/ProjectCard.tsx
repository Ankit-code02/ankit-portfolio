type Project = {
  id: number;
  title: string;
  description: string;

  meta: string[];

  tech: string[];
  github: string;
  live: string;
};

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-number">
          {String(project.id).padStart(2, "0")}
        </span>

        <span className="project-status">
          ● Production Ready
        </span>
      </div>
      <hr className="project-divider" />

      <h3 className="project-title">
        {project.title}
      </h3>

      <p className="project-description">
        {project.description}
      </p>
      <div className="project-meta">
          {project.meta.map((item) => (
              <span key={item}>{item}</span>
          ))}
      </div>

      <div className="project-tech">
        {project.tech.map((tech, index) => (
            <span
                key={tech}
                className={index === 0 ? "primary-tech" : ""}
            >
                {tech}
            </span>
        ))}
      </div>

      <div className="project-actions">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="primary-action"
        >
          <>
              Source Code
              <span>↗</span>
          </>
        </a>

        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="secondary-action"
          >
            <>
                Live Demo
                <span>→</span>
            </>
          </a>
        ) : (
          <button className="secondary-action" disabled>
            Coming Soon
          </button>
        )}
      </div>
    </article>
  );
}