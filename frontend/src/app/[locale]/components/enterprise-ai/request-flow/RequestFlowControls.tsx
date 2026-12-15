"use client";

import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";

const speeds = [0.5, 1, 1.5] as const;

export default function RequestFlowControls({
  locale,
  playing,
  reducedMotion,
  speed,
  nowMs,
  durationMs,
  onPlay,
  onPause,
  onReplay,
  onStep,
  onSpeed,
}: {
  locale: "vi" | "en";
  playing: boolean;
  reducedMotion: boolean;
  speed: number;
  nowMs: number;
  durationMs: number;
  onPlay: () => void;
  onPause: () => void;
  onReplay: () => void;
  onStep: (direction: -1 | 1) => void;
  onSpeed: (value: number) => void;
}) {
  const isVi = locale === "vi";
  const elapsed = (nowMs / 1000).toFixed(1);
  const total = (durationMs / 1000).toFixed(1);

  return (
    <div className="flex min-w-0 flex-col gap-3 border-y border-[#d4e1e6] bg-[#f8fbfc] px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <button type="button" onClick={() => onStep(-1)} aria-label={isVi ? "Lùi một mốc xử lý" : "Previous simulation stage"} className="grid h-11 w-11 shrink-0 place-items-center border border-[#b9cfd7] bg-white text-[#173a54] hover:border-[#087e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
          <SkipBack className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={playing ? onPause : onPlay} disabled={reducedMotion || nowMs >= durationMs} aria-label={playing ? (isVi ? "Tạm dừng mô phỏng" : "Pause simulation") : (isVi ? "Chạy mô phỏng" : "Play simulation")} className="inline-flex h-11 items-center justify-center gap-2 border border-[#087e89] bg-[#087e89] px-3 text-site-copy-sm font-bold text-white hover:bg-[#076d77] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
          {playing ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy" : "Play")}
        </button>
        <button type="button" onClick={() => onStep(1)} aria-label={isVi ? "Tiến một mốc xử lý" : "Next simulation stage"} className="grid h-11 w-11 shrink-0 place-items-center border border-[#b9cfd7] bg-white text-[#173a54] hover:border-[#087e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
          <SkipForward className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={onReplay} aria-label={isVi ? "Chạy lại toàn bộ kịch bản" : "Replay the complete scenario"} className="grid h-11 w-11 shrink-0 place-items-center border border-[#b9cfd7] bg-white text-[#173a54] hover:border-[#087e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex min-w-0 flex-wrap items-center gap-3 sm:justify-end">
        <fieldset className="flex items-center gap-1" aria-label={isVi ? "Tốc độ mô phỏng" : "Simulation speed"}>
          <legend className="sr-only">{isVi ? "Tốc độ mô phỏng" : "Simulation speed"}</legend>
          {speeds.map((value) => <button key={value} type="button" aria-pressed={speed === value} onClick={() => onSpeed(value)} className={`h-11 min-w-12 border px-2 font-mono text-site-copy-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89] ${speed === value ? "border-[#087e89] bg-[#e5f3f3] text-[#075f68]" : "border-[#cbdbe2] bg-white text-[#526b7d] hover:border-[#087e89]"}`}>
            {value}×
          </button>)}
        </fieldset>
        <div className="min-w-28 flex-1 sm:flex-none" aria-label={`${elapsed} / ${total} ${isVi ? "giây mô phỏng" : "simulated seconds"}`}>
          <div className="mb-1 flex items-center justify-between font-mono text-site-meta text-[#536b7d]">
            <span>{isVi ? "THỜI GIAN MÔ PHỎNG" : "SIMULATED TIME"}</span>
            <output data-flow-clock>{elapsed}s / {total}s</output>
          </div>
          <div className="h-1.5 overflow-hidden bg-[#dce7eb]" role="progressbar" aria-label={isVi ? "Tiến độ mô phỏng" : "Simulation progress"} aria-valuemin={0} aria-valuemax={durationMs} aria-valuenow={nowMs}>
            <span data-flow-progress className="block h-full bg-[#087e89] transition-[width] duration-100" style={{ width: `${Math.min(100, nowMs / Math.max(1, durationMs) * 100)}%` }} />
          </div>
        </div>
      </div>
      {reducedMotion && <p className="basis-full text-site-copy-sm leading-relaxed text-[#536b7d]">{isVi ? "Đang bật giảm chuyển động. Có thể xem từng mốc bằng các nút tiến/lùi." : "Reduced motion is enabled. Use the previous/next controls to inspect each stage."}</p>}
    </div>
  );
}
