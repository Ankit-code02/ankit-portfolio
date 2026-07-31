import { useState } from "react";
import { projects } from "../../constants/projects";
import Reveal from "../common/Reveal";
import Section from "../ui/Section";
import ProjectCard from "./ProjectCard";
import FeaturedProject from "./FeaturedProject";
export default function Projects() {

  const [activeFilter, setActiveFilter] = useState("All");
  const filters = [
    "All",
    ...new Set(projects.map(project => project.category))
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(project => project.category === activeFilter);
  const featuredProject = filteredProjects.find(
      (project) => project.featured
  );
  const gridProjects = filteredProjects.filter(
    project => !project.featured
  );

const project = featuredProject;

const rows = [];

for (let i = 0; i < gridProjects.length; i += 2) {
    rows.push(gridProjects.slice(i, i + 2));
}

  return (
      <Section id="projects">
          <Reveal>
              <section className="projects-section">

      <div className="section-heading">

        <span className="section-tag">
          FEATURED PROJECTS
        </span>

        <h2>
            Real Projects.
            <br />
            Real Engineering.
        </h2>

        <p>
            A collection of production-grade backend and full-stack applications
            built using scalable architecture, secure authentication, Docker,
            PostgreSQL and modern engineering practices. Every project focuses on
            solving real-world problems with production-ready implementation.
        </p>
        <div className="project-highlights">

            <span>✓ Production Ready</span>

            <span>✓ Spring Boot</span>

            <span>✓ REST APIs</span>

            <span>✓ JWT Security</span>

            <span>✓ Docker</span>

            <span>✓ PostgreSQL</span>

        </div>

      </div>
      <div className="project-filters">

        {filters.map((filter) => (

          <button
            key={filter}
            className={
              activeFilter === filter
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>

        ))}

      </div>


      {filteredProjects.length === 0 && (
        <p className="no-projects">
          No projects found for this category.
        </p>
      )}
    {project && <FeaturedProject project={project} />}
    <div className="projects-grid-wrapper">
    <div className="projects-layout">

        {rows.map((row, index) => (

            <div key={row[0].id}>

                <div className="project-row">

                    {row.map(project => (

                        <ProjectCard
                            key={project.id}
                            project={project}
                        />

                    ))}

                </div>

                {index !== rows.length - 1 && (

                    <div className="row-divider">

                        <div className="row-divider-dot"></div>

                    </div>

                )}

            </div>

        ))}

    </div>
    </div>
    </section>
            </Reveal>
        </Section>
    );
}