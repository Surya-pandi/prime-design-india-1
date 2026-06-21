"use client";

import { useState } from "react";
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

const SPINNER = (
  <svg
    style={{ width: 20, height: 20, animation: "spin .8s linear infinite" }}
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray="32"
      strokeDashoffset="12"
    />
  </svg>
);

type FormState = "idle" | "sending" | "sent";

export default function ContactPage() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [status, setStatus] = useState<FormState>("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");

    // Simulated submission — no backend is wired up. Replace with a real
    // API route or form service (e.g. Formspree, Resend) when ready.
    setTimeout(() => {
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 3500);
    }, 1400);
  };

  return (
    <div ref={ref}>
      <PageHero
        breadcrumb="Contact Us"
        title="Get in Touch"
        subtitle="Offices in USA, Germany, and India — ready to discuss your engineering requirements."
      />

      <section className="offices-section section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">OUR LOCATIONS</Reveal>
            <Reveal as="h2" className="section-title">
              Global <span className="grad-silver-text">Offices</span>
            </Reveal>
            <Reveal as="p" className="section-desc">
              Three strategic locations enabling us to serve clients
              worldwide with time zone advantage for accelerated engineering
              delivery.
            </Reveal>
          </div>

          <div className="offices-grid">
            <Reveal type="card" className="office-card">
              <div className="office-flag">🇺🇸</div>
              <h3>USA Headquarters</h3>
              <div className="office-detail">
                <span className="office-detail-icon">🏢</span>
                <span>
                  Prime Design Engineering LLC
                  <br />
                  Portland, Oregon, USA
                </span>
              </div>
              <div className="office-detail">
                <span className="office-detail-icon">📞</span>
                <a href="tel:+14089404493">+1 408 940 4493</a>
              </div>
              <div className="office-detail">
                <span className="office-detail-icon">✉️</span>
                <a href="mailto:info@primedesignindia.com">
                  info@primedesignindia.com
                </a>
              </div>
            </Reveal>

            <Reveal type="card" className="office-card">
              <div className="office-flag">🇩🇪</div>
              <h3>Germany Office</h3>
              <div className="office-detail">
                <span className="office-detail-icon">🏢</span>
                <span>
                  Talblick Strasse 42
                  <br />
                  Bad Herrenalb - 76332
                  <br />
                  Germany
                </span>
              </div>
              <div className="office-detail">
                <span className="office-detail-icon">✉️</span>
                <a href="mailto:info@primedesignindia.com">
                  info@primedesignindia.com
                </a>
              </div>
            </Reveal>

            <Reveal type="card" className="office-card">
              <div className="office-flag">🇮🇳</div>
              <h3>India Design Center (ODC)</h3>
              <div className="office-detail">
                <span className="office-detail-icon">🏢</span>
                <span>
                  Prime Design India Engineering Enterprises
                  <br />
                  First Floor, 40 &amp; 41 SM Gardens
                  <br />
                  Kunnathurampalayam, Annur
                  <br />
                  Coimbatore Dist - 641653
                  <br />
                  Tamilnadu, INDIA
                </span>
              </div>
              <div className="office-detail">
                <span className="office-detail-icon">📞</span>
                <a href="tel:+919597066072">+91 9597066072</a>
              </div>
              <div className="office-detail">
                <span className="office-detail-icon">✉️</span>
                <a href="mailto:info@primedesignindia.com">
                  info@primedesignindia.com
                </a>
              </div>
            </Reveal>
          </div>

          <div className="contact-form-section">
            <div className="section-header">
              <Reveal className="section-label">SEND US A MESSAGE</Reveal>
              <Reveal as="h2" className="section-title">
                Start a <span className="grad-silver-text">Conversation</span>
              </Reveal>
              <Reveal as="p" className="section-desc">
                Tell us about your project requirements. Our engineering team
                will respond within 24 hours.
              </Reveal>
            </div>

            <Reveal className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cf-name">Full Name</label>
                    <input
                      type="text"
                      id="cf-name"
                      name="name"
                      placeholder="John Smith"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-company">Company</label>
                    <input
                      type="text"
                      id="cf-company"
                      name="company"
                      placeholder="Your Company Ltd."
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cf-email">Email Address</label>
                    <input
                      type="email"
                      id="cf-email"
                      name="email"
                      placeholder="john@company.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-phone">Phone Number</label>
                    <input
                      type="tel"
                      id="cf-phone"
                      name="phone"
                      placeholder="+1 XXX XXX XXXX"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="cf-service">Service Required</label>
                  <select id="cf-service" name="service" defaultValue="">
                    <option value="">Select a service...</option>
                    <option>Systems Engineering &amp; Integration</option>
                    <option>Product Design &amp; Development</option>
                    <option>Intelligent Systems &amp; Software</option>
                    <option>Manufacturing Systems &amp; Tools</option>
                    <option>FEA Analysis &amp; Simulation</option>
                    <option>Sustaining Engineering</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="cf-message">Project Details</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={6}
                    placeholder="Describe your project requirements, industry, timeline, and any specific engineering challenges..."
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={status !== "idle"}
                  style={
                    status === "sent"
                      ? {
                          background:
                            "linear-gradient(135deg, #22c55e, #16a34a)",
                          color: "white",
                        }
                      : undefined
                  }
                >
                  {status === "idle" && (
                    <>
                      Send Enquiry
                      {ARROW}
                    </>
                  )}
                  {status === "sending" && (
                    <>
                      {SPINNER} Sending...
                    </>
                  )}
                  {status === "sent" && "✓ Message Sent! We'll be in touch soon."}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
