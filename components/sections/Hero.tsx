import { PixelDownload } from "@/components/ui/PixelIcons";
import { RESUME_FILENAME, RESUME_URL, WINTER } from "@/lib/siteConfig";
import DeskScene from "./DeskScene";
import HeroGridTrail from "./HeroGridTrail";
import { projectsData } from "./Projects";
import { skillCategories } from "./Skills";
import SnowFall from "./SnowFall";

// The parts of the page's content that the scene's computer and laptop show.
const projects = projectsData.map(
  ({ id, title, description, technologies, liveLink, githubLink }) => ({
    id,
    name: title.split(":")[0],
    description,
    technologies,
    liveLink,
    githubLink,
  })
);
const skills = skillCategories.map(({ title, skills: items }) => ({
  title,
  names: items.map(({ name }) => name),
}));

const Hero = () => (
  <div className="hero-section">
    <HeroGridTrail />
    {WINTER && <SnowFall />}
    <div className="hero-content">
      <div className="hero-text">
        <h1 className="hero-title">Meetraj Parmar</h1>
        <p className="hero-subtitle">Full Stack Developer</p>
        <div className="hero-actions">
          <a href={RESUME_URL} download={RESUME_FILENAME} className="pixel-btn">
            <PixelDownload /> Download Resume
          </a>
          <a href="#projects" className="pixel-btn secondary">
            See my work
          </a>
        </div>
        {/* Typed on the monitor in the scene. */}
        <p className="visually-hidden">Discover your best.</p>
      </div>
      <DeskScene projects={projects} skills={skills} />
    </div>
  </div>
);

export default Hero;
