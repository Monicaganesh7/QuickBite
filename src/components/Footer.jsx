import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <h2>QuickBite</h2>

          <p>
            Discover restaurants, explore cuisines,
            and enjoy a premium food ordering experience.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/restaurants">Restaurants</Link>
          <Link to="/contact">Contact</Link>

        </div>

        <div className="footer-contact">

          <h3>Contact</h3>

          <p>hello@quickbite.com</p>
          <p>Food Ordering Platform</p>

        </div>

      </div>

      <div className="footer-bottom">
        © 2026 QuickBite. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;