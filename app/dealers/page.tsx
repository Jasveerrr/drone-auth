"use client";

import { motion } from "framer-motion";

const DEALERS = [
  { name: "AeroTech Solutions",   city: "Mumbai",    state: "Maharashtra", phone: "+91 98201 12345", certified: true },
  { name: "SkyForce Drones",      city: "Delhi",     state: "Delhi NCR",   phone: "+91 98101 54321", certified: true },
  { name: "PrecisionFly India",   city: "Bangalore", state: "Karnataka",   phone: "+91 80701 99887", certified: false },
  { name: "DroneHub Technologies",city: "Pune",      state: "Maharashtra", phone: "+91 20301 77654", certified: true },
  { name: "AgriAir Systems",      city: "Hyderabad", state: "Telangana",   phone: "+91 40201 32109", certified: false },
  { name: "VerticalAir Co.",      city: "Chennai",   state: "Tamil Nadu",  phone: "+91 44201 66543", certified: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

export default function DealersPage() {
  return (
    <div style={{ background: "#F7F7F7", minHeight: "100vh", paddingTop: 64 }}>
      {/* Hero */}
      <section style={{ background: "#ffffff", padding: "80px 24px 64px", borderBottom: "1px solid #E5E5E5" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#888", textTransform: "uppercase", marginBottom: 16 }}
          >
            Dealer Network
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }}
            style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, color: "#111111", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 20 }}
          >
            Find a DroneX Dealer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: 15, color: "#666666", lineHeight: 1.7, maxWidth: 520, margin: "0 auto 32px" }}
          >
            Connect with our certified dealers across India for demos, purchases, and after-sales support.
          </motion.p>
          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}
            style={{ display: "flex", gap: 12, maxWidth: 440, margin: "0 auto" }}
          >
            <input
              placeholder="Search by city or state…"
              style={{
                flex: 1, padding: "12px 16px", borderRadius: 10,
                border: "1.5px solid #E5E5E5", background: "#fff",
                fontSize: 13, color: "#111", outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button style={{
              padding: "12px 20px", borderRadius: 10,
              background: "#111111", color: "#fff",
              fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer",
              fontFamily: "inherit",
            }}>
              Search
            </button>
          </motion.div>
        </div>
      </section>

      {/* Dealer cards */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 24px" }}>
        <motion.div
          initial="hidden" animate="visible" variants={stagger}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}
        >
          {DEALERS.map((d) => (
            <motion.div
              key={d.name}
              variants={fadeUp}
              style={{
                background: "#ffffff",
                borderRadius: 14,
                padding: "28px 24px",
                border: "1px solid #E8E8E8",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                transition: "box-shadow 0.2s, transform 0.2s",
              }}
              whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(0,0,0,0.09)" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: "#F0F0F0",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round">
                    <line x1="12" y1="12" x2="4" y2="4"/><line x1="12" y1="12" x2="20" y2="4"/>
                    <line x1="12" y1="12" x2="4" y2="20"/><line x1="12" y1="12" x2="20" y2="20"/>
                    <circle cx="4" cy="4" r="2"/><circle cx="20" cy="4" r="2"/>
                    <circle cx="4" cy="20" r="2"/><circle cx="20" cy="20" r="2"/>
                    <rect x="10" y="10" width="4" height="4" rx="0.5" fill="#555"/>
                  </svg>
                </div>
                {d.certified && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, color: "#16A34A",
                    background: "#DCFCE7", border: "1px solid #BBF7D0",
                    padding: "3px 8px", borderRadius: 20, letterSpacing: "0.05em",
                  }}>
                    CERTIFIED
                  </span>
                )}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 650, color: "#111111", marginBottom: 6 }}>{d.name}</h3>
              <p style={{ fontSize: 13, color: "#777777", marginBottom: 4 }}>{d.city}, {d.state}</p>
              <p style={{ fontSize: 12, color: "#999999", fontFamily: "monospace" }}>{d.phone}</p>
              <button style={{
                marginTop: 20, width: "100%", padding: "10px",
                borderRadius: 8, border: "1.5px solid #E0E0E0",
                background: "transparent", color: "#111111",
                fontSize: 13, fontWeight: 550, cursor: "pointer",
                transition: "border-color 0.15s, background 0.15s",
                fontFamily: "inherit",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#F5F5F5";
                  (e.currentTarget as HTMLElement).style.borderColor = "#CCCCCC";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                  (e.currentTarget as HTMLElement).style.borderColor = "#E0E0E0";
                }}
              >
                Contact Dealer →
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
