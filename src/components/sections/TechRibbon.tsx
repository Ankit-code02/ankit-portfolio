import Reveal from "../common/Reveal";
import "../../styles/tech-ribbon.css";
const items = [
  "JAVA",
  "SPRING BOOT",
  "POSTGRESQL",
  "REST APIs",
  "DOCKER",
  "JWT",
  "SPRING SECURITY",
  "MICROSERVICES",
  "SYSTEM DESIGN",
  "AI",
  "SOCIETYOS",
];

export default function TechRibbon() {
  const ribbon = [...items, ...items];

  return (
      <Reveal>
    <section className="ribbon-section">

      <div className="ribbon-track">

        {ribbon.map((item, index) => (
          <div className="ribbon-item" key={`${item}-${index}`}>
            <span>{item}</span>
            <div className="dot" />
          </div>
        ))}

      </div>

    </section>

    </Reveal>
  );
}