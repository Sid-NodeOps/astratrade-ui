import React, { useState } from 'react'

const orderTypes = ['Market', 'Limit', 'Stop']

export default function OrderForm({ currentPrice }) {
  const [orderType, setOrderType] = useState('Market')
  const [price, setPrice] = useState(currentPrice.toString())
  const [size, setSize] = useState('')
  const [sliderValue, setSliderValue] = useState(0)
  const [showTpSl, setShowTpSl] = useState(false)
  const [takeProfit, setTakeProfit] = useState('')
  const [stopLoss, setStopLoss] = useState('')

  return (
    <div className="w-80 flex flex-col bg-dark-800 flex-shrink-0">
      <div className="p-3 border-b border-dark-600">
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-2 cursor-pointer hover:bg-dark-600 px-2 py-1 rounded transition">
            <span className="text-white text-sm font-medium">Cross</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </div>
          <div className="flex items-center gap-2 cursor-pointer hover:bg-dark-600 px-2 py-1 rounded transition">
            <span className="text-white text-sm font-medium">20x</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </div>
        </div>
        <div className="flex gap-2">
          {orderTypes.map(type => (
            <button
              key={type}
              onClick={() => setOrderType(type)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${
                orderType === type
                  ? 'text-white bg-dark-600'
                  : 'text-gray-400 hover:bg-dark-600'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-gray-400">Available</span>
          <span className="text-sm text-white">0.00 USDT</span>
        </div>

        {orderType !== 'Market' && (
          <div className="mb-3">
            <label className="text-xs text-gray-500 mb-1 block">Price</label>
            <div className="relative">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2.5 text-white text-sm focus:border-accent focus:outline-none"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">USDT</span>
            </div>
          </div>
        )}

        {orderType === 'Market' && (
          <div className="mb-3">
            <label className="text-xs text-gray-500 mb-1 block">Price</label>
            <div className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2.5 text-gray-400 text-sm">
              Market Price
            </div>
          </div>
        )}

        <div className="mb-3">
          <label className="text-xs text-gray-500 mb-1 block">Size</label>
          <div className="relative">
            <input
              type="number"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="0.00"
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2.5 text-white text-sm focus:border-accent focus:outline-none"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <select className="bg-transparent text-white text-sm focus:outline-none cursor-pointer">
                <option value="USDT">USDT</option>
                <option value="BTC">BTC</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={(e) => setSliderValue(e.target.value)}
            className="w-full h-1 bg-dark-600 rounded-lg appearance-none cursor-pointer accent-accent"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </div>

        <div className="mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showTpSl}
              onChange={(e) => setShowTpSl(e.target.checked)}
              className="w-4 h-4 rounded border-dark-600 bg-dark-700 text-accent focus:ring-accent focus:ring-offset-0"
            />
            <span className="text-sm text-gray-400">TP/SL</span>
          </label>
        </div>

        {showTpSl && (
          <div className="space-y-3 mb-4">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Take Profit</label>
              <div className="relative">
                <input
                  type="number"
                  value={takeProfit}
                  onChange={(e) => setTakeProfit(e.target.value)}
                  placeholder="TP Price"
                  className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white text-sm focus:border-accent focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">USDT</span>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Stop Loss</label>
              <div className="relative">
                <input
                  type="number"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(e.target.value)}
                  placeholder="SL Price"
                  className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white text-sm focus:border-accent focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">USDT</span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mb-4">
          <button className="py-3 bg-bullish hover:bg-green-600 text-white font-semibold rounded-lg transition">
            Buy / Long
          </button>
          <button className="py-3 bg-bearish hover:bg-red-600 text-white font-semibold rounded-lg transition">
            Sell / Short
          </button>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Order Value</span>
            <span className="text-white">-- USDT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Margin Required</span>
            <span className="text-white">-- USDT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Est. Liq. Price</span>
            <span className="text-white">--</span>
          </div>
        </div>
      </div>

      <div className="p-3 border-t border-dark-600">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Account</span>
          <div className="flex gap-2">
            <button className="text-xs text-accent hover:underline">Deposit</button>
            <button className="text-xs text-accent hover:underline">Withdraw</button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Wallet Balance</span>
          <span className="text-sm text-white font-medium">0.00 USDT</span>
        </div>
      </div>
    </div>
  )
}