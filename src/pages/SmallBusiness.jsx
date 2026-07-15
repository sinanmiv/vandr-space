import React from 'react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import MagneticButton from '../components/MagneticButton';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function SmallBusiness({ go }) {
  const focusItems = [
    { title: 'Brand Strategy', desc: 'Market mapping, positioning matrix, brand voice definition, and audience segmentation.' },
    { title: 'Visual Identity', desc: 'Bespoke logos, type curation, asset packaging, guidelines, and brand systems.' },
    { title: 'Premium Websites', desc: 'Crafted web layouts, custom interactions, swift load parameters, and organic conversion design.' },
    { title: 'SEO', desc: 'Local search domination, structural search hygiene, content planning, and backlink strategies.' },
    { title: 'AI Automation', desc: 'Streamlining customer support and appointment queues with custom chat scripts.' },
    { title: 'Growth Systems', desc: 'Email automation, post-interaction campaigns, lead magnets, and retention design.' },
    { title: 'Digital Experiences', desc: 'Interactive elements, visual storytellers, and strategic content pipelines.' },
  ];

  return (
    <div className="small-business-page">
      {/* Hero Section */}
      <section className="vandr-hero theme-dark">
        <HeroTrajectoryArc />
        <div className="vandr-hero-content reveal-item">
          <div className="eyebrow">Beyond Dentistry</div>
          <h1>
            For businesses that treat design as <span className="italic-accent">strategy.</span>
          </h1>
          <p className="lead hero-subhead">
            While clinical dentistry is our primary focus, we partner selectively with premium local industries and independent creators who respect the compound power of elite branding.
          </p>
          <div className="hero-actions">
            <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
              Book a consultation
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Industries Chips Section (Dark Section) */}
      <section className="vandr-section theme-dark" style={{ borderTop: '1px solid var(--border-color)', paddingBottom: '80px' }}>
        <div className="reveal-item">
          <div className="eyebrow">Industries</div>
          <h2 style={{ marginBottom: 32 }}>Select Partners Across Premium Markets</h2>
          <div className="chip-container">
            {[
              'Real Estate',
              'Hospitality',
              'Architecture',
              'Interior Design',
              'Lifestyle Brands',
              'Retail',
              'Creative Founders',
              'Local Businesses'
            ].map((chip) => (
              <div className="chip" key={chip}>
                {chip}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Grid (7 Cards) */}
      <section className="vandr-section theme-light">
        <div className="reveal-item">
          <div className="eyebrow">Capabilities</div>
          <h2>Our Core Strategy</h2>
          <p style={{ marginTop: 16, maxWidth: 600 }}>
            Structured features that help premium businesses command premium rates.
          </p>
        </div>

        <div className="grid-services" style={{ marginTop: 48 }}>
          {focusItems.map((item, idx) => (
            <div className="service-card reveal-item" key={item.title}>
              <span className="service-num">{`0${idx + 1}`}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="vandr-section theme-teal">
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">Aesthetic Standards</div>
            <h2>Every project receives the same level of craftsmanship.</h2>
            <p>
              We do not distinguish between small operations and clinical groups. Every design is built from the ground up, utilizing custom variables, structured spacing tables, and strict typographic grids.
            </p>
            <p>
              We prioritize quiet aesthetics that command respect, clean coding paradigms, and robust performance guidelines, ensuring your website stands as a long-term asset.
            </p>
          </div>
          <div className="reveal-item delay-2">
            <ArtPlaceholder caption="Strategic craftsmanship block" index={3} />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="vandr-section theme-dark" style={{ textAlign: 'center', padding: '140px 8%' }}>
        <div className="reveal-item" style={{ maxWidth: 700, margin: '0 auto' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Collaboration</div>
          <h2 style={{ marginBottom: 24 }}>Think we might be a fit?</h2>
          <p style={{ marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto' }}>
            We work exclusively with founders who respect design and seek long-term branding assets. Reach out to schedule a preliminary brief session.
          </p>
          <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
            Book a consultation
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
