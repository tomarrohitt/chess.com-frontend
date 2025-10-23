import React, { memo, useCallback } from "react";
import type { Board, Position } from "../../types/chess";
import { ChessSquare } from "./ChessSquare";

interface ChessBoardProps {
  board: Board;
  selectedSquare: Position | null;
  onSquareClick: (row: number, col: number) => void;
}

export const ChessBoard: React.FC<ChessBoardProps> = memo(
  ({ board, selectedSquare, onSquareClick }) => {
    const getSquareClickHandler = useCallback(
      (row: number, col: number) => () => {
        onSquareClick(row, col);
      },
      [onSquareClick]
    );

    return (
      <div className="bg-slate-700 p-4 rounded-lg">
        <div
          className="grid grid-cols-8 gap-0"
          style={{ width: "512px", height: "512px" }}
        >
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isLight = (rowIndex + colIndex) % 2 === 0;
              const isSelected =
                selectedSquare &&
                selectedSquare.row === rowIndex &&
                selectedSquare.col === colIndex;

              return (
                <ChessSquare
                  key={`${rowIndex}-${colIndex}`}
                  piece={piece}
                  isLight={isLight}
                  isSelected={isSelected}
                  onClick={getSquareClickHandler(rowIndex, colIndex)}
                />
              );
            })
          )}
        </div>
      </div>
    );
  }
);
