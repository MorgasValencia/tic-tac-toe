import styles from "./Cell.module.css";

export default function Cell({
  value,
  index,
  winLine,
  dispatch,
  gameOver,
  bgColor,
}) {
  const isWinningCell = winLine.includes(index);
  const isFilled = !!value;

  function handleClick() {
    if (isFilled || gameOver) return;
    dispatch(index);
  }

  return (
    <button
      className={[
        styles.cell,
        value === "O" ? styles.o : "",
        isFilled ? styles.filled : "",
        isWinningCell ? styles.winning : "",
      ].join(" ")}
      style={{ background: isWinningCell ? "#3d1f3d" : bgColor }}
      onClick={handleClick}
      aria-label={value || `empty cell ${index + 1}`}
    >
      {value}
    </button>
  );
}
