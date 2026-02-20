export type FireworksTheme = 'red-gold' | 'star-blue' | 'candy-pink'

export type BgmMood = 'happy' | 'warm' | 'funny'

export interface FireworksShowConfig {
  title: string
  theme: FireworksTheme
  messages: string[]
  bgm?: BgmMood
}

export function encodeConfig(config: FireworksShowConfig): string {
  const json = JSON.stringify(config)
  // 支持中文的 base64 编码
  return btoa(encodeURIComponent(json))
}

export function decodeConfig(encoded: string | null): FireworksShowConfig | null {
  if (!encoded) return null
  try {
    const json = decodeURIComponent(atob(encoded))
    const parsed = JSON.parse(json) as FireworksShowConfig
    if (!Array.isArray(parsed.messages) || parsed.messages.length === 0) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

