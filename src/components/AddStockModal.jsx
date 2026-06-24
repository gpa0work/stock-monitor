import { useState } from 'react'
import { X, Plus } from 'lucide-react'

const PRESETS = [
  { label: '台積電', symbol: '2330.TW' },
  { label: '鴻海', symbol: '2317.TW' },
  { label: '聯發科', symbol: '2454.TW' },
  { label: 'AAPL', symbol: 'AAPL' },
  { label: 'NVDA', symbol: 'NVDA' },
  { label: 'TSLA', symbol: 'TSLA' },
]

export function AddStockModal({ onAdd, onClose, existing }) {
  const [input, setInput] = useState('')

  const submit = (sym) => {
    const s = (sym || input).trim().toUpperCase()
    if (!s) return
    if (existing.includes(s)) { onClose(); return }
    onAdd(s)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white font-semibold text-lg">新增股票</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            autoFocus
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="輸入代號，如 2330.TW 或 AAPL"
            className="flex-1 bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
          />
          <button onClick={() => submit()} className="bg-blue-600 hover:bg-blue-500 text-white rounded-lg px-3 py-2 transition-colors">
            <Plus size={18} />
          </button>
        </div>

        <div className="text-xs text-slate-500 mb-2">快速新增</div>
        <div className="grid grid-cols-3 gap-2">
          {PRESETS.filter(p => !existing.includes(p.symbol)).map(p => (
            <button key={p.symbol} onClick={() => submit(p.symbol)}
              className="bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg px-2 py-2 text-xs text-center transition-colors">
              <div className="font-medium">{p.label}</div>
              <div className="text-slate-500">{p.symbol}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
