import React, { useReducer } from "react";

const initialState = {
  coins: 0,
  level: 1,
  bonus: 0,
};

function gameReducer(state, action) {
  switch (action.type) {
    case "COLLECT_COIN":
      return { ...state, coins: state.coins + 1 };

    case "COLLECT_5_COINS":
      return { ...state, coins: state.coins + 5 };

    case "BONUS":
      return {
        ...state,
        bonus: state.bonus + 10,
        coins: state.coins + 10,
      };

    case "LEVEL_UP":
      return { ...state, level: state.level + 1 };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function CoinGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🎮 Collect Coins Game</h2>

      <p>🪙 Coins: {state.coins}</p>
      <p>🔼 Level: {state.level}</p>
      <p>🎁 Bonus: {state.bonus}</p>

      <button onClick={() => dispatch({ type: "COLLECT_COIN" })}>
        Collect 1 Coin
      </button>

      <button onClick={() => dispatch({ type: "COLLECT_5_COINS" })}>
        Collect 5 Coins
      </button>

      <button onClick={() => dispatch({ type: "BONUS" })}>
        Bonus +10
      </button>

      <button onClick={() => dispatch({ type: "LEVEL_UP" })}>
        Level Up
      </button>

      <br /><br />

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset Game 🔄
      </button>
    </div>
  );
}

export default CoinGame;
