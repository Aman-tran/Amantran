import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { AMANTRAN, waUrl } from "../data/amantran";

export default function Navbar({ mode, onToggleMode }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div className="scroll-line" style={{ scaleX }} aria-hidden="true" />
      <header className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <div className="wrap nav-in">
          <a className="brand" href="#top">
            <motion.span whileHover={{ rotate: 12, scale: 1.06 }} className="brand-mark">
              आ
            </motion.span>
            <span className="brand-stack">
              <span className="brand-name">{AMANTRAN.brand}</span>
              <span className="brand-hi">{AMANTRAN.hindi}</span>
            </span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#occasions">Ceremonies</a>
            <a href="#showcase">Live Patrika</a>
            <a href="#builder">Quote Builder</a>
            <a href="#packages">Packages</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="nav-actions">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.06 }}
              className="mode-btn"
              onClick={onToggleMode}
              aria-label={mode === "light" ? "Switch to royal dark mode" : "Switch to ivory bright mode"}
              title={mode === "light" ? "Dark mode" : "Bright mode"}
            >
              {mode === "light" ? <Moon size={17} strokeWidth={1.8} /> : <Sun size={17} strokeWidth={1.8} />}
            </motion.button>
            <motion.a
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              className="btn btn-gold btn-sm"
              href={waUrl(AMANTRAN.whatsappIntro)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="cta-full">Enquire on WhatsApp</span>
              <span className="cta-short">WhatsApp</span>
            </motion.a>
          </div>
        </div>
      </header>
    </>
  );
}
