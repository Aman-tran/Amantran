import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { AMANTRAN, waUrl } from "../data/amantran";
import { Lotus, Orn } from "./Icons";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero({ activeTheme, onThemeChange }) {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src={`${import.meta.env.BASE_URL}assets/hero.jpg`}
          alt="Amantran traditional Indian wedding patrika invitations with brass kalash, diyas and marigolds"
        />
      </div>
      <div className="wrap">
        <div className="hero-inner">
          <motion.p className="shloka" {...fadeUp(0.05)}>
            {AMANTRAN.shloka}
          </motion.p>
          <motion.div {...fadeUp(0.14)}>
            <Lotus className="hero-lotus" />
          </motion.div>
          <motion.h1 {...fadeUp(0.22)}>
            <span className="brand-hero">{AMANTRAN.brand}</span>
            <span className="hindi-hero">{AMANTRAN.hindi}</span>
          </motion.h1>
          <motion.div {...fadeUp(0.3)}>
            <Orn />
          </motion.div>
          <motion.p className="hero-sub" {...fadeUp(0.36)}>
            {AMANTRAN.tagline}. Sacred digital <em>patrikas</em> with scroll-driven
            palace stories, joyful wedding games, live maps, and a shower of blessings.
          </motion.p>
          <motion.div className="hero-cta" {...fadeUp(0.44)}>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="btn btn-gold"
              href={waUrl(AMANTRAN.whatsappIntro)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              Craft Your Patrika
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="btn btn-ghost"
              href="#showcase"
            >
              View Live Wedding Invite &darr;
            </motion.a>
          </motion.div>
          <motion.div
            className="swatch-row"
            role="group"
            aria-label="Preview heritage color palettes"
            {...fadeUp(0.52)}
          >
            <span className="swatch-label">Palette</span>
            {AMANTRAN.themes.map((t) => (
              <motion.button
                key={t.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                className={`swatch ${activeTheme === t.id ? "active" : ""}`}
                onClick={() => onThemeChange(t)}
              >
                <i style={{ background: t.swatch }} />
                {t.label}
              </motion.button>
            ))}
          </motion.div>
          <motion.div className="hero-stats" {...fadeUp(0.6)}>
            <div>
              <b>24–48h</b>Typical delivery
            </div>
            <div>
              <b>22+ Languages</b>All Indian languages
            </div>
            <div>
              <b>1 link</b>Unlimited guests
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
