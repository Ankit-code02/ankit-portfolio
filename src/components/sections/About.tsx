import Section from "../ui/Section";
import Reveal from "../common/Reveal";

export default function About() {
    return (
        <Section id="about">

            <Reveal>

                <div className="section-content">

                    <div className="about">

                        <div className="about-left">
                    <span className="about-tag">
                        SYSTEM PROFILE
                    </span>

                    <h2 className="about-title">
                        Building reliable backend systems for real-world applications.
                    </h2>

                    <p className="about-description">

                        I enjoy designing backend systems that are secure,
                        scalable and maintainable rather than simply
                        building CRUD applications.

                    </p>

                    <p className="about-description">

                        My primary focus is Java, Spring Boot,
                        PostgreSQL and modern backend architecture.
                        Every project I build is approached with a
                        production mindset.

                    </p>

                    <div className="about-actions">

                        <a
                            href="/Ankit_Maurya_Resume.pdf"
                            className="primary-btn"
                            download
                        >
                            DOWNLOAD CV
                        </a>

                        <a
                            href="#contact"
                            className="secondary-btn"
                        >
                            CONTACT
                        </a>

                    </div>

                    </div>

                    <div className="about-right">
                    <div className="system-card">

                        <div className="system-header">

                            <span>SYSTEM STATUS</span>

                            <span className="system-online">

                                <span className="status-dot"></span>

                                ONLINE

                            </span>

                        </div>
                        <div className="system-metrics">

                            <div className="metric">

                                <span className="metric-value">8+</span>

                                <span className="metric-label">PROJECTS</span>

                            </div>

                            <div className="metric">

                                <span className="metric-value">5+</span>

                                <span className="metric-label">TECH STACKS</span>

                            </div>

                            <div className="metric">

                                <span className="metric-value">24/7</span>

                                <span className="metric-label">BUILD MODE</span>

                            </div>

                        </div>

                        <div className="system-body">

                            <div className="system-row">
                                <span>NAME</span>
                                <strong>Ankit Maurya</strong>
                            </div>

                            <div className="system-row">
                                <span>ROLE</span>
                                <strong>Java Backend Engineer</strong>
                            </div>

                            <div className="system-row">
                                <span>LOCATION</span>
                                <strong>India</strong>
                            </div>

                           <div className="system-row">
                                <span>PRIMARY STACK</span>
                                <strong>Java • Spring Boot</strong>
                            </div>

                            <div className="system-row">
                                <span>CURRENT BUILD</span>
                                <strong>SocietyOS</strong>
                            </div>

                            <div className="system-row">
                                <span>STATUS</span>
                                <strong>Available</strong>
                            </div>
                            <div
                                className="system-row"
                            >
                                <span>MISSION</span>
                                <strong>Building SocietyOS</strong>
                            </div>

                        </div>

                    </div>

                    </div>

                        </div>

                    </div>

                </Reveal>

        </Section>
    );
}