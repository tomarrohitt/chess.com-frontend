import React, { memo } from "react";
import { Crown } from "lucide-react";
import type { WebSocketStatus } from "../../types/chess";

interface GameHeaderProps {
  wsStatus: WebSocketStatus;
}

export const GameHeader: React.FC<GameHeaderProps> = memo(({ wsStatus }) => {
  return (
    <div className="text-center mb-8">
      <h1 className="text-5xl font-bold text-white mb-2 flex items-center justify-center gap-3">
        <Crown className="text-yellow-400" size={48} />
        Chess Game
      </h1>
      <div className="flex items-center justify-center gap-4 mt-4">
        <div
          className={`px-4 py-2 rounded-full ${
            wsStatus === "connected"
              ? "bg-green-500"
              : wsStatus === "error"
              ? "bg-red-500"
              : "bg-gray-500"
          }`}
        >
          <span className="text-white font-semibold">
            {wsStatus === "connected"
              ? "🟢 Connected"
              : wsStatus === "error"
              ? "🔴 Error"
              : "⚪ Disconnected"}
          </span>
        </div>
      </div>
    </div>
  );
});
