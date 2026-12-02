import { expect, it } from 'vitest'
import { matchStyle, stylePrompt, styles } from './styles'

it('gives every style one prompt and a palette', () => {
  const ids = styles.map((style) => style.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const style of styles) {
    const prompt = stylePrompt(style)
    expect(prompt).toContain(style.name)
    expect(prompt).toContain(style.nameZh)
    expect(style.colors.length).toBeGreaterThan(3)
    for (const color of style.colors) {
      expect(prompt).toContain(color.value)
    }
    expect(matchStyle(style, '')).toBe(true)
    expect(matchStyle(style, 'zzzz')).toBe(false)
  }
})

it('finds swiss by 瑞士', () => {
  const swiss = styles.find((style) => style.id === 'swiss')
  expect(swiss).toBeDefined()
  expect(matchStyle(swiss!, '瑞士')).toBe(true)
})

it('finds the poster and the collage', () => {
  expect(styles.some((style) => matchStyle(style, '瑞士海报'))).toBe(true)
  expect(styles.some((style) => matchStyle(style, '拼贴艺术'))).toBe(true)
})

it('finds bauhaus, macos, and pixel', () => {
  expect(styles.some((style) => matchStyle(style, '包豪斯'))).toBe(true)
  expect(styles.some((style) => matchStyle(style, 'macos'))).toBe(true)
  expect(styles.some((style) => matchStyle(style, '像素艺术'))).toBe(true)
})
