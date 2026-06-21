"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/lib/services";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href;
  const isServiceActive = pathname.startsWith("/services");

  return (
    <nav id="navbar" className={scrolled ? "scrolled" : ""}>
      <div className="nav-topbar">
        <div className="container ntb-inner">
          <div className="ntb-contacts">
            <a href="tel:+14089404493" className="ntb-item">
              <span>📞</span> +1 408 940 4493 (USA)
            </a>
            <a href="tel:+919597066072" className="ntb-item">
              <span>📞</span> +91 9597066072 (India)
            </a>
            <a href="mailto:info@primedesignindia.com" className="ntb-item">
              <span>✉</span> info@primedesignindia.com
            </a>
          </div>
        </div>
      </div>

      <div className="nav-main">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            {!logoError ? (
              <Image
                src="/images/logo.png"
                alt="Prime Design India"
                width={160}
                height={44}
                className="nav-logo-img"
                onError={() => setLogoError(true)}
                priority
              />
            ) : (
              <div className="logo-text-fallback" style={{ display: "flex" }}>
                <span className="logo-prime">PRIME</span>
                <span className="logo-design">DESIGN INDIA</span>
              </div>
            )}
          </Link>

          {/* Keying by pathname remounts the menu (resetting open/dropdown
              state) on every navigation, instead of imperatively resetting
              state in an effect or during render. */}
          <NavMenu
            key={pathname}
            isActive={isActive}
            isServiceActive={isServiceActive}
          />
        </div>
      </div>
    </nav>
  );
}

function NavMenu({
  isActive,
  isServiceActive,
}: {
  isActive: (href: string) => boolean;
  isServiceActive: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <>
      <button
        className="nav-toggle"
        aria-label="Toggle menu"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <span
          style={
            mobileOpen
              ? { transform: "rotate(45deg) translate(5px,5px)" }
              : undefined
          }
        />
        <span style={mobileOpen ? { opacity: 0, transform: "scaleX(0)" } : undefined} />
        <span
          style={
            mobileOpen
              ? { transform: "rotate(-45deg) translate(5px,-5px)" }
              : undefined
          }
        />
      </button>

      <ul className={`nav-links ${mobileOpen ? "open" : ""}`}>
        <li>
          <Link href="/" className={`nav-link ${isActive("/") ? "nav-active" : ""}`}>
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className={`nav-link ${isActive("/about") ? "nav-active" : ""}`}
          >
            About Us
          </Link>
        </li>
        <li
          className="nav-dropdown"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <a
            href="#"
            className={`nav-link nav-link--dropdown ${
              isServiceActive ? "nav-active" : ""
            } ${dropdownOpen ? "active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              setDropdownOpen((v) => !v);
            }}
          >
            Services
            <svg className="dropdown-arrow" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
          <ul className={`dropdown-menu ${dropdownOpen ? "open" : ""}`}>
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className={isActive(`/services/${s.slug}`) ? "nav-active" : ""}
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </li>
        <li>
          <Link
            href="/customers"
            className={`nav-link ${isActive("/customers") ? "nav-active" : ""}`}
          >
            Customers
          </Link>
        </li>
        <li>
          <Link
            href="/contact"
            className={`nav-link nav-cta ${isActive("/contact") ? "nav-active" : ""}`}
          >
            Contact Us
          </Link>
        </li>
      </ul>
    </>
  );
}
