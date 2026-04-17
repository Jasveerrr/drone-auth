"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ── Video data ──────────────────────────────────────────── */
const VIDEOS = [
  {
    id: "7LzMczaDoB0",
    title: "Farm with Drones",
    label: "Your health won't be affected by pesticides anymore",
  },
  {
    id: "fehYh8-qdSc",
    title: "Precision Chemical Spread",
    label: "With drones, chemicals are spread equally across the crop",
  },
  {
    id: "TolZ20tO1hE",
    title: "Monthly ₹60K Income",
    label: "From unstable income to Monthly 60K — a rural success story",
  },
  {
    id: "mC6Qf4KC2UQ",
    title: "Every Farmer Should Know",
    label: "Every farmer should start using drones in farming",
  },
  {
    id: "DrFPskV6bmE",
    title: "Cost from ₹2000 to ₹500",
    label: "From 2000 rupees to spray an acre to just 500 rupees",
  },
];

/* ── Animation variants ──────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ── Play icon ───────────────────────────────────────────── */
function PlayIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="none"
      aria-hidden
    >
      <circle cx="32" cy="32" r="32" fill="rgba(220,38,38,0.88)" />
      <polygon points="26,20 50,32 26,44" fill="white" />
    </svg>
  );
}

/* ── Video card ──────────────────────────────────────────── */
function VideoCard({
  video,
  onClick,
}: {
  video: (typeof VIDEOS)[0];
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 14,
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
        boxShadow: hovered
          ? "0 16px 48px rgba(0,0,0,0.18)"
          : "0 2px 16px rgba(0,0,0,0.08)",
        transform: hovered ? "scale(1.025)" : "scale(1)",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
        background: "#111",
        aspectRatio: "16/9",
      }}
    >
      {/* Thumbnail */}
      <img
        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
        alt={video.title}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          filter: hovered ? "brightness(0.70)" : "brightness(0.82)",
          transition: "filter 0.25s ease",
        }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Play button center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: hovered ? "scale(1.12)" : "scale(1)",
          transition: "transform 0.25s ease",
        }}
      >
        <PlayIcon />
      </div>

      {/* Label bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "10px 14px",
          pointerEvents: "none",
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.92)",
            fontWeight: 500,
            lineHeight: 1.4,
            margin: 0,
          }}
        >
          {video.label}
        </p>
      </div>
    </motion.div>
  );
}

/* ── Modal ───────────────────────────────────────────────── */
function VideoModal({
  videoId,
  onClose,
}: {
  videoId: string | null;
  onClose: () => void;
}) {
  /* Lock body scroll when open */
  useEffect(() => {
    if (videoId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [videoId]);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!videoId) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.82)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      {/* Inner container — stop propagation so clicking video doesn't close */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 900,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
          background: "#000",
          animation: "scaleIn 0.22s ease",
        }}
      >
        {/* 16:9 aspect ratio wrapper */}
        <div style={{ position: "relative", paddingTop: "56.25%" }}>
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: "none",
            }}
          />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close video"
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgba(0,0,0,0.65)",
            border: "1.5px solid rgba(255,255,255,0.25)",
            color: "#fff",
            fontSize: 18,
            lineHeight: "36px",
            textAlign: "center",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(0,0,0,0.90)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(0,0,0,0.65)")
          }
        >
          ✕
        </button>
      </div>

      {/* Keyframe styles injected inline */}
      <style>{`
        @keyframes fadeIn  { from { opacity: 0 }               to { opacity: 1 } }
        @keyframes scaleIn { from { transform: scale(0.93) }   to { transform: scale(1) } }
      `}</style>
    </div>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export default function SuccessStories() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <section style={{ padding: "100px 0", background: "#EEF6F6" }}>
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}
        >
          {/* Header */}
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 56 }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.15em",
                color: "#6b9e9e",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Real Farmers · Real Results
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 700,
                color: "#111111",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Success Stories
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "#666666",
                lineHeight: 1.7,
              }}
            >
              Drones Harvesting Prosperity in Modern Farming
            </p>
          </motion.div>

          {/* Grid — top row: 3 cards, bottom row: 2 centered */}
          <motion.div
            variants={stagger}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {VIDEOS.slice(0, 3).map((v) => (
              <VideoCard
                key={v.id}
                video={v}
                onClick={() => setActiveId(v.id)}
              />
            ))}
          </motion.div>

          <motion.div
            variants={stagger}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 20,
              marginTop: 20,
              maxWidth: 800,
              margin: "20px auto 0",
            }}
          >
            {VIDEOS.slice(3).map((v) => (
              <VideoCard
                key={v.id}
                video={v}
                onClick={() => setActiveId(v.id)}
              />
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Modal — portal-like, outside section flow */}
      <VideoModal videoId={activeId} onClose={() => setActiveId(null)} />
    </>
  );
}
