import React, { useState } from "react";
import "./Contactus.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="flip-card" onMouseEnter={(e) => e.currentTarget.classList.add('flipped')} onMouseLeave={(e) => e.currentTarget.classList.remove('flipped')}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="info-icon">📍</div>
                <h3>Visit Us</h3>
                <p>123 Food Street<br />Bangalore, Karnataka 560001<br />India</p>
              </div>
              <div className="flip-card-back">
                <h3>Thank You!</h3>
                <p>We appreciate you reaching out.</p>
                <p>We will get back to you soon!</p>
              </div>
            </div>
          </div>

          <div className="flip-card" onMouseEnter={(e) => e.currentTarget.classList.add('flipped')} onMouseLeave={(e) => e.currentTarget.classList.remove('flipped')}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="info-icon">📞</div>
                <h3>Call Us</h3>
                <p>+91 98765 43210<br />+91 87654 32109</p>
              </div>
              <div className="flip-card-back">
                <h3>Thank You!</h3>
                <p>We appreciate you reaching out.</p>
                <p>We will get back to you soon!</p>
              </div>
            </div>
          </div>

          <div className="flip-card" onMouseEnter={(e) => e.currentTarget.classList.add('flipped')} onMouseLeave={(e) => e.currentTarget.classList.remove('flipped')}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="info-icon">📧</div>
                <h3>Email Us</h3>
                <p>contact@blrflavours.com<br />reservations@blrflavours.com</p>
              </div>
              <div className="flip-card-back">
                <h3>Thank You!</h3>
                <p>We appreciate you reaching out.</p>
                <p>We will get back to you soon!</p>
              </div>
            </div>
          </div>

          <div className="flip-card" onMouseEnter={(e) => e.currentTarget.classList.add('flipped')} onMouseLeave={(e) => e.currentTarget.classList.remove('flipped')}>
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <div className="info-icon">🕒</div>
                <h3>Opening Hours</h3>
                <p>Mon - Thu: 11:00 AM - 10:00 PM<br />Fri - Sun: 11:00 AM - 11:00 PM</p>
              </div>
              <div className="flip-card-back">
                <h3>Thank You!</h3>
                <p>We appreciate you reaching out.</p>
                <p>We will get back to you soon!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>
            
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message 🚀
            </button>
          </form>
        </div>
      </div>

      <div className="map-section">
        <h2>Find Us Here</h2>
        <div className="map-placeholder">
          <div className="map-content">
            <h3>🗺️ Interactive Map</h3>
            <p>123 Food Street, Bangalore</p>
            <p>Click to open in Google Maps</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;