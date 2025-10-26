import React, { useEffect, useState } from "react";
import "./HeroSection.css";
import { FaRocket, FaLaptopCode, FaGlobe, FaPaintBrush } from "react-icons/fa";

const slides = [
  {
    title: "Modern UI/UX",
    subtitle: "Designs that make your brand stand out online.",
    icon: <FaPaintBrush className="hero-icon paintbrush" />,
  },
  {
    title: "Take your business to the next level",
    subtitle: "Transform your ideas into a powerful digital presence.",
    icon: <FaLaptopCode className="hero-icon laptop" />,
  },
  {
    title: "Boost sales and awareness",
    subtitle: "Reach more people with beautifully built websites.",
    icon: (
      <div className="globe-container">
        <FaGlobe className="hero-icon globe" />
        <span className="code-tag tag1">&lt;div&gt;</span>
        <span className="code-tag tag2">&lt;p&gt;</span>
        <span className="code-tag tag3">&lt;h1&gt;</span>
      </div>
    ),
  },
  {
    title: "Launch fast 🚀",
    subtitle: "I help brands go live quickly with responsive, modern websites.",
    icon: <FaRocket className="hero-icon rocket" />,
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const { title, subtitle, icon } = slides[index];

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <div key={index} className="hero-slide">
            <h1 className="hero-title">{title}</h1>
            <p className="hero-subtitle">{subtitle}</p>
          </div>
        </div>
        <div className="hero-right">{icon}</div>
      </div>
    </section>
  );
}
