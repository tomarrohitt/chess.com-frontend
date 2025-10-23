import React, { memo } from "react";
import type { CapturedPiecesType } from "../../types/chess";
import { pieceSymbols } from "../../constants/pieces";

interface CapturedPiecesProps {
  capturedPieces: CapturedPiecesType;
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = memo(
  ({ capturedPieces }) => {
    return (
      <div className="bg-slate-800 rounded-lg p-6 w-80">
        <h3 className="text-xl font-bold text-white mb-4">Captured Pieces</h3>

        <div className="mb-4">
          <div className="text-sm text-slate-400 mb-2">Black:</div>
          <div className="flex flex-wrap gap-1">
            {capturedPieces.black.map((piece, i) => (
              <span key={i} className="text-2xl text-gray-900">
                {pieceSymbols.black[piece]}
              </span>
            ))}
            {capturedPieces.black.length === 0 && (
              <span className="text-slate-500">None</span>
            )}
          </div>
        </div>

        <div>
          <div className="text-sm text-slate-400 mb-2">White:</div>
          <div className="flex flex-wrap gap-1">
            {capturedPieces.white.map((piece, i) => (
              <span key={i} className="text-2xl text-white drop-shadow-lg">
                {pieceSymbols.white[piece]}
              </span>
            ))}
            {capturedPieces.white.length === 0 && (
              <span className="text-slate-500">None</span>
            )}
          </div>
        </div>
      </div>
    );
  }
);
