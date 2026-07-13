// Central site configuration. Override via NEXT_PUBLIC_* env vars.

export const SITE_DOMAIN =
  process.env.NEXT_PUBLIC_SITE_DOMAIN || "https://laima.ls";

export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+26622314567";

export const WHATSAPP_CHAT = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`;

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "team@laima.ls";

export const PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+266 2231 4567";

export const COMPANY_NAME = "Laima Logistics";

export function canonicalUrl(path = "/") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_DOMAIN}${cleanPath}`;
}
