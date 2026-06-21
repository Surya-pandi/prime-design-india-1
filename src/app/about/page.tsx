"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";
import Reveal from "@/components/Reveal";
import AnimatedStat from "@/components/AnimatedStat";
import PageHero from "@/components/PageHero";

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

const VALUES = [
  {
    icon: "🎯",
    title: "Customer Focus",
    desc: "Every decision is driven by enabling our customers' competitiveness. We align our expertise to your business objectives.",
  },
  {
    icon: "💡",
    title: "Innovation",
    desc: "Using cutting-edge tools and methodologies, we consistently develop winning designs that push the boundaries of what's possible.",
  },
  {
    icon: "⚡",
    title: "Quality First",
    desc: "High quality engineering services with zero compromise on standards. Every deliverable is validated against rigorous criteria.",
  },
  {
    icon: "💰",
    title: "Cost Effectiveness",
    desc: "Delivering premium engineering outcomes at competitive cost through our offshore engineering centers and efficient processes.",
  },
  {
    icon: "🌍",
    title: "Global Reach",
    desc: "Offices in USA, Germany and India enabling us to serve global clients while leveraging time zone advantages for faster delivery.",
  },
  {
    icon: "🤝",
    title: "Partnership",
    desc: "We work as an extension of your engineering team — not just a vendor, but a true technology partner invested in your success.",
  },
];

export default function AboutPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <PageHero
        breadcrumb="About Us"
        title="About Prime Design India"
        subtitle="A leading product engineering company delivering high quality and cost effective engineering services for over 10 years."
      />

      {/* ABOUT MAIN */}
      <section className="about-page-section section">
        <div className="container">
          <div className="about-page-grid">
            <div className="about-page-content">
              <Reveal type="left" className="section-label">
                OUR STORY
              </Reveal>
              <Reveal as="h2" type="left" className="section-title">
                Welcome to Prime Design India Enterprises
              </Reveal>
              <Reveal type="left">
                <p>
                  Prime Design India has been a leading product engineering
                  company for over 10 years. Our focus parameters are to
                  provide <strong>&ldquo;High quality and Cost effective&rdquo;</strong>{" "}
                  product engineering services to our customers. We develop
                  systems and products which are more powerful, scalable and
                  cost effective.
                </p>
                <p>
                  Our engineering expertise, domain knowledge and customer
                  focused attitude along with the use of cutting edge tools
                  has consistently enabled us to develop winning design
                  quickly across various domains and industries.
                </p>
                <p>
                  We are engineers, designers, Industrial designers, and
                  researchers who know the art and science of product
                  development in the field of:
                </p>
                <ul className="domain-list">
                  <li>Medical devices class I-III</li>
                  <li>Test &amp; measurements, Semiconductor capital equipments</li>
                  <li>Display systems, AMLCD, EL, AMOLED, Rugged displays</li>
                  <li>
                    Electro-Mechanical enclosure of all kinds including EMI
                    and RFI considerations
                  </li>
                  <li>Automotive systems and components</li>
                  <li>Intelligent embedded systems and software</li>
                </ul>
                <h3>Our Mission</h3>
                <p>
                  To be the premier Product Engineering services provider
                  focused on enabling our customers&apos; competitiveness
                  through the use of cutting edge tools, deep domain
                  expertise, and a customer-focused approach that delivers
                  winning designs consistently across industries.
                </p>
                <h3>Our Approach</h3>
                <p>
                  Prime design is widely recognized in high tech industries
                  as a value adding engineering services provider. We provide
                  high quality and cost effective product engineering
                  services using offshore engineering centers. Leverage time
                  zone advantages to shrink your engineering cycle time
                  through an offshore engineering center.
                </p>
              </Reveal>
            </div>

            <Reveal type="right">
              <div className="about-stats-panel">
                <div className="asp-item">
                  <span className="asp-num">
                    <AnimatedStat target={10} suffix="+" />
                  </span>
                  <span className="asp-label">Years in Business</span>
                </div>
                <div className="asp-item">
                  <span className="asp-num">
                    <AnimatedStat target={6} />
                  </span>
                  <span className="asp-label">Core Engineering Services</span>
                </div>
                <div className="asp-item">
                  <span className="asp-num">
                    <AnimatedStat target={3} />
                  </span>
                  <span className="asp-label">Global Office Locations</span>
                </div>
                <div className="asp-item">
                  <span className="asp-num">
                    <AnimatedStat target={8} suffix="+" />
                  </span>
                  <span className="asp-label">Major Clients Served</span>
                </div>
                <div style={{ marginTop: "2rem", textAlign: "center" }}>
                  <Link href="/contact" className="btn btn-primary btn-full">
                    Work With Us
                    {ARROW}
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">WHAT DRIVES US</Reveal>
            <Reveal as="h2" className="section-title">
              Our Core <span className="grad-silver-text">Values</span>
            </Reveal>
          </div>
          <div className="values-grid">
            {VALUES.map((v) => (
              <Reveal key={v.title} type="card" className="value-card">
                <div className="vc-icon">{v.icon}</div>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="parallax-cta-section">
        <div className="pcta-bg" />
        <div className="pcta-content">
          <p className="pcta-label">READY TO PARTNER WITH US?</p>
          <h2 className="pcta-title">
            Let&apos;s Build
            <br />
            <span className="grad-silver-text">Together</span>
          </h2>
          <Link href="/contact" className="btn btn-primary">
            Contact Our Team
            {ARROW}
          </Link>
        </div>
      </section>
    </div>
  );
}
