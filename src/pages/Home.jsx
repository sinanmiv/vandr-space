import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import MagneticButton from '../components/MagneticButton';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function Home({ go }) {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroRef.current.style.setProperty('--mx', `${x}px`);
    heroRef.current.style.setProperty('--my', `${y}px`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="vandr-hero theme-dark"
      >
        <div className="hero-glow-bg"></div>
        <HeroTrajectoryArc />
        
        <div className="vandr-hero-content reveal-item">
          <div className="eyebrow">Creative Strategy — Design — AI — Growth</div>
          <h1>
            Building brands that <span className="italic-accent">matter.</span>
          </h1>
          <p className="lead hero-subhead">
            VANDR.space is a creative consultancy for businesses people trust. Built on clarity, design, technology, and long-term thinking — not advertising.
          </p>
          
          <div className="hero-actions">
            <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
              Book a consultation
            </MagneticButton>
            <MagneticButton className="btn btn-secondary" onClick={() => go('work')}>
              View our work <ArrowRight size={14} style={{ marginLeft: 6 }} />
            </MagneticButton>
          </div>

          <div className="vandr-hero-stats">
            <div className="stat-label">
              <span className="stat-title">Dentistry</span>
              <span className="stat-value">Flagship Specialization</span>
            </div>
            <div className="stat-label">
              <span className="stat-title">Focus areas</span>
              <span className="stat-value">Design · AI · Growth</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="vandr-section theme-light">
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">Philosophy</div>
            <h2>Great brands are not built through advertising alone.</h2>
          </div>
          <div className="grid-2col-content reveal-item delay-2">
            <p>
              In an crowded marketplace, trust is the only true competitive advantage. We believe that trust is not earned by shouting louder, but by presenting your business with absolute clarity and precision.
            </p>
            <p>
              We combine deep brand strategy with premium visual design, modern AI integrations, and local SEO engines. Our partnership is strategy-first and design-led, ensuring that every touchpoint compounds over time.
            </p>
          </div>
        </div>
      </section>

      {/* Dentistry Flagship Intro Section */}
      <section className="vandr-section theme-teal">
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">Flagship Focus</div>
            <h2>Dentistry, done like a brand.</h2>
            <p>
              Most dental clinics look, feel, and sound identical. We transform regional practices into premium clinical brands, connecting patient first-impressions to high-value clinical treatment.
            </p>
            <button className="text-link" onClick={() => go('dentistry')}>
              Explore our Dentistry practice <ArrowRight size={14} />
            </button>
          </div>
          <div className="reveal-item delay-2">
            <ArtPlaceholder caption="Clinical brand transformation" index={0} />
          </div>
        </div>
      </section>

      {/* Beyond Dentistry Section */}
      <section className="vandr-section theme-light">
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">Client Diversity</div>
            <h2>Select partners across premium, local industries.</h2>
            <p>
              While dentistry is our flagship focus, we apply our design system and brand principles to a highly curated roster of premium local businesses, architecture studios, and creative founders.
            </p>
            <button className="text-link" onClick={() => go('small-business')}>
              Our Small Business services <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-2col-content reveal-item delay-2">
            <div className="chip-container">
              {[
                'Real Estate',
                'Hospitality',
                'Architecture',
                'Interior Design',
                'Lifestyle Brands',
                'Cafés & Retail',
                'Creative Founders'
              ].map((chip) => (
                <div className="chip" key={chip}>
                  {chip}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="vandr-section theme-dark">
        <div className="reveal-item">
          <div className="eyebrow">Featured Work</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 48 }}>
            <h2>Selected Case Studies</h2>
            <button className="text-link" onClick={() => go('work')} style={{ marginTop: 0 }}>
              View all work <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid-3col">
          <div className="reveal-item delay-1" onClick={() => go('work')} style={{ cursor: 'pointer' }}>
            <ArtPlaceholder caption="Alignora Aligners" index={1} />
            <h3 style={{ fontSize: 22, marginTop: 24, marginBottom: 8 }}>Alignora Aligners</h3>
            <p style={{ fontSize: 14 }}>Premium clear aligner brand, luxury identity & automated patient acquisition.</p>
          </div>
          <div className="reveal-item delay-2" onClick={() => go('work')} style={{ cursor: 'pointer' }}>
            <ArtPlaceholder caption="Southy Spaces" index={2} />
            <h3 style={{ fontSize: 22, marginTop: 24, marginBottom: 8 }}>Southy Spaces</h3>
            <p style={{ fontSize: 14 }}>Elite real estate engine, interactive listings, and organic local SEO.</p>
          </div>
          <div className="reveal-item delay-3" onClick={() => go('work')} style={{ cursor: 'pointer' }}>
            <ArtPlaceholder caption="Marlow & Finch" index={3} />
            <h3 style={{ fontSize: 22, marginTop: 24, marginBottom: 8 }}>Marlow & Finch</h3>
            <p style={{ fontSize: 14 }}>Visual identity & launch campaign for a boutique luxury hotel.</p>
          </div>
        </div>
      </section>

      {/* Pull Quote Section */}
      <section className="vandr-section theme-light" style={{ padding: '160px 8%' }}>
        <div className="pull-quote reveal-item">
          <span className="quote-mark">“</span>
          <p>
            Design is not decoration. It's the fastest way to earn someone's trust before you've said a word.
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="vandr-section theme-teal" style={{ textAlign: 'center', padding: '140px 8%' }}>
        <div className="reveal-item" style={{ maxWidth: 700, margin: '0 auto' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Let's partner</div>
          <h2 style={{ marginBottom: 24 }}>Let's build something that matters.</h2>
          <p style={{ marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto' }}>
            We work with a limited number of practices and businesses at any given time. Get in touch to discuss how we can position your business.
          </p>
          <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
            Book a consultation
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
