import React, { useEffect, useRef, useState } from 'react'
import { createChart } from 'lightweight-charts'

const timeframes = ['1m', '5m', '15m', '1H', '4H', '1D']

function generateCandleData() {
  const data = []
  let basePrice = 63000
  const now = Math.floor(Date.now() / 1000)
  const interval = 15 * 60
  
  for (let i = 100; i >= 0; i--) {
    const time = now - (i * interval)
    const volatility = Math.random() * 400 - 200
    const open = basePrice + volatility
    const close = open + (Math.random() * 300 - 150)
    const high = Math.max(open, close) + Math.random() * 100
    const low = Math.min(open, close) - Math.random() * 100
    
    data.push({ time, open, high, low, close })
    basePrice = close
  }
  
  return data
}

function generateVolumeData(candleData) {
  return candleData.map(candle => ({
    time: candle.time,
    value: Math.random() * 500 + 100,
    color: candle.close >= candle.open ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'
  }))
}

export default function Chart() {
  const chartContainerRef = useRef(null)
  const chartRef = useRef(null)
  const [activeTimeframe, setActiveTimeframe] = useState('15m')
  const [activeView, setActiveView] = useState('Chart')

  useEffect(() => {
    if (!chartContainerRef.current) return

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#0d0d0f' },
        textColor: '#9ca3af'
      },
      grid: {
        vertLines: { color: '#1a1a21' },
        horzLines: { color: '#1a1a21' }
      },
      crosshair: {
        mode: 1,
        vertLine: { color: '#3b82f6', width: 1, style: 2 },
        horzLine: { color: '#3b82f6', width: 1, style: 2 }
      },
      rightPriceScale: {
        borderColor: '#22222b'
      },
      timeScale: {
        borderColor: '#22222b',
        timeVisible: true
      },
      handleScale: { mouseWheel: true, pinch: true },
      handleScroll: { mouseMove: true, mouseWheel: true }
    })

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444'
    })

    const volumeSeries = chart.addHistogramSeries({
      priceFormat: { type: 'volume' },
      priceScaleId: '',
      scaleMargins: { top: 0.85, bottom: 0 }
    })

    const candleData = generateCandleData()
    candlestickSeries.setData(candleData)
    volumeSeries.setData(generateVolumeData(candleData))

    chart.timeScale().fitContent()
    chartRef.current = chart

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight
        })
      }
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => {
      window.removeEventListener('resize', handleResize)
      chart.remove()
    }
  }, [])

  return (
    <>
      <div className="h-10 bg-dark-800 border-b border-dark-600 flex items-center px-3 gap-2 flex-shrink-0">
        <div className="flex items-center gap-1 text-xs">
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setActiveTimeframe(tf)}
              className={`px-2 py-1 rounded transition ${
                activeTimeframe === tf
                  ? 'bg-accent text-white'
                  : 'text-gray-400 hover:text-white hover:bg-dark-600'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-dark-600 mx-2" />
        <div className="flex items-center gap-2 text-xs">
          {['Chart', 'Depth'].map(view => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-2 py-1 rounded transition ${
                activeView === view
                  ? 'text-white bg-dark-600'
                  : 'text-gray-400 hover:text-white hover:bg-dark-600'
              }`}
            >
              {view}
            </button>
          ))}
        </div>
      </div>
      <div ref={chartContainerRef} className="flex-1 bg-dark-900" />
    </>
  )
}