"use client";

import { emitDesk } from "@/lib/desk-bus";

export function IntroOverlay() {
  return (
    <div className="intro-ui needs-3d fixed inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 px-4 pb-8">
      <p className="rounded-full bg-black/45 px-4 py-1 font-hand text-[22px] font-semibold text-[#f6ead0] backdrop-blur-sm">
        opening the notebook…
      </p>
      <button
        type="button"
        onClick={() => emitDesk("skip")}
        className="label rounded-full border border-white/30 bg-black/55 px-4 py-2 !text-[#f6ead0] backdrop-blur-sm transition-colors hover:bg-black/75"
      >
        Skip intro <span className="ml-1 opacity-60">esc</span>
      </button>
    </div>
  );
}
