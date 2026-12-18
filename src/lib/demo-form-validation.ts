export const ALLOWED_DEMO_SCOPES = [
  "HRIS + Prediksi AI (Paket lengkap & custom)",
  "HRIS Standar (Bisa custom)",
  "Konsultasi kebutuhan custom HRIS",
] as const;

export type DemoScope = (typeof ALLOWED_DEMO_SCOPES)[number];

export interface DemoFormInput {
  name: string;
  email: string;
  company: string;
  scope: string;
}

export interface DemoFormErrors {
  name?: string;
  email?: string;
  company?: string;
  form?: string;
}

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "10minutemail.com",
  "10minutemail.net",
  "burnermail.io",
  "crazymailing.com",
  "dispostable.com",
  "dropmail.me",
  "emailondeck.com",
  "fakeinbox.com",
  "getairmail.com",
  "getnada.com",
  "grr.la",
  "guerrillamail.biz",
  "guerrillamail.com",
  "guerrillamail.de",
  "guerrillamail.info",
  "guerrillamail.net",
  "guerrillamail.org",
  "harakirimail.com",
  "inboxbear.com",
  "linshiyouxiang.net",
  "mailcatch.com",
  "maildrop.cc",
  "mailinator.com",
  "mailinator.net",
  "mailnesia.com",
  "mailsac.com",
  "mintemail.com",
  "minutemail.com",
  "moakt.com",
  "mohmal.com",
  "mytemp.email",
  "nada.email",
  "sharklasers.com",
  "spamgourmet.com",
  "temp-mail.io",
  "temp-mail.org",
  "tempinbox.com",
  "tempmail.com",
  "tempmail.net",
  "throwawaymail.com",
  "tmpmail.net",
  "tmpmail.org",
  "trashmail.com",
  "trashmail.net",
  "wegwerfmail.de",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
]);

const PLACEHOLDER_EMAIL_DOMAINS = new Set([
  "example.com",
  "example.net",
  "example.org",
  "test.com",
  "test.id",
  "test.co.id",
  "testing.com",
  "dummy.com",
  "fake.com",
  "asdf.com",
  "company.test",
  "mail.test",
  "a.com",
  "b.com",
  "c.com",
  "abc.com",
  "xyz.com",
]);

const PLACEHOLDER_VALUES = new Set([
  "test",
  "tes",
  "testing",
  "coba",
  "cobain",
  "asdf",
  "asdfg",
  "asdfgh",
  "qwerty",
  "qwert",
  "zxcvb",
  "zxcvbn",
  "abc",
  "abcd",
  "abcde",
  "abcdef",
  "xxx",
  "xxxx",
  "dummy",
  "fake",
  "spam",
  "null",
  "undefined",
  "none",
  "na",
  "n/a",
  "anon",
  "anonymous",
  "unknown",
  "admin",
  "user",
]);

/** Word-boundary profanity & spam phrases (ID & EN) checked after normalization */
const BLOCKED_WORDS = [
  // Indonesian profanity / slurs
  "anjing",
  "anjir",
  "anjay",
  "anjg",
  "ajg",
  "asu",
  "babi",
  "bangsat",
  "bgst",
  "bajingan",
  "brengsek",
  "bencong",
  "bego",
  "bodoh",
  "goblok",
  "gblk",
  "tolol",
  "idiot",
  "kampret",
  "keparat",
  "kontol",
  "kntl",
  "memek",
  "mmk",
  "ngentot",
  "ngentod",
  "ngewe",
  "entot",
  "jembut",
  "pepek",
  "perek",
  "lonte",
  "pelacur",
  "pecun",
  "sundal",
  "jablay",
  "jancok",
  "jancuk",
  "dancok",
  "cukimai",
  "pukimak",
  "kimak",
  "tai",
  "taik",
  "pantek",
  "panteq",
  "peju",
  "colmek",
  "coli",
  "bokep",
  "sange",
  // English profanity / slurs
  "fuck",
  "fucker",
  "fucking",
  "fck",
  "shit",
  "bullshit",
  "bitch",
  "bastard",
  "asshole",
  "dick",
  "pussy",
  "cunt",
  "whore",
  "slut",
  "porn",
  "porno",
  "xxx",
  "viagra",
  "casino",
];

const BLOCKED_SPAM_PHRASES = [
  "slot gacor",
  "slot88",
  "gacor88",
  "judi online",
  "situs judi",
  "agen slot",
  "promo slot",
  "daftar slot",
  "judol",
  "togel",
  "maxwin",
  "zeus slot",
  "pinjol",
  "crypto giveaway",
  "free money",
  "beli followers",
  "jual followers",
  "jasa backlink",
];

const URL_PATTERN =
  /(https?:\/\/|www\.|wa\.me\/|bit\.ly\/|t\.me\/|linktr\.ee\/|tinyurl\.com\/|s\.id\/)/i;

const COMPANY_PREFIX_PATTERN =
  /^(?:pt|cv|ud|pd|firma|koperasi|yayasan|perum)\.?\s+/i;

export function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripDiacritics(value: string): string {
  return sanitizeText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function decodeLeetspeak(token: string): string {
  return token
    .replace(/0/g, "o")
    .replace(/1/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/@/g, "a")
    .replace(/\$/g, "s");
}

function collapseElongated(value: string): string {
  return value.replace(/([a-z])\1{2,}/g, "$1$1");
}

function collapseSingle(value: string): string {
  return value.replace(/([a-z])\1+/g, "$1");
}

function matchesDomainSet(domain: string, domainSet: ReadonlySet<string>): boolean {
  if (domainSet.has(domain)) return true;
  for (const blocked of domainSet) {
    if (domain.endsWith(`.${blocked}`)) return true;
  }
  return false;
}

export function containsInappropriateContent(value: string): boolean {
  const lowered = stripDiacritics(value);
  const collapsedLowered = collapseElongated(lowered);

  for (const phrase of BLOCKED_SPAM_PHRASES) {
    if (lowered.includes(phrase) || collapsedLowered.includes(phrase)) {
      return true;
    }
  }

  // 1. Pure-letter tokens (digits act as separators, so "anjing123" -> "anjing")
  const alphaTokens = lowered
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const alphaNormalized = alphaTokens.map(collapseElongated);
  const alphaSingle = alphaTokens.map(collapseSingle);

  // 2. Mixed alphanumeric/symbol tokens (e.g. "a4nj1ng", "k0nt0l", "b4ngs4t")
  // Purely numeric tokens like "741" are intentionally skipped to prevent false positives.
  const rawTokens = lowered
    .replace(/[^a-z0-9@$\s]/g, " ")
    .split(/\s+/)
    .filter((token) => /[a-z]/.test(token) && /[0-9@$]/.test(token));
  const leetNormalized = rawTokens
    .map((token) => collapseElongated(decodeLeetspeak(token).replace(/[^a-z]/g, "")))
    .filter(Boolean);
  const leetSingle = leetNormalized.map(collapseSingle);

  for (const word of BLOCKED_WORDS) {
    if (alphaNormalized.includes(word)) return true;
    if (word.length >= 4) {
      const collapsedWord = collapseSingle(word);
      if (
        alphaSingle.includes(collapsedWord) ||
        leetNormalized.includes(word) ||
        leetSingle.includes(collapsedWord)
      ) {
        return true;
      }
    }
  }

  return false;
}

function isGibberishOrPlaceholder(
  value: string,
  options?: { stripCompanyPrefix?: boolean }
): boolean {
  const cleaned = sanitizeText(value).toLowerCase();
  if (PLACEHOLDER_VALUES.has(cleaned)) return true;
  if (options?.stripCompanyPrefix) {
    const withoutPrefix = cleaned.replace(COMPANY_PREFIX_PATTERN, "").trim();
    if (withoutPrefix && PLACEHOLDER_VALUES.has(withoutPrefix)) return true;
  }
  // 5+ identical characters in a row (e.g., "aaaaa", "11111")
  if (/(.)\1{4,}/i.test(cleaned)) return true;
  return false;
}

export function validateName(raw: string): string | undefined {
  const value = sanitizeText(raw);
  if (!value) {
    return "Isi nama lengkap Anda terlebih dahulu.";
  }
  if (value.length < 2) {
    return "Nama lengkap terlalu singkat, minimal 2 huruf.";
  }
  if (value.length > 100) {
    return "Nama terlalu panjang, maksimal 100 huruf.";
  }
  if (URL_PATTERN.test(value)) {
    return "Tulis nama lengkap saja, tanpa alamat situs atau tautan.";
  }
  if (!/^[\p{L}\s.'’,-]+$/u.test(value)) {
    return "Gunakan huruf biasa untuk nama, tanpa angka atau simbol.";
  }
  const letters = value.match(/\p{L}/gu) ?? [];
  if (letters.length < 2) {
    return "Nama lengkap minimal terdiri dari 2 huruf.";
  }
  if (isGibberishOrPlaceholder(value)) {
    return "Tulis nama asli Anda agar tim kami mudah menyapa saat menghubungi.";
  }
  if (containsInappropriateContent(value)) {
    return "Mohon gunakan bahasa yang sopan pada kolom nama.";
  }
  return undefined;
}

export function validateEmail(raw: string): string | undefined {
  const value = sanitizeText(raw).toLowerCase();
  if (!value) {
    return "Isi alamat email aktif Anda, misalnya nama@perusahaan.co.id atau nama@gmail.com.";
  }
  if (value.length > 120) {
    return "Alamat email terlalu panjang. Periksa kembali penulisan email Anda.";
  }

  const parts = value.split("@");
  if (parts.length !== 2) {
    return "Penulisan email belum tepat, misalnya nama@perusahaan.co.id atau nama@gmail.com.";
  }

  const [local, domain] = parts;
  if (
    !local ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
  ) {
    return "Alamat email belum sesuai. Periksa kembali bagian sebelum tanda @.";
  }

  if (
    !domain ||
    domain.length < 4 ||
    domain.length > 253 ||
    domain.startsWith(".") ||
    domain.endsWith(".") ||
    domain.includes("..") ||
    !domain.includes(".")
  ) {
    return "Penulisan setelah tanda @ belum tepat, misalnya @perusahaan.co.id atau @gmail.com.";
  }

  const labels = domain.split(".");
  const tld = labels[labels.length - 1] ?? "";
  const allLabelsValid = labels.every(
    (label) =>
      label.length >= 1 &&
      label.length <= 63 &&
      /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(label)
  );
  if (!allLabelsValid || !/^[a-z]{2,24}$/.test(tld)) {
    return "Akhiran alamat email belum tepat. Periksa kembali penulisan setelah tanda @.";
  }

  if (
    matchesDomainSet(domain, PLACEHOLDER_EMAIL_DOMAINS) ||
    domain.endsWith(".test") ||
    domain.endsWith(".invalid") ||
    domain.endsWith(".localhost")
  ) {
    return "Gunakan alamat email aktif yang benar-benar bisa kami hubungi.";
  }

  if (matchesDomainSet(domain, DISPOSABLE_EMAIL_DOMAINS)) {
    return "Gunakan email kantor atau email pribadi yang aktif, bukan email sementara.";
  }

  if (/(.)\1{4,}/i.test(local)) {
    return "Periksa kembali alamat email Anda agar bisa kami hubungi.";
  }

  const localNormalized = local.replace(/[._+-]/g, " ");
  if (containsInappropriateContent(localNormalized)) {
    return "Mohon gunakan alamat email yang sopan dan aktif.";
  }

  return undefined;
}

export function validateCompany(raw: string): string | undefined {
  const value = sanitizeText(raw);
  if (!value) {
    return "Isi nama perusahaan atau instansi Anda terlebih dahulu.";
  }
  if (value.length < 2) {
    return "Nama perusahaan terlalu singkat, minimal 2 huruf.";
  }
  if (value.length > 120) {
    return "Nama perusahaan terlalu panjang, maksimal 120 huruf.";
  }
  if (URL_PATTERN.test(value)) {
    return "Tulis nama perusahaan saja, tanpa alamat situs atau tautan.";
  }
  if (!/^[\p{L}\p{N}\s.&(),/'’-]+$/u.test(value)) {
    return "Gunakan huruf, angka, atau tanda baca biasa untuk nama perusahaan.";
  }
  const letters = value.match(/\p{L}/gu) ?? [];
  if (letters.length < 2) {
    return "Nama perusahaan minimal terdiri dari 2 huruf.";
  }
  if (isGibberishOrPlaceholder(value, { stripCompanyPrefix: true })) {
    return "Tulis nama perusahaan atau instansi yang sebenarnya.";
  }
  if (containsInappropriateContent(value)) {
    return "Mohon gunakan bahasa yang sopan pada kolom perusahaan.";
  }
  return undefined;
}

export function validateDemoForm(input: DemoFormInput): {
  errors: DemoFormErrors;
  sanitized: DemoFormInput;
} {
  const sanitizedScope = (ALLOWED_DEMO_SCOPES as readonly string[]).includes(
    input.scope
  )
    ? input.scope
    : ALLOWED_DEMO_SCOPES[0];

  const sanitized: DemoFormInput = {
    name: sanitizeText(input.name),
    email: sanitizeText(input.email).toLowerCase(),
    company: sanitizeText(input.company),
    scope: sanitizedScope,
  };

  const errors: DemoFormErrors = {};
  const nameError = validateName(sanitized.name);
  if (nameError) errors.name = nameError;

  const emailError = validateEmail(sanitized.email);
  if (emailError) errors.email = emailError;

  const companyError = validateCompany(sanitized.company);
  if (companyError) errors.company = companyError;

  return { errors, sanitized };
}
