import { checkWinner, isDraw } from "./gameHelpers";

export const TIMER_SECONDS = 10;

export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  winLine: [],
  isDraw: false,
  scores: { X: 0, O: 0, D: 0 },
  timeLeft: TIMER_SECONDS,
  timedOut: false,
};

export function gameReducer(state, action) {
  switch (action.type) {
    case "MAKE_MOVE": {
      const { index } = action;

      if (state.board[index] || state.winner || state.isDraw) {
        return state;
      }

      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;

      const result = checkWinner(newBoard);
      const draw = !result && isDraw(newBoard);

      const newScores = { ...state.scores };
      if (result) newScores[result.winner] += 1;
      if (draw) newScores.D += 1;

      return {
        ...state,
        board: newBoard,
        currentPlayer: state.currentPlayer === "X" ? "O" : "X",
        winner: result ? result.winner : null,
        winLine: result ? result.line : [],
        isDraw: draw,
        scores: newScores,
        timeLeft: TIMER_SECONDS,
        timedOut: false,
      };
    }

    case "TICK": {
      if (state.winner || state.isDraw) return state;

      if (state.timeLeft <= 1) {
        // current player ran out of time → OTHER player gets the point
        const winner = state.currentPlayer === "X" ? "O" : "X";
        const newScores = { ...state.scores };
        newScores[winner] += 1;
        return {
          ...state,
          timeLeft: 0,
          timedOut: true,
          winner,
          winLine: [],
          scores: newScores,
        };
      }

      return { ...state, timeLeft: state.timeLeft - 1 };
    }

    case "RESET":
      return { ...initialState };

    default:
      return state;
  }
}
