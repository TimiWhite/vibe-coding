import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { FireworksShowConfig } from '../types'
import { decodeConfig } from '../types'
import { FireworksCanvas } from '../components/FireworksCanvas'

function useQuery() {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search), [search])
}

export function ShowPage() {
  const navigate = useNavigate()
  const query = useQuery()
  const [config, setConfig] = useState<FireworksShowConfig | null>(null)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)

  useEffect(() => {
    const data = query.get('data')
    const parsed = decodeConfig(data)
    if (!parsed) {
      navigate('/', { replace: true })
      return
    }
    setConfig(parsed)
    setCurrentMessageIndex(0)
  }, [query, navigate])

  useEffect(() => {
    if (!config) return
    const timer = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % config.messages.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [config])

  if (!config) {
    return null
  }

  const currentMessage = config.messages[currentMessageIndex]

  return (
    <div className={`page show-page theme-${config.theme}`}>
      <div className="show-overlay">
        <h1 className="show-title">烟花秀</h1>
        <p className="show-subtitle">点击下方大按钮，和大家一起放烟花 🎆</p>
      </div>

      <div className="show-canvas-wrapper">
        <FireworksCanvas theme={config.theme} />
        <div className="message-banner">
          <span>{currentMessage}</span>
        </div>
      </div>

      <div className="show-controls">
        <button className="primary-button big" onClick={() => window.dispatchEvent(new CustomEvent('trigger-firework'))}>
          放一枚烟花
        </button>
        <button className="secondary-button big" onClick={() => window.dispatchEvent(new CustomEvent('trigger-hearts'))}>
          撒一把爱心 💖
        </button>
      </div>
    </div>
  )
}

