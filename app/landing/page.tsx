"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import SuccessStories from "@/components/SuccessStories";

/* ─── Full-bleed Video Hero ───────────────────────────────────────────────── */
const VIDEOS = ["/VIDEO1.mp4", "/VIDEO2.mp4"];

function HeroSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((p) => (p - 1 + VIDEOS.length) % VIDEOS.length);
  const next = () => setCurrent((p) => (p + 1) % VIDEOS.length);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "90vh",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* ── Background video ──────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.video
          key={current}
          src={VIDEOS[current]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AnimatePresence>

      {/* ── Dark overlay ─────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0.10) 100%)",
        }}
      />

      {/* ── Content ──────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 48px",
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ maxWidth: 580 }}>
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: "rgba(255,255,255,0.65)",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            F450 Quadcopter X Technology
          </motion.p>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(36px, 5.5vw, 68px)",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: 20,
            }}
          >
            EMPOWERING SMART
          </motion.h1>

          {/* Green highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <span
              style={{
                display: "inline-block",
                background: "#84cc16",
                color: "#111111",
                fontSize: "clamp(20px, 3vw, 36px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                padding: "4px 14px",
                lineHeight: 1.3,
              }}
            >
              AGRICULTURE
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.75,
              marginTop: 20,
              maxWidth: 440,
            }}
          >
            Precision spraying, automation, and efficiency using our custom-built drone platform for modern farms.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            style={{ marginTop: 32, display: "flex", gap: 12, alignItems: "center" }}
          >
            <Link
              href="/get-quote"
              style={{
                display: "inline-block",
                padding: "14px 28px",
                borderRadius: 10,
                background: "#84cc16",
                color: "#111111",
                fontSize: 14,
                fontWeight: 700,
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "background 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#a3e635";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#84cc16";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              Get a Quote
            </Link>
            <Link
              href="/drones"
              style={{
                display: "inline-block",
                padding: "14px 24px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.12)",
                color: "#ffffff",
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
                border: "1.5px solid rgba(255,255,255,0.3)",
                backdropFilter: "blur(8px)",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.20)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)")}
            >
              View Drones →
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Left arrow ───────────────────────────────── */}
      <button
        onClick={prev}
        aria-label="Previous video"
        style={{
          position: "absolute",
          left: 24,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 20,
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          border: "1.5px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(8px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.28)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)")}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="10 4 6 8 10 12" />
        </svg>
      </button>

      {/* ── Right arrow ──────────────────────────────── */}
      <button
        onClick={next}
        aria-label="Next video"
        style={{
          position: "absolute",
          right: 24,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 20,
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          border: "1.5px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(8px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          transition: "background 0.2s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.28)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)")}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 4 10 8 6 12" />
        </svg>
      </button>

      {/* ── Dot indicators ───────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 20,
          display: "flex",
          gap: 8,
        }}
      >
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Video ${i + 1}`}
            style={{
              width: i === current ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i === current ? "#84cc16" : "rgba(255,255,255,0.45)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "width 0.3s, background 0.3s",
            }}
          />
        ))}
      </div>
    </section>
  );
}


/* ═══════════════════════════════════════════════
   TOKENS
═══════════════════════════════════════════════ */
const C = {
  bg: "#FFFFFF",
  text: "#111111",
  muted: "#666666",
  light: "#999999",
  border: "#E5E5E5",
  accent: "#111111",
  cardBg: "#FAFAFA",
  shadow: "0 2px 24px rgba(0,0,0,0.06)",
  shadowHover: "0 8px 40px rgba(0,0,0,0.10)",
};

/* ═══════════════════════════════════════════════
   ANIMATION VARIANTS
═══════════════════════════════════════════════ */
const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
      style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}
    >
      {children}
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 2: FEATURES
═══════════════════════════════════════════════ */
const FEATURES_LEFT = [
  { icon: "📡", title: "Advanced Sensors", desc: "Obstacle avoidance with omnidirectional sensors for safe autonomous flights." },
  { icon: "🎥 (COMMING SOON)", title: "4K Ultra HD Camera", desc: "Capture stunning 4K footage at 60fps with 3-axis stabilized gimbal." },
];


const FEATURES_RIGHT = [
  { icon: "🔋", title: "Intelligent Flight", desc: "ActiveTrack, QuickShots, and Hyperlapse modes built in." },
  { icon: "⏱️", title: "46 Min Flight Time", desc: "Extended battery life for professional shoots without interruption." },
];

function FeaturesSection() {
  return (
    <section style={{ padding: "100px 0", background: "#FAFAFA" }}>
      <Section id="features">
        <motion.h2 variants={fadeUp} style={{
          fontSize: 36, fontWeight: 700, color: C.text, textAlign: "center",
          letterSpacing: "-0.02em", marginBottom: 64,
        }}>
          Why DroneX Stands Out
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 280px 1fr", gap: 32, alignItems: "center" }}>
          {/* Left cards */}
          <motion.div variants={stagger} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {FEATURES_LEFT.map(f => (
              <motion.div variants={fadeUp} key={f.title} style={{
                background: "white", borderRadius: 12, padding: "24px",
                boxShadow: C.shadow, border: "1px solid #f0f0f0",
              }}>
                <span style={{ fontSize: 24, display: "block", marginBottom: 12 }}>{f.icon}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Center drone circle */}
          <motion.div variants={fadeIn} style={{
            width: 280, height: 280, borderRadius: "50%",
            background: "#f5f5f5", border: "1px solid #eee",
            display: "flex", alignItems: "center", justifyContent: "center",
            overflow: "hidden",
          }}>
            <Image src="/drone-hero.png" alt="DFLY" width={220} height={220} style={{ objectFit: "contain" }} />
          </motion.div>

          {/* Right cards */}
          <motion.div variants={stagger} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {FEATURES_RIGHT.map(f => (
              <motion.div variants={fadeUp} key={f.title} style={{
                background: "white", borderRadius: 12, padding: "24px",
                boxShadow: C.shadow, border: "1px solid #f0f0f0",
              }}>
                <span style={{ fontSize: 24, display: "block", marginBottom: 12 }}>{f.icon}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: C.text, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom specs text */}
        <motion.p variants={fadeUp} style={{
          fontSize: 13, color: C.light, textAlign: "center", marginTop: 48, maxWidth: 600,
          lineHeight: 1.7, margin: "48px auto 0",
        }}>
          Engineered for 5.1K cinematic & stabilized, automated, and completely immersive drones.
          Compact form-factor unlocking portability, intelligent flight functionality, and a
          next-gen camera system.
        </motion.p>
      </Section>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 3: STATS + IMAGE
═══════════════════════════════════════════════ */
const STATS = [
  { num: "600+",      label: "Drones built in House" },
  { num: "500,000+", label: "Acres of Drone Testing" },
  { num: "38+",       label: "Institutional Partnerships" },
  { num: "16+",       label: "States Presence" },
];

function StatsSection() {
  return (
    <section style={{ padding: "100px 0", background: "#EEF6F6" }}>
      <Section id="stats">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}>

          {/* LEFT: Photo */}
          <motion.div variants={fadeUp} style={{
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
            aspectRatio: "4/3",
            position: "relative",
            background: "#e8eeee",
          }}>
            <Image
              src="/MODIJI.webp"
              alt="Rooted in Satisfaction"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>

          {/* RIGHT: Content */}
          <motion.div variants={stagger}>
            <motion.h2 variants={fadeUp} style={{
              fontSize: "clamp(28px, 3.5vw, 42px)",
              fontWeight: 700,
              color: C.text,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              marginBottom: 48,
            }}>
              Rooted in Satisfaction,{" "}
              <br />
              On Path to Scale
            </motion.h2>

            {/* 2×2 stats grid */}
            <motion.div variants={stagger} style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
            }}>
              {STATS.map(({ num, label }) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  style={{
                    padding: "20px 24px",
                    borderRadius: 14,
                    background: "#FFFFFF",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                    border: "1px solid #E8EEEE",
                    transition: "transform 0.22s, box-shadow 0.22s",
                    cursor: "default",
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                  }}
                >
                  <div style={{
                    fontSize: "clamp(28px, 3vw, 38px)",
                    fontWeight: 800,
                    color: C.text,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    marginBottom: 6,
                  }}>
                    {num}
                  </div>
                  <div style={{
                    fontSize: 13,
                    color: C.muted,
                    fontWeight: 500,
                    lineHeight: 1.5,
                  }}>
                    {label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 5: TESTIMONIAL
═══════════════════════════════════════════════ */
function TestimonialSection() {
  return (
    <section style={{ padding: "100px 0", background: "white" }}>
      <Section id="testimonials">
        <motion.h2 variants={fadeUp} style={{
          fontSize: 36, fontWeight: 700, color: C.text, textAlign: "center",
          letterSpacing: "-0.02em", marginBottom: 48,
        }}>
          Trusted By<br />Thousands People
        </motion.h2>

        {/* Brand name */}
        <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 32 }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: C.text, letterSpacing: "0.03em" }}>
            Nietzsche
          </span>
        </motion.div>

        {/* Quote */}
        <motion.div variants={fadeUp} style={{
          maxWidth: 640, margin: "0 auto", textAlign: "center",
        }}>
          <p style={{
            fontSize: 16, color: C.muted, lineHeight: 1.8, fontStyle: "italic",
            marginBottom: 32,
          }}>
            &quot;DFLY is a game-changer! Its phenomenal camera quality and intelligent
            flight modes make it incredibly easy to use, allowing me to capture stunning
            aerial shots effortlessly for my travel vlogs.&quot;
          </p>

          {/* Avatar + name */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", overflow: "hidden",
              border: "2px solid #eee",
            }}>
              <Image src="/avatar.png" alt="Luke Armand" width={44} height={44} style={{ objectFit: "cover" }} />
            </div>
            <div style={{ textAlign: "left" }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: C.text }}>LUKE ARMAND</p>
              <p style={{ fontSize: 12, color: C.light }}>Drone Photographer</p>
            </div>
          </div>
        </motion.div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 32 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i === 0 ? C.text : "#ddd",
            }} />
          ))}
        </div>
      </Section>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 6: FAQ
═══════════════════════════════════════════════ */
const FAQS = [
  { q: "What's the maximum flight range?", a: "DFLY offers up to 15km of flight range with optimized signal transmission and real-time video streaming at 1080p." },
  { q: "Is the drone beginner-friendly?", a: "Absolutely. DFLY features QuickStart mode, auto-takeoff, auto-landing, and obstacle avoidance for new pilots." },
  { q: "What's included in the box?", a: "DFLY drone, remote controller, 2 batteries, charging hub, propellers (3 sets), USB-C cable, carrying case, and quick-start guide." },
  { q: "Can I use it for professional photography?", a: "Yes. The 4K 60fps camera with 1-inch sensor and 3-axis stabilization delivers professional-grade aerial footage." },
  { q: "How long does the battery last?", a: "Up to 46 minutes per charge with the included high-capacity intelligent battery. Charging takes approximately 90 minutes." },
  { q: "Is there a warranty for the drone?", a: "DFLY comes with a 2-year manufacturer warranty. DJI Care Refresh plans are available for extended coverage." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #eee" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", padding: "20px 0",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "none", border: "none", cursor: "pointer", textAlign: "left",
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 500, color: C.text, flex: 1, paddingRight: 16 }}>{q}</span>
        <div style={{
          width: 24, height: 24, borderRadius: "50%", border: "1px solid #ddd",
          display: "flex", alignItems: "center", justifyContent: "center",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          transition: "transform 0.3s",
          flexShrink: 0,
        }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#666" strokeWidth="1.5" strokeLinecap="round">
            <line x1="6" y1="1" x2="6" y2="11" /><line x1="1" y1="6" x2="11" y2="6" />
          </svg>
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7, paddingBottom: 20 }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQSection() {
  return (
    <section style={{ padding: "100px 0", background: "white" }}>
      <Section id="faq">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "flex-start" }}>
          {/* Left: image + title */}
          <motion.div variants={fadeUp}>
            <h2 style={{ fontSize: 36, fontWeight: 700, color: C.text, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 24 }}>
              Frequently Asked<br />Questions
            </h2>
            <div style={{
              borderRadius: 16, overflow: "hidden", aspectRatio: "4/3",
              position: "relative", background: "#f5f5f5",
            }}>
              <Image src="/drone-cta.png" alt="DFLY drone" fill style={{ objectFit: "cover" }} />
            </div>
          </motion.div>

          {/* Right: accordion */}
          <motion.div variants={stagger}>
            {FAQS.map(faq => (
              <motion.div variants={fadeUp} key={faq.q}>
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECTION 7: CTA
═══════════════════════════════════════════════ */
function CTASection() {
  return (
    <section style={{
      padding: "120px 0", background: "#f5f5f5",
      position: "relative", overflow: "hidden",
    }}>
      <Section id="cta">
        <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <motion.h2 variants={fadeUp} style={{
            fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 700, color: C.text,
            letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 8,
          }}>
            Have a Question?<br />we&apos;re Here.
          </motion.h2>

          <motion.p variants={fadeUp} style={{
            fontSize: 14, color: C.muted, maxWidth: 400, margin: "16px auto 32px", lineHeight: 1.7,
          }}>
            Our expert team is ready to assist with any inquiries about DFLY and help you choose the perfect aerial companion.
          </motion.p>

          <motion.div variants={fadeUp}>
            <button style={{
              padding: "14px 40px", borderRadius: 32,
              background: C.text, color: "#fff",
              fontSize: 14, fontWeight: 600, letterSpacing: "0.02em",
              cursor: "pointer", border: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Shop Now →
            </button>
          </motion.div>

          {/* Floating drone image */}
          <motion.div
            variants={fadeIn}
            style={{ marginTop: 48, display: "flex", justifyContent: "center" }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
            >
              <Image
                src="/drone-cta.png" alt="DFLY top view"
                width={500} height={500}
                style={{ objectFit: "contain", opacity: 0.9 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{ background: "#FAFAFA", borderTop: "1px solid #eee", paddingTop: 64, paddingBottom: 32, overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        {/* Giant DFLY text */}
        <div style={{
          fontSize: "clamp(120px, 18vw, 280px)",
          fontWeight: 900, color: "rgba(0,0,0,0.04)",
          lineHeight: 0.85, letterSpacing: "-0.04em",
          userSelect: "none", marginBottom: -20,
        }}>
          DRONEX
        </div>

        {/* Small drone icon */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <line x1="12" y1="12" x2="4" y2="4" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="12" x2="20" y2="4" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="12" x2="4" y2="20" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="12" x2="20" y2="20" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="4" cy="4" r="2" stroke="#aaa" strokeWidth="1" fill="none" />
            <circle cx="20" cy="4" r="2" stroke="#aaa" strokeWidth="1" fill="none" />
            <circle cx="4" cy="20" r="2" stroke="#aaa" strokeWidth="1" fill="none" />
            <circle cx="20" cy="20" r="2" stroke="#aaa" strokeWidth="1" fill="none" />
            <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#aaa" />
          </svg>
        </div>

        {/* Social icons */}
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginBottom: 32 }}>
          {["X", "IG", "YT", "FB"].map(s => (
            <button key={s} aria-label={s} style={{
              width: 36, height: 36, borderRadius: "50%", border: "1px solid #ddd",
              background: "white", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, color: C.muted, fontWeight: 600,
            }}>{s}</button>
          ))}
        </div>

        {/* Copyright + button */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 24 }}>
          <p style={{ fontSize: 11, color: C.light }}>© 2026 DroneX Technologies. All rights reserved.</p>
          <button style={{
            padding: "8px 20px", borderRadius: 20,
            background: C.text, color: "#fff",
            fontSize: 11, fontWeight: 600, cursor: "pointer", border: "none",
          }}>Explore Now</button>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div style={{ background: "white", color: C.text, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <SuccessStories />
      <TestimonialSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
