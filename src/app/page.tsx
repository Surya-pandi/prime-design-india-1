"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { services } from "@/lib/services";
import AnimatedStat from "@/components/AnimatedStat";
import Reveal from "@/components/Reveal";


const ARROW = (
  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12h14M12 5l7 7-7 7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "systems-engineering": (
    <svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="20" stroke="#424245" strokeWidth="2" />
      <circle cx="32" cy="32" r="8" fill="#424245" opacity="0.12" />
      <circle cx="32" cy="32" r="4" fill="#424245" />
      <line x1="32" y1="12" x2="32" y2="20" stroke="#424245" strokeWidth="2" />
      <line x1="32" y1="44" x2="32" y2="52" stroke="#424245" strokeWidth="2" />
      <line x1="12" y1="32" x2="20" y2="32" stroke="#424245" strokeWidth="2" />
      <line x1="44" y1="32" x2="52" y2="32" stroke="#424245" strokeWidth="2" />
    </svg>
  ),
  "product-design": (
    <svg viewBox="0 0 64 64" fill="none">
      <rect x="12" y="20" width="40" height="28" rx="3" stroke="#424245" strokeWidth="2" />
      <path d="M20 20V16a4 4 0 018 0v4M36 20V16a4 4 0 018 0v4" stroke="#424245" strokeWidth="2" />
      <line x1="24" y1="32" x2="40" y2="32" stroke="#424245" strokeWidth="2" />
      <line x1="32" y1="28" x2="32" y2="36" stroke="#424245" strokeWidth="2" />
    </svg>
  ),
  "intelligent-systems": (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M16 48 L16 32 L32 16 L48 32 L48 48 Z" stroke="#424245" strokeWidth="2" />
      <path d="M28 48V38h8v10" stroke="#424245" strokeWidth="2" />
      <path d="M22 36h4M38 36h4" stroke="#424245" strokeWidth="2" />
      <circle cx="32" cy="24" r="3" fill="#424245" />
    </svg>
  ),
  manufacturing: (
    <svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="22" stroke="#424245" strokeWidth="2" />
      <path d="M24 32 Q28 20 32 32 Q36 44 40 32" stroke="#424245" strokeWidth="2" fill="none" />
      <line x1="32" y1="10" x2="32" y2="14" stroke="#424245" strokeWidth="2" />
      <line x1="32" y1="50" x2="32" y2="54" stroke="#424245" strokeWidth="2" />
    </svg>
  ),
  "fea-analysis": (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M20 44L12 52M44 44L52 52M20 20L12 12M44 20L52 12" stroke="#424245" strokeWidth="2" />
      <rect x="20" y="20" width="24" height="24" rx="4" stroke="#424245" strokeWidth="2" />
      <circle cx="32" cy="32" r="6" fill="#424245" opacity="0.15" />
      <circle cx="32" cy="32" r="2" fill="#424245" />
    </svg>
  ),
  "sustaining-engineering": (
    <svg viewBox="0 0 64 64" fill="none">
      <path
        d="M32 12L38 26H54L42 35L46 50L32 41L18 50L22 35L10 26H26L32 12Z"
        stroke="#424245"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  ),
};

export default function HomePage() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      {/* ══════════ HERO ══════════ */}
      <section id="hero" className="hero-section">
        <div className="hero-video-wrap">
          <video autoPlay muted loop playsInline>
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <div className="hero-vignette" />
        </div>
        <div className="hero-content">
          <Reveal className="hero-badge">
            <span className="badge-dot" />
            VALUE ADDING ENGINEERING SERVICES PROVIDER
          </Reveal>
          <Reveal as="h1" className="hero-title">
            <span className="title-line">PRIME</span>
            <span className="title-line title-line--mid">DESIGN</span>
            <span className="title-line title-line--thin">INDIA</span>
          </Reveal>
          <Reveal as="p" className="hero-sub">
            We provide high quality and cost effective product engineering
            services using offshore engineering centers.
            <br />
            <span className="sub-highlight">
              — Prime design widely recognized in high tech industries as a value adding engineering services provider
            </span>
          </Reveal>
          <Reveal className="hero-ctas">
            <Link href="/services/systems-engineering" className="btn btn-primary">
              Explore Services
              {ARROW}
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </Reveal>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>SCROLL</span>
        </div>
        <div className="hero-stats">
          <Reveal as="div" className="stat-item">
            <AnimatedStat target={10} suffix="+" />
            <span className="stat-label">Years Experience</span>
          </Reveal>
          <div className="stat-divider" />
          <Reveal as="div" className="stat-item">
            <AnimatedStat target={6} />
            <span className="stat-label">Core Services</span>
          </Reveal>
          <div className="stat-divider" />
          <Reveal as="div" className="stat-item">
            <AnimatedStat target={3} />
            <span className="stat-label">Global Offices</span>
          </Reveal>
          <div className="stat-divider" />
          <Reveal as="div" className="stat-item">
            <AnimatedStat target={100} suffix="%" />
            <span className="stat-label">Quality Assured</span>
          </Reveal>
        </div>
      </section>

      {/* ══════════ MARQUEE ══════════ */}
      <div className="marquee-section">
        <div className="marquee-track">
          <div className="marquee-content">
            {Array.from({ length: 2 }).map((_, rep) => (
              <span key={rep}>
                <span>SYSTEMS ENGINEERING</span>
                <span className="marquee-dot">◆</span>
                <span>PRODUCT DESIGN</span>
                <span className="marquee-dot">◆</span>
                <span>FEA ANALYSIS</span>
                <span className="marquee-dot">◆</span>
                <span>INTELLIGENT SYSTEMS</span>
                <span className="marquee-dot">◆</span>
                <span>MANUFACTURING TOOLS</span>
                <span className="marquee-dot">◆</span>
                <span>SUSTAINING ENGINEERING</span>
                <span className="marquee-dot">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════ INTRO ══════════ */}
      <section id="about" className="about-section section">
        <div className="container">
          <div className="about-grid">
            <div className="about-left">
              <Reveal type="left" className="section-label">
                WHO WE ARE
              </Reveal>
              <Reveal as="h2" type="left" className="section-title">
                Success is truly a blueprint of how we
                <br />
                <span className="grad-silver-text">approach</span>
                <br />
                every aspect of our business
              </Reveal>
              <Reveal type="left" className="about-body">
                <p>
                  We are engineers, industrial designers, and researchers who
                  know the art and science of product development. We develop
                  systems and products which are more powerful, scalable and
                  cost effective.
                </p>
                <p>
                  Our engineering expertise, domain knowledge and customer
                  focused attitude along with the use of cutting edge tools
                  has consistently enabled us to develop winning designs
                  quickly across various domains and industries.
                </p>
              </Reveal>
              <Reveal type="left" className="about-features">
                <div className="feat-item">
                  <div className="feat-icon">🏥</div>
                  <div>
                    <h4>Medical Equipment</h4>
                    <p>
                      Medical devices class I-III, imaging systems, and
                      diagnostic equipment.
                    </p>
                  </div>
                </div>
                <div className="feat-item">
                  <div className="feat-icon">🏭</div>
                  <div>
                    <h4>Industrial Equipment</h4>
                    <p>
                      Test &amp; measurement, semiconductor capital equipment,
                      and rugged systems.
                    </p>
                  </div>
                </div>
                <div className="feat-item">
                  <div className="feat-icon">🚗</div>
                  <div>
                    <h4>Automotive &amp; Intelligent Systems</h4>
                    <p>
                      Display systems, electro-mechanical enclosures, and
                      embedded systems.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal type="left" style={{ marginTop: "2rem" }}>
                <Link href="/about" className="btn btn-primary">
                  Learn More About Us
                  {ARROW}
                </Link>
              </Reveal>
            </div>
            <Reveal type="right" className="about-right">
              <div className="about-visual">
                <div className="av-ring av-ring-1" />
                <div className="av-ring av-ring-2" />
                <div className="av-ring av-ring-3" />
                <div className="av-core">
                  <div className="av-inner-ring" />
                  <div className="av-center">
                    <span className="av-num">10</span>
                    <span className="av-label">
                      YEARS OF
                      <br />
                      EXCELLENCE
                    </span>
                  </div>
                </div>
                <div className="av-orbit av-orbit-1">
                  <div className="av-satellite">
                    <span>🔩</span>
                  </div>
                </div>
                <div className="av-orbit av-orbit-2">
                  <div className="av-satellite">
                    <span>⚡</span>
                  </div>
                </div>
                <div className="av-orbit av-orbit-3">
                  <div className="av-satellite">
                    <span>🔬</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES ══════════ */}
      <section id="services" className="services-section section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">OUR CAPABILITIES</Reveal>
            <Reveal as="h2" className="section-title">
              What We <span className="grad-silver-text">Engineer</span>
            </Reveal>
            <Reveal as="p" className="section-desc">
              Achieve a competitive edge in product innovation, improved
              operational efficiencies and shortened time-to-markets through
              our High quality and Cost effective services.
            </Reveal>
          </div>
          <div className="services-grid">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="service-card reveal-card"
                style={{ textDecoration: "none" }}
              >
                <div className="sc-number">{s.number}</div>
                <div className="sc-icon">{SERVICE_ICONS[s.slug]}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="sc-tags">
                  {s.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="sc-hover-line" />
              </Link>
            ))}
          </div>
        </div>
      </section>



      {/* ══════════ PARALLAX CTA ══════════ */}
      <section className="parallax-cta-section">
        <div className="pcta-bg" />
        <div className="pcta-content">
          <p className="pcta-label">READY TO ENGINEER YOUR PRODUCT?</p>
          <h2 className="pcta-title">
            Start Your
            <br />
            <span className="grad-silver-text">Engineering</span> Journey
          </h2>
          <Link href="/contact" className="btn btn-primary">
            Get Free Consultation
            {ARROW}
          </Link>
        </div>
      </section>
    </div>
  );
}
