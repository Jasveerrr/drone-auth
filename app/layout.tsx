import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AntiGravity — Drone Telemetry & Aerial Research Platform",
  description:
    "Drone telemetry, flight logs, and aerial research — all in one place. Sign in to AntiGravity mission control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: '100%', width: '100%' }}>
      <body style={{ height: '100%', width: '100%', margin: 0, padding: 0, overflow: 'hidden', background: '#0a0d0a' }}>
        {children}
      </body>
    </html>
  );
}
