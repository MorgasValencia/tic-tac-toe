import styles from "./Scoreboard.module.css";

export default function Scoreboard({ scores }) {
  return (
    <div className={styles.scoreboard}>
      <div className={`${styles.card} ${styles.x}`}>
        <div className={styles.label}>X</div>
        <div className={styles.value}>{scores.X}</div>
      </div>
      <div className={`${styles.card} ${styles.d}`}>
        <div className={styles.label}>Draws</div>
        <div className={styles.value}>{scores.D}</div>
      </div>
      <div className={`${styles.card} ${styles.o}`}>
        <div className={styles.label}>O</div>
        <div className={styles.value}>{scores.O}</div>
      </div>
    </div>
  );
}
