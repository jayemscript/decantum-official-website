"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { href: "#world", label: "The world" },
  { href: "#protagonists", label: "Five lives" },
  { href: "#coming", label: "Coming soon" },
];

function Mark() {
  return (
    <a className="brand" href="#top" aria-label="Decantum home">
      <Image className="brand-emblem" src="/images/Decantum Biotech Iris Emblem.png" alt="" width={48} height={48} sizes="48px" />
      <span>DECANTUM</span>
    </a>
  );
}

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.body.classList.add("motion-ready");
    const revealTargets = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    revealTargets.forEach((target) => observer.observe(target));

    let frame = 0;
    const parallax = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!reduceMotion.matches) {
          const scale = window.innerWidth <= 760 ? 0.075 : 0.16;
          const limit = window.innerWidth <= 760 ? 54 : 110;
          document.documentElement.style.setProperty("--hero-shift", `${Math.min(window.scrollY * scale, limit)}px`);
        }
      });
    };
    window.addEventListener("scroll", parallax, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("scroll", parallax);
      if (frame) window.cancelAnimationFrame(frame);
      observer.disconnect();
      document.body.classList.remove("motion-ready");
      document.documentElement.style.removeProperty("--hero-shift");
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={`nav${scrolled ? " nav-scrolled" : ""}`}>
      <Mark />
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        <span>{menuOpen ? "CLOSE" : "MENU"}</span>
        <i aria-hidden="true" />
      </button>
      <nav id="primary-navigation" className={menuOpen ? "menu-open" : ""} aria-label="Main navigation">
        {links.map((link) => <a key={link.href} className={link.href === "#coming" ? "nav-soon" : ""} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}{link.href === "#coming" && <span aria-hidden="true">↗</span>}</a>)}
      </nav>
    </header>
  );
}
