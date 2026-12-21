import type { CSSProperties } from "react";
import { ControllerShell } from "./ControllerShell";
import { formatPlayerSlotLabel } from "./controllerShared";

export const DEFAULT_SENSITIVITY = 1.4;
export const DEFAULT_DEAD_ZONE = 8;

const MIN_SENSITIVITY = 0.5;
const MAX_SENSITIVITY = 2.5;
const MIN_DEAD_ZONE = 0;
const MAX_DEAD_ZONE = 20;

export type SettingsScreenProps = {
  playerName: string;
  playerIndex?: number;
  sensitivity: number;
  deadZone?: number;
  invertX?: boolean;
  invertY?: boolean;
  onSensitivityChange: (value: number) => void;
  onDeadZoneChange?: (value: number) => void;
  onInvertXChange?: (value: boolean) => void;
  onInvertYChange?: (value: boolean) => void;
  onResetDefaults?: () => void;
  onDone: () => void;
};

function percentage(value: number, min: number, max: number): string {
  const clamped = Math.min(max, Math.max(min, value));
  return `${((clamped - min) / (max - min)) * 100}%`;
}

function TickMarks({ count = 9 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="-mt-1 flex justify-between px-2">
      {Array.from({ length: count }).map((_, idx) => (
        <span key={idx} className="h-1.5 w-px bg-[#7D859E]/60" />
      ))}
    </div>
  );
}

type AxisToggleRowProps = {
  label: string;
  checked: boolean;
  onToggle: () => void;
};

function AxisToggleRow({ label, checked, onToggle }: AxisToggleRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#232842] bg-[#121526] px-4 py-1.5 text-left transition hover:border-[#7D859E]"
    >
      <span
        className="text-sm font-bold tracking-wider text-white uppercase"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {label}
      </span>

      <span className="flex items-center gap-3">
        <span
          className={`text-xs font-bold uppercase ${checked ? "text-[#14D9B5]" : "text-[#7D859E]"}`}
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {checked ? "ON" : "OFF"}
        </span>
        <span
          className="relative flex h-8 w-16 items-center rounded-lg border border-[#232842] bg-[#0D1117] p-1"
          aria-hidden="true"
        >
          <span
            className={`grid h-6 w-7 place-items-center rounded-md border border-[#0D1117] transition-transform ${
              checked ? "translate-x-7 bg-[#14D9B5]" : "translate-x-0 bg-[#7D859E]"
            }`}
          >
            <span className="flex gap-0.5">
              <span className="h-3 w-0.5 bg-[#0D1117]/80" />
              <span className="h-3 w-0.5 bg-[#0D1117]/80" />
              <span className="h-3 w-0.5 bg-[#0D1117]/80" />
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

export function SettingsScreen({
  playerName,
  playerIndex = 0,
  sensitivity,
  deadZone = DEFAULT_DEAD_ZONE,
  invertX = false,
  invertY = false,
  onSensitivityChange,
  onDeadZoneChange,
  onInvertXChange,
  onInvertYChange,
  onResetDefaults,
  onDone,
}: SettingsScreenProps) {
  const displayName = (playerName.trim() || "Player").toUpperCase();

  return (
    <ControllerShell
      title="CONTROLLER SETTINGS"
      showTagline={false}
      rightSlot={
        <span
          className="text-[11px] font-bold tracking-widest text-[#7D859E] uppercase"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {formatPlayerSlotLabel(playerIndex)} / {displayName}
        </span>
      }
    >
      <div className="flex h-full w-full flex-col justify-between gap-2.5">
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-6">
          {/* Left column: Sensitivity & Dead Zone Sliders */}
          <div className="flex flex-col gap-1.5 sm:border-r sm:border-[#232842] sm:pr-6">
            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sensitivity-slider"
                  className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  Sensitivity
                </label>
                <span
                  className="text-base font-bold text-[#14D9B5] tabular-nums"
                  style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
                >
                  {sensitivity.toFixed(1)}×
                </span>
              </div>
              <input
                id="sensitivity-slider"
                type="range"
                min={MIN_SENSITIVITY}
                max={MAX_SENSITIVITY}
                step={0.1}
                value={sensitivity}
                onChange={(e) => onSensitivityChange(Number(e.target.value))}
                className="wiiwooh-range"
                style={
                  {
                    "--range-pct": percentage(sensitivity, MIN_SENSITIVITY, MAX_SENSITIVITY),
                  } as CSSProperties
                }
              />
              <TickMarks />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="deadzone-slider"
                  className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  Dead Zone
                </label>
                <span
                  className="text-base font-bold text-[#14D9B5] tabular-nums"
                  style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
                >
                  {deadZone}°
                </span>
              </div>
              <input
                id="deadzone-slider"
                type="range"
                min={MIN_DEAD_ZONE}
                max={MAX_DEAD_ZONE}
                step={1}
                value={deadZone}
                onChange={(e) => onDeadZoneChange?.(Number(e.target.value))}
                className="wiiwooh-range"
                style={
                  {
                    "--range-pct": percentage(deadZone, MIN_DEAD_ZONE, MAX_DEAD_ZONE),
                  } as CSSProperties
                }
              />
              <TickMarks />
            </div>
          </div>

          {/* Right column: Axis Direction Toggles */}
          <div className="flex flex-col gap-2.5">
            <span
              className="text-xs font-bold tracking-widest text-[#7D859E] uppercase"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              Axis Direction
            </span>
            <AxisToggleRow
              label="Invert X"
              checked={invertX}
              onToggle={() => onInvertXChange?.(!invertX)}
            />
            <AxisToggleRow
              label="Invert Y"
              checked={invertY}
              onToggle={() => onInvertYChange?.(!invertY)}
            />
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#232842] pt-2.5 sm:gap-5">
          <button
            type="button"
            onClick={onResetDefaults}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full cursor-pointer rounded-xl border border-[#232842] bg-[#121526] px-4 text-sm font-bold tracking-wider text-white uppercase transition hover:border-[#7D859E] active:scale-[0.99]"
          >
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={onDone}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full cursor-pointer rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-4 text-sm font-bold tracking-wider text-white uppercase shadow-lg transition hover:brightness-110 active:scale-[0.99]"
          >
            Done
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
