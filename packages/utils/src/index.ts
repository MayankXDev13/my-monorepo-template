export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US");
}

export function slugify(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-");
}
