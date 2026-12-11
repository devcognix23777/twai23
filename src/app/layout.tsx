import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ToastProvider } from "@/components/ui/Toast";
import { DataRuntime } from "@/components/shell/DataRuntime";
import "./globals.css";

/** Geist for UI and display, Geist Mono for every number, Instrument Serif for editorial italics. */
const sans = Geist({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", display: "swap", weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "TradingWave AI — The AI that trades with discipline", template: "%s · TradingWave AI" },
  description:
    "One AI core, eight specialist agents, one engine: research, paper trade and execute live through your own broker. Real market data only.",
  applicationName: "TradingWave AI",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <ToastProvider>
            <DataRuntime />
            {children}
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
