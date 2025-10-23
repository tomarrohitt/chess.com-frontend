import type { Board, Position, Piece } from "../types/chess";

export function initializeBoard(): Board {
  const board: Board = Array(8)
    .fill(null)
    .map(() => Array(8).fill(null));

  // Pawns
  for (let i = 0; i < 8; i++) {
    board[1][i] = { type: "pawn", color: "black" };
    board[6][i] = { type: "pawn", color: "white" };
  }

  // Rooks
  board[0][0] = board[0][7] = { type: "rook", color: "black" };
  board[7][0] = board[7][7] = { type: "rook", color: "white" };

  // Knights
  board[0][1] = board[0][6] = { type: "knight", color: "black" };
  board[7][1] = board[7][6] = { type: "knight", color: "white" };

  // Bishops
  board[0][2] = board[0][5] = { type: "bishop", color: "black" };
  board[7][2] = board[7][5] = { type: "bishop", color: "white" };

  // Queens
  board[0][3] = { type: "queen", color: "black" };
  board[7][3] = { type: "queen", color: "white" };

  // Kings
  board[0][4] = { type: "king", color: "black" };
  board[7][4] = { type: "king", color: "white" };

  return board;
}

export function squareToPos(square: string): Position | null {
  if (!square || square.length !== 2) return null;
  const col = square.charCodeAt(0) - 97;
  const row = 8 - parseInt(square[1]);
  if (row < 0 || row > 7 || col < 0 || col > 7) return null;
  return { row, col };
}

export function posToSquare(row: number, col: number): string {
  return String.fromCharCode(97 + col) + (8 - row);
}

export function isPathClear(
  from: Position,
  to: Position,
  board: Board
): boolean {
  const dr = Math.sign(to.row - from.row);
  const dc = Math.sign(to.col - from.col);
  let r = from.row + dr;
  let c = from.col + dc;

  while (r !== to.row || c !== to.col) {
    if (board[r][c]) return false;
    r += dr;
    c += dc;
  }

  return true;
}

export function isValidMove(
  from: Position,
  to: Position,
  piece: Piece,
  board: Board
): boolean {
  const dr = to.row - from.row;
  const dc = to.col - from.col;
  const targetPiece = board[to.row][to.col];

  if (targetPiece && targetPiece.color === piece.color) return false;

  switch (piece.type) {
    case "pawn": {
      const direction = piece.color === "white" ? -1 : 1;
      const startRow = piece.color === "white" ? 6 : 1;
      if (dc === 0 && !targetPiece) {
        if (dr === direction) return true;
        if (
          from.row === startRow &&
          dr === 2 * direction &&
          !board[from.row + direction][from.col]
        )
          return true;
      }

      if (Math.abs(dc) === 1 && dr === direction && targetPiece) return true;
      return false;
    }

    case "rook":
      if (dr === 0 || dc === 0) {
        return isPathClear(from, to, board);
      }
      return false;

    case "knight":
      return (
        (Math.abs(dr) === 2 && Math.abs(dc) === 1) ||
        (Math.abs(dr) === 1 && Math.abs(dc) === 2)
      );

    case "bishop":
      if (Math.abs(dr) === Math.abs(dc)) {
        return isPathClear(from, to, board);
      }
      return false;

    case "queen":
      if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) {
        return isPathClear(from, to, board);
      }
      return false;

    case "king":
      return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;

    default:
      return false;
  }
}
