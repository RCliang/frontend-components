import { useState } from 'react'
import { stylePrompt, type DesignStyle } from '../content/styles'

function paint(style: DesignStyle, role: string) {
  return style.colors.find((color) => color.role === role)?.value ?? style.accent
}

function SwissPosterFace({ style }: { style: DesignStyle }) {
  return (
    <div style={{ position: 'relative', height: '12.5rem', overflow: 'hidden' }}>
      <p
        style={{
          margin: 0,
          fontFamily: style.headingFont,
          fontWeight: 800,
          fontSize: '5rem',
          lineHeight: 0.8,
          letterSpacing: '-0.06em',
          whiteSpace: 'nowrap',
          color: style.ink,
        }}
      >
        今日记录
      </p>
      <p style={{ margin: '0.8rem 0 0', fontSize: '11px', letterSpacing: '0.16em' }}>一张海报</p>
      <span
        style={{
          position: 'absolute',
          right: 0,
          bottom: 0,
          width: '4.75rem',
          height: '4.75rem',
          background: paint(style, '红'),
        }}
      />
    </div>
  )
}

function CollageFace({ style }: { style: DesignStyle }) {
  return (
    <div style={{ position: 'relative', height: '12.5rem' }}>
      <div
        style={{
          position: 'absolute',
          left: '6%',
          top: '16%',
          width: '58%',
          height: '58%',
          background: paint(style, '报纸'),
          transform: 'rotate(-8deg)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '4%',
          top: '6%',
          width: '42%',
          height: '46%',
          background: paint(style, '照片'),
          transform: 'rotate(6deg)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '18%',
          bottom: '14%',
          width: '28%',
          height: '28%',
          background: paint(style, '色块'),
          transform: 'rotate(-3deg)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '16%',
          bottom: '8%',
          width: '62%',
          background: paint(style, '纸'),
          color: paint(style, '墨'),
          transform: 'rotate(3deg)',
          padding: '0.55rem 0.7rem',
          fontFamily: style.headingFont,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: '1.35rem', lineHeight: 1 }}>今日记录</div>
        <div style={{ marginTop: '0.3rem', fontFamily: style.bodyFont, fontSize: '12px' }}>一块信息。</div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '30%',
          top: '46%',
          width: '2.4rem',
          height: '0.7rem',
          background: paint(style, '胶带'),
          opacity: 0.9,
          transform: 'rotate(-16deg)',
        }}
      />
    </div>
  )
}

function specimenButton(style: DesignStyle) {
  if (style.button === 'text') {
    return {
      background: 'transparent',
      color: style.accent,
      border: 'none',
      boxShadow: 'none',
      borderRadius: '0',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
    }
  }
  if (style.button === 'outline') {
    return {
      background: 'transparent',
      color: style.accent,
      border: `1px solid ${style.accent}`,
      boxShadow: 'none',
      borderRadius: style.radius,
      textDecoration: 'none',
    }
  }
  const edge = style.id === 'pixel' ? `3px solid ${style.ink}` : 'none'
  return {
    background: style.accent,
    color: style.onAccent,
    border: style.id === 'brutal' ? '2px solid #111111' : edge,
    boxShadow:
      style.id === 'brutal' ? '3px 3px 0 #111111' : style.id === 'pixel' ? `3px 3px 0 ${paint(style, '线')}` : 'none',
    borderRadius: style.id === 'macos' ? '999px' : style.radius,
    textDecoration: 'none',
  }
}

export function StyleCard({ style, index }: { style: DesignStyle; index: number }) {
  const [copied, setCopied] = useState('')
  const prompt = stylePrompt(style)
  const button = specimenButton(style)

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(`已复制 ${label}`)
    } catch {
      setCopied('没复制上，请选中文字')
    }
    window.setTimeout(() => setCopied(''), 1600)
  }

  return (
    <li className="specimen-in min-w-0" style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
      <article className="specimen-card flex h-full flex-col overflow-hidden rounded-xl border border-line bg-stage">
        <div className="flex min-h-64 items-center justify-center px-5 py-8" style={{ background: style.scene }}>
          <div
            style={{
              width: '100%',
              maxWidth: '18rem',
              background: style.panel,
              color: style.ink,
              border: style.border,
              borderRadius: style.radius,
              boxShadow: style.shadow,
              backdropFilter: style.blur || undefined,
              WebkitBackdropFilter: style.blur || undefined,
              fontFamily: style.bodyFont,
              padding: style.pad,
            }}
          >
            {style.id === 'swiss-poster' ? (
              <SwissPosterFace style={style} />
            ) : style.id === 'collage' ? (
              <CollageFace style={style} />
            ) : style.id === 'macos' ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  margin: '-1rem -1rem 0.85rem',
                  padding: '0.55rem 0.75rem',
                  background: paint(style, '栏'),
                  borderBottom: `1px solid ${style.line}`,
                  borderRadius: '12px 12px 0 0',
                }}
              >
                {(['红', '黄', '绿'] as const).map((role) => (
                  <span
                    key={role}
                    style={{ width: '10px', height: '10px', borderRadius: '50%', background: paint(style, role) }}
                  />
                ))}
                <span style={{ flex: 1, textAlign: 'center', fontSize: '13px', fontWeight: 600 }}>今日记录</span>
                <span style={{ width: '42px' }} />
              </div>
            ) : (
              <>
                <p style={{ margin: 0, color: style.muted, fontSize: '11px', letterSpacing: '0.14em' }}>{style.name}</p>
                {style.id === 'bauhaus' ? (
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginTop: '0.7rem' }}>
                    <span style={{ width: '22px', height: '22px', background: paint(style, '红') }} />
                    <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: paint(style, '蓝') }} />
                    <span
                      style={{
                        width: 0,
                        height: 0,
                        borderLeft: '11px solid transparent',
                        borderRight: '11px solid transparent',
                        borderBottom: `20px solid ${paint(style, '黄')}`,
                      }}
                    />
                  </div>
                ) : null}
                <h3
                  style={{
                    margin: '0.45rem 0 0',
                    fontFamily: style.headingFont,
                    fontWeight: style.headingWeight,
                    fontSize: style.id === 'admin' ? '15px' : style.id === 'pixel' ? '16px' : '1.65rem',
                    lineHeight: 1.15,
                    letterSpacing: style.id === 'swiss' ? '-0.03em' : style.id === 'pixel' ? '0.06em' : undefined,
                  }}
                >
                  {style.id === 'terminal' ? '> ' : ''}今日记录
                </h3>
              </>
            )}
            {style.id === 'swiss-poster' || style.id === 'collage' ? null : (
              <>
            <p style={{ margin: '0.7rem 0 0', color: style.muted, fontSize: style.id === 'admin' || style.id === 'macos' ? '13px' : '14px', lineHeight: 1.55 }}>
              一块信息，按这个风格摆。
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginTop: '1rem' }}>
              <span
                style={{
                  display: 'inline-block',
                  padding: style.button === 'text' ? '0' : '0.35rem 0.75rem',
                  fontSize: '13px',
                  fontWeight: style.id === 'brutal' ? 700 : 500,
                  ...button,
                }}
              >
                记下
              </span>
              <span
                style={{
                  fontSize: '12px',
                  color: style.id === 'brutal' ? '#111111' : style.id === 'pixel' ? style.ink : style.muted,
                  background: style.id === 'brutal' ? '#ff6b8a' : style.id === 'pixel' ? paint(style, '点') : 'transparent',
                  border:
                    style.id === 'brutal'
                      ? '2px solid #111111'
                      : style.id === 'pixel'
                        ? `3px solid ${style.ink}`
                        : `1px solid ${style.line}`,
                  borderRadius: style.id === 'macos' ? '999px' : '0',
                  padding: '0.15rem 0.4rem',
                }}
              >
                样本
              </span>
            </div>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-5 border-t border-line px-5 py-5">
          <header>
            <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-serif text-[1.85rem] leading-none tracking-tight">{style.name}</span>
              <span className="text-sm text-muted">{style.nameZh}</span>
            </h3>
            <p className="mt-3 text-sm leading-6">{style.oneLiner}</p>
          </header>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.16em] text-accent">用</h4>
              <p className="mt-1.5 text-sm leading-6">{style.useWhen}</p>
            </div>
            <div>
              <h4 className="font-mono text-[11px] tracking-[0.16em] text-muted">不用</h4>
              <p className="mt-1.5 text-sm leading-6">{style.avoidWhen}</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {style.colors.map((color) => (
              <li key={color.role}>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-md border border-line bg-paper px-2 py-1 text-left"
                  onClick={() => copy(color.value, `${color.role} ${color.value}`)}
                >
                  <span className="h-5 w-5 rounded-sm border border-line" style={{ background: color.value }} />
                  <span>
                    <span className="block text-xs">{color.role}</span>
                    <span className="block font-mono text-[10px] text-muted">{color.value}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div>
            <h4 className="font-mono text-[11px] tracking-[0.16em] text-muted">提示词</h4>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-6">{prompt}</pre>
          </div>
          <p className="mt-auto flex items-center gap-3 pt-1">
            <button type="button" className="text-sm text-accent" onClick={() => copy(prompt, '提示词')}>
              复制提示词
            </button>
            <span className="text-sm text-muted" role="status">
              {copied}
            </span>
          </p>
        </div>
      </article>
    </li>
  )
}
