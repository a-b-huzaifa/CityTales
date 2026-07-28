import React, { useState } from 'react';
import Button from '../components/Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      tempErrors.message = 'Please write a message.';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <main className="contact-page container">
      {/* Page Header */}
      <header className="contact-header">
        <span className="label-md contact-tag">Correspondence</span>
        <h1 className="display-xl">Send Us a Tale</h1>
        <p className="body-lg contact-subtitle">
          Have an inquiry, feedback on a walk, or want to write a guide for your neighborhood? Drop our editors a line.
        </p>
      </header>

      {/* Main Grid */}
      <div className="contact-grid">
        {/* Left Column: Form / Success State */}
        <section className="contact-form-section">
          {isSubmitted ? (
            <div className="contact-success-state">
              <span className="success-icon">&#10003;</span>
              <h2 className="headline-md success-title">Tale Received</h2>
              <p className="body-md text-muted success-text">
                Thank you for reaching out, <strong>{formData.name}</strong>. Your correspondence has been added to our editorial queue. An editor will reply to <em>{formData.email}</em> within two business days.
              </p>
              <Button onClick={handleResetForm} variant="secondary">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name" className="label-sm form-label">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Alexander Mercer"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  required
                />
                {errors.name && <span className="error-message label-sm">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="label-sm form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. alex@example.com"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  required
                />
                {errors.email && <span className="error-message label-sm">{errors.email}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label htmlFor="message" className="label-sm form-label">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Share your inquiry or proposal..."
                  rows="6"
                  className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                  required
                ></textarea>
                {errors.message && <span className="error-message label-sm">{errors.message}</span>}
              </div>

              {/* Submit Action */}
              <div className="form-actions">
                <Button type="submit" variant="primary">
                  Submit Correspondence
                </Button>
              </div>
            </form>
          )}
        </section>

        {/* Right Column: Narrative Info */}
        <section className="contact-info-section">
          <div className="info-block">
            <h4 className="label-md info-heading">Editorial Office</h4>
            <p className="body-md text-muted info-value">
              CityTales Publishing House<br />
              12 Rue de Rivoli, 4th Arrond.<br />
              75004 Paris, France
            </p>
          </div>

          <div className="info-block">
            <h4 className="label-md info-heading">Electronic Mail</h4>
            <p className="body-md text-muted info-value">
              General: hello@citytales.travel<br />
              Editorial: editorial@citytales.travel<br />
              Support: support@citytales.travel
            </p>
          </div>

          <div className="info-block">
            <h4 className="label-md info-heading">Social Channels</h4>
            <ul className="info-social-list">
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="body-md social-link">
                  Instagram &bull; <span className="label-sm">@citytales.walks</span>
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="body-md social-link">
                  Twitter &bull; <span className="label-sm">@citytales</span>
                </a>
              </li>
              <li>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="body-md social-link">
                  Pinterest &bull; <span className="label-sm">@citytales_travel</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Contact;
