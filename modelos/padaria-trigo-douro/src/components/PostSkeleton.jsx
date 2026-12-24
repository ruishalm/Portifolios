import styles from './PostSkeleton.module.css'

export function PostSkeleton({ count = 4 }) {
  return (
    <div className={styles.grid} aria-busy="true" aria-label="Carregando fornadas do dia">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={styles.card}>
          <div className={styles.row}>
            <span className={styles.pill} />
            <span className={styles.lineShort} />
          </div>
          <span className={styles.lineLong} />
          <span className={styles.lineMedium} />
          <span className={styles.price} />
        </div>
      ))}
    </div>
  )
}
