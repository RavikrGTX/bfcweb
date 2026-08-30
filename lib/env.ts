const envUrl = (value: string | undefined, fallback: string) =>
  (value?.replace(/\/$/, "") || fallback);

export function getCmsUrl() {
  return envUrl(process.env.NEXT_PUBLIC_CMS_URL, "");
}

export function getSiteUrl() {
  return envUrl(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3001");
}

export function getRevalidateSecret() {
  return process.env.REVALIDATE_SECRET || undefined;
}
