import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AG.Drone — Agricultural Precision Drones",
  description:
    "AG.Drone DHMR-3200: The world's most advanced agricultural precision drone. Spray nozzle arrays, HD camera, LiDAR sensing, and AI-powered field automation.",
  keywords: [
    "agricultural drone",
    "precision agriculture",
    "AG.Drone",
    "DHMR-3200",
    "drone spraying",
    "LiDAR mapping",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body
        className="bg-[#0D0D0D] text-white font-[family-name:var(--font-space)]"
      >
        {children}
      </body>
    </html>
  );
}
