import "./Contact.css";
import Section from "../ui/Section";
import { socialLinks } from "../../constants/contact";

export default function Contact() {
    return (
        <Section id="contact">

            <div className="contact">

                <h2 className="contact-title">
                    <span className="light">Let's build</span>
                    <span className="accent">something amazing.</span>
                </h2>

                <p>
                    I'm currently open to backend engineering opportunities,
                    freelance projects and collaborations. If you have an idea
                    or opportunity, let's connect.
                </p>

                <a
                    href="mailto:ankit02098@email.com"
                    className="contact-email"
                >
                    ankit02098@email.com

                </a>
                <div className="contact-divider"></div>

                <div className="contact-links">
                    {socialLinks.map(({ label, href, external }) => (
                        <a
                            key={label}
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                        >
                            {label}
                        </a>
                    ))}
                </div>

            </div>

        </Section>
    );
}