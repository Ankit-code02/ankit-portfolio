import { projects } from "../../constants/projects";

type FeaturedProjectProps = {
    project: (typeof projects)[number];
};

export default function FeaturedProject({
    project,
}: FeaturedProjectProps) {
    return (
        <article className="project-card featured-project">
            <div className="project-top">

                        <span className="project-number">
                          {String(project.id).padStart(2, "0")}
                        </span>

                        <span className="project-status">
                            ★ FEATURED
                        </span>

                      </div>
                      <div className="project-preview">
                          <div className="preview-showcase">
                      <div className="preview-left">

                          <div className="browser-window">

                              <div className="browser-top">

                                  <span></span>
                                  <span></span>
                                  <span></span>

                              </div>

                              <div className="browser-screen">

                                  <div className="browser-logo">

                                      <div className="browser-logo-icon">
                                          +
                                      </div>

                                      <h4>MediSlot</h4>

                                      <p>
                                          Hospital Management Platform
                                      </p>

                                  </div>

                              </div>
                          </div>

                      </div>
                      <div className="preview-right">
                              <div className="dashboard-preview">
                              <div className="dashboard-glow"></div>

                                  <aside className="dashboard-sidebar">

                                      <div className="sidebar-logo"></div>

                                      <span></span>
                                      <span></span>
                                      <span></span>
                                      <span></span>

                                  </aside>

                                  <main className="dashboard-content">

                                      <div className="dashboard-header">

                                          <div className="dashboard-search">
                                              🔍 Search Patients
                                          </div>

                                          <div className="dashboard-user">

                                              <span className="notification-dot"></span>

                                              <div className="user-avatar">
                                                  AM
                                              </div>

                                          </div>

                                      </div>

                                      <div className="appointment-panel">

                                          <h5>Today's Appointments</h5>

                                          <div className="appointment-row">
                                              <span>👨 Rahul Sharma</span>
                                              <span>10:00 AM</span>
                                              <span className="status confirmed">Confirmed</span>
                                          </div>

                                          <div className="appointment-row">
                                              <span>👩 Priya Singh</span>
                                              <span>10:30 AM</span>
                                              <span className="status waiting">Waiting</span>
                                          </div>

                                          <div className="appointment-row">
                                              <span>👨 Aman Gupta</span>
                                              <span>11:15 AM</span>
                                              <span className="status completed">Completed</span>
                                          </div>

                                      </div>

                                      <div className="stats-grid">

                                          <div className="stat-card">
                                              <h6>Doctors</h6>
                                              <strong>18</strong>
                                              <small>Available Today</small>
                                          </div>

                                          <div className="stat-card">
                                              <h6>Appointments</h6>
                                              <strong>42</strong>
                                              <small>Today's Schedule</small>
                                          </div>

                                      </div>

                                  </main>

                              </div>

                          </div>

                      </div>

                        </div>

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

                      <div className="project-features">
                          {project.highlights?.map((item) => (
                              <div key={item}>
                                  <span>✓</span>
                                  {item}
                              </div>
                          ))}
                      </div>

                      <div className="project-actions">

                          <a
                              className="primary-action"
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                          >
                              <>
                                  View Source
                                  <span>↗</span>
                              </>
                          </a>

                          {project.live ? (
                              <a
                                  className="secondary-action"
                                  href={project.live}
                                  target="_blank"
                                  rel="noreferrer"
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