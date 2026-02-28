import React, { useState } from 'react'

const tabs = [
  { key: 'overview', label: 'Overview' },
  { key: 'positions', label: 'Positions' },
  { key: 'orders', label: 'Orders' },
  { key: 'history', label: 'History' }
]

const assets = [
  { symbol: 'USDT', name: 'Tether', balance: 10250.50, value: 10250.50, change: 0 },
  { symbol: 'BTC', name: 'Bitcoin', balance: 0.1523, value: 9732.45, change: 2.34 },
  { symbol: 'ETH', name: 'Ethereum', balance: 2.45, value: 8575.00, change: -1.25 }
]

const positions = [
  { symbol: 'BTCUSDT', side: 'Long', size: 0.05, entryPrice: 63500.0, markPrice: 63862.0, pnl: 18.10, pnlPercent: 0.57, leverage: '20x' },
  { symbol: 'ETHUSDT', side: 'Short', size: 1.2, entryPrice: 3520.0, markPrice: 3498.5, pnl: 25.80, pnlPercent: 0.61, leverage: '10x' }
]

const orders = [
  { symbol: 'BTCUSDT', type: 'Limit', side: 'Buy', price: 62000.0, amount: 0.1, filled: 0, status: 'Open', time: '2024-01-15 14:32' },
  { symbol: 'ETHUSDT', type: 'Stop', side: 'Sell', price: 3600.0, amount: 0.5, filled: 0, status: 'Open', time: '2024-01-15 12:15' }
]

function formatCurrency(value) {
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function OverviewTab() {
  const totalBalance = assets.reduce((sum, a) => sum + a.value, 0)
  const totalPnl = positions.reduce((sum, p) => sum + p.pnl, 0)
  
  return (
    <div className="p-6">
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-dark-700 rounded-xl p-5">
          <div className="text-gray-400 text-sm mb-2">Total Balance</div>
          <div className="text-2xl font-bold text-white">${formatCurrency(totalBalance)}</div>
        </div>
        <div className="bg-dark-700 rounded-xl p-5">
          <div className="text-gray-400 text-sm mb-2">Available Balance</div>
          <div className="text-2xl font-bold text-white">${formatCurrency(10250.50)}</div>
        </div>
        <div className="bg-dark-700 rounded-xl p-5">
          <div className="text-gray-400 text-sm mb-2">Unrealized PnL</div>
          <div className={`text-2xl font-bold ${totalPnl >= 0 ? 'text-bullish' : 'text-bearish'}`}>
            {totalPnl >= 0 ? '+' : ''}{formatCurrency(totalPnl)} USDT
          </div>
        </div>
        <div className="bg-dark-700 rounded-xl p-5">
          <div className="text-gray-400 text-sm mb-2">Margin Used</div>
          <div className="text-2xl font-bold text-white">${formatCurrency(1250.00)}</div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Assets</h3>
        <div className="bg-dark-700 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-600">
                <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Asset</th>
                <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Balance</th>
                <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Value (USDT)</th>
                <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">24h Change</th>
                <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((asset) => (
                <tr key={asset.symbol} className="border-b border-dark-600 last:border-0 hover:bg-dark-600/50 transition">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {asset.symbol.charAt(0)}
                      </div>
                      <div>
                        <div className="text-white font-medium">{asset.symbol}</div>
                        <div className="text-gray-500 text-xs">{asset.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-right text-white px-4 py-4">{asset.balance}</td>
                  <td className="text-right text-white px-4 py-4">${formatCurrency(asset.value)}</td>
                  <td className={`text-right px-4 py-4 ${asset.change >= 0 ? 'text-bullish' : 'text-bearish'}`}>
                    {asset.change >= 0 ? '+' : ''}{asset.change}%
                  </td>
                  <td className="text-right px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button className="px-3 py-1 text-xs text-accent hover:bg-accent/10 rounded transition">Deposit</button>
                      <button className="px-3 py-1 text-xs text-accent hover:bg-accent/10 rounded transition">Withdraw</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function PositionsTab() {
  return (
    <div className="p-6">
      <div className="bg-dark-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-600">
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Symbol</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Side</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Size</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Entry Price</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Mark Price</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">PnL (USDT)</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Leverage</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((pos, i) => (
              <tr key={i} className="border-b border-dark-600 last:border-0 hover:bg-dark-600/50 transition">
                <td className="px-4 py-4 text-white font-medium">{pos.symbol}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${pos.side === 'Long' ? 'bg-bullish/20 text-bullish' : 'bg-bearish/20 text-bearish'}`}>
                    {pos.side}
                  </span>
                </td>
                <td className="text-right text-white px-4 py-4">{pos.size}</td>
                <td className="text-right text-white px-4 py-4">{formatCurrency(pos.entryPrice)}</td>
                <td className="text-right text-white px-4 py-4">{formatCurrency(pos.markPrice)}</td>
                <td className={`text-right px-4 py-4 ${pos.pnl >= 0 ? 'text-bullish' : 'text-bearish'}`}>
                  {pos.pnl >= 0 ? '+' : ''}{formatCurrency(pos.pnl)} ({pos.pnlPercent}%)
                </td>
                <td className="text-right text-white px-4 py-4">{pos.leverage}</td>
                <td className="text-right px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 text-xs bg-dark-600 text-white hover:bg-dark-500 rounded transition">TP/SL</button>
                    <button className="px-3 py-1 text-xs bg-bearish/20 text-bearish hover:bg-bearish/30 rounded transition">Close</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OrdersTab() {
  return (
    <div className="p-6">
      <div className="bg-dark-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-600">
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Time</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Symbol</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Type</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Side</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Price</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Amount</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Filled</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Status</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, i) => (
              <tr key={i} className="border-b border-dark-600 last:border-0 hover:bg-dark-600/50 transition">
                <td className="px-4 py-4 text-gray-400 text-sm">{order.time}</td>
                <td className="px-4 py-4 text-white font-medium">{order.symbol}</td>
                <td className="px-4 py-4 text-gray-300">{order.type}</td>
                <td className="px-4 py-4">
                  <span className={`${order.side === 'Buy' ? 'text-bullish' : 'text-bearish'}`}>
                    {order.side}
                  </span>
                </td>
                <td className="text-right text-white px-4 py-4">{formatCurrency(order.price)}</td>
                <td className="text-right text-white px-4 py-4">{order.amount}</td>
                <td className="text-right text-white px-4 py-4">{order.filled}</td>
                <td className="px-4 py-4">
                  <span className="px-2 py-1 text-xs rounded bg-accent/20 text-accent">{order.status}</span>
                </td>
                <td className="text-right px-4 py-4">
                  <button className="px-3 py-1 text-xs bg-bearish/20 text-bearish hover:bg-bearish/30 rounded transition">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function HistoryTab() {
  const historyData = [
    { time: '2024-01-14 18:45', symbol: 'BTCUSDT', type: 'Market', side: 'Buy', price: 63500.0, amount: 0.05, fee: 3.18, status: 'Filled' },
    { time: '2024-01-14 16:22', symbol: 'ETHUSDT', type: 'Limit', side: 'Sell', price: 3520.0, amount: 1.2, fee: 4.22, status: 'Filled' },
    { time: '2024-01-14 12:10', symbol: 'BTCUSDT', type: 'Limit', side: 'Sell', price: 64000.0, amount: 0.02, fee: 1.28, status: 'Cancelled' }
  ]

  return (
    <div className="p-6">
      <div className="bg-dark-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-600">
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Time</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Symbol</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Type</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Side</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Price</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Amount</th>
              <th className="text-right text-gray-400 text-xs font-medium px-4 py-3">Fee</th>
              <th className="text-left text-gray-400 text-xs font-medium px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {historyData.map((item, i) => (
              <tr key={i} className="border-b border-dark-600 last:border-0 hover:bg-dark-600/50 transition">
                <td className="px-4 py-4 text-gray-400 text-sm">{item.time}</td>
                <td className="px-4 py-4 text-white font-medium">{item.symbol}</td>
                <td className="px-4 py-4 text-gray-300">{item.type}</td>
                <td className="px-4 py-4">
                  <span className={`${item.side === 'Buy' ? 'text-bullish' : 'text-bearish'}`}>
                    {item.side}
                  </span>
                </td>
                <td className="text-right text-white px-4 py-4">{formatCurrency(item.price)}</td>
                <td className="text-right text-white px-4 py-4">{item.amount}</td>
                <td className="text-right text-gray-400 px-4 py-4">{item.fee} USDT</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 text-xs rounded ${item.status === 'Filled' ? 'bg-bullish/20 text-bullish' : 'bg-gray-600 text-gray-300'}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 bg-dark-800 border-b border-dark-600 flex items-center px-6 flex-shrink-0">
        <h1 className="text-xl font-semibold text-white mr-8">Portfolio</h1>
        <div className="flex gap-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 text-sm rounded-lg transition ${
                activeTab === tab.key
                  ? 'text-white bg-dark-600'
                  : 'text-gray-400 hover:text-white hover:bg-dark-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-dark-900">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'positions' && <PositionsTab />}
        {activeTab === 'orders' && <OrdersTab />}
        {activeTab === 'history' && <HistoryTab />}
      </div>
    </div>
  )
}