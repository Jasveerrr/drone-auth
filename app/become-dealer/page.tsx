"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const BENEFITS = [
  { icon: "📦", title: "Exclusive Products",    desc: "Access the full DroneX lineup before anyone else, including pre-launch models." },
  { icon: "🎓", title: "Certified Training",    desc: "Comprehensive technical and sales training to make your team experts." },
  { icon: "💰", title: "Attractive Margins",    desc: "Competitive dealer pricing with volume-based bonuses each quarter." },
  { icon: "📣", title: "Co-Marketing Support",  desc: "DroneX funds local ads, events, and digital campaigns alongside you." },
  { icon: "🛠️", title: "Service Center Access", desc: "Priority spare parts supply and dedicated service hotline." },
  { icon: "🌐", title: "Dealer Portal",         desc: "Order inventory, track shipments and access sales tools in one place." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { visible: { transition: { staggerChildren: 0.09 } } };

export default function BecomeDealerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", business: "", city: "", email: "", phone: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div style={{ background: "#F7F7F7", minHeight: "100vh", paddingTop: 64 }}>
      {/* Hero */}
      <section style={{ background: "#111111", padding: "96px 24px 80px", position: "relative", overflow: "hidden" }}>
        {/* Background watermark */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "clamp(100px, 20vw, 280px)", fontWeight: 900,
          color: "rgba(255,255,255,0.03)", letterSpacing: "-0.04em",
          userSelect: "none", pointerEvents: "none",
        }}>
          DroneX
        </div>

        <div style={{ maxWidth: 740, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#888", textTransform: "uppercase", marginBottom: 20 }}
          >
            Partnership Program
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.05 }}
            style={{ fontSize: "clamp(34px, 5vw, 56px)", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}
          >
            Become a DroneX Dealer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: 15, color: "#AAAAAA", lineHeight: 1.75, maxWidth: 540, margin: "0 auto" }}
          >
            Partner with India&apos;s fastest growing drone brand. Tap into a booming market with full product support, training, and co-marketing.
          </motion.p>
        </div>
      </section>

      {/* Benefits grid */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 64px" }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", color: "#888", textTransform: "uppercase", textAlign: "center", marginBottom: 12 }}
        >
          Why partner with us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
          style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700, color: "#111111", textAlign: "center", letterSpacing: "-0.02em", marginBottom: 56 }}
        >
          Everything You Need to Succeed
        </motion.h2>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: 20 }}
        >
          {BENEFITS.map((b) => (
            <motion.div
              key={b.title}
              variants={fadeUp}
              style={{
                background: "#ffffff", borderRadius: 14,
                padding: "28px 24px", border: "1px solid #E8E8E8",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
              }}
              whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(0,0,0,0.09)" }}
            >
              <span style={{ fontSize: 26, display: "block", marginBottom: 16 }}>{b.icon}</span>
              <h3 style={{ fontSize: 15, fontWeight: 650, color: "#111111", marginBottom: 8 }}>{b.title}</h3>
              <p style={{ fontSize: 13, color: "#777777", lineHeight: 1.65 }}>{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Application form */}
      <section style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px 96px" }}>
        <div style={{
          background: "#ffffff", borderRadius: 20,
          border: "1px solid #E5E5E5",
          boxShadow: "0 4px 28px rgba(0,0,0,0.06)",
          padding: "48px 40px",
        }}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              style={{ textAlign: "center", padding: "32px 0" }}
            >
              <div style={{ fontSize: 48, marginBottom: 20 }}>✅</div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111111", marginBottom: 12 }}>Application Received!</h2>
              <p style={{ fontSize: 14, color: "#777", lineHeight: 1.7, marginBottom: 28 }}>
                Our partnership team will review your application and get back within 2–3 business days.
              </p>
              <Link href="/" style={{
                display: "inline-block", padding: "12px 28px", borderRadius: 9999,
                background: "#111111", color: "#fff",
                fontSize: 13, fontWeight: 600, textDecoration: "none",
              }}>
                Back to Home
              </Link>
            </motion.div>
          ) : (
            <>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111111", marginBottom: 8 }}>Apply to Partner</h2>
              <p style={{ fontSize: 13, color: "#888", marginBottom: 32, lineHeight: 1.6 }}>
                Fill in your details and we&apos;ll get back to you within 48 hours.
              </p>

              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {[
                  { name: "name",     label: "Full Name",       placeholder: "Your full name",     type: "text" },
                  { name: "business", label: "Business Name",   placeholder: "Company / shop name", type: "text" },
                  { name: "city",     label: "City & State",    placeholder: "e.g. Mumbai, Maharashtra", type: "text" },
                  { name: "email",    label: "Email Address",   placeholder: "you@example.com",    type: "email" },
                  { name: "phone",    label: "Phone Number",    placeholder: "+91 98XXX XXXXX",    type: "tel" },
                ].map((f) => (
                  <div key={f.name}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#555555", display: "block", marginBottom: 6 }}>
                      {f.label}
                    </label>
                    <input
                      name={f.name}
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.name as keyof typeof form]}
                      onChange={handleChange}
                      required
                      style={{
                        width: "100%", padding: "11px 14px", borderRadius: 9,
                        border: "1.5px solid #E5E5E5", background: "#FAFAFA",
                        fontSize: 13, color: "#111111", outline: "none",
                        fontFamily: "inherit",
                        transition: "border-color 0.15s",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "#111111")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E5E5")}
                    />
                  </div>
                ))}

                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#555555", display: "block", marginBottom: 6 }}>
                    Why do you want to partner with DroneX?
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your business and why you'd be a great DroneX partner…"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    style={{
                      width: "100%", padding: "11px 14px", borderRadius: 9,
                      border: "1.5px solid #E5E5E5", background: "#FAFAFA",
                      fontSize: 13, color: "#111111", outline: "none",
                      fontFamily: "inherit", resize: "vertical",
                      transition: "border-color 0.15s",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#111111")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#E5E5E5")}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: 8, padding: "14px",
                    borderRadius: 10, border: "none",
                    background: "#111111", color: "#ffffff",
                    fontSize: 14, fontWeight: 650, cursor: "pointer",
                    fontFamily: "inherit",
                    transition: "opacity 0.15s, transform 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "0.88";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.opacity = "1";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  Submit Application →
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
