/**
 * Subtle zero-dependency Web Audio synthesizer for Figma-style UI crafting feedback.
 * Gracefully no-ops if muted or if AudioContext is unavailable/suspended.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private lastTickAt = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next) {
      const ctx = this.ensureContext();
      if (ctx) this.playClick(680, 0.035);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public playPlot() {
    const now = performance.now();
    if (now - this.lastTickAt < 45) return;
    this.lastTickAt = now;
    this.playClick(520 + Math.random() * 140, 0.028);
  }

  public playTypeTick() {
    const now = performance.now();
    if (now - this.lastTickAt < 38) return;
    this.lastTickAt = now;
    this.playClick(820 + Math.random() * 260, 0.016);
  }

  public playSnap() {
    const now = performance.now();
    if (now - this.lastTickAt < 55) return;
    this.lastTickAt = now;
    this.playClick(410 + Math.random() * 90, 0.032);
  }

  public playCompleteChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const base = ctx.currentTime;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, base + i * 0.085);
      gain.gain.setValueAtTime(0.0001, base + i * 0.085);
      gain.gain.exponentialRampToValueAtTime(0.045, base + i * 0.085 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, base + i * 0.085 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(base + i * 0.085);
      osc.stop(base + i * 0.085 + 0.36);
    });
  }

  private playClick(freq: number, peakGain: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.026);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peakGain, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.034);
    } catch {
      // Ignore transient audio scheduling issues
    }
  }
}

export const soundEngine = new SoundEngine();
