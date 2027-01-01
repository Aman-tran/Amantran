import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { AMANTRAN, waUrl } from "../data/amantran";
import { Orn } from "./Icons";

export default function Showcase() {
  const [selected, setSelected] = useState(AMANTRAN.showcaseShots[0].id);
  const current =
    AMANTRAN.showcaseShots.find((s) => s.id === selected) || AMANTRAN.showcaseShots[0];

  return (
    <section id="showcase" className="showcase">
      <div className="wrap">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sec-kicker">प्रदर्शित निमन्त्रण · Live Showcase</div>
          <h2>Experience a Real Wedding Patrika</h2>
          <Orn />
          <p>
            Explore real interactive frames from our signature Indore wedding
            invitation — crafted with custom Rajasthani artwork and smooth mobile storytelling.
          </p>
        </motion.div>

        <motion.div
          className="demo"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="demo-viewer">
            <div className="demo-tabs" role="tablist" aria-label="Preview wedding frames">
              {AMANTRAN.showcaseShots.map((s) => {
                const isActive = selected === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`demo-tab ${isActive ? "active" : ""}`}
                    onClick={() => setSelected(s.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="demoTabPill"
                        className="demo-tab-bg"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="demo-tab-label">{s.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="demo-main-shot" style={{ aspectRatio: current.aspect }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                />
              </AnimatePresence>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                className="demo-caption"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                {current.caption}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="demo-copy">
            <span className="demo-tag">● Live Client Creation</span>
            <h3>Bhupesh &amp; Deepali — Royal Haveli Vivah</h3>
            <p>
              A grand celebration brought to life with a gamified palace entrance,
              scroll-scrubbed haveli film, bespoke editorial portraits, ambient
              sitar music, and an interactive mandap blessing shower.
            </p>
            <ul className="demo-list">
              <li><Check size={16} strokeWidth={2.2} />&ldquo;Spot the Ring&rdquo; gamified entrance &amp; date reveal</li>
              <li><Check size={16} strokeWidth={2.2} />Drag-and-lift Illustrated Varmaala mini-game</li>
              <li><Check size={16} strokeWidth={2.2} />Pushpa Vrishti marigold &amp; rose petal shower</li>
              <li><Check size={16} strokeWidth={2.2} />Soft looping sitar music, maps &amp; calendar save</li>
            </ul>
            <div className="demo-cta">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="btn btn-gold"
                href={AMANTRAN.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Live Invite
                <ArrowUpRight size={17} strokeWidth={2} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="btn btn-ghost"
                href={waUrl(
                  "Namaste! I loved the Bhupesh & Deepali Royal Haveli invitation on Amantran and would like a similar patrika for our celebration."
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Request This Style
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
