import type { PieceType, PieceColor } from "../types/chess";

export const pieceSymbols: Record<PieceColor, Record<PieceType, string>> = {
  white: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
  black: {
    king: "♚",
    queen: "♛",
    rook: "♜",
    bishop: "♝",
    knight: "♞",
    pawn: "♟",
  },
};
