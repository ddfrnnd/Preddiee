import type { Metadata } from "next";
import { StatusStateView } from "@/components/sections/status-state-view";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  description:
    "Halaman yang Anda cari tidak tersedia. Kembali ke beranda untuk melihat fitur HRIS Preddiee.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <StatusStateView
      variant="not-found"
      badge="Halaman tidak tersedia"
      title="Halaman tidak ditemukan."
      description="Tautan yang Anda buka mungkin sudah dipindahkan atau alamatnya keliru. Kembali ke beranda untuk melihat fitur HRIS Preddiee."
    />
  );
}
