import React from "react";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} className="project-image" />
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
        <button className="view-demo-btn">View Demo</button>
      </a>
    </div>
  );
};

export default ProjectCard;
