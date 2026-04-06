// ---------------------------------------------------------------------------
// General-purpose utility helpers
// ---------------------------------------------------------------------------

/**
 * Combines class names, filtering out falsy values.
 * Lightweight alternative to `clsx` for simple use-cases.
 *
 * @example
 *   cn("base-class", isActive && "active", undefined)
 *   // => "base-class active"
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formats a Date (or ISO string) to a human-readable string.
 *
 * @example
 *   formatDate(new Date()) // => "January 1, 2025"
 */
export function formatDate(
  date: Date | string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
  locale = "en-US",
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, options).format(d);
}

/**
 * Returns a truncated string with an ellipsis if it exceeds `maxLength`.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength - 3)}...`;
}

/**
 * Sleeps for the given number of milliseconds (useful in dev/test).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
