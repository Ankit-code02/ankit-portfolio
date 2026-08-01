import {
  ArrowUpRight,
  Download,
} from "lucide-react";
import Container from "@/components/ui/Container";
import HeroBackground from "./HeroBackground";
import FeaturedProjectsCard from "./FeaturedProjectsCard";
import { motion } from "framer-motion";
import RetroSolarSystem from "./RetroSolarSystem";

export default function Hero() {

  return (
    <section id="hero" className="hero-section">

    <HeroBackground />

      <div className="hero-glow" />

      <Container className="hero-container">

          <div className="hero-grid">

              <motion.div
                  className="hero-left"
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
              >

        <div className="hero-badge">

          <span className="badge-line"></span>

          <span>JAVA BACKEND ENGINEER</span>

        </div>

        <h1 className="hero-title">
          BUILDING
          <br />
          SCALABLE
          <br />
          BACKEND SYSTEMS.
        </h1>

        <p className="hero-description">
          I'm Ankit Maurya, a Java Backend Engineer focused on designing secure,
          scalable, and production-ready backend applications.

          <br /><br />

          I specialize in Java, Spring Boot, Spring Security, JWT Authentication,
          PostgreSQL, REST APIs, and backend architecture. My projects focus on
          solving real-world problems with clean code, scalability, and security
          at their core.
        </p>

        <div className="hero-buttons">

          <a href="#projects" className="primary-btn">

            View Projects

            <ArrowUpRight size={18}/>

          </a>

          <a href="/Ankit_Maurya_Resume.pdf" className="secondary-btn">

            Download Resume

            <Download size={18}/>

          </a>

        </div>

        <div className="hero-socials">

          <a
            href="https://github.com/Ankit-code02"
            target="_blank"
          >

            <span>🐙</span>

            GitHub

          </a>

          <a
            href="https://www.linkedin.com/in/ankit0209/"
            target="_blank"
          >

           <span>LinkedIn</span>
          </a>

        </div>

        <div className="hero-tech">
            <span>Java</span>

            <span>Spring Boot</span>

            <span>Spring Security</span>

            <span>JWT</span>

            <span>PostgreSQL</span>

            <span>Hibernate</span>

            <span>Docker</span>

            <span>REST APIs</span>

            <span>Maven</span>

            <span>Postman</span>
        </div>

              </motion.div>

              <motion.div
                  className="hero-right"
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                      duration: 0.8,
                      delay: 0.2,
                  }}
              >

                  <div className="hero-status">

                      <div className="hero-status-line">
                          <span className="live-dot"></span>
                          <span>AVAILABLE FOR FULL-TIME ROLE & INTERNSHIP</span>
                      </div>

                      <div className="hero-status-line">
                          <span className="location-icon">📍</span>
                          <span>CURRENT LOCATION — NOIDA</span>
                      </div>

                  </div>

                  <div className="hero-featured">

                      <RetroSolarSystem />

                      <FeaturedProjectsCard/>

                  </div>

              </motion.div>

          </div>

      </Container>

      </section>
  );
}