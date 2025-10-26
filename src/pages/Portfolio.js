import React from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import "./Portfolio.css";

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <h2 className="section-title">My Demo Projects</h2>

      <p className="portfolio-intro">
        Explore beautifully designed, responsive, and interactive demo websites built with React, Vite, and modern UI frameworks.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
