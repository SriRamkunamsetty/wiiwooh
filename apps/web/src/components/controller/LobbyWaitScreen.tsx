import { ControllerShell } from "./ControllerShell";
import {
  formatPlayerSlotLabel,
  getPlayerHex,
  getPlayerSlotIndex,
  PlayerDots,
  SettingsGearButton,
} from "./controllerShared";
import type { PlayerColor } from "./joinUtils";

export type LobbyWaitScreenProps = {
  roomCode: string;
  playerName: string;
  playerColor: PlayerColor;
  playerIndex?: number;
  connectedCount?: number;
  motionReady?: boolean;
  onOpenSettings: () => void;
};

export function LobbyWaitScreen({
  roomCode,
  playerName,
  playerColor,
  playerIndex,
  connectedCount = 1,
  motionReady = true,
  onOpenSettings,
}: LobbyWaitScreenProps) {
  const slotIndex = getPlayerSlotIndex(playerColor, playerIndex);
  const hex = getPlayerHex(playerColor);
  const initial = (playerName.trim()[0] ?? "P").toUpperCase();
  const displayName = playerName.trim() || "Player";

  return (
    <ControllerShell
      title="ROOM LINKED"
      showTagline={false}
      rightSlot={<SettingsGearButton onClick={onOpenSettings} />}
    >
      <div className="grid w-full grid-cols-[180px_1fr] items-center gap-4 sm:grid-cols-[230px_1fr] sm:gap-7">
        {/* Left Player Identity Bay */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#232842] bg-[#121526] px-4 py-4">
          <div className="grid size-24 place-items-center rounded-2xl border border-[#232842] bg-[#0D1117]">
            <div
              className="grid size-18 place-items-center rounded-full text-3xl font-bold text-[#0D1117]"
              style={{
                backgroundColor: hex,
                fontFamily: '"Plus Jakarta Sans", sans-serif',
                boxShadow: `0 0 22px ${hex}44`,
              }}
            >
              {initial}
            </div>
          </div>

          <PlayerDots
            activeIndex={slotIndex}
            activeColor={hex}
            connectedCount={connectedCount}
          />

          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{
              color: hex,
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            }}
          >
            {formatPlayerSlotLabel(slotIndex)}
          </span>
        </div>

        {/* Right Room & Status Bay */}
        <div className="flex min-w-0 flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="inline-flex items-center gap-3 rounded-xl border border-[#232842] bg-[#121526] px-3.5 py-2"
              style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
            >
              <span className="text-[11px] font-bold tracking-widest text-[#7D859E] uppercase">
                Room
              </span>
              <span className="text-base font-bold tracking-[0.22em] text-white sm:text-lg">
                {roomCode}
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-2 rounded-xl border bg-[#121526] px-3.5 py-2 text-[11px] font-bold tracking-wider uppercase ${
                motionReady
                  ? "border-[#14D9B5]/35 text-white"
                  : "border-[#F59E0B]/40 text-[#F59E0B]"
              }`}
              style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
            >
              <span
                className={`size-2.5 rounded-full ${
                  motionReady
                    ? "bg-[#14D9B5] shadow-[0_0_10px_rgba(20,217,181,0.7)]"
                    : "bg-[#F59E0B]"
                }`}
              />
              {motionReady ? "MOTION READY" : "NOT READY"}
            </span>
          </div>

          <h2
            className="w-full truncate text-4xl font-bold leading-none tracking-tight text-white uppercase sm:text-5xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {displayName}
          </h2>

          <p
            className="text-base font-bold leading-snug tracking-tight text-white uppercase sm:text-xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            YOU&apos;RE IN &mdash;
            <br />
            WAITING FOR HOST
          </p>
        </div>
      </div>
    </ControllerShell>
  );
}
