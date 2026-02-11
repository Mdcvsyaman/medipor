import { useEffect, useMemo, useState } from 'react'

type Node = {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  fixed?: boolean
}

type Link = {
  source: string
  target: string
}

type Props = {
  services: string[]
  activeService?: string | null
}

const WIDTH = 320
const HEIGHT = 220

export default function ClusterGraphOverlay({ services, activeService }: Props) {
  const [nodes, setNodes] = useState<Node[]>([])

  const links: Link[] = useMemo(() => {
    if (services.length <= 1) return []
    const center = services[0]
    return services.slice(1).map(s => ({ source: center, target: s }))
  }, [services])

  useEffect(() => {
    if (!services.length) return

    const centerX = WIDTH / 2
    const centerY = HEIGHT / 2

    const initial: Node[] = services.map((s, idx) => {
      if (idx === 0) {
        return { id: s, x: centerX, y: centerY, vx: 0, vy: 0, fixed: true }
      }
      const angle = (idx / services.length) * Math.PI * 2
      return {
        id: s,
        x: centerX + Math.cos(angle) * 60,
        y: centerY + Math.sin(angle) * 60,
        vx: 0,
        vy: 0
      }
    })

    setNodes(initial)
  }, [services])

  useEffect(() => {
    if (!nodes.length) return
    let frame: number

    const tick = () => {
      setNodes(prev =>
        prev.map(n => {
          if (n.fixed) return n

          let fx = 0
          let fy = 0

          // Basit çekim: merkeze doğru
          const centerX = WIDTH / 2
          const centerY = HEIGHT / 2
          const dxc = centerX - n.x
          const dyc = centerY - n.y
          fx += dxc * 0.01
          fy += dyc * 0.01

          // Diğer node’lardan itme
          for (const other of prev) {
            if (other.id === n.id) continue
            const dx = n.x - other.x
            const dy = n.y - other.y
            const dist2 = dx * dx + dy * dy || 1
            const force = 2000 / dist2
            fx += (dx / Math.sqrt(dist2)) * force
            fy += (dy / Math.sqrt(dist2)) * force
          }

          const vx = (n.vx + fx * 0.02) * 0.9
          const vy = (n.vy + fy * 0.02) * 0.9

          return {
            ...n,
            vx,
            vy,
            x: n.x + vx,
            y: n.y + vy
          }
        })
      )

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [nodes.length])

  if (!services.length) return null

  return (
    <div className="mt-3 rounded-lg bg-neutral-900/90 text-white p-3">
      <p className="text-xs mb-2 opacity-70">Cluster Graph (Force‑Directed)</p>
      <svg width={WIDTH} height={HEIGHT} className="w-full">
        {/* Links */}
        {links.map((l, idx) => {
          const s = nodes.find(n => n.id === l.source)
          const t = nodes.find(n => n.id === l.target)
          if (!s || !t) return null
          return (
            <line
              key={idx}
              x1={s.x}
              y1={s.y}
              x2={t.x}
              y2={t.y}
              stroke="rgba(148, 163, 184, 0.7)"
              strokeWidth={1.5}
            />
          )
        })}

        {/* Nodes */}
        {nodes.map(n => {
          const isActive = n.id === activeService
          return (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r={isActive ? 10 : 7}
                className={isActive ? 'animate-pulse' : ''}
                fill={isActive ? '#3b82f6' : '#e5e7eb'}
                stroke={isActive ? '#60a5fa' : '#9ca3af'}
                strokeWidth={2}
              />
              <text
                x={n.x}
                y={n.y - (isActive ? 16 : 14)}
                textAnchor="middle"
                className="text-[10px] fill-slate-100"
              >
                {n.id}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
