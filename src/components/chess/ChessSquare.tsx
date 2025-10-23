import React, { memo } from "react";
import type { Piece } from "../../types/chess";
import { pieceSymbols } from "../../constants/pieces";

interface ChessSquareProps {
  piece: Piece | null;
  isLight: boolean;
  isSelected: boolean | null;
  onClick: () => void;
}

export const ChessSquare: React.FC<ChessSquareProps> = memo(
  ({ piece, isLight, isSelected, onClick }) => {
    return (
      <div
        onClick={onClick}
        className={`w-16 h-16 flex items-center justify-center cursor-pointer transition ${
          isLight ? "bg-[#DAB785]" : "bg-[#A66E3F]"
        } ${isSelected ? "opacity-100" : ""} hover:opacity-70`}
      >
        {piece && (
          <span
            className={`text-5xl select-none ${
              piece.color === "white" ? "text-slate-100" : "text-[#4A2F1B]"
            }`}
          >
            {pieceSymbols[piece.color][piece.type]}
          </span>
        )}
      </div>
    );
  }
);
