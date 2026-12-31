import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { OsProvider } from "@/components/os/os-provider";
import { OsShell } from "@/components/os/os-shell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SWATI GRH3 — Digital Command Centre",
  description:
    "Interactive futuristic digital identity, technology universe, and explainer studio for SWATI GRH3. Learning how things work. Building what could work better.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="antialiased bg-[#050607] text-[#eceff2]">
        <OsProvider>
          <OsShell>{children}</OsShell>
        </OsProvider>
      </body>
    </html>
  );
}
