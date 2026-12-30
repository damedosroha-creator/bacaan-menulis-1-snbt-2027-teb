import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  supported: boolean;
  status: NarratorStatus;
  activeTarget: NarratorTarget;
  thisTarget: Exclude<NarratorTarget, null>;
  detectedLang: 'id-ID' | 'en-US';
  rate: number;
  label: string;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRateChange: (rate: number) => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export function NarratorBar({
  supported,
  status,
  activeTarget,
  thisTarget,
  detectedLang,
  rate,
  label,
  onPlay,
  onPause,
  onResume,
  onStop,
  onRateChange,
}: NarratorBarProps) {
  if (!supported) {
    return null;
  }

  const isThisActive = activeTarget === thisTarget;
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';

  return (
    <div
      className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/70 px-2.5 py-1.5 text-xs text-slate-300"
      aria-label={`Kontrol narator ${label}`}
    >
      <span className="mr-1 inline-flex items-center gap-1 font-medium text-slate-300 whitespace-nowrap shrink-0">
        <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </span>

      {!isPlaying && !isPaused && (
        <button
          type="button"
          onClick={onPlay}
          className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-2.5 py-1 font-medium text-sky-200 transition-colors hover:bg-sky-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0"
          aria-label={`Putar narator ${label}`}
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          Putar
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={onPause}
          className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2.5 py-1 font-medium text-amber-200 transition-colors hover:bg-amber-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0"
          aria-label={`Pause narator ${label}`}
        >
          <Pause className="h-3 w-3" aria-hidden="true" />
          Pause
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-200 transition-colors hover:bg-emerald-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
          aria-label={`Lanjutkan narator ${label}`}
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          Lanjut
        </button>
      )}

      {isThisActive && (
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2 py-1 font-medium text-rose-200 transition-colors hover:bg-rose-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0"
          aria-label={`Hentikan narator ${label}`}
        >
          <Square className="h-3 w-3" aria-hidden="true" />
          Stop
        </button>
      )}

      <label className="ml-auto inline-flex items-center gap-1 text-slate-400 whitespace-nowrap shrink-0">
        <span className="sr-only">Kecepatan suara {label}</span>
        <select
          value={rate}
          onChange={(e) => onRateChange(Number(e.target.value))}
          className="rounded border border-slate-700 bg-slate-950/90 px-1.5 py-0.5 font-mono-num text-[11px] text-slate-200 focus-visible:outline-2 focus-visible:outline-sky-400"
          aria-label={`Kecepatan narator ${label}`}
        >
          {SPEED_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}x
            </option>
          ))}
        </select>
      </label>

      {isThisActive && (
        <span className="font-mono-num text-[10px] font-semibold uppercase tracking-wide text-sky-300">
          {detectedLang === 'en-US' ? 'EN' : 'ID'}
        </span>
      )}
    </div>
  );
}
