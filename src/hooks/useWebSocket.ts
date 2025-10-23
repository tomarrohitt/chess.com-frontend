import { useState, useRef, useEffect } from "react";
import {
  wsUrl,
  type CapturedPiecesType,
  type Move,
  type Piece,
  type WebSocketStatus,
} from "../types/chess";
import { squareToPos } from "../utils/boardUtils";

interface WebSocketHookResult {
  wsStatus: WebSocketStatus;
  showConnect: boolean;
  wsRef: React.RefObject<WebSocket | null>;
  setShowConnect: (show: boolean) => void;
  connectWebSocket: () => void;
}

export function useWebSocket(
  setBoard: React.Dispatch<React.SetStateAction<(Piece | null)[][]>>,
  setMoveHistory: React.Dispatch<React.SetStateAction<Move[]>>,
  setCurrentTurn: React.Dispatch<React.SetStateAction<"white" | "black">>,
  setCapturedPieces: React.Dispatch<React.SetStateAction<CapturedPiecesType>>
): WebSocketHookResult {
  const [wsStatus, setWsStatus] = useState<WebSocketStatus>("disconnected");
  const [showConnect, setShowConnect] = useState<boolean>(true);
  const wsRef = useRef<WebSocket | null>(null);

  const connectWebSocket = (): void => {
    if (!wsUrl) return;

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setWsStatus("connected");
        setShowConnect(false);
        ws.send(JSON.stringify({ type: "init_game" }));
      };

      ws.onmessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);

        if (data.type === "waiting") {
          console.log("Waiting for opponent...");
        }

        if (data.type === "init_game") {
          console.log("Game started! You are:", data.payload.color);
        }

        if (data.type === "move" && data.payload) {
          const fromPos = squareToPos(data.payload.from);
          const toPos = squareToPos(data.payload.to);

          if (!fromPos || !toPos) return;

          setBoard((prevBoard) => {
            const newBoard = prevBoard.map((row: (Piece | null)[]) => [...row]);
            const piece = newBoard[fromPos.row][fromPos.col];

            if (newBoard[toPos.row][toPos.col]) {
              const captured = newBoard[toPos.row][toPos.col]!;
              setCapturedPieces((prev: CapturedPiecesType) => ({
                ...prev,
                [captured.color as keyof CapturedPiecesType]: [
                  ...prev[captured.color as keyof CapturedPiecesType],
                  captured.type,
                ],
              }));
            }

            newBoard[toPos.row][toPos.col] = piece;
            newBoard[fromPos.row][fromPos.col] = null;

            return newBoard;
          });
          setCurrentTurn((prev) => (prev === "white" ? "black" : "white"));
          setMoveHistory((prev) => [...prev, data.payload]);
        }
      };

      ws.onerror = () => setWsStatus("error");
      ws.onclose = () => setWsStatus("disconnected");
    } catch {
      setWsStatus("error");
    }
  };

  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return {
    wsStatus,
    showConnect,
    wsRef,
    setShowConnect,
    connectWebSocket,
  };
}
