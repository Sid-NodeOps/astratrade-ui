import React, { useState } from 'react'

const tabs = [
  { key: 'positions', label: 'Positions', count: 0 },
  { key: 'orders', label: 'Open Orders', count: 0 },
  { key: 'orderHistory', label: 'Order History' },
  { key: 'tradeHistory', label: 'Trade History' }
]

export default function BottomPanel() {
  const [activeTab, setActiveTab] = useState('positions')

  return (
    <div className="h-48 bg-dark-800 border-t border-dark-600 flex-shrink-0">
      <div className="h-10 border-b border-dark-600 flex items-center px-4 gap-4">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`text-sm transition ${
              activeTab === tab.key
                ? 'text-white font-medium'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
            {tab.count !== undefined && ` (${tab.count})`}
          </button>
        ))}
      </div>

      <div className="h-[calc(100%-2.5rem)] flex items-center justify-center">
        <div className="text-center">
          <svg className="w-12 h-12 mx-auto text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <p className="text-gray-500 text-sm">
            {activeTab === 'positions' && 'No open positions'}
            {activeTab === 'orders' && 'No open orders'}
            {activeTab === 'orderHistory' && 'No order history'}
            {activeTab === 'tradeHistory' && 'No trade history'}
          </p>
        </div>
      </div>
    </div>
  )
}