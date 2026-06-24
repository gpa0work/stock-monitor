import express from 'express'
import cors from 'cors'
import YahooFinance from 'yahoo-finance2'

const yf = new YahooFinance({ suppressNotices: ['yahooSurvey'] })
const app = express()
app.use(cors())

app.get('/quotes', async (req, res) => {
  const symbols = (req.query.symbols || '').split(',').filter(Boolean)
  if (!symbols.length) return res.json([])
  try {
    const results = await Promise.all(
      symbols.map(sym =>
        yf.quote(sym, {
          fields: ['regularMarketPrice', 'regularMarketChange', 'regularMarketChangePercent',
            'regularMarketOpen', 'regularMarketDayHigh', 'regularMarketDayLow',
            'regularMarketPreviousClose', 'regularMarketVolume',
            'shortName', 'currency', 'marketState', 'symbol'],
        }).catch(() => null)
      )
    )
    res.json(results.filter(Boolean))
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

app.listen(3001, () => console.log('API server on http://localhost:3001'))
