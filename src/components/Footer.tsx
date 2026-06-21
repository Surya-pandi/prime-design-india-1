"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { services } from "@/lib/services";

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            {!logoError ? (
              <Image
                src="/images/logo-grey.png"
                alt="Prime Design India"
                width={160}
                height={50}
                className="footer-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="footer-logo-text">
                <span className="logo-prime">PRIME</span>
                <span className="logo-design">DESIGN INDIA</span>
              </div>
            )}
            <p className="footer-tagline">
              High Quality &amp; Cost Effective Product Engineering Services.
            </p>
          </div>

          <div className="footer-links">
            <div className="fl-col">
              <h5>Company</h5>
              <Link href="/about">About Us</Link>
              <Link href="/customers">Customers</Link>
              <Link href="/contact">Contact Us</Link>
            </div>
            <div className="fl-col">
              <h5>Services</h5>
              {services.slice(0, 4).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.shortTitle}
                </Link>
              ))}
            </div>
            <div className="fl-col">
              <h5>More</h5>
              {services.slice(4).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.shortTitle}
                </Link>
              ))}
            </div>
            <div className="fl-col">
              <h5>Contact</h5>
              <p>info@primedesignindia.com</p>
              <p>+1 408 940 4493 (USA)</p>
              <p>+91 9597066072 (India)</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Prime Design India. All rights reserved.</span>
          <span>
            <Link href="/contact">Get in touch</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
