export function generateId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

export function getCurrentSession(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const start = month >= 9 ? year : year - 1;
  return `${start}/${start + 1}`;
}

export function getCurrentTerm(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 9 || month <= 1) return "First";
  if (month >= 2 && month <= 5) return "Second";
  return "Summer";
}
