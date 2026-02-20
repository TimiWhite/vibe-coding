import { useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { CreateShowPage } from './pages/CreateShowPage'
import { ShowPage } from './pages/ShowPage'
import type { FireworksShowConfig } from './types'
import { encodeConfig } from './types'
import './App.css'

function HomeRedirect() {
  const navigate = useNavigate()
  useEffect(() => {
    // 自动生成默认配置并跳转到预览页
    const defaultConfig: FireworksShowConfig = {
      title: 'vibecoding烟花秀',
      theme: 'red-gold',
      bgm: 'happy',
      messages: [
        '新的一年，笑口常开，心想事成！',
        '愿我们一直像烟花一样灿烂，又像夜空一样温柔。',
        '愿所有的美好都如期而至，所有的努力都有回报。',
        '愿每一天都充满阳光，每一刻都值得珍惜。',
        '愿友谊长存，愿快乐常伴左右。',
        '愿梦想成真，愿未来可期。',
        '愿健康平安，愿幸福美满。',
        '愿时光温柔，愿岁月静好。',
      ],
    }
    const encoded = encodeConfig(defaultConfig)
    navigate(`/show?data=${encoded}`, { replace: true })
  }, [navigate])
  return null
}

function App() {
  return (
    <div className="app-root">
      <header className="app-header">
        <Link to="/" className="brand">
          <span className="brand-mark">🎆</span>
          <span className="brand-text">vibecoding烟花秀</span>
        </Link>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/create" element={<CreateShowPage />} />
          <Route path="/show" element={<ShowPage />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <span>为朋友准备的一场云端烟花晚会 ✨</span>
      </footer>
    </div>
  )
}

export default App
