import { education } from "../../constants/education";

type EducationCardProps = {
    item: (typeof education)[number];
};

export default function EducationCard({
    item,
}: EducationCardProps) {
    return (
        <div className="education-card">
            <div className="education-icon">
                {item.icon}
            </div>

            <div className="education-content">
                <span className="education-duration">
                    {item.duration}
                </span>

                <h3>{item.degree}</h3>

                <h4>{item.branch}</h4>

                <h5>{item.institute}</h5>

                <p>{item.description}</p>

                <h6 className="coursework-title">
                    Relevant Coursework
                </h6>

                <div className="coursework">
                    {item.coursework.map((course) => (
                        <span key={course}>{course}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}