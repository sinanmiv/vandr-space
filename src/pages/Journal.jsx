import React from 'react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function Journal() {
  const articles = [
    {
      tag: 'Branding',
      title: 'The Commoditization of Clinical Dentistry',
      desc: 'Why clinics that rely on standard stock images and pricing models are losing patients to premium authorities.',
      imgIndex: 1,
    },
    {
      tag: 'AI',
      title: 'Designing Human-Grade AI Receptionists',
      desc: 'How clinics can deploy artificial intelligence agent interfaces that answer phone queries without feeling artificial.',
      imgIndex: 2,
    },
    {
      tag: 'Growth',
      title: 'The Local Search Blueprint for High-Value Cases',
      desc: 'Strategic steps to dominate regional search queries for cosmetic, implant, and complex orthodontic treatments.',
      imgIndex: 3,
    },
    {
      tag: 'Design',
      title: 'Quiet Aesthetics and the Mechanics of Patient Trust',
      desc: 'An editorial analysis of how minimal interfaces, high-quality typography, and grid systems evoke trust.',
      imgIndex: 4,
    },
    {
      tag: 'Marketing',
      title: 'Stop Spending on PPC Without a Brand Strategy',
      desc: 'Why buying expensive Google and Meta ads fails to convert patients if your practice storefront looks generic.',
      imgIndex: 0,
    },
    {
      tag: 'Business',
      title: 'Scaling Dental Groups Through Digital Architecture',
      desc: 'Building multi-location brand architectures that scale and preserve consistency across regional offices.',
      imgIndex: 2,
    },
  ];

  return (
    <div className="journal-page">
      {/* Hero Section */}
      <section className="vandr-hero theme-dark">
        <HeroTrajectoryArc />
        <div className="vandr-hero-content reveal-item">
          <div className="eyebrow">Journal</div>
          <h1>
            Notes on brand, design <span className="italic-accent">and growth.</span>
          </h1>
          <p className="lead hero-subhead">
            Editorial ideas, case reports, and technical guides written for ambitious medical practices and design-conscious businesses.
          </p>
        </div>
      </section>

      {/* Grid of Articles */}
      <section className="vandr-section theme-light">
        <div className="grid-3col">
          {articles.map((art, idx) => (
            <div className="reveal-item" key={art.title} style={{ transitionDelay: `${idx * 0.08}s` }}>
              <ArtPlaceholder caption={art.tag} index={art.imgIndex} />
              <div style={{ marginTop: 24 }}>
                <span 
                  className="font-mono" 
                  style={{ 
                    fontSize: 10, 
                    letterSpacing: '0.1em', 
                    textTransform: 'uppercase', 
                    color: 'var(--brass)',
                    display: 'block',
                    marginBottom: 8
                  }}
                >
                  {art.tag}
                </span>
                <h3 style={{ fontSize: 20, lineHeight: 1.2, marginBottom: 12 }}>
                  {art.title}
                </h3>
                <p style={{ fontSize: 14 }}>{art.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
