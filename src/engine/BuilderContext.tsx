import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { soundEngine } from './soundEngine';

export type LayerKind = 'box' | 'text' | 'media' | 'outline' | 'brand' | 'surface';
export type LayerStatus =
  | 'hidden'
  | 'drafting'
  | 'staging'
  | 'selecting'
  | 'typing'
  | 'painting'
  | 'done';
export type BuilderPhase = 'scanning' | 'building' | 'complete';
export type AgentTool = 'pointer' | 'crosshair' | 'text';

export interface CachedRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface RegisteredLayer {
  id: string;
  section: string;
  order: number;
  kind: LayerKind;
  el: HTMLElement;
  charCount: number;
  cloneFromText?: string;
  fillTint?: string;
  status: LayerStatus;
  draftProgress: number;
  stageProgress: number;
  selectProgress: number;
  typeProgress: number;
  paintProgress: number;
  fadeOutline: number;
  assignedAgentId: number | null;
  rect: CachedRect | null;
}

export interface AgentEntity {
  id: number;
  name: string;
  color: string;
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  tool: AgentTool;
  state: 'orbit' | 'burst' | 'fly' | 'plot' | 'drag' | 'stage' | 'select' | 'type' | 'paint' | 'scout' | 'idle' | 'celebrate';
  layerId: string | null;
  stateTime: number;
  stateDuration: number;
  orbitAngle: number;
  orbitRadius: number;
  orbitSpeed: number;
  plotRipple: number;
  burstBadge: boolean;
  alpha: number;
  trail: { x: number; y: number }[];
}

export interface PointerState {
  x: number;
  y: number;
  smoothX: number;
  smoothY: number;
  active: boolean;
  lastMoveAt: number;
}

export interface LayerSnapshot {
  status: LayerStatus;
  draftProgress: number;
  stageProgress: number;
  selectProgress: number;
  typeProgress: number;
  paintProgress: number;
}

interface BuilderContextValue {
  phase: BuilderPhase;
  speed: 1 | 2 | 3;
  paused: boolean;
  tourActive: boolean;
  soundEnabled: boolean;
  wentLive: boolean;
  elapsedSeconds: number;
  totalLayers: number;
  builtLayers: number;
  activeAgentsCount: number;
  registerLayer: (
    id: string,
    section: string,
    order: number,
    kind: LayerKind,
    el: HTMLElement,
    charCount?: number,
    fillTint?: string,
    cloneFromText?: string
  ) => () => void;
  subscribeLayer: (id: string, cb: (snap: LayerSnapshot) => void) => () => void;
  getLayerSnapshot: (id: string) => LayerSnapshot;
  activateSection: (section: string) => void;
  cycleSpeed: () => void;
  togglePause: () => void;
  toggleTour: () => void;
  toggleSound: () => void;
  goLive: () => void;
  skipAll: () => void;
  replay: () => void;
  agentsRef: React.MutableRefObject<AgentEntity[]>;
  layersMapRef: React.MutableRefObject<Map<string, RegisteredLayer>>;
  scanProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<PointerState>;
  registerCanvasDraw: (fn: (() => void) | null) => void;
}

/**
 * Vibrant 28-agent Figma multiplayer cursor palette — bright glowing Crimson, Neon Rose,
 * Blush Crystal & Pure White tones that pop vividly on pure pitch-black (#000000).
 */
export const AGENT_PALETTE = [
  '#FF6B7A', // Luminous Rose
  '#D4193C', // Electric Crimson
  '#FFE7EA', // Radiant Blush
  '#FFFFFF', // Pure Crystal White
  '#FB7185', // Bright Coral Rose
  '#F43F5E', // Neon Ruby
  '#FDA4AF', // Soft Pink Glow
  '#FF4D64', // Hot Scarlet
  '#FECDD3', // Specular Blush
  '#E11D48', // Deep Neon Red
  '#FF8593', // Electric Pink
  '#FF2E4C', // Laser Crimson
  '#FFA3AE', // Light Rose
  '#DC2626', // Pure Red Glow
  '#F87171', // Warm Scarlet
  '#FFE4E6', // Crystal Pink
  '#FB923C', // Ember Spark
  '#FCA5A5', // Coral Glow
  // Dynamic expansion wave (agents 19..28 join as user scrolls deeper)
  '#FF6B7A', // Luminous Rose II
  '#FFE7EA', // Radiant Blush II
  '#D4193C', // Electric Crimson II
  '#FFFFFF', // Pure Crystal White II
  '#FB7185', // Bright Coral Rose II
  '#FF4D64', // Hot Scarlet II
  '#FDA4AF', // Soft Pink Glow II
  '#F43F5E', // Neon Ruby II
  '#FECDD3', // Specular Blush II
  '#FF2E4C', // Laser Crimson II
];

const AGENT_NAMES = [
  'Layout',
  'Grid',
  'Type',
  'Meta',
  'Ads',
  'Copy',
  'Funnel',
  'Motion',
  'CAPI',
  'Agent',
  'Visual',
  'UX',
  'Speed',
  'Hook',
  'Scale',
  'CRM',
  'ROAS',
  'JohCore',
  'Flow',
  'Pixel',
  'Draft',
  'Clone',
  'Paint',
  'Route',
  'Voice',
  'Logic',
  'Lead',
  'Swarm',
];

const INITIAL_SWARM_SIZE = 18;
const MAX_SWARM_SIZE = AGENT_PALETTE.length; // 28

const BuilderContext = createContext<BuilderContextValue | null>(null);

function spawnEdgePoint(i: number, vw: number, vh: number) {
  const side = i % 4;
  if (side === 0) {
    return { x: -38 - (i % 5) * 32, y: vh * (0.14 + ((i * 19) % 72) / 100) };
  }
  if (side === 1) {
    return { x: vw + 38 + (i % 5) * 32, y: vh * (0.14 + ((i * 23) % 72) / 100) };
  }
  if (side === 2) {
    return { x: vw * (0.1 + ((i * 29) % 80) / 100), y: -38 - (i % 4) * 28 };
  }
  return { x: vw * (0.1 + ((i * 31) % 80) / 100), y: vh + 38 + (i % 4) * 28 };
}

function createInitialAgents(): AgentEntity[] {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const cx = vw * 0.5;
  const cy = vh * 0.47;

  return AGENT_PALETTE.map((color, i) => {
    const start = spawnEdgePoint(i, vw, vh);
    const angle = (i / INITIAL_SWARM_SIZE) * Math.PI * 2;
    const radius = 108 + (i % 3) * 46;
    const active = i < INITIAL_SWARM_SIZE;

    return {
      id: i,
      name: AGENT_NAMES[i] ?? `A${i + 1}`,
      color,
      active,
      x: start.x,
      y: start.y,
      vx: 0,
      vy: 0,
      targetX: cx + Math.cos(angle) * radius,
      targetY: cy + Math.sin(angle) * radius * 0.72,
      tool: 'pointer',
      state: active ? 'orbit' : 'idle',
      layerId: null,
      stateTime: 0,
      stateDuration: 0.4,
      orbitAngle: angle,
      orbitRadius: radius,
      orbitSpeed: (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 4) * 0.28),
      plotRipple: 0,
      burstBadge: false,
      alpha: active ? 1 : 0,
      trail: [],
    };
  });
}

function readRect(el: HTMLElement): CachedRect {
  const r = el.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
    width: r.width,
    height: r.height,
  };
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeTargetSwarmSize(built: number, total: number): number {
  if (total <= 0) return INITIAL_SWARM_SIZE;
  const ratio = built / total;
  if (ratio < 0.16) return 18;
  if (ratio < 0.34) return 20;
  if (ratio < 0.54) return 23;
  if (ratio < 0.74) return 26;
  return MAX_SWARM_SIZE; // 28
}

export const BuilderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialAutoTour =
    typeof window !== 'undefined' &&
    (new URLSearchParams(window.location.search).get('tour') === '1' ||
      new URLSearchParams(window.location.search).get('autoplay') === '1');

  const [phase, setPhase] = useState<BuilderPhase>('scanning');
  const [speed, setSpeed] = useState<1 | 2 | 3>(1);
  const [paused, setPaused] = useState(false);
  const [tourActive, setTourActive] = useState(initialAutoTour);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [wentLive, setWentLive] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [totalLayers, setTotalLayers] = useState(0);
  const [builtLayers, setBuiltLayers] = useState(0);
  const [activeAgentsCount, setActiveAgentsCount] = useState(INITIAL_SWARM_SIZE);

  const phaseRef = useRef<BuilderPhase>('scanning');
  const speedRef = useRef<1 | 2 | 3>(1);
  const pausedRef = useRef(false);
  const tourRef = useRef(initialAutoTour);
  const wentLiveRef = useRef(false);
  const elapsedRef = useRef(0);
  const scanElapsedRef = useRef(0);
  const scanProgressRef = useRef(0);
  const burstTriggeredRef = useRef(false);
  const tourHoldRef = useRef(0);
  const isProgrammaticScrollRef = useRef(false);

  // Smooth custom rAF scroll state for cinematic Auto-Tour
  const scrollAnimRef = useRef<{
    active: boolean;
    startY: number;
    endY: number;
    elapsed: number;
    duration: number;
  }>({
    active: false,
    startY: 0,
    endY: 0,
    elapsed: 0,
    duration: 1.15,
  });

  const layersMapRef = useRef<Map<string, RegisteredLayer>>(new Map());
  const elToIdRef = useRef<WeakMap<Element, string>>(new WeakMap());
  const visibleIdsRef = useRef<Set<string>>(new Set());
  const listenersRef = useRef<Map<string, Set<(snap: LayerSnapshot) => void>>>(new Map());
  const agentsRef = useRef<AgentEntity[]>(createInitialAgents());
  const canvasDrawRef = useRef<(() => void) | null>(null);
  const wakeLoopRef = useRef<(() => void) | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const scrollDirtyRef = useRef<boolean>(true);
  const activeSwarmSizeRef = useRef<number>(INITIAL_SWARM_SIZE);

  const pointerRef = useRef<PointerState>({
    x: -500,
    y: -500,
    smoothX: -500,
    smoothY: -500,
    active: false,
    lastMoveAt: 0,
  });

  const registerCanvasDraw = useCallback((fn: (() => void) | null) => {
    canvasDrawRef.current = fn;
    if (fn) wakeLoopRef.current?.();
  }, []);

  useEffect(() => {
    speedRef.current = speed;
    wakeLoopRef.current?.();
  }, [speed]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) wakeLoopRef.current?.();
  }, [paused]);

  useEffect(() => {
    tourRef.current = tourActive;
    if (!tourActive) scrollAnimRef.current.active = false;
    if (tourActive) wakeLoopRef.current?.();
  }, [tourActive]);

  // Native IntersectionObserver for strict per-element viewport triggering
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        let added = false;
        for (const entry of entries) {
          const id = elToIdRef.current.get(entry.target);
          if (!id) continue;
          const layer = layersMapRef.current.get(id);
          if (!layer || layer.status !== 'hidden') {
            obs.unobserve(entry.target);
            continue;
          }
          if (entry.isIntersecting) {
            visibleIdsRef.current.add(id);
            layer.rect = {
              left: entry.boundingClientRect.left,
              top: entry.boundingClientRect.top,
              right: entry.boundingClientRect.right,
              bottom: entry.boundingClientRect.bottom,
              width: entry.boundingClientRect.width,
              height: entry.boundingClientRect.height,
            };
            added = true;
          } else {
            visibleIdsRef.current.delete(id);
          }
        }
        if (added) wakeLoopRef.current?.();
      },
      {
        root: null,
        rootMargin: '0px 0px -3% 0px',
        threshold: 0.02,
      }
    );

    observerRef.current = obs;
    layersMapRef.current.forEach((layer) => {
      if (layer.status === 'hidden') obs.observe(layer.el);
    });

    return () => {
      obs.disconnect();
      observerRef.current = null;
    };
  }, []);

  // Track mouse movement, scroll & resize
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.lastMoveAt = performance.now();
      if (!pointerRef.current.active) {
        pointerRef.current.smoothX = e.clientX;
        pointerRef.current.smoothY = e.clientY;
      }
      pointerRef.current.active = true;
      wakeLoopRef.current?.();
    };
    const onLeave = () => {
      pointerRef.current.active = false;
      wakeLoopRef.current?.();
    };
    const onScroll = () => {
      scrollDirtyRef.current = true;
      wakeLoopRef.current?.();
    };
    const onResize = () => {
      scrollDirtyRef.current = true;
      wakeLoopRef.current?.();
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.fonts?.ready.then(() => {
      scrollDirtyRef.current = true;
      wakeLoopRef.current?.();
    });
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const emitLayer = useCallback((layer: RegisteredLayer) => {
    const subs = listenersRef.current.get(layer.id);
    if (!subs) return;
    const snap: LayerSnapshot = {
      status: layer.status,
      draftProgress: layer.draftProgress,
      stageProgress: layer.stageProgress,
      selectProgress: layer.selectProgress,
      typeProgress: layer.typeProgress,
      paintProgress: layer.paintProgress,
    };
    subs.forEach((fn) => fn(snap));
  }, []);

  const lastCountRef = useRef({ total: -1, built: -1 });

  const recomputeCounts = useCallback(() => {
    let total = 0;
    let built = 0;
    layersMapRef.current.forEach((layer) => {
      total++;
      if (layer.status === 'done') built++;
    });

    // Dynamically expand active swarm from 18 -> 28 as build advances
    const desiredSwarm = computeTargetSwarmSize(built, total);
    if (desiredSwarm > activeSwarmSizeRef.current && phaseRef.current === 'building') {
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
      const agents = agentsRef.current;
      for (let i = activeSwarmSizeRef.current; i < desiredSwarm && i < agents.length; i++) {
        const a = agents[i];
        const edge = spawnEdgePoint(i, vw, vh);
        a.active = true;
        a.x = edge.x;
        a.y = edge.y;
        a.state = 'scout';
        a.stateTime = 0;
        a.alpha = 0.05;
      }
      activeSwarmSizeRef.current = desiredSwarm;
      setActiveAgentsCount(desiredSwarm);
    }

    if (total !== lastCountRef.current.total || built !== lastCountRef.current.built) {
      lastCountRef.current = { total, built };
      setTotalLayers(total);
      setBuiltLayers(built);
    }

    if (total > 0 && built === total && phaseRef.current === 'building') {
      phaseRef.current = 'complete';
      setPhase('complete');
      setElapsedSeconds(Number(elapsedRef.current.toFixed(1)));
      soundEngine.playCompleteChime();

      // Ensure all 28 agents join the post-build Swarm Celebration Finale!
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
      activeSwarmSizeRef.current = MAX_SWARM_SIZE;
      setActiveAgentsCount(MAX_SWARM_SIZE);
      agentsRef.current.forEach((a, idx) => {
        if (!a.active) {
          const edge = spawnEdgePoint(idx, vw, vh);
          a.active = true;
          a.x = edge.x;
          a.y = edge.y;
        }
        a.layerId = null;
        a.state = 'celebrate';
        a.tool = 'pointer';
        a.burstBadge = false;
        a.orbitAngle = (idx / MAX_SWARM_SIZE) * Math.PI * 2;
        a.orbitRadius = 38 + (idx % 4) * 18;
        a.orbitSpeed = 1.45 + (idx % 5) * 0.24;
      });

      if (tourRef.current) {
        tourRef.current = false;
        scrollAnimRef.current.active = false;
        setTourActive(false);
      }
    }
  }, []);

  const registerLayer = useCallback(
    (
      id: string,
      section: string,
      order: number,
      kind: LayerKind,
      el: HTMLElement,
      charCount = 0,
      fillTint?: string,
      cloneFromText?: string
    ) => {
      const existing = layersMapRef.current.get(id);
      const isAlreadyComplete = phaseRef.current === 'complete';
      const layer: RegisteredLayer = existing
        ? { ...existing, el, section, order, kind, charCount, fillTint, cloneFromText }
        : {
            id,
            section,
            order,
            kind,
            el,
            charCount,
            cloneFromText,
            fillTint,
            status: isAlreadyComplete ? 'done' : 'hidden',
            draftProgress: isAlreadyComplete ? 1 : 0,
            stageProgress: isAlreadyComplete ? 1 : 0,
            selectProgress: isAlreadyComplete ? 1 : 0,
            typeProgress: isAlreadyComplete ? 1 : 0,
            paintProgress: isAlreadyComplete ? 1 : 0,
            fadeOutline: 0,
            assignedAgentId: null,
            rect: null,
          };

      layersMapRef.current.set(id, layer);
      elToIdRef.current.set(el, id);
      if (layer.status === 'hidden') {
        observerRef.current?.observe(el);
      }
      emitLayer(layer);
      recomputeCounts();

      return () => {
        observerRef.current?.unobserve(el);
        visibleIdsRef.current.delete(id);
        layersMapRef.current.delete(id);
        recomputeCounts();
      };
    },
    [emitLayer, recomputeCounts]
  );

  const subscribeLayer = useCallback((id: string, cb: (snap: LayerSnapshot) => void) => {
    let set = listenersRef.current.get(id);
    if (!set) {
      set = new Set();
      listenersRef.current.set(id, set);
    }
    set.add(cb);
    const layer = layersMapRef.current.get(id);
    if (layer) {
      cb({
        status: layer.status,
        draftProgress: layer.draftProgress,
        stageProgress: layer.stageProgress,
        selectProgress: layer.selectProgress,
        typeProgress: layer.typeProgress,
        paintProgress: layer.paintProgress,
      });
    }
    return () => {
      set?.delete(cb);
    };
  }, []);

  const getLayerSnapshot = useCallback((id: string): LayerSnapshot => {
    const layer = layersMapRef.current.get(id);
    if (!layer) {
      const done = phaseRef.current === 'complete';
      return {
        status: done ? 'done' : 'hidden',
        draftProgress: done ? 1 : 0,
        stageProgress: done ? 1 : 0,
        selectProgress: done ? 1 : 0,
        typeProgress: done ? 1 : 0,
        paintProgress: done ? 1 : 0,
      };
    }
    return {
      status: layer.status,
      draftProgress: layer.draftProgress,
      stageProgress: layer.stageProgress,
      selectProgress: layer.selectProgress,
      typeProgress: layer.typeProgress,
      paintProgress: layer.paintProgress,
    };
  }, []);

  const activateSection = useCallback((_section: string) => {
    wakeLoopRef.current?.();
  }, []);

  const goLive = useCallback(() => {
    wentLiveRef.current = true;
    setWentLive(true);
    tourRef.current = false;
    scrollAnimRef.current.active = false;
    setTourActive(false);
    wakeLoopRef.current?.();
  }, []);

  const skipAll = useCallback(() => {
    phaseRef.current = 'complete';
    setPhase('complete');
    tourRef.current = false;
    scrollAnimRef.current.active = false;
    setTourActive(false);
    pausedRef.current = false;
    setPaused(false);
    wentLiveRef.current = false;
    setWentLive(false);
    scanProgressRef.current = 1;
    visibleIdsRef.current.clear();
    setElapsedSeconds(Number(Math.max(0.8, elapsedRef.current).toFixed(1)));

    layersMapRef.current.forEach((layer) => {
      observerRef.current?.unobserve(layer.el);
      layer.status = 'done';
      layer.draftProgress = 1;
      layer.stageProgress = 1;
      layer.selectProgress = 1;
      layer.typeProgress = 1;
      layer.paintProgress = 1;
      layer.fadeOutline = 0;
      layer.assignedAgentId = null;
      emitLayer(layer);
    });

    activeSwarmSizeRef.current = MAX_SWARM_SIZE;
    setActiveAgentsCount(MAX_SWARM_SIZE);
    agentsRef.current.forEach((a, idx) => {
      a.active = true;
      a.state = 'celebrate';
      a.layerId = null;
      a.tool = 'pointer';
      a.burstBadge = false;
      a.orbitAngle = (idx / MAX_SWARM_SIZE) * Math.PI * 2;
      a.orbitRadius = 38 + (idx % 4) * 18;
      a.orbitSpeed = 1.45 + (idx % 5) * 0.24;
      a.alpha = 0.95;
    });

    recomputeCounts();
    wakeLoopRef.current?.();
  }, [emitLayer, recomputeCounts]);

  const replay = useCallback(() => {
    isProgrammaticScrollRef.current = true;
    scrollAnimRef.current.active = false;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 150);

    phaseRef.current = 'scanning';
    setPhase('scanning');
    pausedRef.current = false;
    setPaused(false);
    wentLiveRef.current = false;
    setWentLive(false);
    elapsedRef.current = 0;
    setElapsedSeconds(0);
    scanElapsedRef.current = 0;
    scanProgressRef.current = 0;
    burstTriggeredRef.current = false;
    tourHoldRef.current = 0;
    activeSwarmSizeRef.current = INITIAL_SWARM_SIZE;
    setActiveAgentsCount(INITIAL_SWARM_SIZE);
    visibleIdsRef.current.clear();

    layersMapRef.current.forEach((layer) => {
      layer.status = 'hidden';
      layer.draftProgress = 0;
      layer.stageProgress = 0;
      layer.selectProgress = 0;
      layer.typeProgress = 0;
      layer.paintProgress = 0;
      layer.fadeOutline = 0;
      layer.assignedAgentId = null;
      layer.rect = null;
      observerRef.current?.observe(layer.el);
      emitLayer(layer);
    });
    agentsRef.current = createInitialAgents();
    lastCountRef.current = { total: -1, built: -1 };
    recomputeCounts();
    wakeLoopRef.current?.();
  }, [emitLayer, recomputeCounts]);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => (prev === 1 ? 2 : prev === 2 ? 3 : 1));
  }, []);

  const togglePause = useCallback(() => {
    setPaused((prev) => !prev);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const toggleTour = useCallback(() => {
    if (phaseRef.current === 'complete') {
      replay();
      tourRef.current = true;
      setTourActive(true);
      return;
    }
    setTourActive((prev) => {
      const next = !prev;
      tourRef.current = next;
      tourHoldRef.current = 0;
      scrollAnimRef.current.active = false;
      if (next && pausedRef.current) {
        pausedRef.current = false;
        setPaused(false);
      }
      if (next) wakeLoopRef.current?.();
      return next;
    });
  }, [replay]);

  useEffect(() => {
    const cancelOnManualInput = () => {
      if (tourRef.current && !isProgrammaticScrollRef.current) {
        tourRef.current = false;
        scrollAnimRef.current.active = false;
        setTourActive(false);
      }
    };
    window.addEventListener('wheel', cancelOnManualInput, { passive: true });
    window.addEventListener('touchstart', cancelOnManualInput, { passive: true });
    return () => {
      window.removeEventListener('wheel', cancelOnManualInput);
      window.removeEventListener('touchstart', cancelOnManualInput);
    };
  }, []);

  // SINGLE UNIFIED 60FPS LOOP WITH CINEMATIC PACING, CLONE/PAINT PIPELINE & SWARM FINALE
  useEffect(() => {
    let rafId = 0;
    let running = false;
    let lastTime = performance.now();
    let countSyncTimer = 0;
    let idleSettleTime = 0;

    const SCAN_ORBIT_END = 1.3;
    const SCAN_DURATION = 1.72;
    const MAX_CONCURRENT_BUILDERS = 7;

    const startLoop = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      idleSettleTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    wakeLoopRef.current = startLoop;

    const finishLayer = (layer: RegisteredLayer, agent: AgentEntity) => {
      layer.status = 'done';
      layer.draftProgress = 1;
      layer.stageProgress = 1;
      layer.selectProgress = 1;
      layer.typeProgress = 1;
      layer.paintProgress = 1;
      layer.fadeOutline = 1;
      layer.assignedAgentId = null;
      emitLayer(layer);
      soundEngine.playSnap();
      agent.layerId = null;
      agent.state = 'scout';
      agent.stateTime = 0;
      agent.tool = 'pointer';
    };

    const tick = (now: number) => {
      const rawDt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const dt = pausedRef.current ? 0 : rawDt * speedRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const agents = agentsRef.current;
      const layersMap = layersMapRef.current;

      // Custom silky frame-locked Tour scroll glide
      if (scrollAnimRef.current.active && dt > 0) {
        scrollAnimRef.current.elapsed += dt;
        const p = Math.min(1, scrollAnimRef.current.elapsed / scrollAnimRef.current.duration);
        const eased = easeInOutCubic(p);
        const nextY =
          scrollAnimRef.current.startY +
          (scrollAnimRef.current.endY - scrollAnimRef.current.startY) * eased;
        isProgrammaticScrollRef.current = true;
        window.scrollTo(0, Math.round(nextY));
        scrollDirtyRef.current = true;
        if (p >= 1) {
          scrollAnimRef.current.active = false;
          setTimeout(() => {
            isProgrammaticScrollRef.current = false;
          }, 80);
        }
      }

      // Smooth pointer interpolation
      const ptr = pointerRef.current;
      const mouseRecentlyMoved = ptr.active && now - ptr.lastMoveAt < 500;
      if (ptr.active) {
        const pEase = 1 - Math.exp(-15 * rawDt);
        ptr.smoothX += (ptr.x - ptr.smoothX) * pEase;
        ptr.smoothY += (ptr.y - ptr.smoothY) * pEase;
      }

      const didScrollThisFrame = scrollDirtyRef.current;
      scrollDirtyRef.current = false;

      // 1) Fade lingering Figma selection outlines gently
      let anyFading = false;
      layersMap.forEach((layer) => {
        if (layer.fadeOutline > 0) {
          layer.fadeOutline = Math.max(0, layer.fadeOutline - rawDt * 2.1);
          if (layer.fadeOutline > 0) {
            if (didScrollThisFrame || !layer.rect) layer.rect = readRect(layer.el);
            anyFading = true;
          }
        }
      });

      let needsNextFrame = anyFading || mouseRecentlyMoved || scrollAnimRef.current.active;

      // 2) Phase: SCANNING (Orbit -> Dramatic Crosshair Pre-Plot Burst)
      if (phaseRef.current === 'scanning') {
        needsNextFrame = true;
        scanElapsedRef.current += dt;
        scanProgressRef.current = Math.min(1, scanElapsedRef.current / SCAN_DURATION);

        const cx = vw * 0.5;
        const cy = vh * 0.47;

        if (scanElapsedRef.current < SCAN_ORBIT_END) {
          const orbitP = scanElapsedRef.current / SCAN_ORBIT_END;
          agents.forEach((a, idx) => {
            if (!a.active) return;
            a.orbitAngle += a.orbitSpeed * dt;
            const contract = orbitP < 0.72 ? 1.15 - orbitP * 0.42 : 0.85 + (orbitP - 0.72) * 1.15;
            const rx = a.orbitRadius * contract * (idx % 2 === 0 ? 1.2 : 0.92);
            const ry = a.orbitRadius * contract * 0.68;

            a.targetX = cx + Math.cos(a.orbitAngle) * rx;
            a.targetY = cy + Math.sin(a.orbitAngle) * ry;

            const ease = 1 - Math.exp(-8.5 * Math.max(dt, 0.008));
            a.x += (a.targetX - a.x) * ease;
            a.y += (a.targetY - a.y) * ease;
            a.tool = 'pointer';
            a.burstBadge = false;
            a.alpha = 1;
            a.trail.push({ x: a.x, y: a.y });
            if (a.trail.length > 7) a.trail.shift();
          });
        } else {
          // Crosshair burst across the canvas right before drafting starts!
          if (!burstTriggeredRef.current) {
            burstTriggeredRef.current = true;
            soundEngine.playPlot();
            agents.forEach((a, idx) => {
              if (!a.active) return;
              a.state = 'burst';
              a.targetX = vw * (0.09 + ((idx * 37 + 13) % 82) / 100);
              a.targetY = vh * (0.12 + ((idx * 53 + 11) % 74) / 100);
              a.tool = 'crosshair';
              a.plotRipple = 1;
              a.burstBadge = idx % 5 === 0;
              a.trail = [];
            });
          }
          agents.forEach((a) => {
            if (!a.active) return;
            const ease = 1 - Math.exp(-12 * Math.max(dt, 0.008));
            a.x += (a.targetX - a.x) * ease;
            a.y += (a.targetY - a.y) * ease;
            a.tool = 'crosshair';
            if (a.plotRipple > 0) a.plotRipple = Math.max(0, a.plotRipple - rawDt * 2.4);
          });
        }

        if (scanElapsedRef.current >= SCAN_DURATION) {
          phaseRef.current = 'building';
          setPhase('building');
          agents.forEach((a) => {
            if (!a.active) return;
            a.state = 'scout';
            a.stateTime = 0;
            a.tool = 'pointer';
            a.burstBadge = false;
            a.trail = [];
          });
        }
      } else if (phaseRef.current === 'building') {
        elapsedRef.current += dt;

        let activeBuilders = 0;
        agents.forEach((a) => {
          if (a.active && a.layerId !== null) activeBuilders++;
        });

        const visiblePending: { layer: RegisteredLayer; rect: CachedRect }[] = [];
        if (visibleIdsRef.current.size > 0 && activeBuilders < MAX_CONCURRENT_BUILDERS && dt > 0) {
          visibleIdsRef.current.forEach((id) => {
            const layer = layersMap.get(id);
            if (!layer || layer.status !== 'hidden' || layer.assignedAgentId !== null) {
              visibleIdsRef.current.delete(id);
              return;
            }
            if (didScrollThisFrame || !layer.rect) {
              layer.rect = readRect(layer.el);
            }
            const rect = layer.rect;
            if (rect.width > 0 && rect.height > 0 && rect.top < vh + 60 && rect.bottom > -40) {
              visiblePending.push({ layer, rect });
            }
          });

          // Build strictly top-to-bottom; surfaces & backdrop outlines first, then inner layers in order!
          visiblePending.sort((a, b) => {
            const bandA = Math.floor(a.rect.top / 95);
            const bandB = Math.floor(b.rect.top / 95);
            if (bandA !== bandB) return bandA - bandB;
            const aFirst = a.layer.kind === 'surface' || a.layer.kind === 'outline';
            const bFirst = b.layer.kind === 'surface' || b.layer.kind === 'outline';
            if (aFirst && !bFirst) return -1;
            if (bFirst && !aFirst) return 1;
            return a.layer.order - b.layer.order;
          });

          const freeAgents = agents.filter(
            (a) => a.active && (a.state === 'scout' || a.state === 'idle' || a.state === 'orbit')
          );
          let cursor = 0;
          while (
            activeBuilders < MAX_CONCURRENT_BUILDERS &&
            cursor < visiblePending.length &&
            freeAgents.length > 0
          ) {
            const { layer, rect } = visiblePending[cursor++];
            visibleIdsRef.current.delete(layer.id);
            observerRef.current?.unobserve(layer.el);

            let bestIdx = 0;
            let bestDist = Infinity;
            for (let i = 0; i < freeAgents.length; i++) {
              const fa = freeAgents[i];
              const d = Math.hypot(fa.x - rect.left, fa.y - rect.top);
              if (d < bestDist) {
                bestDist = d;
                bestIdx = i;
              }
            }
            const agent = freeAgents.splice(bestIdx, 1)[0];

            layer.assignedAgentId = agent.id;
            layer.rect = readRect(layer.el);
            agent.layerId = layer.id;
            agent.state = 'fly';
            agent.stateTime = 0;
            agent.stateDuration = Math.min(0.28, Math.max(0.14, bestDist / 2200));
            agent.tool = 'pointer';
            agent.alpha = Math.max(agent.alpha, 0.85);
            activeBuilders++;
          }
        }

        const hasVisibleWork = activeBuilders > 0 || visibleIdsRef.current.size > 0;
        if (hasVisibleWork || tourRef.current) {
          needsNextFrame = true;
          idleSettleTime = 0;
        } else {
          idleSettleTime += rawDt;
          if (idleSettleTime < 1.6) needsNextFrame = true;
        }

        let completedAnyThisFrame = false;

        agents.forEach((a, idx) => {
          if (!a.active) return;

          if (a.plotRipple > 0) {
            a.plotRipple = Math.max(0, a.plotRipple - rawDt * 2.8);
            needsNextFrame = true;
          }

          if (a.layerId !== null) {
            const layer = layersMap.get(a.layerId);
            if (!layer) {
              a.layerId = null;
              a.state = 'scout';
              return;
            }

            if (didScrollThisFrame || !layer.rect) {
              layer.rect = readRect(layer.el);
            }
            const rect = layer.rect;
            const startX = rect.left;
            const startY = rect.top;
            const endX = rect.right;
            const endY = rect.bottom;

            a.alpha = Math.min(1, a.alpha + rawDt * 7);
            a.stateTime += dt;

            if (a.state === 'fly') {
              const ease = 1 - Math.exp(-13 * Math.max(dt, 0.004));
              a.x += (startX - a.x) * ease;
              a.y += (startY - a.y) * ease;
              a.tool = 'pointer';

              if (a.stateTime >= a.stateDuration || Math.hypot(startX - a.x, startY - a.y) < 7) {
                a.x = startX;
                a.y = startY;
                a.state = 'plot';
                a.stateTime = 0;
                a.stateDuration = 0.11;
                a.tool = 'crosshair';
                a.plotRipple = 1;
                soundEngine.playPlot();
                layer.status = 'drafting';
                layer.draftProgress = 0.02;
                emitLayer(layer);
              }
            } else if (a.state === 'plot') {
              a.x = startX;
              a.y = startY;
              a.tool = 'crosshair';
              if (a.stateTime >= a.stateDuration) {
                a.state = 'drag';
                a.stateTime = 0;
                const diag = Math.hypot(rect.width, rect.height);
                a.stateDuration =
                  layer.kind === 'media'
                    ? 0.34
                    : layer.cloneFromText
                      ? 0.24
                      : Math.min(0.42, Math.max(0.22, 0.16 + diag / 2100));
              }
            } else if (a.state === 'drag') {
              const p = Math.min(1, a.stateTime / a.stateDuration);
              const eased = 1 - Math.pow(1 - p, 3);
              layer.draftProgress = eased;
              a.x = startX + (endX - startX) * eased;
              a.y = startY + (endY - startY) * eased;
              a.tool = 'crosshair';

              if (p >= 1) {
                layer.draftProgress = 1;
                if (layer.kind === 'media') {
                  // Stage 2: Grayscale crop/preview inside Figma bounding box!
                  layer.status = 'staging';
                  layer.stageProgress = 0.01;
                  emitLayer(layer);
                  a.state = 'stage';
                  a.stateTime = 0;
                  a.stateDuration = 0.46;
                  a.tool = 'pointer';
                } else if (layer.kind === 'text' && layer.cloneFromText) {
                  // Figma Duplicate -> Blue Highlight Select before retyping!
                  layer.status = 'selecting';
                  layer.selectProgress = 0.01;
                  emitLayer(layer);
                  a.state = 'select';
                  a.stateTime = 0;
                  a.stateDuration = 0.42;
                  a.tool = 'text';
                } else if (layer.kind === 'text' && layer.charCount > 0) {
                  layer.status = 'typing';
                  layer.typeProgress = 0.01;
                  emitLayer(layer);
                  a.state = 'type';
                  a.stateTime = 0;
                  a.stateDuration = Math.min(1.22, Math.max(0.36, layer.charCount * 0.0102));
                  a.tool = 'text';
                } else {
                  finishLayer(layer, a);
                  completedAnyThisFrame = true;
                }
              }
            } else if (a.state === 'stage') {
              // Media Stage 2: Agent inspects & scales monochrome preview from corner handle
              const p = Math.min(1, a.stateTime / a.stateDuration);
              layer.stageProgress = p;
              const targetX = rect.left + rect.width * (0.85 + Math.sin(p * Math.PI) * 0.12);
              const targetY = rect.top + rect.height * (0.88 - Math.sin(p * Math.PI) * 0.18);
              const ease = 1 - Math.exp(-12 * Math.max(dt, 0.004));
              a.x += (targetX - a.x) * ease;
              a.y += (targetY - a.y) * ease;
              a.tool = 'pointer';

              if (p >= 1) {
                // Media Stage 3: Brand color paint sweep reveal!
                layer.status = 'painting';
                layer.paintProgress = 0.01;
                emitLayer(layer);
                soundEngine.playPlot();
                a.state = 'paint';
                a.stateTime = 0;
                a.stateDuration = 0.38;
                a.tool = 'crosshair';
              }
            } else if (a.state === 'paint') {
              // Media Stage 3: Smooth horizontal/diagonal brand-color paint sweep
              const p = Math.min(1, a.stateTime / a.stateDuration);
              const eased = 1 - Math.pow(1 - p, 2);
              layer.paintProgress = eased;
              a.x = rect.left + rect.width * eased;
              a.y = rect.top + rect.height * (0.35 + 0.3 * Math.sin(eased * Math.PI));
              a.tool = 'crosshair';

              if (p >= 1) {
                finishLayer(layer, a);
                completedAnyThisFrame = true;
              }
            } else if (a.state === 'select') {
              // Figma Blue Text Selection sweep across duplicated clone text!
              const p = Math.min(1, a.stateTime / a.stateDuration);
              const sweepP = Math.min(1, p / 0.68); // sweep 0..68%, brief readable hold 68..100%
              const prevBucket = Math.floor(layer.selectProgress * 20);
              layer.selectProgress = sweepP;
              if (Math.floor(sweepP * 20) !== prevBucket || p >= 1) {
                emitLayer(layer);
              }
              const targetX = rect.left + Math.max(12, rect.width * sweepP);
              const targetY = rect.top + Math.min(rect.height * 0.5, 18);
              const ease = 1 - Math.exp(-18 * Math.max(dt, 0.004));
              a.x += (targetX - a.x) * ease;
              a.y += (targetY - a.y) * ease;
              a.tool = 'text';

              if (p >= 1) {
                layer.status = 'typing';
                layer.typeProgress = 0.01;
                emitLayer(layer);
                soundEngine.playTypeTick();
                a.state = 'type';
                a.stateTime = 0;
                a.stateDuration = Math.min(1.18, Math.max(0.38, layer.charCount * 0.0105));
                a.tool = 'text';
              }
            } else if (a.state === 'type') {
              const p = Math.min(1, a.stateTime / a.stateDuration);
              const prevChars = Math.floor(layer.charCount * layer.typeProgress);
              layer.typeProgress = p;
              const nextChars = Math.floor(layer.charCount * p);
              if (nextChars !== prevChars || p >= 1) {
                emitLayer(layer);
                if (nextChars % 3 === 0) soundEngine.playTypeTick();
              }

              const linesEst = Math.max(1, Math.round(rect.height / 26));
              const lineFloat = p * linesEst;
              const currentLine = Math.min(linesEst - 1, Math.floor(lineFloat));
              const lineFrac = lineFloat - Math.floor(lineFloat);
              const cursorTargetX =
                rect.left +
                Math.min(rect.width - 8, Math.max(14, rect.width * (linesEst === 1 ? p : lineFrac)));
              const cursorTargetY =
                rect.top + Math.min(rect.height - 6, ((currentLine + 0.5) / linesEst) * rect.height);

              const ease = 1 - Math.exp(-18 * Math.max(dt, 0.004));
              a.x += (cursorTargetX - a.x) * ease;
              a.y += (cursorTargetY - a.y) * ease;
              a.tool = 'text';

              if (p >= 1) {
                finishLayer(layer, a);
                completedAnyThisFrame = true;
              }
            }
          } else {
            a.tool = 'pointer';
            a.stateTime += dt;

            if (hasVisibleWork) {
              if (a.stateTime > 0.95 + (idx % 5) * 0.24 || a.state === 'idle') {
                a.state = 'scout';
                a.stateTime = 0;
                a.targetX = vw * (0.07 + ((idx * 37 + Math.floor(now * 0.025)) % 86) / 100);
                a.targetY = vh * (0.12 + ((idx * 53 + Math.floor(now * 0.018)) % 76) / 100);
              }
              const ease = 1 - Math.exp(-3.4 * Math.max(dt, 0.004));
              a.x += (a.targetX - a.x) * ease;
              a.y += (a.targetY - a.y) * ease;
              a.alpha += (0.92 - a.alpha) * Math.min(1, rawDt * 4.5);
            } else {
              a.state = 'idle';
              let edgeX = idx % 2 === 0 ? 34 + (idx % 4) * 16 : vw - 34 - (idx % 4) * 16;
              let edgeY = vh * (0.16 + ((idx * 17) % 68) / 100);

              if (ptr.active && idx < 3) {
                const offsetAngle = idx * 2.1;
                edgeX = ptr.smoothX + Math.cos(offsetAngle + now * 0.0014) * 58;
                edgeY = ptr.smoothY + Math.sin(offsetAngle + now * 0.0014) * 44;
              }

              const ease = 1 - Math.exp(-3.8 * Math.max(dt, 0.004));
              a.x += (edgeX - a.x) * ease;
              a.y += (edgeY - a.y) * ease;
              const targetAlpha = ptr.active && idx < 3 ? 0.65 : 0.28;
              a.alpha += (targetAlpha - a.alpha) * Math.min(1, rawDt * 4);
            }
          }

          if (hasVisibleWork) {
            a.trail.push({ x: a.x, y: a.y });
            if (a.trail.length > 6) a.trail.shift();
          } else if (a.trail.length > 0) {
            a.trail.length = 0;
          }
        });

        // 4) Cinematic Smooth Auto-Tour with graceful section appreciation pauses!
        if (tourRef.current && dt > 0 && !scrollAnimRef.current.active) {
          if (!hasVisibleWork) {
            tourHoldRef.current += dt;
            const holdTarget = window.scrollY < 40 ? 1.25 : 0.95;
            if (tourHoldRef.current >= holdTarget) {
              tourHoldRef.current = 0;
              const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
              if (window.scrollY < maxScroll - 14) {
                const stepPx = Math.round(vh * 0.6);
                const nextY = Math.min(maxScroll, window.scrollY + stepPx);
                scrollAnimRef.current = {
                  active: true,
                  startY: window.scrollY,
                  endY: nextY,
                  elapsed: 0,
                  duration: 0.96,
                };
              } else {
                // At bottom: sweep any remaining unbuilt hidden layers cleanly so finale triggers!
                let swept = false;
                layersMap.forEach((layer) => {
                  if (layer.status === 'hidden' && layer.assignedAgentId === null) {
                    layer.rect = readRect(layer.el);
                    visibleIdsRef.current.add(layer.id);
                    swept = true;
                  }
                });
                if (!swept) {
                  tourRef.current = false;
                  setTourActive(false);
                }
              }
            }
          } else {
            tourHoldRef.current = 0;
          }
        }

        countSyncTimer += rawDt;
        if (completedAnyThisFrame || countSyncTimer >= 0.16) {
          countSyncTimer = 0;
          recomputeCounts();
          setElapsedSeconds(Number(elapsedRef.current.toFixed(1)));
        }
      } else {
        // Phase === 'complete'
        if (!wentLiveRef.current) {
          // MESMERIZING SWARM CELEBRATION FINALE: 28 colorful agents flock & swirl in a living vortex!
          needsNextFrame = true;
          const flockCx =
            ptr.active && ptr.smoothX > vw * 0.55 ? ptr.smoothX : vw * 0.91;
          const flockCy =
            ptr.active && ptr.smoothX > vw * 0.55 ? ptr.smoothY : vh * 0.72;

          agents.forEach((a, idx) => {
            if (!a.active) return;
            a.tool = 'pointer';
            a.orbitAngle += a.orbitSpeed * Math.max(rawDt, 0.004);
            const breathe = 1 + 0.16 * Math.sin(now * 0.002 + idx * 0.45);
            const rx = a.orbitRadius * breathe * 1.12;
            const ry = a.orbitRadius * breathe * 0.92;
            const tx = flockCx + Math.cos(a.orbitAngle) * rx;
            const ty = flockCy + Math.sin(a.orbitAngle) * ry;

            const ease = 1 - Math.exp(-5.5 * Math.max(rawDt, 0.004));
            a.vx = (tx - a.x) * ease;
            a.vy = (ty - a.y) * ease;
            a.x += a.vx;
            a.y += a.vy;
            a.alpha += (0.94 - a.alpha) * Math.min(1, rawDt * 4);
            a.trail.push({ x: a.x, y: a.y });
            if (a.trail.length > 6) a.trail.shift();
          });
        } else {
          // User clicked "Go live" — scatter gently and fade to 0 CPU sleep!
          let anyVisible = false;
          agents.forEach((a) => {
            if (a.alpha > 0.01) {
              a.alpha = Math.max(0, a.alpha - rawDt * 3.2);
              a.x += a.vx * 1.4;
              a.y += a.vy * 1.4;
              if (a.alpha > 0.01) anyVisible = true;
            }
          });
          if (anyVisible) needsNextFrame = true;
        }
      }

      canvasDrawRef.current?.();

      if (needsNextFrame) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    startLoop();
    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      wakeLoopRef.current = null;
    };
  }, [emitLayer, recomputeCounts]);

  const value = useMemo<BuilderContextValue>(
    () => ({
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
      registerLayer,
      subscribeLayer,
      getLayerSnapshot,
      activateSection,
      cycleSpeed,
      togglePause,
      toggleTour,
      toggleSound,
      goLive,
      skipAll,
      replay,
      agentsRef,
      layersMapRef,
      scanProgressRef,
      pointerRef,
      registerCanvasDraw,
    }),
    [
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
      registerLayer,
      subscribeLayer,
      getLayerSnapshot,
      activateSection,
      cycleSpeed,
      togglePause,
      toggleTour,
      toggleSound,
      goLive,
      skipAll,
      replay,
      registerCanvasDraw,
    ]
  );

  return <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>;
};

export function useBuilder() {
  const ctx = useContext(BuilderContext);
  if (!ctx) throw new Error('useBuilder must be used inside BuilderProvider');
  return ctx;
}
