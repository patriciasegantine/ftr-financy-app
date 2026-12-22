/** First letter of the first and last names: "Ana Maria Souza" becomes "AS". */
export function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const first = words.at(0)?.charAt(0) ?? ''
  const last = words.length > 1 ? (words.at(-1)?.charAt(0) ?? '') : ''

  return (first + last).toUpperCase()
}
