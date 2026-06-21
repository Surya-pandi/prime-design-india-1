"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/useScrollReveal";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import type { ServiceDetailData } from "@/lib/serviceDetails";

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

export default function ServiceDetailTemplate({
  data,
}: {
  data: ServiceDetailData;
}) {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <PageHero
        breadcrumb={data.breadcrumbLabel}
        title={data.heroTitle.join(" ")}
        subtitle={data.heroSub}
      />

      {/* OVERVIEW */}
      <section className="service-detail-section section">
        <div className="container">
          <div className="service-detail-grid">
            <div className="sdg-content">
              <Reveal type="left" className="section-label">
                {data.overviewLabel}
              </Reveal>
              <Reveal as="h2" type="left">
                {data.overviewTitle}
              </Reveal>
              <Reveal type="left">
                {data.overviewParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <ul className="sdg-list">
                  {data.overviewList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal type="left" style={{ marginTop: "2rem" }}>
                <Link href="/contact" className="btn btn-primary">
                  {data.ctaLabel}
                  {ARROW}
                </Link>
              </Reveal>
            </div>
            <Reveal type="right" className="sdg-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.sliderImages[0]} alt={data.overviewTitle} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* TOOLS / CAPABILITIES */}
      <section className="tools-section section">
        <div className="container">
          <div className="section-header">
            <Reveal className="section-label">{data.toolsLabel}</Reveal>
            <Reveal as="h2" className="section-title">
              {data.toolsTitleParts[0]}
              <span className="grad-silver-text">{data.toolsTitleParts[1]}</span>
            </Reveal>
          </div>
          <div className="tools-grid">
            {data.tools.map((t) => (
              <Reveal key={t.label} type="card" className="tool-item">
                <div className="tool-icon">{t.icon}</div>
                {t.label}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY (optional) */}
      {data.whySection && (
        <section className="why-section section">
          <div className="container">
            <div className="section-header">
              <Reveal className="section-label">
                {data.whySection.label}
              </Reveal>
              <Reveal as="h2" className="section-title">
                {data.whySection.titleParts[0]}
                <span className="grad-silver-text">
                  {data.whySection.titleParts[1]}
                </span>
              </Reveal>
            </div>
            <div className="why-cards">
              {data.whySection.cards.map((c) => (
                <Reveal key={c.title} type="card" className="why-card">
                  <div className="wc-icon">{c.icon}</div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
