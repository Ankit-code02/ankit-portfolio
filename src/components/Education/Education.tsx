import "./Education.css";
import Section from "../ui/Section";
import { education } from "../../constants/education";
import EducationCard from "./EducationCard";
export default function Education() {
    return (
        <Section id="education">

            <div className="education">

                <div className="education-header">

                    <span className="section-tag">
                        EDUCATION
                    </span>

                    <h2>
                        Academic Foundation
                    </h2>

                    <p>
                        Building strong computer science fundamentals while
                        focusing on backend engineering, software architecture
                        and real-world development.
                    </p>

                </div>

                {education.map((item) => (
                    <EducationCard
                        key={item.degree}
                        item={item}
                    />
                ))}

                </div>

        </Section>
    );
}