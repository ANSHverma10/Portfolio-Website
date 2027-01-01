import { useState } from "react";
import { FiArrowUpRight, FiPlus, FiMinus } from "react-icons/fi";
import { projectdata } from "./Projectdata";
import { handleTilt, resetTilt } from "../animated/tilt";

const details = [
  { description: "An interactive 3D product customization experience that lets users explore a T-shirt visually.", approach: "A React interface and Three.js scene bring the product preview together, with Tailwind CSS for styling." },
  { description: "A brand website for Tychee, combining a clean digital experience with motion and a product-focused visual identity.", approach: "My work included web design, UI/UX and React frontend development, with SVG-based motion." },
  { description: "A fashion-focused web experience designed around the LibazByMann brand and its visual storytelling.", approach: "My contribution combined UI/UX, responsive web design and React frontend implementation." },
];

export default function Project() {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="pv-container projects-section">
      <div className="pv-section-head">
        <div><p className="pv-eyebrow"><span /> New pursuits</p><h2 id="projects-title" className="pv-display">Selected work<span>.</span></h2></div>
        <p>A selection of projects where design, development and interaction come together.</p>
      </div>
      <div className="project-list">
        {projectdata.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-visual pv-tilt" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
              <a href={project.link} target="_blank" rel="noopener noreferrer" data-cursor="project" aria-label={`Visit ${project.title} (opens new tab)`} className="project-preview">
                <img src={project.image} alt={`${project.title} website preview`} loading="lazy" />
                <span className="project-preview-arrow" aria-hidden="true"><FiArrowUpRight /></span>
              </a>
            </div>
            <div className="project-copy">
              <div className="project-meta"><span>{project.year}</span><span>{project.role}</span></div>
              <h3>{project.title}</h3><p>{details[index].description}</p>
              <div className="project-tags">{project.techStack.split(" • ").map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="project-actions">
                <a className="pv-text-link" href={project.link} target="_blank" rel="noopener noreferrer">View project <FiArrowUpRight aria-hidden="true" /></a>
                <button type="button" className="project-details-toggle" aria-expanded={expanded === index} aria-controls={`project-details-${index}`} onClick={() => setExpanded(current => current === index ? null : index)}>{expanded === index ? <FiMinus /> : <FiPlus />} Details</button>
              </div>
              <div className="project-detail" id={`project-details-${index}`} hidden={expanded !== index}><h4>My approach</h4><p>{details[index].approach}</p></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
