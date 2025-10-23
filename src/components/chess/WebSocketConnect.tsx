import React, { memo } from "react";
import { type WebSocketStatus } from "../../types/chess";

interface WebSocketConnectProps {
  wsStatus: WebSocketStatus;
  connectWebSocket: () => void;
  setShowConnect: (show: boolean) => void;
}

export const WebSocketConnect: React.FC<WebSocketConnectProps> = memo(
  ({ connectWebSocket, setShowConnect }) => {
    return (
      <div className="bg-slate-800 rounded-lg p-6 mb-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-bold text-white mb-4">
          Connect to WebSocket Server
        </h2>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            placeholder="ws://localhost:8080"
            className="flex-1 px-4 py-2 bg-slate-700 text-white rounded border border-slate-600 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={connectWebSocket}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-semibold transition"
          >
            Connect
          </button>
        </div>
        <button
          onClick={() => setShowConnect(false)}
          className="mt-3 text-sm text-slate-400 hover:text-white transition"
        >
          Play offline
        </button>
      </div>
    );
  }
);
