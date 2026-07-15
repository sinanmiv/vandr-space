import React from 'react';
import { ArrowRight } from 'lucide-react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function Work({ go }) {
  const caseStudies = [
    {
      num: '01',
      category: 'Dentistry',
      title: 'Alignora Aligners',
      desc: 'A premium clear aligner brand combining orthodontic precision with a luxury digital identity and automated patient booking system.',
      imgIndex: 1,
      url: 'https://alignora-aligners.in'
    },
    {
      num: '02',
      category: 'Real Estate',
      title: 'Southy Spaces',
      desc: 'A premium real estate platform and listing engine featuring seamless property filtering, organic local SEO, and fluid interactive design.',
      imgIndex: 2,
      url: 'https://southy-spaces.vercel.app/'
    },
    {
      num: '03',
      category: 'Interior Design',
      title: 'Aalto Interiors',
      desc: 'Deep brand strategy and a minimal digital portfolio designed for an elite interior architecture studio, emphasizing negative space and editorial typography.',
      imgIndex: 3,
    },
    {
      num: '04',
      category: 'Hospitality',
      title: 'Marlow & Finch',
      desc: 'Bespoke visual identity system, printed collateral patterns, and a digital reservation platform for a boutique luxury hotel in the historic quarter.',
      imgIndex: 4,
    },
  ];

  return (
    <div className="work-page">
      {/* Hero Section */}
      <section className="vandr-hero theme-dark">
        <HeroTrajectoryArc />
        <div className="vandr-hero-content reveal-item">
          <div className="eyebrow">Selected Work</div>
          <h1>
            Case studies, told <span className="italic-accent">properly.</span>
          </h1>
          <p className="lead hero-subhead">
            We build cohesive visual systems, lightning-fast digital environments, and local SEO engines. Here is how we translate strategy into reputation.
          </p>
        </div>
      </section>

      {/* Editorial Case Study List */}
      <section className="vandr-section theme-light">
        <div className="editorial-list">
          {caseStudies.map((cs) => (
            <div className="editorial-row reveal-item" key={cs.num}>
              <div>
                <ArtPlaceholder caption={`${cs.title} Preview`} index={cs.imgIndex} />
              </div>
              <div className="grid-2col-content" style={{ paddingLeft: '4%' }}>
                <div className="editorial-meta">
                  <span className="editorial-num">{cs.num}</span>
                  <span className="editorial-cat">{cs.category}</span>
                </div>
                <h3>{cs.title}</h3>
                <p>{cs.desc}</p>
                {cs.url ? (
                  <a className="text-link" href={cs.url} target="_blank" rel="noopener noreferrer">
                    Visit Website <ArrowRight size={14} />
                  </a>
                ) : (
                  <button className="text-link" onClick={() => go('contact')}>
                    Discuss a similar project <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Small Quote / Final Action */}
      <section className="vandr-section theme-dark" style={{ textAlign: 'center', padding: '120px 8%' }}>
        <div className="reveal-item" style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ marginBottom: 24 }}>Interested in working together?</h2>
          <p style={{ marginBottom: 40 }}>
            Every case study represents a deliberate partnership built on clear communication, design principles, and clinical or market expertise.
          </p>
          <button className="text-link" onClick={() => go('contact')} style={{ margin: '0 auto' }}>
            Initiate a project brief <ArrowRight size={14} />
          </button>
        </div>
      </section>
    </div>
  );
}
