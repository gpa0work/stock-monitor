const BASE = 'http://localhost:3001'

export async function fetchQuotes(symbols) {
  if (!symbols.length) return []
  const url = `${BASE}/quotes?symbols=${symbols.join(',')}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
