export type PieceType =
  | "king"
  | "queen"
  | "rook"
  | "bishop"
  | "knight"
  | "pawn";
export type PieceColor = "white" | "black";
export type WebSocketStatus = "connected" | "disconnected" | "error";

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export interface Position {
  row: number;
  col: number;
}

export interface Move {
  from: string;
  to: string;
}

export interface CapturedPiecesType {
  white: PieceType[];
  black: PieceType[];
}

export type Board = (Piece | null)[][];

export const wsUrl = import.meta.env.VITE_WS_URL;
