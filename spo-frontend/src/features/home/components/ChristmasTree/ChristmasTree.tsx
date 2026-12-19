// 좌표와 그리는 순서(뒤 → 앞)는 디자인 지시서 값을 그대로 쓴다.
const tier = (
  apex: number,
  bottom: number,
  halfWidth: number,
  waves: number,
  fill: string
) => {
  const left = 180 - halfWidth
  const midY = apex + (bottom - apex) * 0.55
  const waveWidth = (2 * halfWidth) / waves
  const rx = waveWidth / 2
  let d = `M180 ${apex} Q${180 - halfWidth * 0.5} ${midY} ${left} ${bottom}`
  for (let i = 1; i <= waves; i++)
    d += ` A${rx} ${rx * 0.72} 0 0 0 ${left + waveWidth * i} ${bottom}`
  d += ` Q${180 + halfWidth * 0.5} ${midY} 180 ${apex} Z`
  return { d, fill }
}

const TIERS = [
  tier(150, 290, 130, 5, '#9CBB6C'),
  tier(110, 236, 108, 4, '#2F8A57'),
  tier(72, 182, 86, 4, '#9CBB6C'),
  tier(40, 128, 62, 3, '#2F8A57'),
]

const ORNAMENTS: [number, number, 'r' | 'y'][] = [
  [166, 92, 'y'],
  [194, 112, 'r'],
  [150, 152, 'r'],
  [204, 162, 'y'],
  [128, 206, 'r'],
  [214, 198, 'r'],
  [176, 220, 'y'],
  [146, 268, 'y'],
  [226, 262, 'r'],
  [104, 286, 'r'],
  [196, 290, 'y'],
]

const starPath = (x: number, y: number, radius: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const angle = ((-90 + i * 36) * Math.PI) / 180
    const r = i % 2 ? radius * 0.45 : radius
    const px = (x + Math.cos(angle) * r).toFixed(1)
    const py = (y + Math.sin(angle) * r).toFixed(1)
    return `${i ? 'L' : 'M'}${px} ${py}`
  }).join(' ') + ' Z'

const STARS = [
  [30, 40, 6],
  [96, 18, 4],
  [262, 22, 5],
  [350, 140, 5],
  [10, 170, 4],
  [270, 110, 3.5],
  [70, 110, 3.5],
].map(([x, y, r]) => starPath(x, y, r))

export default function ChristmasTree() {
  return (
    <svg
      viewBox="-10 0 380 350"
      width="370"
      height="340"
      role="img"
      aria-label="크리스마스 트리와 눈사람, 선물 상자"
    >
      {STARS.map((d, i) => (
        <path
          key={d}
          className="twinkle"
          d={d}
          fill="#FFD84D"
          stroke="#FFD84D"
          strokeWidth="1.5"
          strokeLinejoin="round"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}

      {/* 보름달 */}
      <circle cx="316" cy="64" r="22" fill="#FFF3C4" />
      <circle cx="309" cy="58" r="4" fill="#F5E3A0" />
      <circle cx="323" cy="72" r="3" fill="#F5E3A0" />

      {/* 눈 바닥 */}
      <ellipse cx="180" cy="326" rx="178" ry="16" fill="#FFFFFF" />

      {/* 작은 나무 */}
      <polygon points="320,252 296,296 344,296" fill="#2F8A57" />
      <polygon points="320,272 290,322 350,322" fill="#2F8A57" />
      <path
        d="M320 252 L310 270 Q315 266 320 271 Q325 266 330 270 Z"
        fill="#FFFFFF"
      />
      <rect x="316" y="322" width="8" height="6" fill="#8A5A2B" />

      {/* 큰 트리 */}
      <rect x="166" y="286" width="28" height="34" rx="4" fill="#8A5A2B" />
      {TIERS.map(({ d, fill }) => (
        <path key={d} d={d} fill={fill} />
      ))}
      {ORNAMENTS.map(([x, y, color], i) => (
        <g
          key={`${x}-${y}`}
          className={color === 'y' ? 'twinkle' : undefined}
          style={{ animationDelay: `${(i % 4) * 0.4}s` }}
        >
          <circle
            cx={x}
            cy={y}
            r={color === 'r' ? 9 : 8}
            fill={color === 'r' ? '#F0453A' : '#FFC94D'}
          />
          <circle
            cx={x - 2.6}
            cy={y - 2.6}
            r="2.2"
            fill="#FFFFFF"
            opacity=".55"
          />
        </g>
      ))}
      <polygon
        points="180,12 185.9,25.9 200.9,27.2 189.5,37.1 192.9,51.8 180,44 167.1,51.8 170.5,37.1 159.1,27.2 174.1,25.9"
        fill="#FFE14D"
        stroke="#FFE14D"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* 눈사람 */}
      <circle cx="52" cy="306" r="21" fill="#FFFFFF" />
      <circle cx="52" cy="276" r="14" fill="#FFFFFF" />
      <circle cx="47.5" cy="273" r="1.8" fill="#2A2F4F" />
      <circle cx="56.5" cy="273" r="1.8" fill="#2A2F4F" />
      <polygon points="52,277 63,279.5 52,282" fill="#F28C38" />
      <rect x="38" y="287" width="28" height="7" rx="3.5" fill="#F0453A" />
      <rect x="56" y="290" width="7" height="14" rx="3" fill="#F0453A" />
      <circle cx="52" cy="302" r="1.8" fill="#2A2F4F" />
      <circle cx="52" cy="311" r="1.8" fill="#2A2F4F" />

      {/* 선물 상자 */}
      <rect x="100" y="288" width="46" height="36" rx="5" fill="#F0453A" />
      <rect x="120" y="288" width="6" height="36" fill="#FFE14D" />
      <rect x="100" y="303" width="46" height="6" fill="#FFE14D" />
      <ellipse cx="116" cy="285" rx="8" ry="5" fill="#FFE14D" />
      <ellipse cx="130" cy="285" rx="8" ry="5" fill="#FFE14D" />
      <rect x="210" y="298" width="40" height="26" rx="5" fill="#1E8A4C" />
      <rect x="227" y="298" width="6" height="26" fill="#F3E9E4" />
      <rect x="210" y="308" width="40" height="6" fill="#F3E9E4" />
      <ellipse cx="223" cy="295" rx="7" ry="4.5" fill="#F3E9E4" />
      <ellipse cx="237" cy="295" rx="7" ry="4.5" fill="#F3E9E4" />
    </svg>
  )
}
