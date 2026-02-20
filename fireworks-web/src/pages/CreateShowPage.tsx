import type { FormEvent } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { BgmMood, FireworksShowConfig, FireworksTheme } from '../types'
import { encodeConfig } from '../types'

const DEFAULT_MESSAGES = [
  '新的一年，笑口常开，心想事成！',
  '愿我们一直像烟花一样灿烂，又像夜空一样温柔。',
  '愿所有的美好都如期而至，所有的努力都有回报。',
  '愿每一天都充满阳光，每一刻都值得珍惜。',
  '愿友谊长存，愿快乐常伴左右。',
  '愿梦想成真，愿未来可期。',
  '愿健康平安，愿幸福美满。',
  '愿时光温柔，愿岁月静好。',
]

const THEMES: { id: FireworksTheme; label: string; description: string }[] = [
  { id: 'red-gold', label: '红金年味', description: '喜庆、中国红、金光烟花' },
  { id: 'star-blue', label: '星空蓝', description: '深邃夜空、星河闪烁' },
  { id: 'candy-pink', label: '糖果系', description: '粉色泡泡、适合小朋友' },
]

const BGMS: { id: BgmMood; label: string }[] = [
  { id: 'happy', label: '欢乐动感' },
  { id: 'warm', label: '温馨治愈' },
  { id: 'funny', label: '搞怪有趣' },
]

export function CreateShowPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('vibecoding烟花秀')
  const [theme, setTheme] = useState<FireworksTheme>('red-gold')
  const [bgm, setBgm] = useState<BgmMood>('happy')
  const [messages, setMessages] = useState<string[]>(DEFAULT_MESSAGES)
  const [newMessage, setNewMessage] = useState('')
  const [link, setLink] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleAddMessage = () => {
    const trimmed = newMessage.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, trimmed])
    setNewMessage('')
  }

  const handleRemoveMessage = (index: number) => {
    setMessages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || messages.length === 0) return

    const config: FireworksShowConfig = {
      title: title.trim(),
      theme,
      bgm,
      messages,
    }

    const encoded = encodeConfig(config)
    const url = `${window.location.origin}/show?data=${encoded}`
    setLink(url)
    setCopied(false)
    // 同时直接预览
    navigate(`/show?data=${encoded}`)
  }

  const handleCopy = async () => {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page create-page">
      <section className="hero-card">
        <h1>为朋友和小朋友放一场专属烟花</h1>
        <p className="hero-subtitle">
          写下几句祝福，生成一个链接，就能和远方的人一起在网页里看同一场烟花秀。
        </p>
      </section>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h2>1. 这场烟花秀叫做？</h2>
        <input
          className="text-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={40}
        />

        <h2>2. 选择一个主题</h2>
        <div className="theme-grid">
          {THEMES.map((t) => (
            <button
              type="button"
              key={t.id}
              className={`theme-card ${theme === t.id ? 'theme-card--active' : ''}`}
              onClick={() => setTheme(t.id)}
            >
              <div className="theme-label">{t.label}</div>
              <div className="theme-desc">{t.description}</div>
            </button>
          ))}
        </div>

        <h2>3. 背景氛围</h2>
        <div className="chip-row">
          {BGMS.map((b) => (
            <button
              type="button"
              key={b.id}
              className={`chip ${bgm === b.id ? 'chip--active' : ''}`}
              onClick={() => setBgm(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>

        <h2>4. 要在烟花里说些什么？</h2>
        <p className="section-hint">每一条都会在烟花绽放时依次出现。</p>
        <div className="message-list">
          {messages.map((msg, index) => (
            <div key={index} className="message-item">
              <span>{msg}</span>
              <button
                type="button"
                className="pill-button pill-button--danger"
                onClick={() => handleRemoveMessage(index)}
              >
                删除
              </button>
            </div>
          ))}
        </div>
        <div className="message-input-row">
          <input
            className="text-input"
            placeholder="再加一句祝福吧，比如“某某今年也要少加班～”"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            maxLength={60}
          />
          <button type="button" className="pill-button" onClick={handleAddMessage}>
            添加
          </button>
        </div>

        <div className="actions-row">
          <button type="submit" className="primary-button">
            生成烟花秀并预览
          </button>
        </div>

        {link && (
          <div className="share-box">
            <div className="share-title">分享给他们一起看：</div>
            <input className="text-input share-input" value={link} readOnly />
            <button type="button" className="pill-button" onClick={handleCopy}>
              {copied ? '已复制' : '复制链接'}
            </button>
          </div>
        )}
      </form>
    </div>
  )
}

