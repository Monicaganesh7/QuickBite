import React from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";

function Home() {
  return (
    <>
      <section className="hero">

        <div className="hero-left">

          <span className="hero-badge">
            Premium Food Experience
          </span>

          <h1>
            Find Your
            <br />
            <span>Next Favorite Meal.</span>
          </h1>

          <p>
            Discover handpicked restaurants, explore mouth-watering cuisines,
            and enjoy a beautifully simple food ordering experience with
            QuickBite.
          </p>

          <div className="hero-buttons">
            <Link to="/restaurants" className="hero-btn">
              Explore Restaurants
            </Link>
          </div>

        </div>

        <div className="hero-right">

          <div className="hero-glow glow-one"></div>
          <div className="hero-glow glow-two"></div>

          <div className="food-circle pizza">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80"
              alt="Pizza"
            />
          </div>

          <div className="food-circle burger">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80"
              alt="Burger"
            />
          </div>

          <div className="food-circle biryani">
            <img
              src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80"
              alt="Biryani"
            />
          </div>

        </div>

      </section>

      <section className="categories">

        <div className="section-heading">
          <h2>Browse By Category</h2>

          <p>
            Choose what you're craving today.
          </p>
        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/restaurants?category=${category.name}`}
              className="category-card"
            >
              <span>{category.emoji}</span>
              <h3>{category.name}</h3>
            </Link>
          ))}

        </div>


      </section>

      <section className="features">

        <div className="section-heading">
          <h2>Why QuickBite?</h2>

          <p>
            Designed to make discovering great food effortless.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">

            <div className="feature-icon">
              🍽
            </div>

            <h3>Curated Restaurants</h3>

            <p>
              Browse quality restaurants with menus you'll actually enjoy,
              all in one place.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              ❤️
            </div>

            <h3>Easy Ordering</h3>

            <p>
              Find your favorite dishes quickly with a clean,
              distraction-free ordering experience.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🔥
            </div>

            <h3>Fresh Discoveries</h3>

            <p>
              Explore new cuisines, trending dishes, and restaurants
              whenever you're hungry.
            </p>

          </div>

        </div>

      </section>

      <section className="cta">

        <div className="cta-content">

          <h2>
            Hungry?
          </h2>

          <p>
            Your next delicious meal is just a few clicks away.
          </p>

          <Link
            to="/restaurants"
            className="cta-btn"
          >
            Start Exploring
          </Link>

        </div>

      </section>
    </>
  );
}

export default Home;