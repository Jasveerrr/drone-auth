"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { isAuthenticated } from "@/lib/auth";

/* ─── Design tokens ──────────────────────────────── */
const G = "#84cc16";          // lime green accent
const GB = "#f7fee7";         // green tint bg
const BORDER = "#e4e4e7";

/* ─── Data ───────────────────────────────────────── */
const SERVICES = [
  { id: "spray",   label: "Crop Spraying",       icon: "🌿" },
  { id: "survey",  label: "Field Survey",         icon: "📐" },
  { id: "mapping", label: "Mapping & Imaging",    icon: "🗺️" },
  { id: "custom",  label: "Custom Drone Work",    icon: "⚙️" },
];

const FARM_SIZES = [
  { id: "xs",  label: "< 5 acres" },
  { id: "sm",  label: "5 – 20 acres" },
  { id: "md",  label: "20 – 50 acres" },
  { id: "lg",  label: "50+ acres" },
];

const CROPS = [
  "Corn", "Wheat", "Rice", "Produce", "Orchard",
  "Vineyard", "Soybeans", "Hay", "Cotton",
  "Greenhouse", "Wetland", "Other",
];

const STEPS = [
  "Service Type",
  "Farm Size",
  "Crop Type",
  "Your Details",
];

const TESTIMONIAL = {
  stars: 5,
  quote:
    "DroneX's spraying service transformed our farm efficiency. We covered 40 acres in just 3 hours — what used to take two days with manual spraying. The team was professional and the results were incredible.",
  name: "Rajesh Patil",
  location: "Nashik, Maharashtra",
};

/* ─── Sub-components ─────────────────────────────── */
function Stars({ n }: { n: number }) {
  return (
    <div style={{ display: "flex", gap: 3, marginBottom: 12 }}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#eab308">
          <path d="M8 1l2.2 4.4L15 6l-3.5 3.4.8 4.8L8 12l-4.3 2.2.8-4.8L1 6l4.8-.6L8 1z" />
        </svg>
      ))}
    </div>
  );
}

function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round(((step) / total) * 100);
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: "#71717a", fontWeight: 500 }}>
          Step {step} of {total}: <strong style={{ color: "#111" }}>{STEPS[step - 1]}</strong>
        </span>
        <span style={{ fontSize: 12, color: G, fontWeight: 700 }}>{pct}%</span>
      </div>
      <div style={{ height: 6, background: "#e4e4e7", borderRadius: 6, overflow: "hidden" }}>
        <motion.div
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ height: "100%", background: G, borderRadius: 6 }}
        />
      </div>
    </div>
  );
}

function ChoiceCard({
  selected, onClick, icon, label,
}: { selected: boolean; onClick: () => void; icon?: string; label: string }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        padding: "13px 16px",
        borderRadius: 10,
        border: `1.5px solid ${selected ? G : BORDER}`,
        background: selected ? GB : "#fff",
        display: "flex",
        alignItems: "center",
        gap: 12,
        cursor: "pointer",
        textAlign: "left",
        transition: "border-color 0.15s, background 0.15s",
        fontFamily: "inherit",
      }}
    >
      {icon && <span style={{ fontSize: 20, lineHeight: 1 }}>{icon}</span>}
      <span style={{ fontSize: 14, fontWeight: selected ? 600 : 450, color: "#111111" }}>
        {label}
      </span>
      {selected && (
        <span style={{ marginLeft: "auto" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7.5" fill={G} />
            <polyline points="4.5 8 7 10.5 11.5 5.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}
    </button>
  );
}

/* ─── Step panels ─────────────────────────────────── */
function Step1({ value, set }: { value: string; set: (v: string) => void }) {
  return (
    <div>
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111", marginBottom: 6 }}>
        What service do you need?
        <span style={{ color: G }}> *</span>
      </h2>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 20 }}>
        Select the drone service that best matches your requirements.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {SERVICES.map((s) => (
          <ChoiceCard
            key={s.id}
            selected={value === s.id}
            onClick={() => set(s.id)}
            icon={s.icon}
            label={s.label}
          />
        ))}
      </div>
    </div>
  );
}

function Step2({ value, set }: { value: string; set: (v: string) => void }) {
  return (
    <div>
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111", marginBottom: 6 }}>
        Farm Size<span style={{ color: G }}> *</span>
      </h2>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 20 }}>
        This helps us estimate duration and pricing for your service.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {FARM_SIZES.map((s) => (
          <ChoiceCard
            key={s.id}
            selected={value === s.id}
            onClick={() => set(s.id)}
            label={s.label}
          />
        ))}
      </div>
    </div>
  );
}

function Step3({
  value, toggle,
}: { value: string[]; toggle: (v: string) => void }) {
  return (
    <div>
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111", marginBottom: 6 }}>
        Crop Type<span style={{ color: G }}> *</span>
      </h2>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 20 }}>
        Select all crop types present on your farm.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {CROPS.map((c) => {
          const sel = value.includes(c);
          return (
            <button
              key={c}
              onClick={() => toggle(c)}
              style={{
                padding: "11px 14px",
                borderRadius: 9,
                border: `1.5px solid ${sel ? G : BORDER}`,
                background: sel ? GB : "#fff",
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: sel ? 600 : 400,
                color: "#111",
                transition: "border-color 0.15s, background 0.15s",
              }}
            >
              <span style={{
                width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                border: `1.5px solid ${sel ? G : "#ccc"}`,
                background: sel ? G : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {sel && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <polyline points="1.5 5 4 7.5 8.5 2.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface Details { name: string; phone: string; location: string }
function Step4({ value, set }: { value: Details; set: (v: Details) => void }) {
  const field = (key: keyof Details, label: string, placeholder: string, type = "text") => (
    <div>
      <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>
        {label}<span style={{ color: G }}> *</span>
      </label>
      <input
        type={type}
        value={value[key]}
        onChange={(e) => set({ ...value, [key]: e.target.value })}
        placeholder={placeholder}
        required
        style={{
          width: "100%", padding: "11px 14px", borderRadius: 9,
          border: `1.5px solid ${BORDER}`, background: "#fafafa",
          fontSize: 13, color: "#111", outline: "none", fontFamily: "inherit",
          transition: "border-color 0.15s",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = G)}
        onBlur={(e) => (e.currentTarget.style.borderColor = BORDER)}
      />
    </div>
  );

  return (
    <div>
      <h2 style={{ fontSize: 17, fontWeight: 700, color: "#111", marginBottom: 6 }}>
        Your Details<span style={{ color: G }}> *</span>
      </h2>
      <p style={{ fontSize: 13, color: "#71717a", marginBottom: 24 }}>
        We&apos;ll contact you to schedule your service and confirm pricing.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {field("name",     "Full Name",    "Your full name")}
        {field("phone",    "Phone Number", "+91 XXXXX XXXXX", "tel")}
        {field("location", "Village / City, State", "e.g. Nashik, Maharashtra")}
      </div>
    </div>
  );
}

/* ─── Main page ──────────────────────────────────── */
export default function GetQuotePage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);

  // Step/form state — always declared (Rules of Hooks)
  const [step, setStep] = useState(1);
  const [service, setService]   = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [crops, setCrops]       = useState<string[]>([]);
  const [details, setDetails]   = useState<Details>({ name: "", phone: "", location: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const authed = isAuthenticated();
    setIsAuthed(authed);
    setMounted(true);
    if (!authed) {
      router.push("/auth");
    }
  }, [router]);

  const toggleCrop = (c: string) =>
    setCrops((p) => p.includes(c) ? p.filter((x) => x !== c) : [...p, c]);

  const canNext = () => {
    if (step === 1) return !!service;
    if (step === 2) return !!farmSize;
    if (step === 3) return crops.length > 0;
    if (step === 4) return !!details.name && !!details.phone && !!details.location;
    return false;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Wait for client mount — matches server (no localStorage on server)
  if (!mounted || !isAuthed) return null;

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh", paddingTop: 64 }}>
      {/* Page header */}
      <section style={{ background: "#fff", borderBottom: `1px solid ${BORDER}`, padding: "56px 24px 48px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "#888", textTransform: "uppercase", marginBottom: 14 }}
          >
            Free — No Commitment
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }}
            style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "#111", letterSpacing: "-0.03em", marginBottom: 14 }}
          >
            Request Drone Service
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
            style={{ fontSize: 15, color: "#666", lineHeight: 1.7, maxWidth: 500, margin: "0 auto" }}
          >
            Get customized agricultural drone spraying services tailored to your farm needs.
          </motion.p>
        </div>
      </section>

      {/* Main two-col layout */}
      <section style={{ maxWidth: 1060, margin: "0 auto", padding: "56px 24px 96px", display: "grid", gridTemplateColumns: "1fr 360px", gap: 32, alignItems: "start" }}>

        {/* ── LEFT: Form ──────────────────────────────── */}
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            style={{
              background: "#fff", borderRadius: 16, padding: "56px 40px",
              border: `1px solid ${BORDER}`, textAlign: "center",
            }}
          >
            <div style={{ fontSize: 56, marginBottom: 20 }}>🚁</div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "#111", marginBottom: 12 }}>
              Service Requested!
            </h2>
            <p style={{ fontSize: 14, color: "#666", lineHeight: 1.7, marginBottom: 28 }}>
              Thank you <strong>{details.name}</strong>! Our team will call you at {details.phone} within 24 hours to schedule your drone service.
            </p>
            <Link
              href="/"
              style={{
                display: "inline-block", padding: "13px 28px",
                borderRadius: 9999, background: G, color: "#111",
                fontSize: 14, fontWeight: 700, textDecoration: "none",
              }}
            >
              ← Back to Home
            </Link>
          </motion.div>
        ) : (
          <div
            style={{
              background: "#fff", borderRadius: 16, padding: "36px 32px",
              border: `1px solid ${BORDER}`,
              boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
            }}
          >
            <ProgressBar step={step} total={4} />

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                >
                  {step === 1 && <Step1 value={service}  set={setService} />}
                  {step === 2 && <Step2 value={farmSize} set={setFarmSize} />}
                  {step === 3 && <Step3 value={crops}    toggle={toggleCrop} />}
                  {step === 4 && <Step4 value={details}  set={setDetails} />}
                </motion.div>
              </AnimatePresence>

              {/* Navigation buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, gap: 12 }}>
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    style={{
                      padding: "12px 22px", borderRadius: 9,
                      border: `1.5px solid ${BORDER}`, background: "transparent",
                      color: "#555", fontSize: 13, fontWeight: 600,
                      cursor: "pointer", fontFamily: "inherit",
                      transition: "border-color 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#aaa")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = BORDER)}
                  >
                    ← Previous
                  </button>
                ) : <div />}

                {step < 4 ? (
                  <button
                    type="button"
                    disabled={!canNext()}
                    onClick={() => setStep((s) => s + 1)}
                    style={{
                      padding: "12px 28px", borderRadius: 9,
                      background: canNext() ? G : "#d4d4d8",
                      color: canNext() ? "#111" : "#fff",
                      border: "none", fontSize: 13, fontWeight: 700,
                      cursor: canNext() ? "pointer" : "not-allowed",
                      fontFamily: "inherit",
                      transition: "background 0.15s",
                    }}
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!canNext()}
                    style={{
                      padding: "13px 28px", borderRadius: 9,
                      background: canNext() ? G : "#d4d4d8",
                      color: canNext() ? "#111" : "#fff",
                      border: "none", fontSize: 14, fontWeight: 700,
                      cursor: canNext() ? "pointer" : "not-allowed",
                      fontFamily: "inherit",
                      transition: "background 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={(e) => canNext() && ((e.currentTarget as HTMLElement).style.background = "#a3e635")}
                    onMouseLeave={(e) => canNext() && ((e.currentTarget as HTMLElement).style.background = G)}
                  >
                    Request Service 🚀
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* ── RIGHT: Testimonial + info ──────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Testimonial card */}
          <div style={{
            background: "#fff", borderRadius: 14, padding: "28px 24px",
            border: `1px solid ${BORDER}`,
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}>
            <Stars n={TESTIMONIAL.stars} />
            <p style={{ fontSize: 13.5, color: "#333", lineHeight: 1.75, marginBottom: 20, fontStyle: "italic" }}>
              &ldquo;{TESTIMONIAL.quote}&rdquo;
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: GB, border: `1.5px solid ${G}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 700, color: "#4d7c0f",
              }}>
                {TESTIMONIAL.name[0]}
              </div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{TESTIMONIAL.name}</p>
                <p style={{ fontSize: 12, color: "#888" }}>{TESTIMONIAL.location}</p>
              </div>
            </div>
          </div>

          {/* Info cards */}
          {[
            { icon: "⚡", title: "Fast Turnaround",   desc: "Book in 24 hrs, fly in 48 hrs." },
            { icon: "🌱", title: "Eco-Friendly",       desc: "30% less chemical usage vs ground spraying." },
            { icon: "📊", title: "Detailed Reports",  desc: "Field maps and coverage analytics included." },
          ].map((c) => (
            <div key={c.title} style={{
              background: "#fff", borderRadius: 12, padding: "20px",
              border: `1px solid ${BORDER}`,
              display: "flex", gap: 14, alignItems: "flex-start",
            }}>
              <span style={{ fontSize: 22, lineHeight: 1, flexShrink: 0 }}>{c.icon}</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111", marginBottom: 4 }}>{c.title}</p>
                <p style={{ fontSize: 12, color: "#777", lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
