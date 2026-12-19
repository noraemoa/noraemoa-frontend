import styles from './Christmas.module.css'

const COLORS = ['#FFE566', '#C23A4B', '#ADD8E6', '#7FC98F']
const BULBS = Array.from({ length: 24 }, (_, k) => ({
  cx: k * 50 + 25,
  fill: COLORS[k % 4],
  delay: `${(k % 5) * 0.3}s`,
}))
const WIRE =
  'M0 10' + BULBS.map(({ cx }) => ` Q${cx} 40 ${cx + 25} 10`).join('')

export default function BulbString() {
  return (
    <svg
      className={styles.bulbs}
      viewBox="0 0 1200 50"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <path d={WIRE} fill="none" stroke="#3B4C68" strokeWidth="2.5" />
      {BULBS.map(({ cx, fill, delay }) => (
        <circle
          key={cx}
          className="twinkle"
          cx={cx}
          cy="33"
          r="6.5"
          fill={fill}
          style={{ animationDelay: delay }}
        />
      ))}
    </svg>
  )
}
