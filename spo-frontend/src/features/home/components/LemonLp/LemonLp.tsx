import styles from './LemonLp.module.css'

export default function LemonLp() {
  return (
    <svg
      viewBox="0 0 320 320"
      width="300"
      height="300"
      role="img"
      aria-label="레몬색 라벨이 붙은 LP판"
    >
      <g className={styles.spin}>
        <circle cx="160" cy="160" r="150" fill="#141414" />
        {[128, 108, 88].map((r) => (
          <circle
            key={r}
            cx="160"
            cy="160"
            r={r}
            fill="none"
            stroke="#2C2C2A"
            strokeWidth="1.5"
          />
        ))}
        <circle cx="160" cy="160" r="54" fill="#FFE566" />
        <path
          d="M160 120a40 40 0 0 1 34 19"
          fill="none"
          stroke="#141414"
          strokeWidth="1.5"
          opacity=".4"
        />
        <circle cx="160" cy="160" r="6" fill="#FFFFFF" />
      </g>
    </svg>
  )
}
