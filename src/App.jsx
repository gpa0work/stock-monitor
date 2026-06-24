import { useState, useEffect } from 'react'
import { Plus, RefreshCw, Clock } from 'lucide-react'
import { useStockData } from './hooks/useStockData'
import { useAlerts } from './hooks/useAlerts'
import { StockCard } from './components/StockCard'
import { AddStockModal } from './components/AddStockModal'
import { AlertModal } from './components/AlertModal'
import './index.css'

const DEFAULT_SYMBOLS = ['2330.TW', '2317.TW', 'AAPL', 'NVDA']

function loadSymbols() {
  try { return JSON.parse(localStorage.getItem('stock-symbols') || 'null') ?? DEFAULT_SYMBOLS } catch { return DEFAULT_SYMBOLS }
}

export default function App() {
  const [symbols, setSymbols] = useState(loadSymbols)
  const [showAdd, setShowAdd] = useState(false)
  const [alertFor, setAlertFor] = useState(null)
  const { quotes, loading, error, lastUpdated, refresh } = useStockData(symbols)
  const { alerts, addAlert, removeAlert } = useAlerts(quotes)

  useEffect(() => {
    localStorage.setItem('stock-symbols', JSON.stringify(symbols))
  }, [symbols])

  useEffect(() => {
    if (Notification.permission === 'default') Notification.requestPermission()
  }, [])

  const addSymbol = (sym) => setSymbols(prev => prev.includes(sym) ? prev : [...prev, sym])
  const removeSymbol = (sym) => setSymbols(prev => prev.filter(s => s !== sym))

  const timeStr = lastUpdated
    ? lastUpdated.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : null

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <div className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-white font-bold text-xl m-0">盯盤</h1>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              {timeStr && <><Clock size={11} /><span>更新於 {timeStr}</span></>}
              {loading && <span className="text-blue-400">更新中...</span>}
              {error && <span className="text-red-400">錯誤：{error}</span>}
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={refresh} disabled={loading}
              className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg px-3 py-2 text-sm transition-colors disabled:opacity-50 cursor-pointer">
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              重新整理
            </button>
            <button onClick={() => setShowAdd(true)}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg px-3 py-2 text-sm transition-colors cursor-pointer">
              <Plus size={14} />
              新增股票
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4">
        {symbols.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p className="text-lg mb-2">還沒有追蹤任何股票</p>
            <button onClick={() => setShowAdd(true)} className="text-blue-400 hover:underline text-sm cursor-pointer">點此新增</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {symbols.map(sym => (
              <StockCard
                key={sym}
                symbol={sym}
                quote={quotes[sym]}
                alerts={alerts}
                onRemove={removeSymbol}
                onAddAlert={(symbol, price) => setAlertFor({ symbol, price })}
              />
            ))}
          </div>
        )}
      </div>

      {showAdd && (
        <AddStockModal existing={symbols} onAdd={addSymbol} onClose={() => setShowAdd(false)} />
      )}
      {alertFor && (
        <AlertModal
          symbol={alertFor.symbol}
          currentPrice={alertFor.price}
          alerts={alerts}
          onAdd={addAlert}
          onRemove={removeAlert}
          onClose={() => setAlertFor(null)}
        />
      )}
    </div>
  )
}
