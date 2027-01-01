import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { AMANTRAN, waUrl } from "../data/amantran";
import { Orn } from "./Icons";

export default function QuoteBuilder() {
  const [occasion, setOccasion] = useState(AMANTRAN.occasions[0].title);
  const [pkgId, setPkgId] = useState("rajwada");
  const [selectedAddons, setSelectedAddons] = useState(["ring"]);

  const pkg = AMANTRAN.packages.find((p) => p.id === pkgId) || AMANTRAN.packages[2];

  const handlePkgChange = (nextId) => {
    const nextPkg = AMANTRAN.packages.find((p) => p.id === nextId);
    setPkgId(nextId);
    if (!nextPkg) return;
    setSelectedAddons((prev) =>
      prev.filter((id) => {
        if (nextPkg.includedAddons.includes(id)) return false;
        if (id === "rush" && !nextPkg.expressAllowed) return false;
        return true;
      })
    );
  };

  const toggleAddon = (addon) => {
    if (pkg.includedAddons.includes(addon.id)) return;
    if (addon.expressOnly && !pkg.expressAllowed) return;
    setSelectedAddons((prev) =>
      prev.includes(addon.id) ? prev.filter((x) => x !== addon.id) : [...prev, addon.id]
    );
  };

  // Compute priced add-ons without double-charging anything already included in the package.
  // For Rajwada Royal, the 1st selected game (Spot the Ring or Varmaala) is included free.
  const { addonBreakdown, addonTotal, paidAddons, includedChoiceId } = useMemo(() => {
    const selectedGames = AMANTRAN.addons.filter(
      (a) => a.isGame && selectedAddons.includes(a.id) && !pkg.includedAddons.includes(a.id)
    );
    const freeId =
      pkg.freeGameChoice && selectedGames.length > 0 ? selectedGames[0].id : null;

    const breakdown = AMANTRAN.addons.map((a) => {
      const alwaysIncluded = pkg.includedAddons.includes(a.id);
      const unavailable = Boolean(a.expressOnly && !pkg.expressAllowed);
      const isSelected = selectedAddons.includes(a.id);
      const isFreeChoice = freeId === a.id;

      let status = "available";
      let displayPrice = `+₹${a.price}`;
      let charged = 0;

      if (alwaysIncluded) {
        status = "included";
        displayPrice = a.id === "music" && pkg.id === "rajwada" ? "Included (sitar)" : "Included";
      } else if (unavailable) {
        status = "unavailable";
        displayPrice = "Shubh / Small only";
      } else if (isFreeChoice) {
        status = "free-choice";
        displayPrice = "Included (1 free)";
      } else if (isSelected) {
        status = "paid";
        charged = a.price;
      }

      return { ...a, status, displayPrice, charged, isSelected };
    });

    const sum = breakdown.reduce((acc, item) => acc + item.charged, 0);
    const paid = breakdown.filter((item) => item.charged > 0);
    return { addonBreakdown: breakdown, addonTotal: sum, paidAddons: paid, includedChoiceId: freeId };
  }, [pkg, selectedAddons]);

  const total = pkg.priceNum + addonTotal;
  const priceLabel = `${pkg.pricePrefix || ""}₹${total.toLocaleString("en-IN")}`;

  const chosenGameName = includedChoiceId
    ? AMANTRAN.addons.find((a) => a.id === includedChoiceId)?.label
    : null;

  const message = [
    `Namaste! I built a quote on ${AMANTRAN.brand} (${AMANTRAN.hindi}):`,
    `• Occasion: ${occasion}`,
    `• Package: ${pkg.name} (${pkg.price})`,
    chosenGameName ? `• Included game choice: ${chosenGameName}` : null,
    paidAddons.length
      ? `• Extra add-ons: ${paidAddons.map((a) => `${a.label} (+₹${a.price})`).join(", ")}`
      : `• Extra add-ons: None`,
    `• Estimated Total: ${priceLabel} (12 months hosting included)`,
    `Please share the next steps!`,
  ]
    .filter(Boolean)
    .join("\n");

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
            Select your ceremony, base package, and add-ons for an exact
            estimate — items already included in your package are never charged twice.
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
                    onClick={() => handlePkgChange(p.id)}
                  >
                    {p.name} ({p.price})
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="b-group">
              <div className="b-label">
                3. Add-ons{" "}
                {pkg.freeGameChoice && (
                  <span className="b-note">(1 game included free with Rajwada Royal)</span>
                )}
              </div>
              <div className="b-addons">
                {addonBreakdown.map((a) => {
                  const locked = a.status === "included" || a.status === "unavailable";
                  const active = a.status === "paid" || a.status === "free-choice" || a.status === "included";
                  return (
                    <motion.button
                      key={a.id}
                      type="button"
                      disabled={locked}
                      whileTap={locked ? undefined : { scale: 0.97 }}
                      className={`b-addon ${active ? "active" : ""} ${locked ? "locked" : ""} ${a.status === "included" || a.status === "free-choice" ? "included" : ""}`}
                      onClick={() => toggleAddon(a)}
                    >
                      <span>{a.label}</span>
                      <b>{a.displayPrice}</b>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="builder-summary">
            <div className="b-sum-kicker">Your Estimate</div>
            <motion.div
              key={priceLabel}
              className="b-sum-total"
              initial={{ scale: 0.9, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            >
              {priceLabel}
            </motion.div>
            <p className="b-sum-sub">One-time price · 12 months hosting included</p>
            <div className="b-sum-meta">
              <div><span>Ceremony</span><strong>{occasion}</strong></div>
              <div><span>Package</span><strong>{pkg.name}</strong></div>
              {chosenGameName && (
                <div><span>Included game</span><strong>{chosenGameName}</strong></div>
              )}
              <div>
                <span>Paid add-ons</span>
                <strong>{paidAddons.length ? `+₹${addonTotal.toLocaleString("en-IN")}` : "None"}</strong>
              </div>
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
