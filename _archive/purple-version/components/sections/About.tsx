import Image from "next/image";
import profilePic from "@/assets/Demo.jpg";
import { RESUME_URL, RESUME_FILENAME } from "@/lib/siteConfig";
import SectionTitle from "@/components/ui/SectionTitle";

const About = () => {
  return (
    <div className="about-section">
      <SectionTitle index="03" label="About" lead="About" highlight="Me" />
      <div className="about-content">
        <div className="about-image">
          <div className="image-container">
            <Image src={profilePic} alt="Meetraj Parmar" sizes="280px" />
          </div>
        </div>
        <div className="about-text">
          <h3 className="about-heading">My Story</h3>
          <p>
            I&apos;m a passionate Full Stack Developer from Surat, Gujarat, India, specializing in building modern web applications.
            What drives me is the challenge of turning complex problems into elegant, user-friendly solutions that make a real impact.
          </p>

          <h3 className="about-subheading">What I Do</h3>
          <ul className="capabilities-list">
            <li><strong>Frontend Development:</strong> Building responsive, interactive UIs with React, Next.js, and TypeScript</li>
            <li><strong>Backend Development:</strong> Creating scalable APIs and services with Node.js, Express, and Prisma ORM</li>
            <li><strong>Full-Stack Integration:</strong> Implementing payment gateways, authentication systems, and real-time features</li>
          </ul>

          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Projects Shipped</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Technologies</span>
            </div>
          </div>

          <a href={RESUME_URL} download={RESUME_FILENAME} className="about-resume-btn">
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
