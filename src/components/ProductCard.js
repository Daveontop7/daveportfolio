import React from "react";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} className="project-image" />
      <h2 className="project-title">{project.title}</h2>
      <p className="project-description">{project.description}</p>
      <a
        href={project.demoLink}
        target="_blank"
        rel="noopener noreferrer"
        className="project-button"
      >
        View Demo
      </a>
    </div>
  );
};

export default ProjectCard;
