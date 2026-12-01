const VOWELS = /[aeiouy]/gi;

/** Dotted local-parts like q.o.fan.eq.i.dili16@gmail.com are a bot pattern, not a person's address. */
export function looksLikeDottedSpamEmail(email: string) {
  const local = email.trim().toLowerCase().split("@")[0] ?? "";
  const parts = local.split(".").filter(Boolean);
  if (parts.length >= 5) return true;
  const singles = parts.filter((part) => part.length === 1).length;
  if (singles >= 3) return true;
  if (parts.length < 4) return false;
  const average = parts.reduce((total, part) => total + part.length, 0) / parts.length;
  return average <= 3;
}

/** Two long Latin words with almost no vowels, such as "Hmhrjzk Kqtilmvl". */
export function looksLikeGibberishName(name: string) {
  if (/[\u3400-\u9fff]/.test(name)) return false;
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => /^[A-Za-z]{5,}$/.test(word));
  if (words.length < 2) return false;
  return words.every((word) => (word.match(VOWELS) || []).length / word.length < 0.22);
}

export function isAutomatedSignup(name: string, email: string) {
  return looksLikeDottedSpamEmail(email) || looksLikeGibberishName(name);
}
