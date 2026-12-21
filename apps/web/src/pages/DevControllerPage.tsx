import { useState } from "react";
import { JoinScreen } from "../components/controller/JoinScreen";
import { MotionPermissionScreen } from "../components/controller/MotionPermissionScreen";
import { CalibrateScreen } from "../components/controller/CalibrateScreen";
import { RotateOverlay } from "../components/controller/RotateOverlay";
import { LobbyWaitScreen } from "../components/controller/LobbyWaitScreen";
import { PlayScreen } from "../components/controller/PlayScreen";
import {
  DEFAULT_DEAD_ZONE,
  DEFAULT_SENSITIVITY,
  SettingsScreen,
} from "../components/controller/SettingsScreen";
import { StatusScreen } from "../components/controller/StatusScreen";

type DevState =
  | "join"
  | "permission-not-asked"
  | "permission-granted"
  | "permission-denied"
  | "permission-unsupported"
  | "permission-unavailable"
  | "calibrate-waiting"
  | "calibrate-success"
  | "rotate"
  | "lobby-wait"
  | "play"
  | "settings"
  | "status-disconnected"
  | "status-reconnecting"
  | "status-kicked";

const STATES: { id: DevState; label: string }[] = [
  { id: "join", label: "Join" },
  { id: "permission-not-asked", label: "Perm: Ask" },
  { id: "permission-granted", label: "Perm: Granted" },
  { id: "permission-denied", label: "Perm: Denied" },
  { id: "permission-unsupported", label: "Perm: Unsup" },
  { id: "permission-unavailable", label: "Perm: Unavail" },
  { id: "calibrate-waiting", label: "Cal: Wait" },
  { id: "calibrate-success", label: "Cal: OK" },
  { id: "rotate", label: "Rotate" },
  { id: "lobby-wait", label: "Lobby" },
  { id: "play", label: "Play" },
  { id: "settings", label: "Settings" },
  { id: "status-disconnected", label: "Disc." },
  { id: "status-reconnecting", label: "Reconn." },
  { id: "status-kicked", label: "Kicked" },
];

const DEMO_ROOM_CODE = "WKPA";
const DEMO_PLAYER_NAME = "Maya";
const DEMO_PLAYER_COLOR = "sky" as const;

export default function DevControllerPage() {
  const [state, setState] = useState<DevState>("join");
  const [lastEvent, setLastEvent] = useState<string>("none");
  const [switcherOpen, setSwitcherOpen] = useState(true);
  const [sensitivity, setSensitivity] = useState(DEFAULT_SENSITIVITY);
  const [deadZone, setDeadZone] = useState(DEFAULT_DEAD_ZONE);
  const [invertX, setInvertX] = useState(false);
  const [invertY, setInvertY] = useState(true);

  const openSettings = () => {
    setLastEvent("onOpenSettings()");
    setState("settings");
  };

  return (
    <div className="relative">
      {state === "join" && (
        <JoinScreen
          initialRoomCode="W7KP"
          takenColors={["orange"]}
          onJoin={(payload) =>
            setLastEvent(`onJoin(${payload.roomCode}, ${payload.name}, ${payload.color})`)
          }
        />
      )}

      {state.startsWith("permission-") && (
        <MotionPermissionScreen
          status={state.replace("permission-", "") as
            | "not-asked"
            | "granted"
            | "denied"
            | "unsupported"
            | "unavailable"}
          onEnableMotion={() => setLastEvent("onEnableMotion()")}
          onRetry={() => setLastEvent("onRetry()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "calibrate-waiting" && (
        <CalibrateScreen
          status="waiting"
          onCalibrate={() => setLastEvent("onCalibrate()")}
        />
      )}

      {state === "calibrate-success" && (
        <CalibrateScreen
          status="success"
          onCalibrate={() => setLastEvent("onCalibrate()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "lobby-wait" && (
        <LobbyWaitScreen
          roomCode={DEMO_ROOM_CODE}
          playerName={DEMO_PLAYER_NAME}
          playerColor={DEMO_PLAYER_COLOR}
          playerIndex={0}
          connectedCount={1}
          motionReady
          onOpenSettings={openSettings}
        />
      )}

      {state === "play" && (
        <PlayScreen
          playerName={DEMO_PLAYER_NAME}
          playerColor={DEMO_PLAYER_COLOR}
          playerIndex={0}
          connectedCount={1}
          onFire={() => setLastEvent("onFire()")}
          onRecenter={() => setLastEvent("onRecenter()")}
          onOpenSettings={openSettings}
        />
      )}

      {state === "settings" && (
        <SettingsScreen
          playerName={DEMO_PLAYER_NAME}
          playerIndex={0}
          sensitivity={sensitivity}
          deadZone={deadZone}
          invertX={invertX}
          invertY={invertY}
          onSensitivityChange={(v) => {
            setSensitivity(v);
            setLastEvent(`onSensitivityChange(${v.toFixed(1)})`);
          }}
          onDeadZoneChange={(v) => {
            setDeadZone(v);
            setLastEvent(`onDeadZoneChange(${v})`);
          }}
          onInvertXChange={(v) => {
            setInvertX(v);
            setLastEvent(`onInvertXChange(${v})`);
          }}
          onInvertYChange={(v) => {
            setInvertY(v);
            setLastEvent(`onInvertYChange(${v})`);
          }}
          onResetDefaults={() => {
            setSensitivity(DEFAULT_SENSITIVITY);
            setDeadZone(DEFAULT_DEAD_ZONE);
            setInvertX(false);
            setInvertY(false);
            setLastEvent("onResetDefaults()");
          }}
          onDone={() => {
            setLastEvent("onDone()");
            setState("play");
          }}
        />
      )}

      {state === "status-disconnected" && (
        <StatusScreen
          status="disconnected"
          roomCode={DEMO_ROOM_CODE}
          onReconnect={() => setLastEvent("onReconnect()")}
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      {state === "status-reconnecting" && (
        <StatusScreen
          status="reconnecting"
          roomCode={DEMO_ROOM_CODE}
          retryAttempt={2}
          maxRetries={5}
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      {state === "status-kicked" && (
        <StatusScreen
          status="kicked"
          roomCode={DEMO_ROOM_CODE}
          onJoinAnotherRoom={() => setLastEvent("onJoinAnotherRoom()")}
        />
      )}

      <RotateOverlay forceShow={state === "rotate"} />

      {/* Compact Collapsible Dev State Switcher */}
      <div className="fixed bottom-1.5 left-1/2 z-[60] flex max-w-[96vw] -translate-x-1/2 items-center gap-1 rounded-xl border border-[#232842] bg-[#0a0d14]/92 px-2 py-1 backdrop-blur">
        <button
          type="button"
          onClick={() => setSwitcherOpen((open) => !open)}
          className="shrink-0 rounded-lg border border-[#232842] bg-[#121526] px-2 py-1 font-mono text-[10px] font-bold text-[#14d9b5]"
        >
          {switcherOpen ? "Hide" : `Dev: ${STATES.find((s) => s.id === state)?.label}`}
        </button>
        {switcherOpen && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {STATES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setState(item.id)}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                    state === item.id
                      ? "bg-accent text-white"
                      : "bg-recess text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="ml-1 hidden font-mono text-[10px] text-[#14d9b5] md:inline">
              {lastEvent}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
