import React, { useState } from 'react'
import Header from './components/Header'
import TradingInfoBar from './components/TradingInfoBar'
import Chart from './components/Chart'
import OrderBook from './components/OrderBook'
import OrderForm from './components/OrderForm'
import BottomPanel from './components/BottomPanel'
import Portfolio from './components/Portfolio'

export default function App() {
  const [currentPage, setCurrentPage] = useState('trade')
  const [currentPrice, setCurrentPrice] = useState(63862.0)
  const [markPrice, setMarkPrice] = useState(63867.8)

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      
      {currentPage === 'trade' && (
        <>
          <TradingInfoBar currentPrice={currentPrice} markPrice={markPrice} />
          <div className="flex flex-1 overflow-hidden" style={{ height: 'calc(100vh - 6.5rem - 12rem)' }}>
            <div className="flex-1 flex flex-col border-r border-dark-600">
              <Chart />
            </div>
            <OrderBook currentPrice={currentPrice} />
            <OrderForm currentPrice={currentPrice} />
          </div>
          <BottomPanel />
        </>
      )}

      {currentPage === 'portfolio' && <Portfolio />}
    </div>
  )
}