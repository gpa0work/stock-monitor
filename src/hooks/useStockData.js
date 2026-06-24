import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchQuotes } from '../api/yahoo'

const INTERVAL = 30000 // 30 seconds

export function useStockData(symbols) {
  const [quotes, setQuotes] = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const timerRef = useRef(null)

  const refresh = useCallback(async () => {
    if (!symbols.length) return
    setLoading(true)
    setError(null)
    try {
      const results = await fetchQuotes(symbols)
      setQuotes(prev => {
        const next = { ...prev }
        results.forEach(q => { next[q.symbol] = q })
        return next
      })
      setLastUpdated(new Date())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [symbols.join(',')])

  useEffect(() => {
    refresh()
    timerRef.current = setInterval(refresh, INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [refresh])

  return { quotes, loading, error, lastUpdated, refresh }
}
