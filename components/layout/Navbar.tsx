"use client";

import { useEffect, useState } from "react";
import { PixelClose, PixelMenu, PixelMoon, PixelSun } from "@/components/ui/PixelIcons";
import { useTheme } from "@/lib/theme";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["home", ...navLinks.map((link) => link.href.slice(1))];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  // Highlight the section currently under the navbar. At the very bottom of
  // the page, the last section wins even if it's too short to reach the top.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 10);

      const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter((el) => el !== null);
      if (!sections.length) return;

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      // A line a little below the fixed navbar.
      const probe = 120;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= probe) current = section.id;
      });
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Mobile menu: close on Escape and lock background scroll while open.
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const isActive = (link: (typeof navLinks)[number]) => activeSection === link.href.slice(1);
  const themeLabel = isDarkMode ? "Switch to light mode" : "Switch to dark mode";

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`} aria-label="Main">
      <div className="nav-container">
        <div className="logo">
          <a href="#home" onClick={closeMobileMenu}>
            <span>Meetraj</span>
          </a>
        </div>

        {/* Desktop Navigation - Center */}
        <div className="nav-links-center desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`navbar-links ${isActive(link) ? "active" : ""}`}
              aria-current={isActive(link) ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Side Controls */}
        <div className="nav-right desktop-nav">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {isDarkMode ? <PixelSun /> : <PixelMoon />}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="mobile-controls">
          <button
            type="button"
            className="theme-toggle-btn mobile-theme-btn"
            onClick={toggleTheme}
            aria-label={themeLabel}
          >
            {isDarkMode ? <PixelSun /> : <PixelMoon />}
          </button>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {isMobileMenuOpen ? <PixelClose /> : <PixelMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-backdrop" onClick={closeMobileMenu} aria-hidden="true" />
      )}
      <div
        id="mobile-nav"
        className={`mobile-nav-overlay ${isMobileMenuOpen ? "open" : ""}`}
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
      >
        <div className="mobile-nav-content">
          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`mobile-navbar-link ${isActive(link) ? "active" : ""}`}
                aria-current={isActive(link) ? "page" : undefined}
                onClick={closeMobileMenu}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
