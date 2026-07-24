import React from "react";

function About() {
  return (
    <section className="about">

      <div className="about-container">

        <span className="about-badge">
          About QuickBite
        </span>

        <h1>
          Discover Food,
          <span> Simplified.</span>
        </h1>

        <p className="about-intro">
          QuickBite is a modern food ordering platform designed to help users
          explore restaurants, discover delicious meals, and enjoy a seamless
          food browsing experience.
        </p>

        <div className="about-grid">

          <div className="about-card">
            <h3>Our Mission</h3>

            <p>
              To make food discovery simple, enjoyable, and accessible through
              a clean and intuitive platform.
            </p>
          </div>

          <div className="about-card">
            <h3>What We Offer</h3>

            <p>
              Browse restaurants, explore menus, discover cuisines, and find
              your next favorite meal effortlessly.
            </p>
          </div>

          <div className="about-card">
            <h3>Why QuickBite</h3>

            <p>
              Built with simplicity and modern design in mind, QuickBite
              focuses on providing a premium user experience.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;