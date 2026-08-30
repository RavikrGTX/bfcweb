const INDIA = "Asia/Kolkata";

export function formatEventDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: INDIA,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatEventTime(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: INDIA,
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function formatValidity(from: string | null, until: string | null) {
  const start = from
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        timeZone: INDIA,
      }).format(new Date(from))
    : null;
  const end = until
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: INDIA,
      }).format(new Date(until))
    : null;
  if (start && end) return `${start} – ${end}`;
  if (end) return `Until ${end}`;
  return null;
}

/** Display CMS price string as-is; null means contact the gym. */
export function formatPrice(price: string | null) {
  if (!price) return null;
  return price;
}
