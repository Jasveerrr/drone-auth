import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DroneX — Advanced Drone Technology",
  description:
    "DroneX: Agricultural, surveillance, and industrial drones engineered for precision, power, and innovation. Find a dealer or get a custom quote.",
  keywords: [
    "DroneX",
    "agricultural drone",
    "surveillance drone",
    "industrial drone",
    "drone dealer",
    "precision drone technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ background: "#F7F7F7", color: "#111111" }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
