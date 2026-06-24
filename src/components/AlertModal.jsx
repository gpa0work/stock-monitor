import { useState } from 'react'
import { X, Bell, Trash2 } from 'lucide-react'

export function AlertModal({ symbol, currentPrice, alerts, onAdd, onRemove, onClose }) {
  const [target, setTarget] = useState('')
  const [condition, setCondition] = useState('above')

  const submit = () => {
    if (!target || isNaN(Number(target))) return
    onAdd(symbol, target, condition)
    setTarget('')
  }

  const symbolAlerts = alerts.filter(a => a.symbol === symbol)

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-white font-semibold text-lg flex items-center gap-2"><Bell size={18} /> 價格警報</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20} /></button>
        </div>
        <div className="text-slate-400 text-sm mb-4">{symbol} · 現價 {currentPrice?.toFixed(2)}</div>

        <div className="flex gap-2 mb-3">
          <select value={condition} onChange={e => setCondition(e.target.value)}
            className="bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-500">
            <option value="above">漲到</option>
            <option value="below">跌到</option>
          </select>
          <input
            autoFocus
            value={target}
            onChange={e => setTarget(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="目標價格"
            type="number"
            className="flex-1 bg-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-yellow-500 placeholder-slate-500"
          />
          <button onClick={submit} className="bg-yellow-500 hover:bg-yellow-400 text-black font-medium rounded-lg px-3 py-2 text-sm transition-colors">
            設定
          </button>
        </div>

        {symbolAlerts.length > 0 && (
          <div className="mt-4">
            <div className="text-xs text-slate-500 mb-2">已設定警報</div>
            <div className="flex flex-col gap-2">
              {symbolAlerts.map(a => (
                <div key={a.id} className="flex justify-between items-center bg-slate-700 rounded-lg px-3 py-2">
                  <span className="text-sm text-slate-200">
                    {a.condition === 'above' ? '漲到' : '跌到'} <span className="text-yellow-400 font-medium">{a.target}</span>
                  </span>
                  <button onClick={() => onRemove(a.id)} className="text-slate-500 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
