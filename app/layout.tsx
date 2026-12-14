import type { Metadata, Viewport } from "next";
import "./globals.css";
import PwaRegister from "@/components/pwa-register";
import OfflineAttemptSync from "@/components/offline-attempt-sync";

export const metadata: Metadata = {
  title: "NurseQuest — The Nursing Skills Academy",
  description: "Every challenge makes you a better nurse.",
  applicationName: "NurseQuest",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#17324D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><PwaRegister /><OfflineAttemptSync />{children}</body>
    </html>
  );
}
