import React from "react";

function Contact() {
  return (
    <section className="contact">

      <div className="contact-container">

        <span className="contact-badge">
          Contact Us
        </span>

        <h1>
          We'd Love to
          <span> Hear From You.</span>
        </h1>

        <p className="contact-intro">
          Have a question, suggestion, or feedback? Send us a message and
          we'll get back to you as soon as possible.
        </p>

        <form className="contact-form">

          <div className="input-group">
            <input
              type="text"
              placeholder="Your Name"
            />
          </div>

          <div className="input-group">
            <input
              type="email"
              placeholder="Your Email"
            />
          </div>

          <div className="input-group">
            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>
          </div>

          <button type="submit" className="contact-btn">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;