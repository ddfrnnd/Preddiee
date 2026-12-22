export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://preddiee.tech";

export const SITE_NAME = "Preddiee";
export const SITE_TITLE =
  "Preddiee — Sistem HRIS Indonesia dengan prediksi AI, bisa custom";
export const SITE_DESCRIPTION =
  "Sistem HRIS untuk kelola absensi, shift, cuti, lembur, dan payroll PPh 21 TER serta BPJS. Dilengkapi prediksi ketidakhadiran AI dan dapat disesuaikan dengan perusahaan Anda.";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
  "6285842053175";

export const WHATSAPP_DISPLAY = "+62 858-4205-3175";
