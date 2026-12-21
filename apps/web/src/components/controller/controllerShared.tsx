import { MAX_PLAYERS } from "@wiiwooh/shared";
import { PLAYER_HEX } from "../../theme/playerColors";
import type { PlayerColor } from "./joinUtils";

const SLOT_ORDER: readonly PlayerColor[] = ["sky", "orange", "green", "pink"];

export function getPlayerSlotIndex(color: PlayerColor, explicitIndex?: number): number {
  if (typeof explicitIndex === "number" && explicitIndex >= 0 && explicitIndex < MAX_PLAYERS) {
    return explicitIndex;
  }
  const idx = SLOT_ORDER.indexOf(color);
  return idx >= 0 ? idx : 0;
}

export function formatPlayerSlotLabel(index: number): string {
  return `PLAYER ${String(index + 1).padStart(2, "0")}`;
}

export function getPlayerHex(color: PlayerColor): string {
  return PLAYER_HEX[color] ?? PLAYER_HEX.sky;
}

export type PlayerDotsProps = {
  activeIndex: number;
  activeColor: string;
  connectedCount?: number;
};

/** 4-slot LED dot bar reused in C4 Lobby Wait and C5 Play Screen. */
export function PlayerDots({
  activeIndex,
  activeColor,
  connectedCount = 1,
}: PlayerDotsProps) {
  return (
    <div
      className="inline-flex items-center gap-3 rounded-xl border border-[#232842] bg-[#121526] px-3.5 py-2"
      aria-label={`Player ${activeIndex + 1} of ${MAX_PLAYERS}`}
    >
      {Array.from({ length: MAX_PLAYERS }).map((_, idx) => {
        const isCurrent = idx === activeIndex;
        const isOccupied = idx < connectedCount;
        return (
          <span
            key={idx}
            className="block size-2.5 rounded-full transition-colors"
            style={
              isCurrent
                ? {
                    backgroundColor: activeColor,
                    boxShadow: `0 0 10px ${activeColor}99`,
                  }
                : {
                    backgroundColor: isOccupied ? "#7D859E" : "transparent",
                    border: `1.5px solid ${isOccupied ? "#7D859E" : "#3A415E"}`,
                  }
            }
          />
        );
      })}
    </div>
  );
}

/** Tactile 48x48 settings gear button used on C4 and C5 headers. */
export function SettingsGearButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Open controller settings"
      className="grid min-h-12 min-w-12 cursor-pointer place-items-center rounded-xl border border-[#232842] bg-[#121526] text-white shadow-sm transition hover:border-[#7D859E] active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65a.5.5 0 0 0 .12-.64l-2-3.46a.5.5 0 0 0-.61-.22l-2.49 1a7.03 7.03 0 0 0-1.69-.98l-.38-2.65A.49.49 0 0 0 14 2h-4a.49.49 0 0 0-.49.42l-.38 2.65a7.03 7.03 0 0 0-1.69.98l-2.49-1a.5.5 0 0 0-.61.22l-2 3.46a.49.49 0 0 0 .12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.05.24.25.42.49.42h4c.24 0 .44-.18.49-.42l.38-2.65a7.03 7.03 0 0 0 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.65ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
      </svg>
    </button>
  );
}
