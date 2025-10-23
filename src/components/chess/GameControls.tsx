import React, { memo } from "react";
import type { PieceColor } from "../../types/chess";

interface GameControlsProps {
  currentTurn: PieceColor;
  onReset: () => void;
}

export const GameControls: React.FC<GameControlsProps> = memo(
  ({ currentTurn, onReset }) => {
    return (
      <div className="mb-4 flex justify-between items-center">
        <div className="text-white font-semibold">
          Current Turn:{" "}
          <span
            className={
              currentTurn === "white" ? "text-yellow-300" : "text-blue-300"
            }
          >
            {currentTurn.charAt(0).toUpperCase() + currentTurn.slice(1)}
          </span>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-semibold transition"
        >
          Reset Game
        </button>
      </div>
    );
  }
);
