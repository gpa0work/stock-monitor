import { TrendingUp, TrendingDown, Bell, Trash2 } from 'lucide-react'

function fmt(n, digits = 2) {
  if (n == null) return '—'
  return n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

export function StockCard({ symbol, quote, onRemove, onAddAlert, alerts }) {
  if (!quote) {
    return (
      <div className="bg-slate-800 rounded-xl p-4 flex flex-col gap-2 animate-pulse">
        <div className="h-5 bg-slate-700 rounded w-24" />
        <div className="h-8 bg-slate-700 rounded w-32" />
        <div className="h-4 bg-slate-700 rounded w-20" />
      </div>
    )
  }

  const { regularMarketPrice: price, regularMarketChange: change,
    regularMarketChangePercent: changePct, regularMarketOpen: open,
    regularMarketDayHigh: high, regularMarketDayLow: low,
    regularMarketPreviousClose: prevClose, shortName, currency, marketState } = quote

  const up = change >= 0
  const symbolAlerts = alerts.filter(a => a.symbol === symbol)

  return (
    <div className={`bg-slate-800 rounded-xl p-4 flex flex-col gap-3 border ${up ? 'border-emerald-500/30' : 'border-red-500/30'}`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">{symbol}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded ${marketState === 'REGULAR' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-600 text-slate-400'}`}>
              {marketState === 'REGULAR' ? '盤中' : marketState === 'PRE' ? '盤前' : marketState === 'POST' ? '盤後' : '休市'}
            </span>
          </div>
          <div className="text-slate-400 text-xs mt-0.5 truncate max-w-[160px]">{shortName}</div>
        </div>
        <div className="flex gap-1">
          <button onClick={() => onAddAlert(symbol, price)} className="text-slate-400 hover:text-yellow-400 transition-colors p-1" title="設定警報">
            <Bell size={15} />
          </button>
          <button onClick={() => onRemove(symbol)} className="text-slate-400 hover:text-red-400 transition-colors p-1" title="移除">
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <div className="flex items-end gap-3">
        <span className="text-2xl font-bold text-white">{fmt(price)}</span>
        <div className={`flex items-center gap-1 mb-0.5 ${up ? 'text-emerald-400' : 'text-red-400'}`}>
          {up ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="text-sm font-medium">{up ? '+' : ''}{fmt(change)} ({up ? '+' : ''}{fmt(changePct)}%)</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-400">
        <span>開盤 <span className="text-slate-300">{fmt(open)}</span></span>
        <span>昨收 <span className="text-slate-300">{fmt(prevClose)}</span></span>
        <span>最高 <span className="text-emerald-400">{fmt(high)}</span></span>
        <span>最低 <span className="text-red-400">{fmt(low)}</span></span>
      </div>

      {symbolAlerts.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {symbolAlerts.map(a => (
            <span key={a.id} className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 rounded px-2 py-0.5">
              {a.condition === 'above' ? '↑' : '↓'} {fmt(a.target)}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
