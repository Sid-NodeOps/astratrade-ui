import React from 'react'

export default function TradingInfoBar({ currentPrice, markPrice }) {
  const formatPrice = (price) => price.toLocaleString('en-US', { minimumFractionDigits: 1 })

  return (
    <div className="h-12 bg-dark-800 border-b border-dark-600 flex items-center px-4 gap-8 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
          ₿
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold">BTC/USDT</span>
            <span className="text-xs px-1.5 py-0.5 bg-blue-500/20 text-blue-400 rounded">Perp</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-8 text-sm">
        <div>
          <span className="text-2xl font-bold text-bullish">{formatPrice(currentPrice)}</span>
          <span className="text-bullish text-xs ml-2">+2.34%</span>
        </div>
        <div>
          <div className="text-gray-500 text-xs">Mark</div>
          <div className="text-white">{formatPrice(markPrice)}</div>
        </div>
        <div>
          <div className="text-gray-500 text-xs">Index</div>
          <div className="text-white">63,905.6</div>
        </div>
        <div>
          <div className="text-gray-500 text-xs">24h Volume</div>
          <div className="text-white">1.5B USDT</div>
        </div>
        <div>
          <div className="text-gray-500 text-xs">Funding</div>
          <div className="text-bullish">0.0042%</div>
        </div>
      </div>
    </div>
  )
}