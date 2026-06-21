"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface PageHeroProps {
  breadcrumb: string;
  title: string;
  subtitle: string;
}

const SLIDER_IMAGES = [
  "/images/slider/slider-1.jpg",
  "/images/slider/slider-2.jpg",
  "/images/slider/slider-3.jpg",
  "/images/slider/slider-4.jpg",
];

export default function PageHero({ breadcrumb, title, subtitle }: PageHeroProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((i) => (i + 1) % SLIDER_IMAGES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="page-hero">
      <div className="page-slider-img">
        {SLIDER_IMAGES.map((src, i) => (
          <div key={src} className={`psi-item ${i === active ? "active" : ""}`}>
            <Image src={src} alt="" fill priority={i === 0} sizes="100vw" />
          </div>
        ))}
      </div>
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        <div className="page-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{breadcrumb}</span>
        </div>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-sub">{subtitle}</p>
      </div>
    </section>
  );
}
