import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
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
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h1 className="contact-title">Get In Touch</h1>
          <p className="contact-subtitle">Have questions? We'd love to hear from you</p>
        </div>

        <div className="contact-content">
          <div className="contact-form-section card">
            <h2 className="form-title">Send us a message.</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message:</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="textarea"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                />
                <div className="char-count">
                  {formData.message.length}/1000 characters
                </div>
              </div>

              <button type="submit" className="btn btn-primary send-btn">
                <Send className="btn-icon" />
                Send Message
              </button>
            </form>
          </div>

          <div className="contact-info">
            <div className="contact-card card">
              <div className="contact-icon">
                <Mail className="icon" />
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p>support@codeanalyzer.com</p>
              </div>
            </div>

            <div className="contact-card card">
              <div className="contact-icon">
                <MapPin className="icon" />
              </div>
              <div className="contact-details">
                <h3>Location</h3>
                <p>Chennai, Tamil Nadu</p>
              </div>
            </div>

            <div className="contact-card card">
              <div className="contact-icon">
                <Phone className="icon" />
              </div>
              <div className="contact-details">
                <h3>Phone</h3>
                <p>+91 1234567890</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
