import React from 'react';
import {
  Check,
  Compass,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useBuilder } from './BuilderContext';

const PILL_DOTS = ['#2B010B', '#540012', '#8F001A', '#D4193C', '#F42449', '#FFE7EA'];

export const ControlPill: React.FC = () => {
  const {
    phase,
    speed,
    paused,
    tourActive,
    soundEnabled,
    wentLive,
    elapsedSeconds,
    totalLayers,
    builtLayers,
    activeAgentsCount,
    cycleSpeed,
    togglePause,
    toggleTour,
    toggleSound,
    goLive,
    skipAll,
    replay,
  } = useBuilder();

  const pct = totalLayers > 0 ? Math.round((builtLayers / totalLayers) * 100) : 0;

  // Compact unobtrusive badge once user clicks "Go live"
  if (wentLive && phase === 'complete') {
    return (
      <div className="fixed bottom-5 right-5 z-[60]">
        <button
          type="button"
          onClick={replay}
          title="Replay Autonomous AI Build"
          className="joh-gloss-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono-tech text-[11px] font-medium text-[#E4E4E7] hover:text-white backdrop-blur-xl transition-all cursor-pointer"
        >
          <RotateCcw className="h-3 w-3 text-[#F42449]" />
          <span>Replay AI Build</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 px-3 w-full max-w-fit">
      <div className="flex items-center gap-2.5 sm:gap-3.5 rounded-full border border-white/14 bg-[#070204]/95 px-3.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_44px_rgba(0,0,0,0.96),0_0_28px_rgba(212,25,60,0.3)] backdrop-blur-xl">
        {/* Left: Dynamic Phase Telemetry */}
        {phase === 'scanning' ? (
          <div className="flex items-center gap-2.5 pr-1">
            <span className="h-2 w-2 rounded-full bg-[#F42449] joh-live-dot" />
            <span className="font-mono-tech text-[11px] font-medium text-white whitespace-nowrap">
              Scanning page...
            </span>
            <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-black border border-white/14">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#8F001A] via-[#D4193C] to-[#F42449] animate-pulse" />
            </div>
          </div>
        ) : phase === 'complete' ? (
          <div className="flex items-center gap-2.5">
            <span className="font-mono-tech text-[11px] whitespace-nowrap text-[#A1A1AA]">
              Rebuilt by <span className="font-bold text-white">{activeAgentsCount}</span>{' '}
              agents in{' '}
              <span className="font-bold text-[#F42449]">{elapsedSeconds.toFixed(1)}s</span>
            </span>

            <div className="hidden md:block h-1.5 w-16 overflow-hidden rounded-full bg-black border border-[#D4193C]/50">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#8F001A] via-[#D4193C] to-[#FFE7EA]" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center -space-x-1.5">
              {PILL_DOTS.map((hex, i) => (
                <span
                  key={i}
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-black"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 font-mono-tech text-[11px] whitespace-nowrap">
              <span className="font-bold text-white">{activeAgentsCount} agents</span>
              <span className="text-[#52525B]">·</span>
              <span className="text-[#A1A1AA]">
                {builtLayers} / {totalLayers} layers
              </span>
            </div>

            <div className="hidden md:block h-1.5 w-16 overflow-hidden rounded-full bg-black border border-[#D4193C]/45">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8F001A] via-[#D4193C] to-[#F42449] transition-all duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}

        <span className="h-4 w-px bg-white/15" />

        {/* Right Controls */}
        <div className="flex items-center gap-1">
          {phase === 'complete' ? (
            <>
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute Build Audio' : 'Enable Subtle Build Audio'}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
                aria-label={soundEnabled ? 'Mute audio' : 'Unmute audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-[#F42449]" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={goLive}
                title="Dismiss agent swarm and explore live site"
                className="joh-gloss-cta inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 font-mono-tech text-[11px] font-bold transition-all cursor-pointer"
              >
                <Sparkles className="h-3 w-3 shrink-0" />
                <span>Go live</span>
              </button>

              <button
                type="button"
                onClick={replay}
                title="Replay Live Build Animation"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3 shrink-0" />
                <span>Replay</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={toggleTour}
                title={tourActive ? 'Stop Auto-Scroll Tour' : 'Start Guided Auto-Scroll Tour'}
                className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 font-mono-tech text-[11px] font-bold transition-all cursor-pointer ${
                  tourActive
                    ? 'joh-gloss-cta'
                    : 'text-[#A1A1AA] hover:bg-[#540012]/70 hover:text-white'
                }`}
              >
                <Compass className="h-3 w-3 shrink-0" />
                <span>{tourActive ? 'Touring' : 'Tour'}</span>
              </button>

              <button
                type="button"
                onClick={cycleSpeed}
                title="Cycle Build Speed (1x / 2x / 3x)"
                className="rounded-full px-2 py-1 font-mono-tech text-[11px] font-semibold text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
              >
                {speed}x
              </button>

              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute Build Audio' : 'Enable Subtle Build Audio'}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
                aria-label={soundEnabled ? 'Mute audio' : 'Unmute audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="h-3 w-3 text-[#F42449]" />
                ) : (
                  <VolumeX className="h-3 w-3" />
                )}
              </button>

              <button
                type="button"
                onClick={togglePause}
                title={paused ? 'Resume Build' : 'Pause Build'}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
                aria-label={paused ? 'Resume animation' : 'Pause animation'}
              >
                {paused ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3" />}
              </button>

              <button
                type="button"
                onClick={replay}
                title="Replay Live Build Animation"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:bg-[#540012]/70 hover:text-white cursor-pointer"
                aria-label="Replay animation"
              >
                <RotateCcw className="h-3 w-3" />
              </button>

              <button
                type="button"
                onClick={skipAll}
                title="Instant Reveal All Layers"
                className="joh-gloss-cta flex h-6 w-6 items-center justify-center rounded-full transition-all cursor-pointer"
                aria-label="Reveal all sections immediately"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
