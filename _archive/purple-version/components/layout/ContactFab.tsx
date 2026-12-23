"use client";

import { PixelHand } from "@/components/ui/PixelIcons";
import { useEffect, useState } from "react";

// Floating "Say hi" button for phones (hidden on wider screens by CSS).
// Appears once you've scrolled past the hero, and hides again when the
// Contact section itself is on screen.
const ContactFab = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      const contact = document.getElementById("contact");
      const contactInView =
        contact !== null && contact.getBoundingClientRect().top < window.innerHeight * 0.85;
      setVisible(pastHero && !contactInView);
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

  return (
    <a
      href="#contact"
      className={`contact-fab ${visible ? "visible" : ""}`.trim()}
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
    >
      Say hi <PixelHand />
    </a>
  );
};

export default ContactFab;
