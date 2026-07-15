import React from 'react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import MagneticButton from '../components/MagneticButton';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function About({ go }) {
  return (
    <div className="about-page">
      {/* Two-Column Hero */}
      <section className="vandr-hero theme-light" style={{ minHeight: 'auto', padding: '160px 8% 100px 8%' }}>
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">The Founder</div>
            <h1 style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', marginBottom: 24 }}>
              Dr Muhammed Sinan
            </h1>
            <p className="lead" style={{ marginBottom: 24, fontWeight: 400, color: 'var(--brass)' }}>
              Dentist turned creative strategist and clinical growth consultant.
            </p>
            <p>
              Having spent years practicing clinical healthcare, I experienced firsthand how standard medical clinics fail to communicate their true caliber. Standard agencies offered template sites and aggressive marketing packages.
            </p>
            <p>
              I founded VANDR.space to bridge the clinical gap between deep healthcare expertise, strategy-first positioning, premium editorial design, and modern artificial intelligence tools. We help clinics represent online the exact quality they practice in surgery.
            </p>
          </div>
          <div className="reveal-item delay-2">
            <div className="founder-portrait-wrapper">
              <img 
                src="/dr-muhammed-sinan.jpg" 
                alt="Dr Muhammed Sinan" 
                className="founder-portrait"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="vandr-section theme-dark">
        <HeroTrajectoryArc />
        <div className="reveal-item" style={{ marginBottom: 48, position: 'relative', zIndex: 10 }}>
          <div className="eyebrow">Methodology</div>
          <h2>How We Work</h2>
        </div>

        <div className="grid-3col" style={{ position: 'relative', zIndex: 10 }}>
          <div className="card-premium reveal-item delay-1">
            <span className="card-num">01 / STRATEGY</span>
            <h3>Strategy First</h3>
            <p>Positioning over promotion. We identify distinct commercial and local advantages before writing code, selecting typefaces, or drafting design grids.</p>
          </div>
          <div className="card-premium reveal-item delay-2">
            <span className="card-num">02 / DESIGN</span>
            <h3>Design-Led</h3>
            <p>Premium aesthetics command premium rates. Design is not decoration; it is a long-term investment in consumer respect and professional authority.</p>
          </div>
          <div className="card-premium reveal-item delay-3">
            <span className="card-num">03 / PERFORMANCE</span>
            <h3>Built to Compound</h3>
            <p>We build with clean code, lightning performance, and organic local authority assets that gain momentum over years, not transient weekly campaigns.</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="vandr-section theme-light" style={{ textAlign: 'center', padding: '140px 8%' }}>
        <div className="reveal-item" style={{ maxWidth: 700, margin: '0 auto' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Connect</div>
          <h2 style={{ marginBottom: 24 }}>Let's talk about your brand.</h2>
          <p style={{ marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto' }}>
            We work with practices ready to escape the race to the bottom. Schedule an introductory conversation with Sinan to discuss your clinic trajectory.
          </p>
          <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
            Book a consultation
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
