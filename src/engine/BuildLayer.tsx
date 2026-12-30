import React, { useEffect, useRef, useState } from 'react';
import { type LayerKind, type LayerSnapshot, useBuilder } from './BuilderContext';

interface BuildLayerProps {
  id: string;
  section: string;
  order: number;
  kind?: LayerKind;
  fillTint?: string;
  className?: string;
  children: React.ReactNode;
}

/**
 * Atomic UI layer: invisible until scrolled into viewport and drafted by agents.
 * Supports 3-stage media reveal (wireframe placeholder -> monochrome grayscale crop -> full color paint!).
 */
export const BuildLayer: React.FC<BuildLayerProps> = ({
  id,
  section,
  order,
  kind = 'box',
  fillTint,
  className = '',
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { registerLayer, subscribeLayer, getLayerSnapshot } = useBuilder();
  const [status, setStatus] = useState<LayerSnapshot['status']>(() => getLayerSnapshot(id).status);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unregister = registerLayer(id, section, order, kind, el, 0, fillTint);
    const unsub = subscribeLayer(id, (snap) => {
      setStatus((prev) => (prev === snap.status ? prev : snap.status));
    });
    return () => {
      unsub();
      unregister();
    };
  }, [id, section, order, kind, fillTint, registerLayer, subscribeLayer]);

  const isStaging = status === 'staging';
  const isPainting = status === 'painting';
  const isVisible =
    status === 'done' || status === 'typing' || status === 'staging' || status === 'painting';

  const mediaFilterClass =
    kind === 'media'
      ? isStaging
        ? 'grayscale contrast-110 brightness-90 scale-[0.985] transition-all duration-500'
        : isPainting
          ? 'grayscale-0 contrast-100 brightness-100 scale-100 transition-all duration-500'
          : 'transition-all duration-300'
      : '';

  return (
    <div
      ref={ref}
      data-build-layer={id}
      className={`relative ${className} ${
        isVisible
          ? `${kind === 'media' ? 'opacity-100' : 'joh-layer-snap opacity-100'} ${mediaFilterClass}`
          : 'opacity-0 pointer-events-none select-none'
      }`}
    >
      {children}
      {/* Crisp Bright Crimson-Blush paint wipe during media Stage 3 */}
      {kind === 'media' && isPainting && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
          aria-hidden="true"
        >
          <div className="joh-paint-sweep absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FF6B7A]/65 to-transparent" />
        </div>
      )}
    </div>
  );
};

interface BuildSurfaceProps {
  id: string;
  section: string;
  order: number;
  surfaceClassName: string;
  layoutClassName?: string;
  fillTint?: string;
  surfaceBackdrop?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Card/Panel surface wrapper that keeps children independent of surface opacity.
 */
export const BuildSurface: React.FC<BuildSurfaceProps> = ({
  id,
  section,
  order,
  surfaceClassName,
  layoutClassName = '',
  fillTint,
  surfaceBackdrop,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { registerLayer, subscribeLayer, getLayerSnapshot } = useBuilder();
  const [isDone, setIsDone] = useState<boolean>(() => getLayerSnapshot(id).status === 'done');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unregister = registerLayer(id, section, order, 'surface', el, 0, fillTint);
    const unsub = subscribeLayer(id, (snap) => {
      const done = snap.status === 'done';
      setIsDone((prev) => (prev === done ? prev : done));
    });
    return () => {
      unsub();
      unregister();
    };
  }, [id, section, order, fillTint, registerLayer, subscribeLayer]);

  return (
    <div
      ref={ref}
      data-build-layer={id}
      data-surface-done={isDone ? 'true' : 'false'}
      className={`transition-[background-color,border-color,box-shadow] duration-300 ${layoutClassName} ${
        isDone ? surfaceClassName : 'border border-transparent bg-transparent shadow-none'
      }`}
    >
      {surfaceBackdrop && (
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isDone ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        >
          {surfaceBackdrop}
        </div>
      )}
      {children}
    </div>
  );
};

interface BuildTextProps {
  id: string;
  section: string;
  order: number;
  text: string;
  /** Optional Figma Alt+Drag duplicate preview text that gets blue-highlighted before being overwritten */
  cloneFromText?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
}

/**
 * ZERO-RE-RENDER live-typed text element with optional Figma Duplicate -> Blue Highlight -> Retype!
 * React only flips on phase transitions; character typing & blue selection sweep mutate direct DOM nodes.
 */
export const BuildText: React.FC<BuildTextProps> = ({
  id,
  section,
  order,
  text,
  cloneFromText,
  as: Tag = 'p',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const typedTextRef = useRef<HTMLSpanElement>(null);
  const selectedSpanRef = useRef<HTMLSpanElement>(null);
  const unselectedSpanRef = useRef<HTMLSpanElement>(null);
  const lastCharsRef = useRef<number>(-1);
  const lastSelCharsRef = useRef<number>(-1);
  const { registerLayer, subscribeLayer, getLayerSnapshot } = useBuilder();
  const [status, setStatus] = useState<LayerSnapshot['status']>(() => getLayerSnapshot(id).status);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    lastCharsRef.current = -1;
    lastSelCharsRef.current = -1;
    const unregister = registerLayer(
      id,
      section,
      order,
      'text',
      el,
      text.length,
      undefined,
      cloneFromText
    );
    const unsub = subscribeLayer(id, (snap) => {
      if (snap.status === 'selecting' && cloneFromText) {
        const selCount = Math.max(1, Math.round(cloneFromText.length * snap.selectProgress));
        if (selCount !== lastSelCharsRef.current) {
          lastSelCharsRef.current = selCount;
          if (selectedSpanRef.current) {
            selectedSpanRef.current.textContent = cloneFromText.slice(0, selCount);
          }
          if (unselectedSpanRef.current) {
            unselectedSpanRef.current.textContent = cloneFromText.slice(selCount);
          }
        }
      } else if (snap.status === 'typing' && typedTextRef.current) {
        const count = Math.max(1, Math.floor(text.length * snap.typeProgress));
        if (count !== lastCharsRef.current) {
          lastCharsRef.current = count;
          typedTextRef.current.textContent = text.slice(0, count);
        }
      }
      setStatus((prev) => (prev === snap.status ? prev : snap.status));
    });
    return () => {
      unsub();
      unregister();
    };
  }, [id, section, order, text, cloneFromText, registerLayer, subscribeLayer]);

  useEffect(() => {
    if (status === 'selecting' && cloneFromText && lastSelCharsRef.current < 1) {
      lastSelCharsRef.current = 1;
      if (selectedSpanRef.current) selectedSpanRef.current.textContent = cloneFromText.slice(0, 1);
      if (unselectedSpanRef.current) unselectedSpanRef.current.textContent = cloneFromText.slice(1);
    }
    if (status === 'typing' && typedTextRef.current && lastCharsRef.current < 1) {
      lastCharsRef.current = 1;
      typedTextRef.current.textContent = text.slice(0, 1);
    }
  }, [status, text, cloneFromText]);

  const isDraftingClone = status === 'drafting' && Boolean(cloneFromText);
  const isSelecting = status === 'selecting' && Boolean(cloneFromText);
  const isTyping = status === 'typing';
  const isDone = status === 'done';
  const isInline = Tag === 'span';

  return (
    <div
      ref={ref}
      data-build-layer={id}
      className={isInline ? 'relative inline-flex items-center' : 'relative'}
    >
      {/* Ghost copy locks exact layout height so zero CLS occurs */}
      <Tag
        className={`${className} ${isInline ? 'inline-block' : ''} ${isDone ? '' : 'invisible select-none'}`}
        aria-hidden={!isDone}
      >
        {text}
      </Tag>

      {/* Cloned preview text appearing right after Figma Alt+Drag */}
      {isDraftingClone && cloneFromText && (
        <Tag
          className={`${className} ${isInline ? 'inline-block' : ''} absolute inset-0 opacity-85 overflow-hidden`}
          aria-hidden="true"
        >
          {cloneFromText}
        </Tag>
      )}

      {/* Figma Crimson Selection Highlight sweeping over duplicated text before retyping */}
      {isSelecting && cloneFromText && (
        <Tag
          className={`${className} ${isInline ? 'inline-block' : ''} absolute inset-0 overflow-hidden`}
          aria-hidden="true"
        >
          <span
            ref={selectedSpanRef}
            className="rounded-[2px] bg-[#D4193C]/65 text-white box-decoration-clone px-[1px]"
          />
          <span ref={unselectedSpanRef} className="opacity-75" />
        </Tag>
      )}

      {/* Direct DOM textContent overlay — zero React re-renders while typing! */}
      {isTyping && (
        <Tag
          className={`${className} ${isInline ? 'inline-block' : ''} absolute inset-0`}
          aria-live="off"
        >
          <span ref={typedTextRef} />
          <span className="joh-caret" />
        </Tag>
      )}
    </div>
  );
};
