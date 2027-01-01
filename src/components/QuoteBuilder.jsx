import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { AMANTRAN, waUrl } from "../data/amantran";
import { Orn } from "./Icons";

export default function QuoteBuilder() {
  const [occasion, setOccasion] = useState(AMANTRAN.occasions[0].title);
  const [pkgId, setPkgId] = useState("rajwada");
  const [selectedAddons, setSelectedAddons] = useState([]);

  const pkg = AMANTRAN.packages.find((p) => p.id === pkgId) || AMANTRAN.packages[1];

  const toggleAddon = (id) =>
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const addonTotal = useMemo(
    () =>
      AMANTRAN.addons
        .filter((a) => selectedAddons.includes(a.id))
        .reduce((sum, a) => sum + a.price, 0),
    [selectedAddons]
  );

  const isCustom = pkg.priceNum === null;
  const total = isCustom ? null : pkg.priceNum + addonTotal;
  const chosenNames = AMANTRAN.addons
    .filter((a) => selectedAddons.includes(a.id))
    .map((a) => a.label);

  const message = [
    `Namaste! I built a quote on ${AMANTRAN.brand} (${AMANTRAN.hindi}):`,
    `• Occasion: ${occasion}`,
    `• Package: ${pkg.name} (${pkg.price})`,
    chosenNames.length ? `• Add-ons: ${chosenNames.join(", ")}` : "• Add-ons: None",
    `• Estimated Total: ${isCustom ? "Custom quote" : `₹${total.toLocaleString("en-IN")}`}`,
    `Please share the next steps!`,
  ].join("\n");

  return (
    <section id="builder" className="showcase">
      <div className="wrap">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sec-kicker">तुरंत अनुमान · Quote Builder</div>
          <h2>Customize Your Digital Patrika</h2>
          <Orn />
          <p>
            Select your ceremony, base package, and interactive add-ons for an
            instant estimate — then send it straight to WhatsApp.
          </p>
        </motion.div>

        <motion.div
          className="builder"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="b-group">
              <div className="b-label">1. Select Ceremony</div>
              <div className="b-pills">
                {AMANTRAN.occasions.map((o) => (
                  <motion.button
                    key={o.title}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    className={`b-pill ${occasion === o.title ? "active" : ""}`}
                    onClick={() => setOccasion(o.title)}
                  >
                    {o.title}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="b-group">
              <div className="b-label">2. Base Package</div>
              <div className="b-pills">
                {AMANTRAN.packages.map((p) => (
                  <motion.button
                    key={p.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    className={`b-pill ${pkgId === p.id ? "active" : ""}`}
                    onClick={() => setPkgId(p.id)}
                  >
                    {p.name} ({p.price})
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="b-group">
              <div className="b-label">3. Auspicious Add-ons (Optional)</div>
              <div className="b-addons">
                {AMANTRAN.addons.map((a) => (
                  <motion.button
                    key={a.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    className={`b-addon ${selectedAddons.includes(a.id) ? "active" : ""}`}
                    onClick={() => toggleAddon(a.id)}
                  >
                    <span>{a.label}</span>
                    <b>+₹{a.price}</b>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div className="builder-summary">
            <div className="b-sum-kicker">Your Estimate</div>
            <motion.div
              key={isCustom ? "custom" : total}
              className="b-sum-total"
              initial={{ scale: 0.9, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              {isCustom ? "Custom Quote" : `₹${total.toLocaleString("en-IN")}`}
            </motion.div>
            <p className="b-sum-sub">One-time price · Hosting included</p>
            <div className="b-sum-meta">
              <div><span>Ceremony</span><strong>{occasion}</strong></div>
              <div><span>Package</span><strong>{pkg.name}</strong></div>
              <div><span>Add-ons</span><strong>{chosenNames.length || "None"}</strong></div>
            </div>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="btn btn-gold"
              style={{ width: "100%" }}
              href={waUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} strokeWidth={1.9} />
              Send Quote on WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
