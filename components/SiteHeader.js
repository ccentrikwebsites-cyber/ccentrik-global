"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/about-us", "About"],
  ["/our-services", "Solutions"],
  ["/industries-we-serve", "Industries"],
  ["/why-ccentrik", "Why Ccentrik"],
  ["/careers", "Careers"],
  ["/contact-us", "Contact"],
];

const megaData = {
  "/careers": {
    title: "Find your next opportunity",
    columns: [
      [["Explore opportunities", "/careers#opportunities"]],
      [["Careers at Ccentrik", "/careers"]],
    ],
  },
  "/about-us": {
    title: "About Ccentrik Global",
    columns: [
      [
        ["Who We Are", "/about-us"],
        ["Our Mission", "/about-us#our-mission"],
        ["Our Vision", "/about-us#our-vision"],
      ],
      [
        ["People-first Approach", "/why-ccentrik"],
        ["Global Outlook", "/about-us"],
      ],
    ],
  },
  "/our-services": {
    title: "Talent Solutions",
    columns: [
      [
        ["Corporation-to-Corporation", "/our-services#corporation-to-corporation"],
        ["Contract-to-Hire", "/our-services#contract-to-hire"],
        ["Contractual Staffing", "/our-services#contractual-staffing"],
      ],
      [
        ["Permanent Recruitment", "/our-services#permanent-recruitment"],
        ["Executive Search", "/our-services#executive-search"],
        ["Staff Augmentation", "/our-services#staff-augmentation"],
      ],
    ],
  },
  "/industries-we-serve": {
    title: "Industries",
    columns: [
      [
        ["Retail & Consumer", "/industries-we-serve#retail-and-consumer"],
        ["Technology & Digital", "/industries-we-serve#technology-and-digital"],
        ["Banking & Financial Services", "/industries-we-serve#banking-and-financial-services"],
      ],
      [
        ["Manufacturing & Operations", "/industries-we-serve#manufacturing-and-operations"],
        ["Professional Services", "/industries-we-serve#professional-services"],
        ["Executive Leadership", "/industries-we-serve#corporate-and-executive-leadership"],
      ],
    ],
  },
  "/why-ccentrik": {
    title: "Why Ccentrik",
    columns: [
      [
        ["Precision", "/why-ccentrik#precision"],
        ["Flexibility", "/why-ccentrik#flexibility"],
      ],
      [
        ["Responsiveness", "/why-ccentrik#responsiveness"],
        ["Partnership", "/why-ccentrik#partnership"],
      ],
    ],
  },
  "/contact-us": {
    title: "Contact",
    columns: [
      [
        ["Discuss Hiring Needs", "/contact-us"],
        ["reachus@ccentrik.com", "mailto:reachus@ccentrik.com"],
      ],
      [["G18, G-Block, Sector 63, Noida", "/contact-us"]],
    ],
  },
};

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const hoverTimer = useRef(null);
  const closeTimer = useRef(null);
  const pathname = usePathname();

  const clearHoverTimer = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const clearCloseTimer = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const queueMega = (href) => {
    clearCloseTimer();
    clearHoverTimer();
    if (activeMega && activeMega !== href) setActiveMega(null);
    hoverTimer.current = window.setTimeout(() => setActiveMega(href), 180);
  };
  const queueClose = () => {
    clearHoverTimer();
    closeTimer.current = window.setTimeout(() => setActiveMega(null), 120);
  };

  useEffect(() => {
    setOpen(false);
    setActiveMega(null);
    clearHoverTimer();
    clearCloseTimer();
  }, [pathname]);
  useEffect(
    () => () => {
      clearHoverTimer();
      clearCloseTimer();
    },
    [],
  );

  const mega = activeMega ? megaData[activeMega] : null;

  return (
    <header
      className="site-header"
      onMouseEnter={clearCloseTimer}
      onMouseLeave={queueClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          clearHoverTimer();
          clearCloseTimer();
          setActiveMega(null);
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          clearHoverTimer();
          clearCloseTimer();
          setActiveMega(null);
          setOpen(false);
        }
      }}
    >
      <Link className="logo" href="/" aria-label="Ccentrik Global home">
        <img
          className="brand-logo brand-logo-new"
          src="/assets/ccentrik-logo-circular.png"
          alt="Ccentrik"
        />
      </Link>
      <div
        className="header-signature"
        aria-label="Ccentrik Global workforce expertise"
      >
        <strong>GLOBAL</strong>
        <span>Workforce partner</span>
      </div>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            aria-expanded={activeMega === href}
            aria-controls={activeMega === href ? "desktop-mega-menu" : undefined}
            onClick={() => { clearHoverTimer(); setActiveMega(null); }}
            onMouseEnter={() => queueMega(href)}
            onFocus={() => {
              clearHoverTimer();
              setActiveMega(href);
            }}
            className={pathname === href || activeMega === href ? "active" : ""}
          >
            {label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/contact-us">
        Discuss hiring <span aria-hidden="true">&#8594;</span>
      </Link>
      <button
        className="menu-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={open ? "mobile-navigation" : undefined}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>
      {open && (
        <div className="mobile-menu" id="mobile-navigation">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === href ? "page" : undefined}>
              {label}
              <span>↗</span>
            </Link>
          ))}
        </div>
      )}
      {mega && (
        <div
          className="mega-menu"
          id="desktop-mega-menu"
          key={activeMega}
          onClick={() => setActiveMega(null)}
          onMouseEnter={() => {
            clearHoverTimer();
            clearCloseTimer();
          }}
        >
          <div className="mega-content">
            <h2>{mega.title}</h2>
            {mega.columns.map((column, index) => (
              <div className="mega-column" key={index}>
                {column.map(([label, href], itemIndex) => (
                  <Link
                    className={itemIndex === 0 ? "featured-link" : ""}
                    href={href}
                    key={`${href}-${label}`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="mega-features">
            <Link href="/our-services" className="mega-feature">
              <img src="/assets/generated/nav-solutions.webp" alt="A talent adviser leading a skills workshop" />
              <span>Workforce solutions</span>
              <strong>The right talent for what comes next.</strong>
              <b>Explore</b>
            </Link>
            <Link href="/contact-us" className="mega-feature">
              <img
                src="/assets/generated/nav-contact.webp"
                alt="A recruitment consultant ready for a client conversation"
              />
              <span>Start a conversation</span>
              <strong>Build your next team with confidence.</strong>
              <b>Contact us</b>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
