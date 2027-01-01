import React, { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { Check, Mail, MessageCircle, Phone } from "lucide-react";
import { AMANTRAN, waUrl } from "./data/amantran";
import AmbientDust from "./components/AmbientDust";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import QuoteBuilder from "./components/QuoteBuilder";
import FaqAccordion from "./components/FaqAccordion";
import { Icon, Lotus, Orn, Toran } from "./components/Icons";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
};

export default function App() {
  const [activeTheme, setActiveTheme] = useState(AMANTRAN.themes[0].id);
  const [mode, setMode] = useState(() => localStorage.getItem("amantran_mode") || "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("amantran_mode", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#fbf2e3" : "#1b0710");
  }, [mode]);

  const applyTheme = (t) => {
    setActiveTheme(t.id);
    const root = document.documentElement.style;
    root.setProperty("--bg", t.bg);
    root.setProperty("--surface", t.surface);
    root.setProperty("--surface-2", t.surface2);
    root.setProperty("--accent", t.accent);
    if (mode === "dark") document.body.style.background = t.body;
    else document.body.style.background = "";
  };

  useEffect(() => {
    if (mode === "light") document.body.style.background = "";
    else {
      const t = AMANTRAN.themes.find((x) => x.id === activeTheme) || AMANTRAN.themes[0];
      document.body.style.background = t.body;
    }
  }, [mode, activeTheme]);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientDust />
      <Navbar mode={mode} onToggleMode={() => setMode((m) => (m === "light" ? "dark" : "light"))} />

      <main id="top">
        <Hero activeTheme={activeTheme} onThemeChange={applyTheme} />
        <Toran />

        {/* Ceremonies */}
        <section id="occasions">
          <div className="wrap">
            <motion.div className="sec-head" {...reveal} transition={{ duration: 0.65 }}>
              <div className="sec-kicker">शुभ अवसर · Sacred Celebrations</div>
              <h2>Patrikas for Every Milestone</h2>
              <Orn />
              <p>
                From grand heritage weddings to intimate pujas and family
                gatherings, every invitation honors your rituals and aesthetic.
              </p>
            </motion.div>
            <div className="grid-3">
              {AMANTRAN.occasions.map((o, idx) => (
                <motion.article
                  key={o.title}
                  className="card"
                  {...reveal}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="card-ic">
                    <Icon name={o.icon} />
                  </div>
                  <h3>{o.title}</h3>
                  <p>{o.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <Showcase />

        {/* Heritage & Craft */}
        <section id="features">
          <div className="wrap">
            <motion.div className="sec-head" {...reveal} transition={{ duration: 0.65 }}>
              <div className="sec-kicker">विशेषताएँ · Craft &amp; Tradition</div>
              <h2>Where Culture Meets Modern Grace</h2>
              <Orn />
              <p>
                Intricate traditional motifs paired with effortless mobile
                interactivity guests genuinely love to open and share.
              </p>
            </motion.div>
            <div className="feat-grid">
              {AMANTRAN.rituals.map((f, idx) => (
                <motion.div
                  key={f.title}
                  className="feat"
                  {...reveal}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Icon name={f.icon} />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <QuoteBuilder />

        {/* Packages */}
        <section id="packages">
          <div className="wrap">
            <motion.div className="sec-head" {...reveal} transition={{ duration: 0.65 }}>
              <div className="sec-kicker">योजनाएँ · Transparent Pricing</div>
              <h2>Packages for Every Family</h2>
              <Orn />
              <p>
                One-time pricing with hosting included. Custom add-ons,
                all Indian languages, and express delivery available anytime.
              </p>
            </motion.div>
            <div className="price-grid">
              {AMANTRAN.packages.map((p, idx) => (
                <motion.article
                  key={p.id}
                  className={`plan ${p.popular ? "pop" : ""}`}
                  {...reveal}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  {p.popular && <div className="pop-badge">Most Loved</div>}
                  <div className="plan-hi">{p.hindi}</div>
                  <h3>{p.name}</h3>
                  <p className="plan-sub">{p.sub}</p>
                  <div className="price">
                    {p.price} <small>/ {p.unit}</small>
                  </div>
                  <ul>
                    {p.items.map((item) => (
                      <li key={item}>
                        <Check size={16} strokeWidth={2.2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    className={`btn ${p.popular ? "btn-gold" : "btn-ghost"}`}
                    href={waUrl(
                      `Namaste! I'm interested in the ${p.name} (${p.price}) package from ${AMANTRAN.brand}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={17} strokeWidth={1.9} />
                    {p.cta}
                  </motion.a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <FaqAccordion />

        {/* Closing Blessing CTA */}
        <section id="contact">
          <div className="wrap">
            <motion.div className="cta-box" {...reveal} transition={{ duration: 0.7 }}>
              <Lotus className="cta-lotus" />
              <div className="sec-kicker" style={{ marginTop: 6 }}>
                शुभ आरम्भ · Begin Your Invite
              </div>
              <h2 style={{ marginTop: 10 }}>
                Invite your loved ones with grace and warmth
              </h2>
              <p>
                Share your auspicious dates on WhatsApp and we&rsquo;ll send
                samples, color ideas, and a custom preview plan right away.
              </p>
              <div className="hero-cta" style={{ marginTop: 0 }}>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-gold"
                  href={waUrl(AMANTRAN.whatsappIntro)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} strokeWidth={1.9} />
                  Chat on WhatsApp
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-ghost"
                  href={`tel:+${AMANTRAN.countryCode}${AMANTRAN.phone}`}
                >
                  <Phone size={17} strokeWidth={1.9} />
                  Call {AMANTRAN.phone}
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn btn-ghost"
                  href={`mailto:${AMANTRAN.email}`}
                >
                  <Mail size={17} strokeWidth={1.9} />
                  {AMANTRAN.email}
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-hi">{AMANTRAN.hindi}</div>
          <div className="founder">{AMANTRAN.founder}</div>
          <div>Founder, {AMANTRAN.brand}</div>
          <div className="foot-links">
            <a href={`tel:+${AMANTRAN.countryCode}${AMANTRAN.phone}`}>Call: {AMANTRAN.phone}</a>
            <a href={`mailto:${AMANTRAN.email}`}>{AMANTRAN.email}</a>
            <a href={waUrl(AMANTRAN.whatsappIntro)} target="_blank" rel="noopener noreferrer">
              WhatsApp Enquiry
            </a>
            <a href="#occasions">Ceremonies</a>
            <a href="#builder">Quote Builder</a>
            <a href="#packages">Packages</a>
          </div>
          <div className="foot-copy">
            &copy; {new Date().getFullYear()} {AMANTRAN.brand} ({AMANTRAN.hindi}). Crafted with devotion for sacred celebrations.
          </div>
        </div>
      </footer>

      <motion.a
        whileTap={{ scale: 0.95 }}
        className="fab-wa"
        href={waUrl(AMANTRAN.whatsappIntro)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={17} strokeWidth={2} />
        WhatsApp
      </motion.a>
    </MotionConfig>
  );
}
