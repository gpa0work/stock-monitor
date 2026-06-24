import { useState, useEffect, useRef } from 'react'

export function useAlerts(quotes) {
  const [alerts, setAlerts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('stock-alerts') || '[]') } catch { return [] }
  })
  const firedRef = useRef(new Set())

  useEffect(() => {
    localStorage.setItem('stock-alerts', JSON.stringify(alerts))
  }, [alerts])

  useEffect(() => {
    alerts.forEach(alert => {
      const quote = quotes[alert.symbol]
      if (!quote) return
      const price = quote.regularMarketPrice
      const key = `${alert.id}`
      if (firedRef.current.has(key)) return

      const triggered =
        (alert.condition === 'above' && price >= alert.target) ||
        (alert.condition === 'below' && price <= alert.target)

      if (triggered) {
        firedRef.current.add(key)
        const title = `${alert.symbol} 價格警報`
        const body = `現價 ${price.toFixed(2)} ${alert.condition === 'above' ? '≥' : '≤'} ${alert.target}`
        if (Notification.permission === 'granted') {
          new Notification(title, { body })
        } else {
          alert(`${title}\n${body}`)
        }
      }
    })
  }, [quotes, alerts])

  const addAlert = (symbol, target, condition) => {
    setAlerts(prev => [...prev, { id: Date.now(), symbol, target: Number(target), condition }])
  }

  const removeAlert = (id) => {
    firedRef.current.delete(String(id))
    setAlerts(prev => prev.filter(a => a.id !== id))
  }

  return { alerts, addAlert, removeAlert }
}
