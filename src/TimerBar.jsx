import styles from "./TimerBar.module.css";

export default function TimerBar({ timeLeft, totalSeconds, currentPlayer }) {
  const percentage = (timeLeft / totalSeconds) * 100;

  let barColor = "#7c9fff";
  if (timeLeft <= 5) barColor = "#ffcc7c";
  if (timeLeft <= 3) barColor = "#ff7c7c";

  return (
    <div className={styles.timerRow}>
      <span
        className={`${styles.playerTag} ${styles[currentPlayer.toLowerCase()]}`}
      >
        {currentPlayer}'s turn
      </span>

      <div className={styles.barWrap}>
        <div
          className={styles.bar}
          style={{ width: `${percentage}%`, background: barColor }}
        />
      </div>

      <span
        className={`${styles.number} ${timeLeft <= 3 ? styles.urgent : ""}`}
      >
        {timeLeft}s
      </span>
    </div>
  );
}
