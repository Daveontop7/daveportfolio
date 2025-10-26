import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import {
  FaRocket,
  FaLaptopCode,
  FaGlobe,
  FaPaintBrush,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaBootstrap,
  FaGithub,
  FaWhatsapp,
  FaTiktok,
  FaInstagram,
} from "react-icons/fa";
import "./Home.css";

const slides = [
  {
    title: "Modern UI/UX",
    text: "Crafting clean, intuitive interfaces with seamless user experiences.",
    icon: <FaPaintBrush className="hero-icon" />,
  },
  {
    title: "Take Your Business to the Next Level",
    text: "Build a professional website that attracts clients and elevates your brand.",
    icon: <FaRocket className="hero-icon" />,
  },
  {
    title: "Responsive & Mobile-Ready",
    text: "Every design works beautifully across all devices — desktop, tablet, and mobile.",
    icon: <FaLaptopCode className="hero-icon" />,
  },
  {
    title: "Fast & Optimized",
    text: "Optimized performance ensures your site loads fast and runs smoothly.",
    icon: <FaGlobe className="hero-icon" />,
  },
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide logic for hero section
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* 🦸 HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h2 key={current} className="hero-title animate-fade">
              {slides[current].title}
            </h2>
            <p className="hero-text animate-fade-delay">{slides[current].text}</p>
            <Link to="/portfolio">
              <button className="hero-btn">View Portfolio</button>
            </Link>
          </div>
          <div className="hero-right glow-bounce">{slides[current].icon}</div>
        </div>
      </section>

      {/* 🧠 ABOUT SECTION */}
      <section className="about-section" id="about">
        <h2 className="section-title">About Me</h2>
        <p className="about-text">
          Hello! I’m <strong>David George</strong>, a creative front-end developer
          passionate about building visually stunning and functional web
          experiences. I specialize in React.js, responsive design, and modern
          UI/UX principles.
        </p>

        {/* ⚙️ SKILLS SECTION */}
        <section className="skills-section">
          <h2 className="section-title">My Skills</h2>
          <div className="skills-grid">
            <div className="skill-card html">
              <FaHtml5 />
              <h3>HTML5</h3>
              <p>Semantic, accessible, and SEO-friendly web structure.</p>
            </div>
            <div className="skill-card css">
              <FaCss3Alt />
              <h3>CSS3</h3>
              <p>Modern layouts, animations, and responsive styling.</p>
            </div>
            <div className="skill-card js">
              <FaJs />
              <h3>JavaScript</h3>
              <p>Dynamic, interactive, and efficient client-side logic.</p>
            </div>
            <div className="skill-card react">
              <FaReact />
              <h3>React</h3>
              <p>Building reusable UI components and SPAs.</p>
            </div>
            <div className="skill-card python">
              <FaPython />
              <h3>Python</h3>
              <p>Backend scripts and automation with clarity and power.</p>
            </div>
            <div className="skill-card bootstrap">
              <FaBootstrap />
              <h3>Bootstrap</h3>
              <p>Building responsive and mobile-first web layouts with ease.</p>
            </div>
          </div>
        </section>
      </section>

      {/* 💼 PROJECTS SECTION */}
      <section className="container projects">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* 📬 CONTACT SECTION */}
      <section className="container contact">
        <h2 className="section-title">Contact Me</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="5" placeholder="Your Message" required></textarea>
          <button type="submit" className="contact-btn">
            Send Message
          </button>

          {/* 🌐 SOCIAL ICONS */}
          <div className="social-icons">
            <a
              href="https://github.com/Daveontop7"
              target="_blank"
              rel="noopener noreferrer"
              className="social github"
            >
              <FaGithub />
            </a>
            <a
              href="https://wa.me/2349027235106"
              target="_blank"
              rel="noopener noreferrer"
              className="social whatsapp"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.tiktok.com/@devby_dave?_t=ZP-90s2Yd51vHq&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              className="social tiktok"
            >
              <FaTiktok />
            </a>
            <a
              href="https://www.instagram.com/devby_dave?igsh=MXVzMjV5eHhoM2ppaA%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="social instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </form>
      </section>

      {/* 🌌 FOOTER */}
      <footer>
        <p>© {new Date().getFullYear()} David George. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
