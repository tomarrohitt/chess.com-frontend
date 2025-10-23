import React, { memo } from "react";
import { type Move } from "../../types/chess";

interface MoveHistoryProps {
  moves: Move[];
}

export const MoveHistory: React.FC<MoveHistoryProps> = memo(({ moves }) => {
  return (
    <div className="bg-slate-800 rounded-lg p-6 w-80">
      <h3 className="text-xl font-bold text-white mb-4">Move History</h3>
      <div className="max-h-64 overflow-y-auto space-y-1">
        {moves.length === 0 ? (
          <p className="text-slate-500">No moves yet</p>
        ) : (
          moves.map((move, i) => (
            <div key={i} className="text-white text-sm flex gap-2">
              <span className="text-slate-400 w-8">{i + 1}.</span>
              <span>
                {move.from} → {move.to}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
});
