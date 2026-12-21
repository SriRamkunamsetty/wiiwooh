import { ControllerShell } from "./ControllerShell";

export type ControllerConnectionStatus = "disconnected" | "reconnecting" | "kicked";

export type StatusScreenProps = {
  status: ControllerConnectionStatus;
  roomCode: string;
  retryAttempt?: number;
  maxRetries?: number;
  onReconnect?: () => void;
  onJoinAnotherRoom: () => void;
};

const pad2 = (n: number) => String(n).padStart(2, "0");

function StatusEmblem({ status }: { status: ControllerConnectionStatus }) {
  const ringTone =
    status === "reconnecting"
      ? "border-[#5B4BFF] text-[#5B4BFF]"
      : "border-[#EF4444] text-[#EF4444]";

  return (
    <div className="flex flex-col items-center justify-center gap-3.5 rounded-2xl border border-[#232842] bg-[#121526] px-4 py-5">
      <div
        className={`grid size-24 place-items-center rounded-full border-4 bg-[#0D1117] ${ringTone}`}
      >
        {status === "disconnected" && (
          <svg
            viewBox="0 0 24 24"
            className="size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <circle cx="12" cy="20" r="1" fill="currentColor" />
            <line x1="2" y1="2" x2="22" y2="22" />
          </svg>
        )}

        {status === "reconnecting" && (
          <svg
            viewBox="0 0 24 24"
            className="size-11 animate-spin"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        )}

        {status === "kicked" && (
          <svg
            viewBox="0 0 24 24"
            className="size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          </svg>
        )}
      </div>

      <div aria-hidden="true" className="grid grid-cols-5 gap-1.5 opacity-40">
        {Array.from({ length: 10 }).map((_, idx) => (
          <span key={idx} className="size-1 rounded-full border border-[#7D859E]" />
        ))}
      </div>
    </div>
  );
}

export function StatusScreen({
  status,
  roomCode,
  retryAttempt = 2,
  maxRetries = 5,
  onReconnect,
  onJoinAnotherRoom,
}: StatusScreenProps) {
  const isDisconnected = status === "disconnected";
  const isReconnecting = status === "reconnecting";

  const badge = isDisconnected
    ? "ROOM LINK OFF"
    : isReconnecting
      ? `RETRY ${pad2(retryAttempt)} / ${pad2(maxRetries)}`
      : "REMOVED BY HOST";

  const dotColor = isReconnecting ? "bg-[#7D859E]" : "bg-[#EF4444]";

  const heading = isDisconnected
    ? "CONNECTION LOST"
    : isReconnecting
      ? "RECONNECTING..."
      : "YOU WERE REMOVED";

  const description = isDisconnected
    ? `Room ${roomCode} stopped responding. Check your Wi-Fi before reconnecting.`
    : isReconnecting
      ? `Keep this screen open while your controller reconnects to ${roomCode}.`
      : `The host removed you from ${roomCode}. Use a different room code to play again.`;

  return (
    <ControllerShell
      title="CONNECTION STATUS"
      showTagline={false}
      rightSlot={
        <span
          className="text-[11px] font-bold tracking-widest text-white uppercase"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          <span className="text-[#7D859E]">ROOM </span>
          {roomCode}
        </span>
      }
    >
      <div
        role="status"
        aria-live="polite"
        className="grid w-full grid-cols-[150px_1fr] items-center gap-4 sm:grid-cols-[190px_1fr] sm:gap-6"
      >
        <StatusEmblem status={status} />

        <div className="flex min-w-0 flex-col items-start gap-2.5 sm:gap-3">
          <span
            className="inline-flex items-center gap-2 rounded-lg border border-[#232842] bg-[#121526] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase"
            style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
          >
            <span className={`size-2 rounded-full ${dotColor}`} />
            {badge}
          </span>

          <h2
            className="text-2xl font-bold leading-tight tracking-tight text-white uppercase sm:text-4xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {heading}
          </h2>

          <p className="max-w-lg text-sm leading-snug text-[#7D859E] sm:text-base">
            {description}
          </p>

          {isDisconnected ? (
            <div className="mt-1 grid w-full grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onReconnect}
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="min-h-12 w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-4 text-sm font-bold tracking-wider text-white uppercase shadow-lg transition hover:brightness-110 active:scale-[0.99]"
              >
                Reconnect
              </button>
              <button
                type="button"
                onClick={onJoinAnotherRoom}
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="min-h-12 w-full cursor-pointer whitespace-nowrap rounded-xl border border-[#232842] bg-[#121526] px-2 text-[11px] font-bold tracking-wide text-white uppercase transition hover:border-[#7D859E] active:scale-[0.99] sm:px-4 sm:text-sm sm:tracking-wider"
              >
                Join Another Room
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onJoinAnotherRoom}
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="mt-1 min-h-12 w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-5 text-sm font-bold tracking-wider text-white uppercase shadow-lg transition hover:brightness-110 active:scale-[0.99]"
            >
              Join Another Room
            </button>
          )}
        </div>
      </div>
    </ControllerShell>
  );
}
