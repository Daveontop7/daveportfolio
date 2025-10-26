import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import DemoSite from "./pages/DemoSite";
import HeroSection from "./components/HeroSection";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/demo/:id" element={<DemoSite />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
