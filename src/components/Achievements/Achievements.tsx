import "./Achievements.css";
import Section from "../ui/Section";

export default function Achievements() {
    return (
        <Section id="achievements">

            <div className="achievements">

                <div className="achievements-header">

                    <span className="section-tag">
                        ACHIEVEMENTS
                    </span>

                    <h2>
                        Engineering Highlights
                    </h2>

                    <p>
                        A snapshot of the engineering principles,
                        development practices and backend expertise
                        that define my work.
                    </p>

                </div>

                <div className="achievements-grid">

                    <div className="achievement-card">

                        <div className="achievement-icon">🚀</div>

                        <h3>Production Projects</h3>

                        <p>
                            Built multiple production-oriented backend and
                            full-stack applications with scalable architecture.
                        </p>

                    </div>

                    <div className="achievement-card">

                        <div className="achievement-icon">⚙️</div>

                        <h3>Backend Engineering</h3>

                        <p>
                            Focused on Java, Spring Boot, REST APIs,
                            databases and clean backend architecture.
                        </p>

                    </div>

                    <div className="achievement-card">

                        <div className="achievement-icon">🔒</div>

                        <h3>Security First</h3>

                        <p>
                            Implemented authentication, authorization,
                            JWT security and role-based access control.
                        </p>

                    </div>

                    <div className="achievement-card">

                        <div className="achievement-icon">📚</div>

                        <h3>Continuous Learning</h3>

                        <p>
                            Constantly improving through real-world
                            projects, modern tools and backend best practices.
                        </p>

                    </div>

                </div>

            </div>

        </Section>
    );
}