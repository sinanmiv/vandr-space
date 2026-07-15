import React, { useState } from 'react';
import MagneticButton from '../components/MagneticButton';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    business: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="contact-page">
      <section className="vandr-hero theme-dark" style={{ minHeight: '100vh', justifyContent: 'center' }}>
        <HeroTrajectoryArc />
        
        <div className="vandr-hero-content reveal-item" style={{ maxWidth: '1100px', width: '100%' }}>
          <div className="eyebrow">Start a Project</div>
          <h1 style={{ marginBottom: 60 }}>
            Let's build something that <span className="italic-accent">matters.</span>
          </h1>

          <div className="grid-2col" style={{ alignItems: 'flex-start', gap: 80 }}>
            {/* Left Column */}
            <div className="grid-2col-content" style={{ gap: 24 }}>
              <p className="lead" style={{ color: 'var(--paper)' }}>
                We partner with practices and founders who respect design and seek long-term strategic growth.
              </p>
              <p>
                We do not participate in competitive agency pitches. Instead, we initiate every project with a detailed clinical or business discovery brief to evaluate alignment.
              </p>
              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brass-light)', display: 'block', marginBottom: 4 }}>
                    Founder & Creative Director
                  </span>
                  <p style={{ color: 'var(--paper)', fontSize: 18, fontFamily: 'var(--font-display)', fontStyle: 'italic' }}>
                    Dr Muhammed Sinan
                  </p>
                </div>
                <div>
                  <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brass-light)', display: 'block', marginBottom: 4 }}>
                    Email
                  </span>
                  <a 
                    href="mailto:vandrspace10@gmail.com" 
                    style={{ 
                      fontFamily: 'var(--font-display)', 
                      fontSize: 22, 
                      color: 'var(--paper)', 
                      textDecoration: 'none',
                      borderBottom: '1px solid var(--accent-color)',
                      paddingBottom: 2,
                      display: 'inline-block'
                    }}
                  >
                    vandrspace10@gmail.com
                  </a>
                </div>
                <div>
                  <span className="font-mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--brass-light)', display: 'block', marginBottom: 4 }}>
                    Call / WhatsApp
                  </span>
                  <a 
                    href="https://wa.me/918921122751?text=Hello%20Dr%20Muhammed%20Sinan%2C%20I'd%20like%20to%20discuss%20a%20branding%20project%20for%20my%20practice."
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      fontFamily: 'var(--font-display)', 
                      fontSize: 22, 
                      color: 'var(--paper)', 
                      textDecoration: 'none',
                      borderBottom: '1px solid var(--accent-color)',
                      paddingBottom: 2,
                      display: 'inline-block'
                    }}
                  >
                    +91 89211 22751
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column (Form) */}
            <div className="grid-2col-content">
              {submitted ? (
                <div className="contact-success reveal-item">
                  <h3>Brief Received</h3>
                  <p style={{ color: 'var(--paper)' }}>
                    Thank you, {formData.name}. We will review your practice details and get back to you within 24 business hours to set up an introductory discussion.
                  </p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input 
                      type="text" 
                      name="name" 
                      id="name" 
                      required
                      placeholder="Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      type="email" 
                      name="email" 
                      id="email" 
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      type="text" 
                      name="business" 
                      id="business" 
                      placeholder="Business / Dental Practice"
                      value={formData.business}
                      onChange={handleChange}
                      className="form-input" 
                    />
                  </div>
                  <div className="form-group">
                    <textarea 
                      name="message" 
                      id="message" 
                      required
                      rows="4"
                      placeholder="Tell us about your brand goals..."
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input" 
                      style={{ resize: 'none' }}
                    />
                  </div>
                  
                  <div style={{ marginTop: 12 }}>
                    <MagneticButton className="btn btn-primary" type="submit">
                      Submit Brief
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
