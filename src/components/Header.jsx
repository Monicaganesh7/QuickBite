import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((store) => store.cart.items);

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="header">
      <Link to="/" className="logoLink">
        <div className="brand">
          <img
            src="https://res.cloudinary.com/da2x6uwy4/image/upload/v1783745320/ChatGPT_Image_Jul_11_2026_10_18_09_AM_nwqquw.png"
            alt="Logo"
            className="logoImg"
          />

          <h1 className="brand-name">
            <span className="quick">Quick</span>Bite
          </h1>
        </div>
      </Link>

      <div
        className="menuIcon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <ul>
          <li>
            <Link
              to="/"
              className="linkText"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="linkText"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/restaurants"
              className="linkText"
              onClick={() => setMenuOpen(false)}
            >
              Restaurants
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className="linkText"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </li>

          <li>
            <Link
              to="/cart"
              className="cartBtn"
              onClick={() => setMenuOpen(false)}
            >
              Cart

              {totalItems > 0 && (
                <span className="cartCount">
                  {totalItems}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;