import "../../styles/skills.css";

import Reveal from "../common/Reveal";
import Section from "../ui/Section";
import { useEffect, useState } from "react";

const techStack = [
    "Java",
    "Spring Boot",
    "Spring Security",
    "PostgreSQL",
    "Docker",
    "JWT",
    "Git",
    "REST APIs",
];
const stackCategories = [
    {
        title: "Backend",
        status: {
            label: "READY",
            className: "ready",
        },

        skills: [
            "Java",
            "Spring Boot",
            "Spring Security",
            "Hibernate",
            "REST APIs",
            "JWT",
        ],
    },
    {
        title: "Frontend",
        status: {
            label: "ACTIVE",
            className: "active",
        },
        skills: [
            "React",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
        ],
    },
    {
        title: "Database",
        status: {
            label: "CONNECTED",
            className: "connected",
            },
        skills: [
            "PostgreSQL",
            "MySQL",
        ],
    },
    {
        title: "DevOps",
        status: {
            label: "ONLINE",
            className: "online",
            },
        skills: [
            "Docker",
            "Git",
            "GitHub",
            "Maven",
            "Gradle",
        ],
    },
    {
        title: "Tools",
        status: {
            label: "AVAILABLE",
            className: "available",
        },
        skills: [
            "IntelliJ IDEA",
            "VS Code",
            "Postman",
            "Swagger",
        ],
    },
    {
        title: "Learning",
        status: {
            label: "IN PROGRESS",
            className: "in-progress",
            },
        skills: [
            "Kafka",
            "Redis",
            "Kubernetes",
        ],
    },
];
export default function Skills() {
    const BOOT_MESSAGE_INTERVAL = 600;
    const PROGRESS_INTERVAL = 50;
    const TECH_REVEAL_INTERVAL = 350;
    const PROGRESS_STEP = 2;
    const MAX_PROGRESS = 100;
    const [progress, setProgress] = useState(0);
    const [visibleItems, setVisibleItems] = useState(0);
    const [scanComplete, setScanComplete] = useState(false);
    const [startScan, setStartScan] = useState(false);
    const [bootMessage, setBootMessage] = useState("Initializing JVM...");
    const bootMessages = [
        "Initializing JVM...",
        "Loading Spring Context...",
        "Checking Dependencies...",
        "Connecting Database...",
        "Starting Backend Scan..."
    ];
    useEffect(() => {
        if (!startScan) return;
        setProgress(0);
        setVisibleItems(0);
        setScanComplete(false);
        let messageIndex = 0;

        const bootInterval = setInterval(() => {
            messageIndex++;

            if (messageIndex < bootMessages.length) {
                setBootMessage(bootMessages[messageIndex]);
            } else {
                clearInterval(bootInterval);
            }
        }, BOOT_MESSAGE_INTERVAL);

        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= MAX_PROGRESS) {
                    clearInterval(progressInterval);
                    return MAX_PROGRESS;
                }
                return prev + PROGRESS_STEP;
            });
        }, PROGRESS_INTERVAL);

        const techInterval = setInterval(() => {
            setVisibleItems((prev) => {
                if (prev >= techStack.length) {
                    clearInterval(techInterval);
                    setScanComplete(true);
                    return techStack.length;
                }
                return prev + 1;
            });
        }, TECH_REVEAL_INTERVAL);

        return () => {
            clearInterval(progressInterval);
            clearInterval(techInterval);
            clearInterval(bootInterval);
        };
    }, [startScan]);

    return (

        <Section id="skills">

            <Reveal onReveal={() => setStartScan(true)}>

                <div className="section-content">

                    <div className="skills">

                    <div className="terminal">

                        <div className="terminal-header">

                            <div className="terminal-buttons">

                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>

                            </div>

                            <span className="terminal-title">

                                backend://stack-scan

                            </span>

                        </div>

                        <div className="terminal-body">
                            <p className="terminal-line">

                                <span className="prompt">$</span>

                                stack scan

                            </p>
                            <p className="terminal-line muted">
                                {bootMessage}
                            </p>
                            <div className="scan-progress">
                                <div
                                    className="scan-progress-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <p className="terminal-line progress-text">
                                {progress}% Complete
                            </p>
                            {techStack.slice(0, visibleItems).map((tech, index) => (

                                <p
                                    key={tech}
                                    className={`terminal-line skill-line delay-${index + 1}`}
                                >

                                    <span className="success">

                                        ✓

                                    </span>

                                    <span className="skill-name">

                                        {tech}

                                    </span>

                                    <span className="status">

                                        READY

                                    </span>

                                </p>

                            ))}
                            {scanComplete && (
                            <p
                                className="terminal-line scan-complete"
                                style={{
                                    animationDelay: `${0.4 + techStack.length * 0.2}s`,
                                }}
                            >

                                Scan Complete

                            </p>
                            )}
                            {scanComplete && (
                            <p
                                className="terminal-line detected"
                                style={{
                                    animationDelay: `${0.6 + techStack.length * 0.2}s`,
                                }}
                            >

                                {techStack.length} technologies detected.

                            </p>
                            )}

                        </div>

                    </div>

                    <div className="skills-panel">

                        <h3 className="panel-title">
                            TECH STACK CATEGORIES
                        </h3>

                        <div className="categories-grid">

                            {stackCategories.map((category) => (

                                <div className="category" key={category.title}>

                                <div className="category-header">

                                    <h4 className="category-title">

                                        <span
                                            className={
                                                category.title === "Learning"
                                                    ? "status-dot learning"
                                                    : "status-dot"
                                            }
                                        />

                                        {category.title}

                                    </h4>

                                    <span
                                        className={`category-status ${category.status.className}`}
                                    >

                                        {category.status.label}

                                    </span>

                                </div>

                                <div className="category-skills">

                                    {category.skills.map((skill, index) => (

                                        <span
                                            key={skill}
                                            className="skill-chip"
                                            style={{
                                                animationDelay: `${0.15 + index * 0.08}s`
                                            }}
                                        >
                                            {skill}
                                        </span>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                        </div>

                        </div>

                    </div>

                </Reveal>

        </Section>

    );

}