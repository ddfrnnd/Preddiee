import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Preddiee — Software HRIS Indonesia dengan prediksi AI, bisa custom",
    template: "%s | Preddiee",
  },
  description:
    "Software HRIS untuk kelola absensi, shift, cuti, lembur, dan payroll PPh 21 TER serta BPJS. Dilengkapi prediksi ketidakhadiran berbasis AI dan bisa dicustom sesuai kebutuhan perusahaan.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
