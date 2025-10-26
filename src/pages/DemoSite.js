import React from "react";
import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import ProductCard from "../components/ProductCard";

const DemoSite = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === parseInt(id));

  if (!project) return <p>Project not found!</p>;

  return (
    <div className="container">
      <h2 className="section-title">{project.title}</h2>
      <p>{project.description}</p>
      <div className="products-grid">
        {project.products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
};

export default DemoSite;
