import "./Experience.css";
import Section from "../ui/Section";
import { experiences } from "../../constants/experience";
import ExperienceCard from "./ExperienceCard";

export default function Experience() {
    return (
        <Section id="experience">

            <div className="experience">

                <div className="experience-header">

                    <span className="section-tag">
                        EXPERIENCE
                    </span>

                    <h2>
                        Engineering Journey
                    </h2>

                    <p>
                        Building production-ready backend systems through
                        real-world projects and continuous learning.
                    </p>

                </div>
                    <div className="experience-timeline">
                        {experiences.map((experience) => (
                            <ExperienceCard
                                key={experience.title}
                                experience={experience}
                            />
                        ))}
                    </div>

                </div>

        </Section>
    );
}