"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";
import Reveal from "@/components/Reveal";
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

const SECTORS = [
  { icon: "🏥", title: "Medical Equipment" },
  { icon: "🏭", title: "Industrial Equipment" },
  { icon: "🚗", title: "Automotive" },
  { icon: "💻", title: "Intelligent Systems" },
];

const CLIENTS = [
  {
    logo: "COHERENT INC.",
    name: "Coherent Inc., Wilsonville Oregon USA",
    desc: "Global leader in laser and photonics technology. We provided advanced engineering and systems integration services for their high-precision industrial laser systems.",
  },
  {
    logo: "GE INTERLOGIX",
    name: "General Electric Interlogix Inc.",
    desc: "Provider of security and life safety solutions based in Tualatin, Oregon. Our team delivered electro-mechanical design and product engineering for their industrial product lines.",
  },
  {
    logo: "INFOCUS",
    name: "InFocus Systems",
    desc: "Leading manufacturer of projectors and display solutions in Wilsonville, Oregon. We contributed to product design and development of display systems and embedded electronics.",
  },
  {
    logo: "PLANAR SYSTEMS",
    name: "Planar Systems Inc.",
    desc: "Specialist in display technology including AMLCD, EL, and rugged display systems, Beaverton, Oregon. Our expertise in display engineering was instrumental in their product lines.",
  },
  {
    logo: "ESTERLINE",
    name: "Esterline Display Systems",
    desc: "Manufacturer of advanced display systems for aerospace and defense, Seattle, Washington. We provided rugged display engineering and systems integration expertise.",
  },
  {
    logo: "MOTOCZYSZ",
    name: "MotoCzysz",
    desc: "Innovative electric motorcycle manufacturer in Milwaukee, Oregon. We contributed mechanical and electromechanical design services for their high-performance electric racing platform.",
  },
  {
    logo: "ALARIS MEDICAL",
    name: "Alaris Medical Systems",
    desc: "Medical device leader in infusion therapy, San Diego, California. Our medical device engineering expertise (Class I-III) supported their product design and development efforts.",
  },
  {
    logo: "MEDTRONIC",
    name: "Medtronic (now Physio Control)",
    desc: "Global leader in medical technology, Redmond, Washington. We provided engineering services for their Physio Control division specializing in emergency cardiac devices and AED systems.",
  },
  {
    logo: "AFE GmbH",
    name: "AFE GmbH",
    desc: "Engineering company based in Stuttgart, Germany. We delivered precision mechanical and electromechanical design services supporting their high-tech product lines.",
  },
  {
    logo: "INFOTIX",
    name: "Infotix Systems Inc.",
    desc: "Technology solutions provider based in Vancouver, Washington USA. We provided embedded systems and product engineering support for their innovative system platforms.",
  },
  {
    logo: "INTERPLAY",
    name: "InterPlay Design",
    desc: "Portland, Oregon based design firm. Our engineering team partnered to deliver product design and development services across their diverse industrial portfolio.",
  },
  {
    logo: "LIGHTWARE",
    name: "Lightware LCD Projectors",
    desc: "Portland-based LCD projector manufacturer. We contributed display systems engineering and electro-mechanical enclosure design services.",
  },
  {
    logo: "MICROCONNECT",
    name: "MicroConnect Inc.",
    desc: "Portland, Oregon technology company. Our engineers provided product design and embedded hardware development support for their connectivity solutions.",
  },
  {
    logo: "MODO TECH",
    name: "Modo Technology",
    desc: "Beaverton, Oregon technology innovator. We partnered to deliver mechanical and intelligent systems engineering across their product development initiatives.",
  },
  {
    logo: "MOTILE",
    name: "Motile Corporation",
    desc: "Portland, Oregon based company. Our team contributed engineering design and development services supporting their product line growth.",
  },
  {
    logo: "PLANAR ADVANCE",
    name: "Planar Advance Inc.",
    desc: "Beaverton, Oregon display technology company. We provided advanced engineering support for next-generation display system development.",
  },
  {
    logo: "QUAL-NAV",
    name: "Qual-Nav",
    desc: "Fife, Washington based navigation systems company. Our engineering team delivered precision mechanical and systems design services.",
  },
  {
    logo: "SILICON MAGIC",
    name: "Silicon Magic Inc.",
    desc: "Beaverton, Oregon semiconductor company. We provided engineering support for their electronics and embedded systems product lines.",
  },
  {
    logo: "ZIBA DESIGN",
    name: "Ziba Design",
    desc: "Renowned Portland, Oregon industrial design firm. We partnered to provide mechanical and systems engineering depth to complement their world-class design capabilities.",
  },
];

export default function CustomersPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <PageHero
        breadcrumb="Customers"
        title="Our Customers"
        subtitle="Customer satisfaction is a key driver for our business. We believe that delivering what our customers want is the best way to grow our company."
      />

      {/* INTRO */}
      <section className="customers-intro section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">INDUSTRIES WE SERVE</Reveal>
            <Reveal as="h2" className="section-title">
              Sectors We <span className="grad-silver-text">Empower</span>
            </Reveal>
            <Reveal as="p" className="section-desc">
              Our customers success is our priority and we aim to provide the
              best services to them. We are committed to achieving excellence
              in everything that we do, and very particularly in{" "}
              &ldquo;Reliability and High quality of services&rdquo; to our
              customers.
            </Reveal>
          </div>
          <div className="customer-sectors">
            {SECTORS.map((s) => (
              <Reveal key={s.title} type="card" className="cs-item">
                <div className="cs-icon">{s.icon}</div>
                <h4>{s.title}</h4>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT LIST */}
      <section className="clients-section section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">OUR CLIENTS</Reveal>
            <Reveal as="h2" className="section-title">
              Companies We&apos;ve{" "}
              <span className="grad-silver-text">Partnered With</span>
            </Reveal>
            <Reveal as="p" className="section-desc">
              From Silicon Valley startups to Fortune 500 companies — Prime
              Design India has delivered winning engineering solutions across
              the board.
            </Reveal>
          </div>
          <div className="clients-grid">
            {CLIENTS.map((c) => (
              <Reveal key={c.name} type="card" className="client-card">
                <div className="client-logo">{c.logo}</div>
                <div className="client-name">{c.name}</div>
                <div className="client-desc">{c.desc}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="parallax-cta-section">
        <div className="pcta-bg" />
        <div className="pcta-content">
          <p className="pcta-label">JOIN OUR GROWING CLIENT LIST</p>
          <h2 className="pcta-title">
            Partner With
            <br />
            <span className="grad-silver-text">Prime Design</span>
          </h2>
          <Link href="/contact" className="btn btn-primary">
            Start a Conversation
            {ARROW}
          </Link>
        </div>
      </section>
    </div>
  );
}
