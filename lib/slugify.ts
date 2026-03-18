export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateResumeSlug(firstName: string, lastName: string): string {
  const base = slugify(`${firstName}-${lastName}`)
  const suffix = Math.random().toString(36).substring(2, 7)
  return base ? `${base}-${suffix}` : suffix
}
