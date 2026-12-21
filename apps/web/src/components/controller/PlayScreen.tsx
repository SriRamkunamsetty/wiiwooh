import { ControllerShell } from "./ControllerShell";
import {
  getPlayerHex,
  getPlayerSlotIndex,
  PlayerDots,
  SettingsGearButton,
} from "./controllerShared";
import type { PlayerColor } from "./joinUtils";

export type PlayScreenProps = {
  playerName: string;
  playerColor: PlayerColor;
  playerIndex?: number;
  connectedCount?: number;
  onFire: () => void;
  onRecenter: () => void;
  onOpenSettings: () => void;
};

export function PlayScreen({
  playerName,
  playerColor,
  playerIndex,
  connectedCount = 1,
  onFire,
  onRecenter,
  onOpenSettings,
}: PlayScreenProps) {
  const slotIndex = getPlayerSlotIndex(playerColor, playerIndex);
  const hex = getPlayerHex(playerColor);
  const displayName = playerName.trim() || "Player";

  const centerPill = (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-[#232842] bg-[#121526] px-2.5 py-1.5 pr-4">
      <PlayerDots
        activeIndex={slotIndex}
        activeColor={hex}
        connectedCount={connectedCount}
      />
      <span
        className="max-w-36 truncate text-base font-bold text-white"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {displayName}
      </span>
    </div>
  );

  return (
    <ControllerShell
      hideBrand
      showTagline={false}
      centerSlot={centerPill}
      rightSlot={<SettingsGearButton onClick={onOpenSettings} />}
    >
      <div className="grid h-full w-full grid-cols-[1fr_52px_1fr] items-stretch gap-3 sm:grid-cols-[1fr_84px_1fr] sm:gap-4">
        {/* Left Thumb Zone: Recenter */}
        <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#232842] bg-[#121526] p-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-4 hidden flex-col gap-1.5 sm:flex"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <span key={idx} className="h-px w-full bg-[#232842]" />
            ))}
          </div>

          <button
            type="button"
            onClick={onRecenter}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="relative z-10 min-h-16 min-w-[140px] cursor-pointer touch-manipulation select-none rounded-full border-2 border-[#14D9B5] bg-[#0D1117] px-6 text-sm font-bold tracking-wider text-[#14D9B5] uppercase shadow-[0_0_20px_rgba(20,217,181,0.28)] transition hover:bg-[#14D9B5]/10 active:scale-95"
          >
            Recenter
          </button>

          <div
            aria-hidden="true"
            className="mt-4 grid grid-cols-6 gap-1.5 opacity-45"
          >
            {Array.from({ length: 12 }).map((_, idx) => (
              <span key={idx} className="size-1 rounded-full border border-[#7D859E]" />
            ))}
          </div>
        </div>

        {/* Center Grip Divider (eyes-free dead space) */}
        <div
          aria-hidden="true"
          className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#232842] bg-[#121526] px-2"
        >
          {Array.from({ length: 9 }).map((_, idx) => (
            <span key={idx} className="h-px w-full bg-[#232842]" />
          ))}
        </div>

        {/* Right Thumb Zone: Oversized FIRE Pad */}
        <div className="flex items-center justify-center rounded-2xl border border-[#232842] bg-[#121526] p-2">
          <button
            type="button"
            onClick={onFire}
            aria-label="Fire"
            className="group relative flex aspect-square h-full max-h-[208px] min-h-24 min-w-24 cursor-pointer touch-manipulation select-none flex-col items-center justify-center rounded-full border-[5px] border-[#14D9B5] text-[#0D1117] shadow-[0_0_32px_rgba(20,217,181,0.3)] transition active:scale-95"
            style={{
              backgroundColor: hex,
              fontFamily: '"Plus Jakarta Sans", sans-serif',
            }}
          >
            <span className="pointer-events-none absolute inset-2.5 rounded-full border-2 border-[#0D1117]/75" />
            <span className="mb-1.5 size-3.5 rounded-full bg-[#0D1117]" />
            <span className="text-2xl font-bold tracking-wider uppercase sm:text-3xl">
              Fire
            </span>
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
