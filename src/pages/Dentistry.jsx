import React, { useState } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import ArtPlaceholder from '../components/ArtPlaceholder';
import MagneticButton from '../components/MagneticButton';
import HeroTrajectoryArc from '../components/HeroTrajectoryArc';

export default function Dentistry({ go }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  const services = [
    { num: '01', title: 'Brand Strategy', desc: 'Define your practice positioning, core target demographics, and local market thesis.' },
    { num: '02', title: 'Practice Identity', desc: 'Premium logo suites, custom dental icons, and uniform styling parameters.' },
    { num: '03', title: 'Website Design', desc: 'Clean, lightning-fast digital storefronts built exclusively for conversion.' },
    { num: '04', title: 'Google Business Profile', desc: 'Full profile optimization to rank in top search spots locally.' },
    { num: '05', title: 'Local SEO', desc: 'Rank for high-value treatment keywords in your geographical territory.' },
    { num: '06', title: 'Patient Acquisition & Ads', desc: 'High-intent campaigns designed to fill your chairs with premium cases.' },
    { num: '07', title: 'AI Receptionists', desc: 'Interactive voice and text systems answering inquiries 24/7/365.' },
    { num: '08', title: 'WhatsApp Automation', desc: 'Automate post-op care guides, appointment alerts, and payment reminders.' },
    { num: '09', title: 'Appointment Systems', desc: 'Frictionless, unified booking systems embedded directly on your site.' },
    { num: '10', title: 'Patient Retention', desc: 'Automate customized recall sequences to increase your lifetime patient value.' },
    { num: '11', title: 'Review Management', desc: 'Proactively gather verified patient feedback on autopilot.' },
    { num: '12', title: 'Growth Consulting', desc: 'Continuous coaching on clinical upsells, billing stacks, and team alignment.' },
  ];

  const faqs = [
    {
      q: 'Why does branding matter for a dental practice? Isn’t a normal website enough?',
      a: 'A generic website only lists your contact info and hours. A premium clinical brand communicates clinical authority, luxury comfort, and care philosophy. This shifts patient mindset from comparing commodity costs to seeking elite clinical expertise.'
    },
    {
      q: 'What is the typical engagement timeline?',
      a: 'A typical end-to-end clinical brand redesign, local SEO build, and appointment integration takes between 8 to 12 weeks. We move deliberately to launch a highly detailed, comprehensive system.'
    },
    {
      q: 'Do you work with businesses outside of dentistry?',
      a: 'Yes. While dentistry is our flagship specialization, we design systems for select local premium brands in real estate, design, lifestyle, and architecture. See our Beyond Dentistry section for more details.'
    },
    {
      q: 'What makes VANDR.space different from standard dental marketing agencies?',
      a: 'Most agencies run generic templates and buy expensive ad space. We build custom design systems, deploy advanced AI automations, and focus heavily on local search optimization so your brand grows organically without endless ad spend.'
    }
  ];

  return (
    <div className="dentistry-page">
      {/* Hero Section */}
      <section className="vandr-hero theme-dark">
        <HeroTrajectoryArc />
        <div className="vandr-hero-content reveal-item">
          <div className="eyebrow">VANDR for Dentistry</div>
          <h1>
            The clearest smile deserves the clearest <span className="italic-accent">brand.</span>
          </h1>
          <p className="lead hero-subhead">
            Dentistry is our flagship clinical specialization. We transform local dental practices into premium regional authorities through design systems, local SEO, and AI automation.
          </p>
          <div className="hero-actions">
            <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
              Book a consultation
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="vandr-section theme-light">
        <div className="grid-2col">
          <div className="grid-2col-content reveal-item">
            <div className="eyebrow">The Diagnosis</div>
            <h2>Most dental clinics fail online for the same three reasons.</h2>
          </div>
          <div className="grid-2col-content reveal-item delay-2">
            <p style={{ marginBottom: 32 }}>
              <strong>1. Templated Clinic Sites:</strong> Stock photos of generic smiles immediately signal a generic experience, driving patients to judge your clinic on price alone.
            </p>
            <p style={{ marginBottom: 32 }}>
              <strong>2. Unoptimized Local Search:</strong> Over 82% of patients search locally first. An unclaimed or basic Google Business Profile hides your clinic from regional searches.
            </p>
            <p>
              <strong>3. Disconnected Booking:</strong> Forcing patients to call a busy receptionist during clinical hours creates booking friction. Premium patients expect instant digital options.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="vandr-section theme-teal">
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="eyebrow">Core Principles</div>
          <h2>Building Patient Trust</h2>
        </div>

        <div className="grid-3col">
          <div className="card-premium reveal-item delay-1">
            <span className="card-num">I — CLARITY</span>
            <h3>Clarity</h3>
            <p>We strip away confusing dental jargon. We explain procedures and care workflows in clean, reassuring, human terms.</p>
          </div>
          <div className="card-premium reveal-item delay-2">
            <span className="card-num">II — CONSISTENCY</span>
            <h3>Consistency</h3>
            <p>From your clinical signage to the instagram feed and appointment scheduler, the patient experiences a singular, premium aesthetic.</p>
          </div>
          <div className="card-premium reveal-item delay-3">
            <span className="card-num">III — PROOF</span>
            <h3>Proof</h3>
            <p>We present clinical cases cleanly. Case portfolios are structured like fine art, displaying the true transformation of your clinical expertise.</p>
          </div>
        </div>
      </section>

      {/* Services Grid (12 Cards) */}
      <section className="vandr-section theme-light">
        <div className="reveal-item">
          <div className="eyebrow">The Suite</div>
          <h2>Clinical Growth Engine</h2>
          <p style={{ marginTop: 16, maxWidth: 600 }}>
            Every element needed to elevate your dental practice from a local clinic to an esteemed regional brand.
          </p>
        </div>

        <div className="grid-services">
          {services.map((svc) => (
            <div className="service-card reveal-item" key={svc.num}>
              <span className="service-num">{svc.num}</span>
              <h4>{svc.title}</h4>
              <p>{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Before / After Section */}
      <section className="vandr-section theme-dark">
        <div className="grid-2col">
          <div className="reveal-item">
            <ArtPlaceholder caption="Ridgeview Case Transformation" index={2} />
          </div>
          <div className="grid-2col-content reveal-item delay-2">
            <div className="eyebrow">Transformation</div>
            <h2>From generic clinic to premium local brand.</h2>
            <p>
              When Ridgeview Dental partnered with VANDR.space, they were operating on templated marketing software. We reconstructed their brand hierarchy, designed a beautiful custom website, and optimized their local search profiles.
            </p>
            <p>
              The result: they secured their place as the primary luxury cosmetic practice in their region, showing a 180% increase in cosmetic treatment inquiries within 90 days.
            </p>
            <button className="text-link" onClick={() => go('work')}>
              Read the full case study <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Framework Section (4-card numbered sequence) */}
      <section className="vandr-section theme-light">
        <div className="reveal-item" style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="eyebrow">Methodology</div>
          <h2>The Practice Framework</h2>
        </div>

        <div className="grid-2col" style={{ gap: '32px' }}>
          <div className="card-premium reveal-item delay-1">
            <div>
              <span className="card-num" style={{ fontSize: 16, fontWeight: 'bold' }}>01 / DIAGNOSE</span>
              <h3 style={{ marginTop: 16 }}>Diagnose</h3>
            </div>
            <p style={{ marginTop: 24 }}>
              We review your local search visibility, analyze competitors, audit your current patient booking friction, and outline patient acquisition leaks.
            </p>
          </div>

          <div className="card-premium reveal-item delay-2">
            <div>
              <span className="card-num" style={{ fontSize: 16, fontWeight: 'bold' }}>02 / DESIGN</span>
              <h3 style={{ marginTop: 16 }}>Design</h3>
            </div>
            <p style={{ marginTop: 24 }}>
              We build a cohesive brand identity, establish your visual tokens (custom typography and palettes), and craft responsive, fast digital designs.
            </p>
          </div>

          <div className="card-premium reveal-item delay-3">
            <div>
              <span className="card-num" style={{ fontSize: 16, fontWeight: 'bold' }}>03 / DEPLOY</span>
              <h3 style={{ marginTop: 16 }}>Deploy</h3>
            </div>
            <p style={{ marginTop: 24 }}>
              We code your new practice website, launch local search optimization routines, establish booking integrations, and set up your automated workflows.
            </p>
          </div>

          <div className="card-premium reveal-item delay-4">
            <div>
              <span className="card-num" style={{ fontSize: 16, fontWeight: 'bold' }}>04 / GROW</span>
              <h3 style={{ marginTop: 16 }}>Grow</h3>
            </div>
            <p style={{ marginTop: 24 }}>
              We launch patient acquisition ads, deploy custom AI chat systems, and track keyword performance to drive consistent high-value patients.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="vandr-section theme-teal">
        <div className="reveal-item" style={{ textAlign: 'center' }}>
          <div className="eyebrow">FAQ</div>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-container reveal-item delay-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div className="faq-item" key={index}>
                <button className="faq-trigger" onClick={() => toggleFaq(index)}>
                  <h4>{faq.q}</h4>
                  <span className="faq-icon">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className={`faq-content ${isOpen ? 'open' : ''}`}>
                  <p style={{ paddingBottom: 16 }}>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="vandr-section theme-dark" style={{ textAlign: 'center', padding: '140px 8%' }}>
        <div className="reveal-item" style={{ maxWidth: 700, margin: '0 auto' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Consultation</div>
          <h2 style={{ marginBottom: 24 }}>Ready to look like the practice you already are?</h2>
          <p style={{ marginBottom: 40, maxWidth: 500, margin: '0 auto 40px auto' }}>
            Schedule an initial clinic audit. We will review your current local positioning and show you the gaps where high-value patients are leaving.
          </p>
          <MagneticButton className="btn btn-primary" onClick={() => go('contact')}>
            Book a consultation
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
