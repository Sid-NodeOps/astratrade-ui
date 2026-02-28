import React, { useState, useEffect } from 'react'

function generateOrders(basePrice, count, type) {
  const orders = []
  for (let i = 0; i < count; i++) {
    const offset = type === 'ask' ? (i + 1) * (Math.random() * 3 + 1) : -(i + 1) * (Math.random() * 3 + 1)
    const price = basePrice + offset
    const size = Math.random() * 2 + 0.001
    const total = Math.random() * 15 + 0.5
    orders.push({ price, size, total })
  }
  return type === 'ask' ? orders.reverse() : orders
}

function OrderRow({ price, size, total, type, maxTotal }) {
  const percentage = (total / maxTotal) * 100
  const isBid = type === 'bid'
  
  return (
    <div className="relative grid grid-cols-3 text-xs px-3 py-1 hover:bg-white/5 cursor-pointer">
      <div
        className="absolute inset-0 opacity-15"
        style={{
          background: isBid ? '#22c55e' : '#ef4444',
          width: `${percentage}%`,
          right: 0,
          left: 'auto'
        }}
      />
      <span className={isBid ? 'text-bullish' : 'text-bearish'}>
        {price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
      </span>
      <span className="text-right text-gray-300">{size.toFixed(3)}</span>
      <span className="text-right text-gray-300">{total.toFixed(3)}</span>
    </div>
  )
}

export default function OrderBook({ currentPrice }) {
  const [asks, setAsks] = useState([])
  const [bids, setBids] = useState([])
  const [activeTab, setActiveTab] = useState('orderbook')

  useEffect(() => {
    setAsks(generateOrders(currentPrice, 15, 'ask'))
    setBids(generateOrders(currentPrice, 15, 'bid'))

    const interval = setInterval(() => {
      setAsks(generateOrders(currentPrice, 15, 'ask'))
      setBids(generateOrders(currentPrice, 15, 'bid'))
    }, 2000)

    return () => clearInterval(interval)
  }, [currentPrice])

  const maxTotal = Math.max(
    ...asks.map(o => o.total),
    ...bids.map(o => o.total)
  )

  return (
    <div className="w-72 flex flex-col border-r border-dark-600 flex-shrink-0">
      <div className="h-10 bg-dark-800 border-b border-dark-600 flex items-center px-3 flex-shrink-0">
        <button
          onClick={() => setActiveTab('orderbook')}
          className={`px-3 py-1 text-sm font-medium transition ${
            activeTab === 'orderbook'
              ? 'text-white border-b-2 border-accent'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Order Book
        </button>
        <button
          onClick={() => setActiveTab('trades')}
          className={`px-3 py-1 text-sm transition ${
            activeTab === 'trades'
              ? 'text-white border-b-2 border-accent'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Trades
        </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-3 text-xs text-gray-500 px-3 py-2 border-b border-dark-600 flex-shrink-0">
          <span>Price (USDT)</span>
          <span className="text-right">Size (BTC)</span>
          <span className="text-right">Total</span>
        </div>

        <div className="flex-1 overflow-y-auto flex flex-col-reverse">
          {asks.map((order, i) => (
            <OrderRow key={`ask-${i}`} {...order} type="ask" maxTotal={maxTotal} />
          ))}
        </div>

        <div className="px-3 py-2 bg-dark-700 border-y border-dark-600 flex items-center justify-between flex-shrink-0">
          <span className="text-lg font-bold text-bullish">
            {currentPrice.toLocaleString('en-US', { minimumFractionDigits: 1 })}
          </span>
          <span className="text-xs text-gray-500">≈ $63,867.8</span>
        </div>

        <div className="flex-1 overflow-y-auto">
          {bids.map((order, i) => (
            <OrderRow key={`bid-${i}`} {...order} type="bid" maxTotal={maxTotal} />
          ))}
        </div>
      </div>
    </div>
  )
}