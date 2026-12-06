/** Two-letter initials for avatar placeholders, ignoring titles such as Dr. and Capt. */
export function initials(name: string) {
  return name
    .replace(/\b(Dr|Capt|Hon|Mr|Mrs|Ms)\.\s*/g, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .filter((_, i, a) => i === 0 || i === a.length - 1)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export const yearsSince1972 = () => new Date().getFullYear() - 1972;
