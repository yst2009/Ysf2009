const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://protofilo-xi.vercel.app";

export const SITE_URL = raw.replace(/\/+$/, "");

export const SITE_HOST = new URL(SITE_URL).host.toLowerCase();
