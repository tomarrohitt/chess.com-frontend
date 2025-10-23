import { useState, useMemo } from "react";
import type {
  Board,
  CapturedPiecesType,
  Move,
  Piece,
  PieceColor,
  Position,
} from "./types/chess";
import { initializeBoard, isValidMove, posToSquare } from "./utils/boardUtils";
import { useWebSocket } from "./hooks/useWebSocket";
import { GameHeader } from "./components/chess/GameHeader";
import { WebSocketConnect } from "./components/chess/WebSocketConnect";
import { GameControls } from "./components/chess/GameControls";
import { ChessBoard } from "./components/chess/ChessBoard";
import { CapturedPieces } from "./components/chess/CapturedPieces";
import { MoveHistory } from "./components/chess/MoveHistory";

const ChessGame: React.FC = () => {
  const [board, setBoard] = useState<Board>(initializeBoard());
  const [selectedSquare, setSelectedSquare] = useState<Position | null>(null);
  const [currentTurn, setCurrentTurn] = useState<PieceColor>("white");
  const [moveHistory, setMoveHistory] = useState<Move[]>([]);
  const [capturedPieces, setCapturedPieces] = useState<CapturedPiecesType>({
    white: [],
    black: [],
  });

  console.log(moveHistory);
  const { wsStatus, showConnect, wsRef, setShowConnect, connectWebSocket } =
    useWebSocket(setBoard, setMoveHistory, setCurrentTurn, setCapturedPieces);

  const handleSquareClick = (row: number, col: number): void => {
    if (!selectedSquare) {
      const piece = board[row][col];
      if (piece && piece.color === currentTurn) {
        setSelectedSquare({ row, col });
      }
    } else {
      const piece = board[selectedSquare.row][selectedSquare.col];

      if (selectedSquare.row === row && selectedSquare.col === col) {
        setSelectedSquare(null);
        return;
      }

      if (piece && isValidMove(selectedSquare, { row, col }, piece, board)) {
        const newBoard = board.map((row: (Piece | null)[]) => [...row]);
        const capturedPiece = newBoard[row][col];

        if (capturedPiece) {
          setCapturedPieces((prev: CapturedPiecesType) => ({
            ...prev,
            [capturedPiece.color]: [
              ...prev[capturedPiece.color],
              capturedPiece.type,
            ],
          }));
        }

        newBoard[row][col] = piece;
        newBoard[selectedSquare.row][selectedSquare.col] = null;

        const move: Move = {
          from: posToSquare(selectedSquare.row, selectedSquare.col),
          to: posToSquare(row, col),
        };

        setBoard(newBoard);
        setMoveHistory((prev) => [...prev, move]);
        setCurrentTurn(currentTurn === "white" ? "black" : "white");
        setSelectedSquare(null);

        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({ type: "move", payload: move }));
        }
      } else {
        const clickedPiece = board[row][col];
        if (clickedPiece && clickedPiece.color === currentTurn) {
          setSelectedSquare({ row, col });
        } else {
          setSelectedSquare(null);
        }
      }
    }
  };

  const resetGame = (): void => {
    setBoard(initializeBoard());
    setSelectedSquare(null);
    setCurrentTurn("white");
    setMoveHistory([]);
    setCapturedPieces({ white: [], black: [] });

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "init_game" }));
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <GameHeader wsStatus={wsStatus} />

        {showConnect && (
          <WebSocketConnect
            wsStatus={wsStatus}
            connectWebSocket={connectWebSocket}
            setShowConnect={setShowConnect}
          />
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          <div className="bg-slate-800 rounded-lg p-6">
            <GameControls currentTurn={currentTurn} onReset={resetGame} />
            <ChessBoard
              board={board}
              selectedSquare={selectedSquare}
              onSquareClick={handleSquareClick}
            />
          </div>

          <div className="space-y-6">
            <CapturedPieces capturedPieces={capturedPieces} />
            <MoveHistory moves={useMemo(() => moveHistory, [moveHistory])} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChessGame;
