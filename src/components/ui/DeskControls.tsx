"use client";

import { useSyncExternalStore } from "react";
import { emitDesk, getLamp, onDesk, setLamp } from "@/lib/desk-bus";

const subscribe = (fn: () => void) => onDesk("lamp", fn);

const btn =
  "grid size-11 place-items-center rounded-full border border-white/25 bg-black/50 text-[#f6ead0] shadow-lg backdrop-blur-sm transition hover:bg-black/75";

export function DeskControls() {
  const lamp = useSyncExternalStore(subscribe, getLamp, () => "night" as const);
  const night = lamp === "night";

  return (
    <div className="desk-controls needs-3d fixed right-4 bottom-4 z-30 flex gap-2 transition-opacity">
      <button
        type="button"
        className={btn}
        aria-label={night ? "Switch the room to daylight" : "Switch the room to lamp light"}
        title={night ? "Daylight" : "Lamp light"}
        onClick={() => setLamp(night ? "day" : "night")}
      >
        {night ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
          </svg>
        )}
      </button>
      <button
        type="button"
        className={btn}
        aria-label="Replay the desk intro"
        title="Replay intro"
        onClick={() => emitDesk("replay")}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
          <path d="M3.5 3.5v4.4h4.4" />
        </svg>
      </button>
    </div>
  );
}
