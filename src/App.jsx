import { useReducer, useEffect, useRef, useState } from "react";
import { gameReducer, initialState, TIMER_SECONDS } from "./gameReducer";
import Cell from "./Cell.jsx";
import Scoreboard from "./Scoreboard.jsx";
import TimerBar from "./TimerBar.jsx";
import styles from "./App.module.css";

const CELL_COLORS = [
  "#8B0000",
  "#ffffff",
  "#8B0000",
  "#ffffff",
  "#8B0000",
  "#ffffff",
  "#8B0000",
  "#ffffff",
  "#8B0000",
];

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [gameStarted, setGameStarted] = useState(false);
  const {
    board,
    currentPlayer,
    winner,
    winLine,
    isDraw,
    scores,
    timeLeft,
    timedOut,
  } = state;
  const gameOver = !!winner || isDraw;
  const intervalRef = useRef(null);

  useEffect(() => {
    clearInterval(intervalRef.current);
    if (gameOver || !gameStarted) return;

    intervalRef.current = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [currentPlayer, gameOver, gameStarted]);

  function handleCellClick(index) {
    if (!gameStarted) return;
    dispatch({ type: "MAKE_MOVE", index });
  }

  function handleStart() {
    setGameStarted(true);
    dispatch({ type: "RESET" });
  }

  function handleRestart() {
    setGameStarted(true);
    dispatch({ type: "RESET" });
  }

  let statusText = "";
  let statusClass = styles.status;

  if (!gameStarted) {
    statusText = "Press New Game to start!";
    statusClass = styles.status;
  } else if (timedOut) {
    statusText = `Time's up! ${winner} wins!`;
    statusClass = `${styles.status} ${styles.timeout}`;
  } else if (winner) {
    statusText = `Winner: ${winner}`;
    statusClass = `${styles.status} ${styles.winner}`;
  } else if (isDraw) {
    statusText = "It's a Draw!";
    statusClass = `${styles.status} ${styles.draw}`;
  } else {
    statusText = `${currentPlayer}'s turn`;
  }

  return (
    <div className={styles.app}>
      <h1>Tic-Tac-Toe</h1>

      <Scoreboard scores={scores} />

      {!gameOver && gameStarted && (
        <TimerBar
          timeLeft={timeLeft}
          totalSeconds={TIMER_SECONDS}
          currentPlayer={currentPlayer}
        />
      )}

      <p className={statusClass}>
        {!gameStarted ? (
          <span className={styles.buzz}>Press New Game to start!</span>
        ) : (
          statusText
        )}
      </p>

      <div className={styles.board}>
        {board.map((value, index) => (
          <Cell
            key={index}
            value={value}
            index={index}
            winLine={winLine}
            dispatch={handleCellClick}
            gameOver={gameOver}
            bgColor={CELL_COLORS[index]}
          />
        ))}
      </div>

      <div className={styles.buttonRow}>
        <button className={styles.btnStart} onClick={handleStart}>
          ▶ New Game
        </button>
        <button className={styles.btn} onClick={handleRestart}>
          ↩ Restart
        </button>
      </div>
    </div>
  );
}
