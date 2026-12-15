export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Fitur", href: "#fitur" },
  { label: "Tampilan", href: "#workspace" },
  { label: "Prediksi AI", href: "#evaluasi-ai" },
  { label: "Paket", href: "#harga" },
  { label: "FAQ", href: "#faq" },
];

/** Contoh sektor & skala operasional yang dapat memakai dan menyesuaikan Preddiee */
export const INDUSTRY_SECTORS = [
  "MANUFAKTUR & PABRIK",
  "RITEL & F&B",
  "LOGISTIK & GUDANG",
  "PERKANTORAN",
  "DISTRIBUSI",
  "KESEHATAN & KLINIK",
  "PERHOTELAN",
  "JASA & AGENSI",
  "KONSTRUKSI",
  "PENDIDIKAN",
] as const;

export interface BentoFeature {
  id: string;
  title: string;
  description: string;
  icon: "smartphone" | "brain" | "wallet" | "shield";
}

export const BENTO_FEATURES_LEFT: BentoFeature[] = [
  {
    id: "absensi",
    title: "Absensi GPS, selfie, dan jadwal shift",
    description:
      "Karyawan cukup absen dari HP dengan verifikasi lokasi GPS dan foto selfie. Tim HR juga bisa mengatur jadwal shift kompleks serta impor atau ekspor rekap Excel.",
    icon: "smartphone",
  },
  {
    id: "prediksi",
    title: "Prediksi ketidakhadiran AI",
    description:
      "AI mendeteksi potensi karyawan yang berisiko tidak hadir dalam 7 hari kerja ke depan, lengkap dengan faktor pemicunya agar HR bisa menyiapkan pengganti lebih awal.",
    icon: "brain",
  },
];

export const BENTO_FEATURES_RIGHT: BentoFeature[] = [
  {
    id: "payroll",
    title: "Payroll otomatis PPh 21 TER dan BPJS",
    description:
      "Hitung gaji pokok, tunjangan, lembur, potongan keterlambatan, prorata, 5 program BPJS, dan PPh 21 TER sesuai PTKP hingga ekspor transfer bank dan slip gaji digital.",
    icon: "wallet",
  },
  {
    id: "custom",
    title: "Bisa custom sesuai aturan perusahaan",
    description:
      "Alur persetujuan cuti dan lembur, struktur departemen, komponen gaji, aturan denda, hingga fitur khusus dapat disesuaikan agar mengikuti cara kerja tim Anda.",
    icon: "shield",
  },
];

export const WORKFLOW_STEPS = [
  {
    number: "1",
    duration: "Hari 1–2",
    title: "Migrasi data & penyesuaian aturan",
    description:
      "Tim kami membantu impor data karyawan dari Excel sekaligus menyusun struktur departemen, pola shift, radius GPS, komponen payroll, dan alur persetujuan Anda.",
  },
  {
    number: "2",
    duration: "Hari 3–5",
    title: "Uji coba di satu departemen",
    description:
      "Karyawan langsung mencoba absen GPS, foto selfie, dan pengajuan cuti atau lembur lewat browser HP tanpa unduh aplikasi, sambil tim HR menguji persetujuan.",
  },
  {
    number: "3",
    duration: "Minggu 2",
    title: "Go-live payroll & prediksi AI",
    description:
      "Jalankan perhitungan payroll PPh 21 TER dan BPJS untuk seluruh karyawan, lalu aktifkan prediksi ketidakhadiran AI untuk memantau risiko kekosongan shift.",
  },
];

export interface CustomScenario {
  id: string;
  sector: string;
  challenge: string;
  solution: string;
  tags: string[];
  icon: "factory" | "store" | "truck" | "building";
}

export const CUSTOM_SCENARIOS: CustomScenario[] = [
  {
    id: "manufaktur",
    sector: "Manufaktur & pabrik",
    challenge:
      "Pola 3 shift bergilir, potongan keterlambatan bertingkat, dan premi hadir penuh sering membuat rekap Excel rawan salah hitung.",
    solution:
      "Aturan grup shift, toleransi telat, potongan otomatis, hingga premi kehadiran diset langsung ke rumus payroll dan dipantau prediksi ketidakhadiran AI.",
    tags: ["Multi-shift 24 jam", "Denda bertingkat", "Premi hadir"],
    icon: "factory",
  },
  {
    id: "ritel",
    sector: "Ritel, F&B & multi-cabang",
    challenge:
      "Karyawan tersebar di banyak outlet dengan jadwal tukar shift dinamis sehingga absensi sulit diawasi dari kantor pusat.",
    solution:
      "Tetapkan radius lokasi GPS khusus tiap cabang, atur persetujuan berjenjang per kepala gerai, dan gabungkan rekap lembur otomatis ke payroll pusat.",
    tags: ["Radius GPS per cabang", "Tukar shift", "Rekap terpusat"],
    icon: "store",
  },
  {
    id: "logistik",
    sector: "Logistik & gudang",
    challenge:
      "Jadwal lembur operasional malam, koreksi absen petugas lapangan, dan ratusan kontrak PKWT sering tercecer di catatan terpisah.",
    solution:
      "Pengajuan lembur dan koreksi absen diproses lewat Portal Karyawan dengan verifikasi kepala departemen serta pengingat jatuh tempo kontrak PKWT.",
    tags: ["Shift malam", "Koreksi lapangan", "Pengingat PKWT"],
    icon: "truck",
  },
  {
    id: "perkantoran",
    sector: "Perkantoran & jasa",
    challenge:
      "Tunjangan berbasis jabatan, cuti prorata karyawan baru, dan format file transfer bank internal tidak cocok dengan template HRIS kaku.",
    solution:
      "Komponen tunjangan, aturan prorata, hak akses per departemen, hingga format ekspor transfer bank dan laporan Excel disesuaikan mengikuti SOP Anda.",
    tags: ["Komponen gaji custom", "Cuti prorata", "Ekspor bank & Excel"],
    icon: "building",
  },
];

export type WorkspaceModuleId = "absensi" | "prediksi" | "payroll" | "approval";

export interface WorkspaceModule {
  id: WorkspaceModuleId;
  title: string;
  description: string;
}

export const WORKSPACE_MODULES: WorkspaceModule[] = [
  {
    id: "absensi",
    title: "Absensi online dan pengaturan shift",
    description:
      "Pantau kehadiran dan jadwal shift seluruh departemen secara langsung di Portal Admin HR, sementara karyawan mencatat jam masuk dan pulang dari HP dengan GPS dan selfie.",
  },
  {
    id: "prediksi",
    title: "Prediksi ketidakhadiran AI",
    description:
      "Lihat daftar karyawan dan departemen dengan risiko absen rendah, sedang, atau tinggi untuk 7 hari ke depan beserta alasan utamanya di Portal Admin HR, sementara karyawan memantau riwayat absensi bulanannya di HP.",
  },
  {
    id: "payroll",
    title: "Payroll PPh 21 TER, BPJS, dan pengumuman HR",
    description:
      "Proses gaji bulanan sesuai PTKP, lembur, potongan keterlambatan, dan 5 program BPJS hingga ekspor transfer bank dan slip gaji di Portal Admin HR, serta sampaikan pengumuman resmi ke HP karyawan.",
  },
  {
    id: "approval",
    title: "Database karyawan, kontrak, dan pengajuan",
    description:
      "Kelola data karyawan, pengingat kontrak PKWT, dan riwayat kerja di Portal Admin HR, sementara pengajuan cuti, lembur, dan koreksi absen diproses langsung dari Portal Karyawan.",
  },
];

export interface ComparisonRow {
  aspect: string;
  standardHris: string;
  preddie: string;
}

export const HRIS_COMPARISON_ROWS: ComparisonRow[] = [
  {
    aspect: "Absensi, shift, cuti, dan payroll",
    standardHris:
      "Tersedia untuk pencatatan harian dan rekap gaji bulanan.",
    preddie:
      "Lengkap (GPS, selfie, multi-shift, PPh 21 TER, 5 BPJS) dan langsung terhubung ke prediksi AI.",
  },
  {
    aspect: "Antisipasi absen mendadak",
    standardHris:
      "Baru terlihat di hari H saat karyawan tidak masuk atau shift sudah kosong.",
    preddie:
      "Prediksi AI memetakan risiko ketidakhadiran 7 hari ke depan lengkap dengan alasan utamanya.",
  },
  {
    aspect: "Penyesuaian aturan & fitur custom",
    standardHris:
      "Umumnya kaku mengikuti template bawaan sehingga tim harus menyesuaikan sistem.",
    preddie:
      "Bisa custom pola shift, komponen payroll, alur persetujuan, laporan, hingga modul tambahan.",
  },
  {
    aspect: "Akses Portal Karyawan di HP",
    standardHris:
      "Sering mengharuskan karyawan mengunduh aplikasi tambahan di tiap perangkat.",
    preddie:
      "Ringan dibuka langsung dari browser HP dan bisa dipasang ke layar utama tanpa Play Store/App Store.",
  },
  {
    aspect: "Opsi server & kendali data",
    standardHris:
      "Terkunci di server cloud bersama milik penyedia layanan.",
    preddie:
      "Tersedia pilihan cloud terkelola maupun pemasangan di server internal perusahaan Anda.",
  },
];

export interface TrustPillar {
  title: string;
  description: string;
  icon: "shield" | "server" | "sliders";
}

export const SECURITY_TRUST_PILLARS: TrustPillar[] = [
  {
    title: "Hak akses peran & log audit",
    description:
      "Data gaji, kontrak, dan absensi hanya bisa diakses sesuai peran (Super Admin, HR, Karyawan) dengan riwayat perubahan yang tercatat.",
    icon: "shield",
  },
  {
    title: "Cloud atau server perusahaan sendiri",
    description:
      "Pilih penerapan cloud agar cepat dipakai, atau pasang di server internal perusahaan Anda untuk kontrol penuh atas data SDM.",
    icon: "server",
  },
  {
    title: "Bantuan migrasi data & kustomisasi",
    description:
      "Tim kami membantu memindahkan data karyawan dari Excel serta menyesuaikan aturan shift, potongan keterlambatan, dan payroll Anda.",
    icon: "sliders",
  },
];

/** Highlight kemampuan prediksi ketidakhadiran AI */
export const AI_HIGHLIGHT_METRICS = [
  {
    label: "Jangkauan peringatan dini",
    value: 7,
    suffix: " hari",
    separator: "",
    caption:
      "Memetakan potensi ketidakhadiran hingga 7 hari kerja ke depan agar tim operasional sempat menyiapkan pengganti shift.",
    icon: "database" as const,
  },
  {
    label: "Akurasi uji pada data nyata",
    value: 76,
    suffix: "%",
    separator: "",
    caption:
      "Diukur pada riwayat kehadiran karyawan sebenarnya, dengan tingkat kejadian absen hampir 3x lebih tinggi di kategori risiko tinggi.",
    icon: "activity" as const,
  },
  {
    label: "Kategori prioritas risiko",
    value: 3,
    suffix: " tingkat",
    separator: "",
    caption:
      "Setiap karyawan dikelompokkan otomatis menjadi risiko rendah, sedang, atau tinggi agar tindak lanjut lebih terarah.",
    icon: "users" as const,
  },
];

/** 5 indikator utama yang dibaca AI untuk memprediksi ketidakhadiran */
export const TOP_RISK_FACTORS = [
  {
    id: "dept_rate",
    label: "Tren ketidakhadiran di departemen terkait",
    strength: "Paling kuat",
    pct: 100,
  },
  {
    id: "emp_rate",
    label: "Riwayat kehadiran masing-masing karyawan",
    strength: "Sangat kuat",
    pct: 86,
  },
  {
    id: "department",
    label: "Pola jadwal dan beban kerja departemen",
    strength: "Kuat",
    pct: 58,
  },
  {
    id: "last_30d",
    label: "Frekuensi tidak hadir dalam 30 hari terakhir",
    strength: "Cukup kuat",
    pct: 50,
  },
  {
    id: "days_since",
    label: "Jarak waktu sejak terakhir tidak hadir",
    strength: "Cukup kuat",
    pct: 49,
  },
];

export const ROLE_PERSPECTIVES = [
  {
    role: "Tim HR",
    surface: "Portal Admin HR",
    initials: "HR",
    summary:
      "Kelola database karyawan, jadwal shift, persetujuan cuti dan lembur, hitung payroll PPh 21 & BPJS, pantau kontrak PKWT, serta cek peringatan prediksi ketidakhadiran AI dalam satu dashboard.",
    highlights: [
      "Proses cuti, lembur, dan koreksi absen lebih cepat",
      "Hitung gaji, pajak, dan BPJS otomatis hingga transfer bank",
      "Pantau prediksi ketidakhadiran AI 7 hari ke depan beserta alasannya",
    ],
  },
  {
    role: "Karyawan",
    surface: "Portal Karyawan di HP",
    initials: "KR",
    summary:
      "Absen masuk dan pulang dengan GPS serta selfie, cek riwayat kehadiran, ajukan cuti atau lembur secara mandiri, baca pengumuman kantor, dan unduh slip gaji kapan saja.",
    highlights: [
      "Absensi harian praktis langsung dari HP",
      "Ajukan cuti, izin, lembur, dan koreksi tanpa formulir kertas",
      "Akses slip gaji digital, sisa cuti, dan pengumuman kantor",
    ],
  },
  {
    role: "Admin & Manajemen",
    surface: "Pengaturan & tata kelola",
    initials: "AM",
    summary:
      "Atur hak akses akun, kebijakan payroll, lokasi kerja, dan penyesuaian aturan perusahaan, lengkap dengan log audit untuk menjaga keamanan data.",
    highlights: [
      "Kontrol hak akses tiap admin dan departemen secara terpisah",
      "Sesuaikan aturan shift, PTKP, tunjangan, dan radius GPS",
      "Riwayat perubahan tercatat rapi di log audit",
    ],
  },
];

export interface DeploymentPlan {
  id: string;
  name: string;
  subtitle: string;
  scopeLabel: string;
  scopeUnit: string;
  highlighted: boolean;
  cta: string;
  features: string[];
}

export const DEPLOYMENT_PLANS: DeploymentPlan[] = [
  {
    id: "core-hris",
    name: "HRIS Standar",
    subtitle:
      "Semua fitur HRIS inti untuk merapikan absensi, cuti, dan payroll, tetap fleksibel disesuaikan dengan aturan perusahaan Anda.",
    scopeLabel: "Modul inti",
    scopeUnit: "Bisa custom",
    highlighted: false,
    cta: "Jadwalkan demo paket standar",
    features: [
      "Portal Admin HR di web dan Portal Karyawan di HP",
      "Absensi GPS, selfie, jadwal shift, dan impor/ekspor Excel",
      "Pengajuan cuti, izin, lembur, koreksi absen, dan pengumuman",
      "Payroll Indonesia lengkap (PPh 21 TER, PTKP, 5 program BPJS, slip gaji)",
      "Database karyawan, pengingat kontrak, dan kustomisasi kebijakan",
    ],
  },
  {
    id: "full-predictive",
    name: "HRIS + Prediksi AI",
    subtitle:
      "Paket lengkap HRIS operasional ditambah prediksi ketidakhadiran AI dan opsi kustomisasi penuh untuk kebutuhan bisnis Anda.",
    scopeLabel: "Paket lengkap",
    scopeUnit: "HRIS + AI + Custom",
    highlighted: true,
    cta: "Jadwalkan demo paket lengkap",
    features: [
      "Seluruh fitur HRIS Standar (Portal Admin HR + Portal Karyawan)",
      "Prediksi ketidakhadiran AI 7 hari kerja otomatis dari data absensi",
      "Penjelasan faktor penyebab risiko untuk setiap karyawan dan departemen",
      "Penyesuaian prediksi mengikuti pola kehadiran perusahaan Anda",
      "Kustomisasi alur persetujuan, komponen payroll, laporan, hingga modul baru",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Apa bedanya Preddiee dengan software HRIS pada umumnya?",
    answer:
      "Preddiee menyediakan seluruh fitur HRIS yang biasa dipakai perusahaan, mulai dari absensi, shift, cuti, lembur, hingga payroll PPh 21 dan BPJS. Bedanya, Preddiee dilengkapi prediksi ketidakhadiran AI dan sistemnya bisa dikustomisasi agar mengikuti aturan kerja perusahaan Anda.",
  },
  {
    question: "Bagian apa saja yang bisa dikustomisasi di Preddiee?",
    answer:
      "Hampir semua aturan operasional bisa disesuaikan, termasuk struktur organisasi, pola shift, komponen tunjangan dan potongan gaji, alur persetujuan bertingkat, format laporan Excel atau transfer bank, hingga penambahan modul khusus sesuai kebutuhan perusahaan.",
  },
  {
    question: "Bagaimana cara kerja prediksi ketidakhadiran AI di Preddiee?",
    answer:
      "AI mempelajari riwayat kehadiran di perusahaan Anda, lalu mengelompokkan potensi ketidakhadiran untuk 7 hari kerja ke depan ke dalam tingkat rendah, sedang, dan tinggi. Setiap peringatan selalu disertai alasan utamanya agar tim HR dan supervisor mudah mengambil langkah.",
  },
  {
    question: "Apakah karyawan harus mengunduh aplikasi di Play Store atau App Store?",
    answer:
      "Tidak perlu. Portal Karyawan bisa dibuka langsung lewat browser HP dan dipasang ke layar utama seperti aplikasi biasa untuk absen GPS dan selfie, mengajukan cuti atau lembur, serta mengunduh slip gaji.",
  },
  {
    question: "Apakah payroll Preddiee sudah sesuai aturan PPh 21 TER dan BPJS?",
    answer:
      "Ya. Perhitungan gaji sudah mendukung PPh 21 TER sesuai status PTKP, 5 program BPJS (Kesehatan, JHT, JP, JKK, JKM), prorata, lembur, potongan keterlambatan, hingga ekspor file transfer bank.",
  },
];

export const FOOTER_LINKS = {
  platform: [
    { label: "Tampilan aplikasi", href: "#workspace" },
    { label: "Prediksi ketidakhadiran AI", href: "#evaluasi-ai" },
    { label: "Skenario kustomisasi", href: "#kustomisasi" },
    { label: "Estimasi hemat waktu", href: "#kalkulator" },
  ],
  solusi: [
    { label: "Fitur utama HRIS", href: "#fitur" },
    { label: "Perbandingan & keamanan", href: "#solusi" },
    { label: "Hak akses & peran", href: "#peran" },
  ],
  informasi: [
    { label: "Alur implementasi", href: "#implementasi" },
    { label: "Pilihan paket", href: "#harga" },
    { label: "Pertanyaan umum (FAQ)", href: "#faq" },
    { label: "Jadwalkan demo", href: "#kontak-demo" },
  ],
};
