import React from "react";

export default function HeroSection() {
 const heroImage = "https://tse1.mm.bing.net/th/id/OIP.HnhU2SJ_ZvpcQWUpRaOpgAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Image Layout */}
        <div className="hero-image">
          <img src={heroImage} alt="Image" />
        </div>

        {/* Title/Content Layout  */}
        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">
            I&apos;m Adrian M. Abimanyu, A WEB DEVELOPER
          </h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>
          <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}
