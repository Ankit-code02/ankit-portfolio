import { experiences } from "../../constants/experience";

type ExperienceCardProps = {
    experience: (typeof experiences)[number];
};

export default function ExperienceCard({
    experience,
}: ExperienceCardProps) {
    return (
        <div className="experience-item">
            <div className="experience-dot"></div>

            <div className="experience-card">
                <span className="experience-year">
                    {experience.year}
                </span>

                <h3>{experience.title}</h3>

                <h4>{experience.role}</h4>

                <p>{experience.description}</p>

                <div className="experience-tech">
                    {experience.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}