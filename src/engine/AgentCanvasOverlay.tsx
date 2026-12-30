import React, { useEffect, useRef } from 'react';
import { type AgentEntity, type RegisteredLayer, useBuilder } from './BuilderContext';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawImagePlaceholderIcon(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
) {
  const half = size / 2;
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 231, 234, 0.75)';
  ctx.fillStyle = 'rgba(255, 231, 234, 0.75)';
  ctx.lineWidth = 1.4;

  drawRoundedRect(ctx, cx - half, cy - half, size, size, 3.5);
  ctx.stroke();

  // Sun dot
  ctx.beginPath();
  ctx.arc(cx - half * 0.38, cy - half * 0.32, Math.max(1.5, size * 0.09), 0, Math.PI * 2);
  ctx.fill();

  // Mountain silhouette
  ctx.beginPath();
  ctx.moveTo(cx - half + 2.5, cy + half - 2.5);
  ctx.lineTo(cx - half * 0.15, cy - half * 0.05);
  ctx.lineTo(cx + half * 0.22, cy + half * 0.32);
  ctx.lineTo(cx + half * 0.45, cy + half * 0.05);
  ctx.lineTo(cx + half - 2.5, cy + half - 2.5);
  ctx.closePath();
  ctx.globalAlpha *= 0.7;
  ctx.fill();
  ctx.restore();
}

function drawDimensionPill(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  label: string,
  bgColor = '#D4193C'
) {
  ctx.save();
  ctx.font = '700 10px "JetBrains Mono", monospace';
  const textWidth = ctx.measureText(label).width;
  const padX = 6;
  const pillW = textWidth + padX * 2;
  const pillH = 17;
  const pillX = centerX - pillW / 2;

  drawRoundedRect(ctx, pillX, topY, pillW, pillH, 4);
  ctx.fillStyle = bgColor;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, pillX + pillW / 2, topY + pillH / 2 + 0.5);
  ctx.restore();
}

function drawFigmaBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  alpha: number,
  options: {
    fillTint?: string;
    showPill?: boolean;
    pillColor?: string;
    strokeColor?: string;
    showGuides?: boolean;
    showImageIcon?: boolean;
    paintProgress?: number;
  }
) {
  if (w < 2 || h < 2 || alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  const strokeColor = options.strokeColor ?? '#D4193C';

  if (options.fillTint) {
    ctx.fillStyle = options.fillTint;
    ctx.fillRect(x, y, w, h);
  }

  if (options.showImageIcon && w > 38 && h > 38) {
    ctx.strokeStyle = 'rgba(255, 231, 234, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 1, y + 1);
    ctx.lineTo(x + w - 1, y + h - 1);
    ctx.moveTo(x + w - 1, y + 1);
    ctx.lineTo(x + 1, y + h - 1);
    ctx.stroke();

    const iconSize = Math.min(28, Math.max(16, Math.min(w, h) * 0.22));
    drawImagePlaceholderIcon(ctx, x + w / 2, y + h / 2, iconSize);
  }

  // Bright Glowing Crimson-to-Blush paint sweep scanline during media Stage 3 reveal
  if (typeof options.paintProgress === 'number' && options.paintProgress > 0 && options.paintProgress < 1) {
    const scanX = x + w * options.paintProgress;
    const grad = ctx.createLinearGradient(scanX - 38, y, scanX + 8, y);
    grad.addColorStop(0, 'rgba(212, 25, 60, 0)');
    grad.addColorStop(0.7, 'rgba(255, 107, 122, 0.48)');
    grad.addColorStop(1, 'rgba(255, 231, 234, 0.92)');
    ctx.fillStyle = grad;
    ctx.fillRect(Math.max(x, scanX - 38), y, Math.min(46, scanX - x + 8), h);

    ctx.strokeStyle = '#FFE7EA';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(scanX, y);
    ctx.lineTo(scanX, y + h);
    ctx.stroke();
  }

  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.35;
  ctx.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, Math.round(w), Math.round(h));

  if (options.showGuides) {
    ctx.strokeStyle = 'rgba(255, 107, 122, 0.55)';
    ctx.lineWidth = 0.8;
    const tick = 8;
    ctx.beginPath();
    ctx.moveTo(x - tick, y);
    ctx.lineTo(x, y);
    ctx.moveTo(x, y - tick);
    ctx.lineTo(x, y);
    ctx.moveTo(x + w, y + h + tick);
    ctx.lineTo(x + w, y + h);
    ctx.moveTo(x + w + tick, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.stroke();
  }

  // Crisp pure white corner handles with Glowing Crimson border
  const hs = 5.5;
  const half = hs / 2;
  const corners = [
    [x, y],
    [x + w, y],
    [x, y + h],
    [x + w, y + h],
  ];
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;
  for (const [cx, cy] of corners) {
    ctx.fillRect(cx - half, cy - half, hs, hs);
    ctx.strokeRect(cx - half, cy - half, hs, hs);
  }

  if (options.showPill && w > 26) {
    const label = `${Math.max(1, Math.round(w))} × ${Math.max(1, Math.round(h))}`;
    drawDimensionPill(ctx, x + w / 2, y + h + 7, label, options.pillColor ?? '#D4193C');
  }

  ctx.restore();
}

function drawPointerCursor(ctx: CanvasRenderingContext2D, agent: AgentEntity) {
  ctx.save();
  ctx.translate(agent.x, agent.y);

  if (agent.trail.length > 2) {
    ctx.save();
    ctx.translate(-agent.x, -agent.y);
    for (let i = 1; i < agent.trail.length; i++) {
      const p0 = agent.trail[i - 1];
      const p1 = agent.trail[i];
      const frac = i / agent.trail.length;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = agent.color;
      ctx.globalAlpha = agent.alpha * frac * 0.42;
      ctx.lineWidth = 1.9 * frac;
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.globalAlpha = agent.alpha;

  // Bright luminous crimson glow halo
  ctx.beginPath();
  ctx.arc(4, 7, 11, 0, Math.PI * 2);
  ctx.fillStyle = agent.color;
  ctx.globalAlpha = agent.alpha * 0.28;
  ctx.fill();
  ctx.globalAlpha = agent.alpha;

  // Crisp multiplayer Figma arrow cursor
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 15.5);
  ctx.lineTo(4.1, 11.9);
  ctx.lineTo(7.2, 17.4);
  ctx.lineTo(9.4, 16.2);
  ctx.lineTo(6.3, 10.7);
  ctx.lineTo(11.6, 10.3);
  ctx.closePath();

  ctx.fillStyle = agent.color;
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.restore();
}

function drawCrosshairCursor(ctx: CanvasRenderingContext2D, agent: AgentEntity) {
  ctx.save();
  ctx.translate(agent.x, agent.y);
  ctx.globalAlpha = agent.alpha;

  if (agent.plotRipple > 0) {
    const radius = 5 + (1 - agent.plotRipple) * 20;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = agent.color;
    ctx.globalAlpha = agent.alpha * agent.plotRipple * 0.85;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.globalAlpha = agent.alpha;
  }

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  const arm = 7;
  ctx.beginPath();
  ctx.moveTo(-arm, 0);
  ctx.lineTo(arm, 0);
  ctx.moveTo(0, -arm);
  ctx.lineTo(0, arm);
  ctx.stroke();

  ctx.fillStyle = agent.color;
  ctx.beginPath();
  ctx.arc(0, 0, 2, 0, Math.PI * 2);
  ctx.fill();

  if (agent.burstBadge) {
    ctx.restore();
    drawDimensionPill(ctx, agent.x, agent.y + 11, '0 × 0', '#D4193C');
    return;
  }

  ctx.restore();
}

function drawTextIBeamCursor(ctx: CanvasRenderingContext2D, agent: AgentEntity) {
  ctx.save();
  ctx.translate(agent.x, agent.y);
  ctx.globalAlpha = agent.alpha;

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.75;

  const h = 8.5;
  const serif = 4;
  ctx.beginPath();
  ctx.moveTo(0, -h);
  ctx.lineTo(0, h);
  ctx.moveTo(-serif, -h);
  ctx.lineTo(serif, -h);
  ctx.moveTo(-serif, h);
  ctx.lineTo(serif, h);
  ctx.stroke();

  ctx.restore();
}

export const AgentCanvasOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { phase, agentsRef, layersMapRef, scanProgressRef, pointerRef, registerCanvasDraw } =
    useBuilder();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      // 0) Interactive Glowing Crimson Mouse Spotlight & follower ring on Pure Black
      const ptr = pointerRef.current;
      if (ptr.active && ptr.smoothX > -100 && ptr.smoothY > -100) {
        const grad = ctx.createRadialGradient(
          ptr.smoothX,
          ptr.smoothY,
          0,
          ptr.smoothX,
          ptr.smoothY,
          210
        );
        grad.addColorStop(0, 'rgba(255, 107, 122, 0.14)');
        grad.addColorStop(0.45, 'rgba(212, 25, 60, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(ptr.smoothX - 210, ptr.smoothY - 210, 420, 420);

        ctx.save();
        ctx.beginPath();
        ctx.arc(ptr.smoothX, ptr.smoothY, 13, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 107, 122, 0.55)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // 1) Scanning phase bright glowing crimson sonar rings
      const sp = scanProgressRef.current;
      if (sp < 0.78) {
        const cx = vw * 0.5;
        const cy = vh * 0.47;
        const burstFade = sp > 0.62 ? Math.max(0, 1 - (sp - 0.62) / 0.16) : 1;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const ringP = (sp * 1.9 + rIdx * 0.33) % 1;
          const radius = 48 + ringP * 210;
          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = rIdx % 2 === 0 ? '#D4193C' : '#FF6B7A';
          ctx.globalAlpha = (1 - ringP) * 0.58 * burstFade;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
      }

      // 2) Active Figma wireframe drafting, media staging/painting, clone selecting & typing frames
      layersMapRef.current.forEach((layer: RegisteredLayer) => {
        if (layer.status === 'hidden') return;
        if (layer.status === 'done' && layer.fadeOutline <= 0.01) return;
        const rect = layer.rect;
        if (!rect || rect.bottom < -50 || rect.top > vh + 50) return;

        if (layer.status === 'drafting') {
          const curW = Math.max(6, rect.width * layer.draftProgress);
          const curH = Math.max(6, rect.height * layer.draftProgress);

          let defaultFill = 'rgba(43, 1, 11, 0.68)';
          if (layer.kind === 'brand') {
            defaultFill = 'rgba(212, 25, 60, 0.88)';
          } else if (layer.kind === 'media') {
            defaultFill = 'rgba(84, 0, 18, 0.78)';
          } else if (layer.kind === 'surface') {
            defaultFill = 'rgba(43, 1, 11, 0.62)';
          } else if (layer.kind === 'outline') {
            defaultFill = 'rgba(143, 0, 26, 0.34)';
          } else if (layer.cloneFromText) {
            defaultFill = 'rgba(212, 25, 60, 0.22)';
          }

          drawFigmaBox(ctx, rect.left, rect.top, curW, curH, 0.98, {
            fillTint: layer.fillTint ?? defaultFill,
            showPill: true,
            pillColor: '#D4193C',
            strokeColor: '#FF6B7A',
            showGuides: true,
            showImageIcon: layer.kind === 'media',
          });
        } else if (layer.status === 'staging') {
          drawFigmaBox(ctx, rect.left, rect.top, rect.width, rect.height, 0.96, {
            fillTint: 'rgba(212, 25, 60, 0.1)',
            showPill: true,
            pillColor: '#D4193C',
            strokeColor: '#FF6B7A',
            showGuides: false,
          });
        } else if (layer.status === 'painting') {
          drawFigmaBox(ctx, rect.left, rect.top, rect.width, rect.height, 0.98, {
            fillTint: 'rgba(255, 107, 122, 0.12)',
            showPill: false,
            strokeColor: '#FFE7EA',
            showGuides: false,
            paintProgress: layer.paintProgress,
          });
        } else if (layer.status === 'selecting') {
          drawFigmaBox(
            ctx,
            rect.left - 4,
            rect.top - 3,
            rect.width + 8,
            rect.height + 6,
            0.96,
            {
              fillTint: 'rgba(212, 25, 60, 0.18)',
              showPill: rect.width > 90,
              pillColor: '#D4193C',
              strokeColor: '#FF6B7A',
              showGuides: false,
            }
          );
        } else if (layer.status === 'typing') {
          drawFigmaBox(
            ctx,
            rect.left - 4,
            rect.top - 3,
            rect.width + 8,
            rect.height + 6,
            0.92,
            {
              fillTint: 'rgba(212, 25, 60, 0.1)',
              showPill: rect.width > 120,
              pillColor: '#D4193C',
              strokeColor: '#FF6B7A',
              showGuides: false,
            }
          );
        } else if (layer.status === 'done' && layer.fadeOutline > 0.01) {
          drawFigmaBox(ctx, rect.left, rect.top, rect.width, rect.height, layer.fadeOutline * 0.78, {
            fillTint: 'rgba(255, 107, 122, 0.08)',
            showPill: false,
            strokeColor: '#FF6B7A',
            showGuides: false,
          });
        }
      });

      // 3) Draw active autonomous agent cursors (scales 18 -> 28!)
      const agents = agentsRef.current;
      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];
        if (!a.active || a.alpha <= 0.01) continue;
        if (a.x < -70 || a.x > vw + 70 || a.y < -70 || a.y > vh + 70) continue;

        if (a.tool === 'crosshair') {
          drawCrosshairCursor(ctx, a);
        } else if (a.tool === 'text') {
          drawTextIBeamCursor(ctx, a);
        } else {
          drawPointerCursor(ctx, a);
        }
      }
    };

    resize();
    registerCanvasDraw(drawFrame);
    window.addEventListener('resize', resize);

    return () => {
      registerCanvasDraw(null);
      window.removeEventListener('resize', resize);
    };
  }, [agentsRef, layersMapRef, scanProgressRef, pointerRef, registerCanvasDraw]);

  const isOrbitSubPhase = phase === 'scanning';

  return (
    <>
      {isOrbitSubPhase && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-black pointer-events-none"
          aria-hidden="true"
        >
          <div className="joh-scan-emblem flex flex-col items-center justify-center">
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-24 rounded-full bg-[radial-gradient(circle,rgba(255,107,122,0.44)_0%,rgba(212,25,60,0.34)_38%,transparent_72%)] blur-2xl" />
              <div className="relative flex h-24 w-40 items-center justify-center rounded-2xl border border-[#FF6B7A]/65 bg-gradient-to-b from-[#8F001A]/92 to-[#2B010B]/95 px-4 shadow-[inset_0_1.5px_0_rgba(255,231,234,0.6),0_0_60px_rgba(212,25,60,0.72)] backdrop-blur-md">
                <img
                  src="/assets/joh-logo-white.png"
                  alt="Joh Solutions"
                  className="h-14 w-auto object-contain drop-shadow-[0_0_18px_rgba(255,231,234,0.6)]"
                />
              </div>
            </div>
            <span className="mt-5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FFE7EA] drop-shadow-[0_0_14px_rgba(212,25,60,0.75)]">
              JOH SOLUTIONS // INITIALIZING SWARM
            </span>
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-50 pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
};
