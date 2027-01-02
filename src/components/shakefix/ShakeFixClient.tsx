'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { domToJpeg } from 'modern-screenshot';
import {
  ArrowUpRight,
  Circle,
  Crop,
  EyeOff,
  Pencil,
  RotateCcw,
  Send,
  Smartphone,
  Square,
  Type,
  Undo2,
  X,
  Paperclip,
  CheckCircle2,
} from 'lucide-react';

export interface ShakeFixClientProps {
  endpoint: string;
  projectKey?: string;
  appVersion?: string;
  categories?: string[];
  accent?: string;
  hideFloatingTrigger?: boolean;
  getContext?: () => Record<string, unknown>;
}

type Tool = 'circle' | 'draw' | 'rect' | 'arrow' | 'blur' | 'text' | 'crop';

interface LogEntry {
  type: string;
  message: string;
  at: string;
}

interface NetEntry {
  method: string;
  url: string;
  status: number | string;
  at: string;
}

const COLORS = ['#dc2626', '#d97706', '#059669', '#2563eb', '#18181b'];
const STORAGE_SHAKE_KEY = 'shakefix-enabled-v1';
const STORAGE_PROJECT_KEY = 'shakefix-project-key-v1';

const consoleErrors: LogEntry[] = [];
const failedRequests: NetEntry[] = [];
let collectorsInstalled = false;

function installCollectors() {
  if (collectorsInstalled || typeof window === 'undefined') return;
  collectorsInstalled = true;

  const origError = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    try {
      const message = args
        .map((a) => (a instanceof Error ? a.message : typeof a === 'string' ? a : JSON.stringify(a)))
        .join(' ')
        .slice(0, 300);
      consoleErrors.push({ type: 'console.error', message, at: new Date().toISOString() });
      if (consoleErrors.length > 20) consoleErrors.shift();
    } catch {
      // ignore serialization errors
    }
    origError(...args);
  };

  window.addEventListener('error', (ev) => {
    consoleErrors.push({
      type: 'window.error',
      message: `${ev.message} (${ev.filename}:${ev.lineno})`.slice(0, 300),
      at: new Date().toISOString(),
    });
    if (consoleErrors.length > 20) consoleErrors.shift();
  });

  window.addEventListener('unhandledrejection', (ev) => {
    const msg = ev.reason instanceof Error ? ev.reason.message : String(ev.reason);
    consoleErrors.push({ type: 'unhandledrejection', message: msg.slice(0, 300), at: new Date().toISOString() });
    if (consoleErrors.length > 20) consoleErrors.shift();
  });

  const origFetch = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
    try {
      const res = await origFetch(input, init);
      if (!res.ok && !url.includes('/api/v1/reports')) {
        failedRequests.push({ method, url: url.slice(0, 200), status: res.status, at: new Date().toISOString() });
        if (failedRequests.length > 15) failedRequests.shift();
      }
      return res;
    } catch (err) {
      if (!url.includes('/api/v1/reports')) {
        failedRequests.push({
          method,
          url: url.slice(0, 200),
          status: err instanceof Error ? err.message.slice(0, 60) : 'NETWORK_ERROR',
          at: new Date().toISOString(),
        });
        if (failedRequests.length > 15) failedRequests.shift();
      }
      throw err;
    }
  };
}

function parseDeviceInfo() {
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  let os = 'Unknown OS';
  if (isIOS) {
    const m = ua.match(/OS (\d+[_.\d]*)/);
    os = `iOS ${m ? m[1].replace(/_/g, '.') : ''}`.trim();
  } else if (isAndroid) {
    const m = ua.match(/Android ([\d.]+)/);
    os = `Android ${m ? m[1] : ''}`.trim();
  } else if (/Mac OS X/i.test(ua)) os = 'macOS';
  else if (/Windows NT/i.test(ua)) os = 'Windows';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/CriOS|Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/FxiOS|Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';

  const device = isIOS
    ? /iPad/i.test(ua)
      ? 'iPad'
      : 'iPhone'
    : isAndroid
      ? /Mobile/i.test(ua)
        ? 'Android Phone'
        : 'Android Tablet'
      : 'Desktop';

  return { device, os, browser };
}

async function gatherDiagnostics() {
  const { device, os, browser } = parseDeviceInfo();
  const nav = navigator as Navigator & {
    connection?: { effectiveType?: string; downlink?: number };
    getBattery?: () => Promise<{ level: number; charging: boolean }>;
  };
  let battery: string | null = null;
  try {
    if (nav.getBattery) {
      const b = await nav.getBattery();
      battery = `${Math.round(b.level * 100)}%${b.charging ? ' (charging)' : ''}`;
    }
  } catch {
    // ignore
  }
  let storage: string | null = null;
  try {
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      if (est.usage != null && est.quota != null) {
        storage = `${(est.usage / 1024 / 1024).toFixed(1)} MB / ${(est.quota / 1024 / 1024).toFixed(0)} MB`;
      }
    }
  } catch {
    // ignore
  }
  const network = nav.connection
    ? `${nav.connection.effectiveType || 'online'}${nav.connection.downlink ? ` (${nav.connection.downlink} Mbps)` : ''}`
    : navigator.onLine
      ? 'online'
      : 'offline';

  return {
    device,
    os,
    browser,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    screen: `${window.screen.width}x${window.screen.height}`,
    dpr: window.devicePixelRatio || 1,
    network,
    battery,
    storage,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    language: navigator.language || '',
    consoleErrors: [...consoleErrors],
    failedRequests: [...failedRequests],
  };
}

function compressFile(file: File, maxDim = 920, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        const ctx = c.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Image load error'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

function encodeCanvasUnderLimit(sourceCanvas: HTMLCanvasElement, maxChars = 540000): string {
  const qualities = [0.78, 0.68, 0.58, 0.48, 0.38];
  for (const q of qualities) {
    const out = sourceCanvas.toDataURL('image/jpeg', q);
    if (out.length <= maxChars) return out;
  }
  const scales = [0.82, 0.66, 0.5];
  for (const s of scales) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(sourceCanvas.width * s));
    c.height = Math.max(1, Math.round(sourceCanvas.height * s));
    const ctx = c.getContext('2d');
    if (!ctx) continue;
    ctx.drawImage(sourceCanvas, 0, 0, c.width, c.height);
    const out = c.toDataURL('image/jpeg', 0.6);
    if (out.length <= maxChars) return out;
  }
  return sourceCanvas.toDataURL('image/jpeg', 0.35);
}

function makeThumbnail(sourceCanvas: HTMLCanvasElement, maxW = 340, maxChars = 72000): string {
  const scale = Math.min(1, maxW / Math.max(1, sourceCanvas.width));
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(sourceCanvas.width * scale));
  c.height = Math.max(1, Math.round(sourceCanvas.height * scale));
  const ctx = c.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(sourceCanvas, 0, 0, c.width, c.height);
  for (const q of [0.58, 0.44, 0.32]) {
    const out = c.toDataURL('image/jpeg', q);
    if (out.length <= maxChars) return out;
  }
  return c.toDataURL('image/jpeg', 0.25);
}

export function getShakeFixEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const saved = window.localStorage.getItem(STORAGE_SHAKE_KEY);
  return saved !== 'false';
}

export function setShakeFixEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_SHAKE_KEY, String(enabled));
  window.dispatchEvent(new CustomEvent('shakefix:settings-changed'));
}

const STORAGE_FLOATING_BTN_KEY = 'shakefix-floating-btn-v1';

export function getShakeFixShowButton(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(STORAGE_FLOATING_BTN_KEY) === 'true';
}

export function setShakeFixShowButton(show: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_FLOATING_BTN_KEY, String(show));
  window.dispatchEvent(new CustomEvent('shakefix:settings-changed'));
}

export function getShakeFixStoredKey(): string {
  if (typeof window === 'undefined') return '';
  return window.localStorage.getItem(STORAGE_PROJECT_KEY) || '';
}

export function setShakeFixStoredKey(key: string): void {
  if (typeof window === 'undefined') return;
  if (key.trim()) {
    window.localStorage.setItem(STORAGE_PROJECT_KEY, key.trim());
  } else {
    window.localStorage.removeItem(STORAGE_PROJECT_KEY);
  }
  window.dispatchEvent(new CustomEvent('shakefix:settings-changed'));
}

export function openShakeFixReporter(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('shakefix:open'));
  }
}

export async function requestShakeFixMotionPermission(): Promise<'granted' | 'denied' | 'unsupported'> {
  if (typeof window === 'undefined' || typeof DeviceMotionEvent === 'undefined') return 'unsupported';
  const dme = DeviceMotionEvent as unknown as { requestPermission?: () => Promise<'granted' | 'denied'> };
  if (typeof dme.requestPermission === 'function') {
    try {
      return await dme.requestPermission();
    } catch {
      return 'denied';
    }
  }
  return 'granted';
}

export function ShakeFixClient({
  endpoint,
  projectKey,
  appVersion = '0.1.0',
  categories = ['Quran / Qiraat Mistake', 'Bug', 'UI / Layout', 'Suggestion'],
  accent = '#0f766e',
  hideFloatingTrigger = false,
  getContext,
}: ShakeFixClientProps) {
  const [open, setOpen] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [shotUrl, setShotUrl] = useState('');
  const [diagnostics, setDiagnostics] = useState<Record<string, unknown>>({});
  const [appContext, setAppContext] = useState<Record<string, unknown>>({});
  const [tool, setTool] = useState<Tool>('circle');
  const [color, setColor] = useState(COLORS[0]);
  const [category, setCategory] = useState(categories[0] || 'Bug');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [attachments, setAttachments] = useState<Array<{ name: string; dataUrl: string }>>([]);
  const [sending, setSending] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [shakeEnabled, setShakeEnabled] = useState(true);
  const [showFloatingBtn, setShowFloatingBtn] = useState(false);
  const [runtimeKey, setRuntimeKey] = useState(projectKey || '');
  const [pendingText, setPendingText] = useState<{ x: number; y: number } | null>(null);
  const [textDraft, setTextDraft] = useState('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const undoStackRef = useRef<ImageData[]>([]);
  const drawingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const snapRef = useRef<ImageData | null>(null);
  const lastShakeRef = useRef(0);
  const getContextRef = useRef(getContext);

  useEffect(() => {
    getContextRef.current = getContext;
  }, [getContext]);

  useEffect(() => {
    installCollectors();
    const syncPrefs = () => {
      setShakeEnabled(getShakeFixEnabled());
      setShowFloatingBtn(getShakeFixShowButton());
      setRuntimeKey(getShakeFixStoredKey() || projectKey || '');
    };
    syncPrefs();
    window.addEventListener('shakefix:settings-changed', syncPrefs);
    return () => window.removeEventListener('shakefix:settings-changed', syncPrefs);
  }, [projectKey]);

  const loadImageToCanvas = useCallback((src: string, resetUndo = true) => {
    const canvas = canvasRef.current;
    if (!canvas || !src) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1080 / Math.max(1, img.width));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      if (resetUndo) undoStackRef.current = [];
    };
    img.src = src;
  }, []);

  const launchReporter = useCallback(async () => {
    if (open || capturing) return;
    setCapturing(true);
    setStatusMsg(null);
    setTitle('');
    setDescription('');
    setAttachments([]);

    const vw = Math.max(1, Math.round(window.innerWidth));
    const vh = Math.max(1, Math.round(window.innerHeight));
    const scrollX = Math.round(window.scrollX || document.documentElement.scrollLeft || 0);
    const scrollY = Math.round(window.scrollY || document.documentElement.scrollTop || 0);
    const docW = Math.max(
      vw,
      Math.round(document.documentElement.scrollWidth),
      Math.round(document.body.scrollWidth)
    );
    const docH = Math.max(
      vh,
      Math.round(document.documentElement.scrollHeight),
      Math.round(document.body.scrollHeight)
    );
    const pinnedLiveEls: HTMLElement[] = [];

    const resolveViewportBackground = (): string => {
      const isTransparent = (c: string) =>
        !c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
      const bodyBg = window.getComputedStyle(document.body).backgroundColor;
      if (!isTransparent(bodyBg)) return bodyBg;
      const htmlBg = window.getComputedStyle(document.documentElement).backgroundColor;
      if (!isTransparent(htmlBg)) return htmlBg;
      return '#ffffff';
    };

    const hasScrollableAncestor = (el: HTMLElement): boolean => {
      let parent = el.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        const cs = window.getComputedStyle(parent);
        const oy = cs.overflowY;
        const ox = cs.overflowX;
        if (
          ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && parent.scrollHeight > parent.clientHeight) ||
          ((ox === 'auto' || ox === 'scroll' || ox === 'overlay') && parent.scrollWidth > parent.clientWidth)
        ) {
          return true;
        }
        parent = parent.parentElement;
      }
      return false;
    };

    let captured = '';
    try {
      const liveSelects = Array.from(document.body.querySelectorAll('select')).filter(
        (el) => !el.closest('[data-shakefix-ignore="true"]')
      );
      const liveInputs = Array.from(document.body.querySelectorAll('input')).filter(
        (el) => !el.closest('[data-shakefix-ignore="true"]')
      );
      const liveTextareas = Array.from(document.body.querySelectorAll('textarea')).filter(
        (el) => !el.closest('[data-shakefix-ignore="true"]')
      );

      const stickyRects = new Map<string, { top: number; left: number; width: number; height: number }>();
      if (scrollX !== 0 || scrollY !== 0) {
        const allEls = document.body.querySelectorAll('*');
        let pinIdx = 0;
        for (let i = 0; i < allEls.length; i++) {
          const el = allEls[i];
          if (!(el instanceof HTMLElement)) continue;
          if (el.closest('[data-shakefix-ignore="true"]')) continue;
          if (window.getComputedStyle(el).position !== 'sticky') continue;
          if (hasScrollableAncestor(el)) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) continue;
          if (rect.bottom <= 0 || rect.top >= vh || rect.right <= 0 || rect.left >= vw) continue;
          const key = String(pinIdx++);
          el.setAttribute('data-sf-sticky-pin', key);
          pinnedLiveEls.push(el);
          stickyRects.set(key, {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          });
        }
      }

      const scale = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1.5), 1080 / vw);
      captured = await domToJpeg(document.body, {
        width: vw,
        height: vh,
        quality: 0.78,
        scale,
        backgroundColor: resolveViewportBackground(),
        features: {
          restoreScrollPosition: true,
        },
        filter: (node) => {
          if (node instanceof HTMLElement && node.getAttribute('data-shakefix-ignore') === 'true') {
            return false;
          }
          return true;
        },
        onCloneNode: (cloned) => {
          if (!(cloned instanceof HTMLElement)) return;

          // Keep full document layout intact inside the vw x vh foreignObject and shift to current scroll
          cloned.style.setProperty('width', `${docW}px`, 'important');
          cloned.style.setProperty('height', `${docH}px`, 'important');
          cloned.style.setProperty('min-height', `${docH}px`, 'important');
          cloned.style.setProperty('overflow', 'visible', 'important');
          cloned.style.setProperty('margin', '0', 'important');
          if (scrollX !== 0 || scrollY !== 0) {
            cloned.style.setProperty('position', 'relative', 'important');
            cloned.style.setProperty('left', `${-scrollX}px`, 'important');
            cloned.style.setProperty('top', `${-scrollY}px`, 'important');
          }

          // Pin currently visible sticky headers/bars to their live viewport coordinates
          // while keeping an invisible in-flow placeholder so content beneath never shifts.
          if (stickyRects.size > 0) {
            cloned.querySelectorAll('[data-sf-sticky-pin]').forEach((node) => {
              if (!(node instanceof HTMLElement)) return;
              const key = node.getAttribute('data-sf-sticky-pin') || '';
              const rect = stickyRects.get(key);
              node.removeAttribute('data-sf-sticky-pin');
              if (!rect) return;
              const fixedCopy = node.cloneNode(true) as HTMLElement;
              node.style.setProperty('visibility', 'hidden', 'important');
              fixedCopy.style.setProperty('position', 'fixed', 'important');
              fixedCopy.style.setProperty('top', `${rect.top}px`, 'important');
              fixedCopy.style.setProperty('left', `${rect.left}px`, 'important');
              fixedCopy.style.setProperty('right', 'auto', 'important');
              fixedCopy.style.setProperty('bottom', 'auto', 'important');
              fixedCopy.style.setProperty('width', `${rect.width}px`, 'important');
              fixedCopy.style.setProperty('height', `${rect.height}px`, 'important');
              fixedCopy.style.setProperty('margin', '0', 'important');
              cloned.appendChild(fixedCopy);
            });
          }

          const liveSelectById = new Map<string, HTMLSelectElement>();
          liveSelects.forEach((s) => {
            if (s.id) liveSelectById.set(s.id, s);
          });
          const clonedSelects = Array.from(cloned.querySelectorAll('select'));
          clonedSelects.forEach((sel, idx) => {
            const src = (sel.id ? liveSelectById.get(sel.id) : undefined) ?? liveSelects[idx];
            if (!src) return;
            const selectedIdx = src.selectedIndex;
            const opts = Array.from(sel.options);
            opts.forEach((opt, oi) => {
              if (oi === selectedIdx) {
                opt.setAttribute('selected', 'selected');
                opt.selected = true;
              } else {
                opt.removeAttribute('selected');
                opt.selected = false;
              }
            });
            // Move the selected <option> to index 0 in the screenshot clone so every
            // browser's SVG <foreignObject> serializer renders the active label (e.g.
            // "2. Al-Baqarah", "Juz 2") rather than falling back to the first option.
            const activeOpt = opts[selectedIdx];
            if (activeOpt && sel.firstChild && activeOpt !== sel.firstChild) {
              sel.insertBefore(activeOpt, sel.firstChild);
            }
            sel.selectedIndex = 0;
          });
          const clonedInputs = Array.from(cloned.querySelectorAll('input'));
          clonedInputs.forEach((inp, idx) => {
            const src = liveInputs[idx];
            if (!src) return;
            if (src.type === 'checkbox' || src.type === 'radio') {
              if (src.checked) inp.setAttribute('checked', 'checked');
              else inp.removeAttribute('checked');
            } else {
              inp.setAttribute('value', src.value);
            }
          });
          const clonedTextareas = Array.from(cloned.querySelectorAll('textarea'));
          clonedTextareas.forEach((ta, idx) => {
            const src = liveTextareas[idx];
            if (!src) return;
            ta.textContent = src.value;
          });
        },
      });
    } catch {
      const fallback = document.createElement('canvas');
      fallback.width = vw;
      fallback.height = vh;
      const ctx = fallback.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#fafaf9';
        ctx.fillRect(0, 0, vw, vh);
        ctx.fillStyle = '#18181b';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('Screen capture unavailable', 32, 96);
      }
      captured = fallback.toDataURL('image/jpeg', 0.76);
    } finally {
      pinnedLiveEls.forEach((el) => el.removeAttribute('data-sf-sticky-pin'));
    }

    const diag = await gatherDiagnostics();
    const ctxData = getContextRef.current ? getContextRef.current() : {};

    setShotUrl(captured);
    setDiagnostics(diag);
    setAppContext(ctxData);
    setCapturing(false);
    setOpen(true);
  }, [open, capturing]);

  useEffect(() => {
    if (open && shotUrl) {
      const t = setTimeout(() => loadImageToCanvas(shotUrl, true), 20);
      return () => clearTimeout(t);
    }
  }, [open, shotUrl, loadImageToCanvas]);

  useEffect(() => {
    const onOpen = () => void launchReporter();
    const onKey = (e: KeyboardEvent) => {
      if (open && e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        void launchReporter();
      }
    };
    const onMotion = (e: DeviceMotionEvent) => {
      if (!shakeEnabled || open) return;
      const acc = e.accelerationIncludingGravity;
      if (!acc || acc.x == null || acc.y == null || acc.z == null) return;
      const mag = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      const now = Date.now();
      if (mag > 22 && now - lastShakeRef.current > 2500) {
        lastShakeRef.current = now;
        void launchReporter();
      }
    };

    window.addEventListener('shakefix:open', onOpen);
    window.addEventListener('keydown', onKey);
    window.addEventListener('devicemotion', onMotion);
    return () => {
      window.removeEventListener('shakefix:open', onOpen);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('devicemotion', onMotion);
    };
  }, [launchReporter, shakeEnabled, open]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const pushUndo = (imgData: ImageData) => {
    undoStackRef.current.push(imgData);
    if (undoStackRef.current.length > 15) {
      undoStackRef.current.shift();
    }
  };

  const commitInlineText = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const label = textDraft.trim();
    if (canvas && ctx && pendingText && label) {
      pushUndo(ctx.getImageData(0, 0, canvas.width, canvas.height));
      const fontSize = Math.max(18, Math.round(canvas.width / 32));
      ctx.font = `bold ${fontSize}px sans-serif`;
      const w = ctx.measureText(label).width;
      const padX = 8;
      const boxH = Math.round(fontSize * 1.45);
      const drawX = Math.max(padX, Math.min(canvas.width - w - padX * 2, pendingText.x));
      const drawY = Math.max(boxH, Math.min(canvas.height - 8, pendingText.y));
      ctx.fillStyle = color;
      ctx.fillRect(drawX - padX, drawY - fontSize - 4, w + padX * 2, boxH);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, drawX, drawY);
    }
    setPendingText(null);
    setTextDraft('');
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getPos(e);

    if (tool === 'text') {
      setPendingText({ x, y });
      setTextDraft('');
      return;
    }

    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    startRef.current = { x, y };
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    snapRef.current = snap;
    pushUndo(snap);

    if (tool === 'draw') {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(4, canvas.width / 170);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !snapRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getPos(e);
    const { x: sx, y: sy } = startRef.current;

    if (tool === 'draw') {
      ctx.lineTo(x, y);
      ctx.stroke();
      return;
    }

    ctx.putImageData(snapRef.current, 0, 0);
    const lw = Math.max(4, canvas.width / 170);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;

    if (tool === 'circle') {
      ctx.beginPath();
      ctx.ellipse((sx + x) / 2, (sy + y) / 2, Math.abs(x - sx) / 2, Math.abs(y - sy) / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (tool === 'rect') {
      ctx.strokeRect(sx, sy, x - sx, y - sy);
    } else if (tool === 'arrow') {
      const head = Math.max(14, lw * 3.5);
      const angle = Math.atan2(y - sy, x - sx);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(x, y);
      ctx.lineTo(x - head * Math.cos(angle - Math.PI / 6), y - head * Math.sin(angle - Math.PI / 6));
      ctx.moveTo(x, y);
      ctx.lineTo(x - head * Math.cos(angle + Math.PI / 6), y - head * Math.sin(angle + Math.PI / 6));
      ctx.stroke();
    } else if (tool === 'blur') {
      ctx.fillStyle = 'rgba(24,24,27,0.88)';
      ctx.fillRect(Math.min(sx, x), Math.min(sy, y), Math.abs(x - sx), Math.abs(y - sy));
    } else if (tool === 'crop') {
      ctx.strokeStyle = '#ffffff';
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(Math.min(sx, x), Math.min(sy, y), Math.abs(x - sx), Math.abs(y - sy));
      ctx.setLineDash([]);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (tool === 'crop' && canvas && ctx && snapRef.current) {
      const { x, y } = getPos(e);
      const { x: sx, y: sy } = startRef.current;
      const cx = Math.min(sx, x);
      const cy = Math.min(sy, y);
      const cw = Math.abs(x - sx);
      const ch = Math.abs(y - sy);
      ctx.putImageData(snapRef.current, 0, 0);
      if (cw > 40 && ch > 40) {
        const temp = document.createElement('canvas');
        temp.width = Math.round(cw);
        temp.height = Math.round(ch);
        temp.getContext('2d')?.drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
        canvas.width = temp.width;
        canvas.height = temp.height;
        ctx.drawImage(temp, 0, 0);
      }
    }
    snapRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const prev = undoStackRef.current.pop();
    if (canvas && ctx && prev) {
      if (prev.width !== canvas.width || prev.height !== canvas.height) {
        canvas.width = prev.width;
        canvas.height = prev.height;
      }
      ctx.putImageData(prev, 0, 0);
    }
  };

  const handleAddFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 2 - attachments.length);
    for (const file of files) {
      try {
        const dataUrl = await compressFile(file);
        setAttachments((prev) => [...prev, { name: file.name, dataUrl }].slice(0, 2));
      } catch {
        // ignore bad file
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const activeKey = runtimeKey.trim();
    if (!activeKey) {
      setStatusMsg({
        ok: false,
        text: 'Add your ShakeFix Project Key in Settings (or NEXT_PUBLIC_SHAKEFIX_KEY) before submitting.',
      });
      return;
    }

    setSending(true);
    setStatusMsg(null);
    try {
      const canvas = canvasRef.current;
      const screenshotDataUrl = canvas ? encodeCanvasUnderLimit(canvas, 540000) : shotUrl;
      const thumbnailDataUrl = canvas ? makeThumbnail(canvas, 340, 72000) : '';
      const targetUrl = `${endpoint.replace(/\/$/, '')}/api/v1/reports`;

      const res = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-shakefix-key': activeKey,
        },
        body: JSON.stringify({
          title: title.trim() || description.trim().slice(0, 80) || `${category} report`,
          description: description.trim(),
          category,
          reporterEmail: email.trim(),
          pageUrl: window.location.href,
          appVersion,
          sdkVersion: '1.0.0',
          screenshotDataUrl,
          thumbnailDataUrl,
          attachments,
          diagnostics,
          appContext,
        }),
      });
      const json = (await res.json()) as { error?: string; shortId?: string };
      if (!res.ok) throw new Error(json.error || `Failed (${res.status})`);
      setStatusMsg({ ok: true, text: `Report ${json.shortId || ''} sent! Thank you.` });
      setTimeout(() => setOpen(false), 1100);
    } catch (err) {
      setStatusMsg({ ok: false, text: err instanceof Error ? err.message : 'Unable to send report.' });
    } finally {
      setSending(false);
    }
  };

  const toolItems: Array<{ id: Tool; label: string; icon: React.ReactNode }> = [
    { id: 'circle', label: 'Circle', icon: <Circle className="h-3.5 w-3.5" /> },
    { id: 'draw', label: 'Draw', icon: <Pencil className="h-3.5 w-3.5" /> },
    { id: 'rect', label: 'Box', icon: <Square className="h-3.5 w-3.5" /> },
    { id: 'arrow', label: 'Arrow', icon: <ArrowUpRight className="h-3.5 w-3.5" /> },
    { id: 'blur', label: 'Blur', icon: <EyeOff className="h-3.5 w-3.5" /> },
    { id: 'text', label: 'Text', icon: <Type className="h-3.5 w-3.5" /> },
    { id: 'crop', label: 'Crop', icon: <Crop className="h-3.5 w-3.5" /> },
  ];

  return (
    <div data-shakefix-ignore="true">
      {/* Optional Apple-glass floating fallback trigger (disabled by default to keep mobile screens clean) */}
      {!open && showFloatingBtn && (
        <button
          type="button"
          id="shakefix-trigger-btn"
          onClick={() => void launchReporter()}
          title="Report a bug or Quran mistake (or shake your phone / Alt+Shift+B)"
          aria-hidden={hideFloatingTrigger || undefined}
          tabIndex={hideFloatingTrigger ? -1 : undefined}
          className={`apple-glass-pill apple-chrome-transition fixed bottom-[86px] left-3 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-elevated)] hover:scale-105 active:scale-95 sm:bottom-5 sm:left-4 ${
            hideFloatingTrigger ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
          }`}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
          <Smartphone className="h-3 w-3 text-[var(--accent-emerald)]" />
          <span>{capturing ? 'Capturing...' : 'Report'}</span>
        </button>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-2 backdrop-blur-sm sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="ShakeFix Bug & Mistake Reporter"
        >
          <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-stone-50 text-zinc-900 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
                <span>ShakeFix · Circle &amp; Report</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-semibold hover:bg-stone-100"
              >
                <X className="h-3.5 w-3.5" /> Close
              </button>
            </div>

            <div className="block min-h-0 flex-1 overflow-y-auto md:grid md:grid-cols-[1fr_340px] md:overflow-hidden">
              {/* Canvas Stage */}
              <div className="flex flex-col gap-2 bg-stone-900 p-3 md:min-h-0">
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-stone-800 p-1.5">
                  {toolItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTool(item.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                        tool === item.id ? 'bg-white text-zinc-900' : 'text-stone-300 hover:bg-stone-700'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                  <div className="mx-1 h-4 w-px bg-stone-600" />
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      aria-label={`Color ${c}`}
                      className={`h-4 w-4 rounded-full border-2 ${
                        color === c ? 'scale-110 border-white' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                  <div className="ml-auto flex gap-1">
                    <button
                      type="button"
                      onClick={handleUndo}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-stone-300 hover:bg-stone-700"
                    >
                      <Undo2 className="h-3.5 w-3.5" /> Undo
                    </button>
                    <button
                      type="button"
                      onClick={() => loadImageToCanvas(shotUrl, true)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-stone-300 hover:bg-stone-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                  </div>
                </div>

                {pendingText && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-stone-800 p-1.5">
                    <input
                      autoFocus
                      value={textDraft}
                      onChange={(e) => setTextDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          commitInlineText();
                        } else if (e.key === 'Escape') {
                          setPendingText(null);
                          setTextDraft('');
                        }
                      }}
                      placeholder="Type label text..."
                      maxLength={80}
                      className="min-w-0 flex-1 rounded-lg border border-stone-600 bg-stone-900 px-2.5 py-1.5 text-xs text-white placeholder-stone-400 focus:border-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={commitInlineText}
                      className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-zinc-900"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingText(null);
                        setTextDraft('');
                      }}
                      className="rounded-lg px-2 py-1.5 text-[11px] font-semibold text-stone-300 hover:bg-stone-700"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-1">
                  <canvas
                    ref={canvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    className="block h-auto w-auto max-h-[72vh] max-w-full cursor-crosshair touch-none rounded-lg bg-white shadow-xl md:max-h-full"
                  />
                </div>
              </div>

              {/* Report Form */}
              <form
                onSubmit={(e) => void handleSubmit(e)}
                className="flex flex-col gap-3 border-t border-stone-200 bg-white p-4 md:overflow-y-auto md:border-t-0 md:border-l"
              >
                <div>
                  <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Category
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                          category === cat
                            ? 'border-transparent text-white'
                            : 'border-stone-300 bg-stone-50 text-stone-700'
                        }`}
                        style={category === cat ? { backgroundColor: accent } : undefined}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Short summary
                  </label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What looks wrong?"
                    maxLength={180}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Details
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the mistake, bug, or feedback..."
                    rows={3}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-zinc-900">
                    <Paperclip className="h-3.5 w-3.5" />
                    <span>Attach extra screenshot (max 2)</span>
                    <input type="file" accept="image/*" multiple onChange={(e) => void handleAddFiles(e)} className="hidden" />
                  </label>
                  {attachments.length > 0 && (
                    <div className="mt-1.5 flex gap-2">
                      {attachments.map((att, idx) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={idx}
                          src={att.dataUrl}
                          alt={att.name}
                          className="h-12 w-12 rounded-md border border-stone-300 object-cover"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-lg bg-stone-100 px-3 py-2 text-[11px] text-stone-600">
                  <strong>Auto-captured:</strong> {String(diagnostics.device || '')} ·{' '}
                  {String(diagnostics.os || '')} · {String(diagnostics.browser || '')} ·{' '}
                  {String(diagnostics.viewport || '')}
                  {Object.keys(appContext).length > 0 && (
                    <div className="mt-1 truncate">
                      <strong>Context:</strong>{' '}
                      {Object.entries(appContext)
                        .filter(([, v]) => v !== null && v !== undefined && v !== '')
                        .slice(0, 4)
                        .map(([k, v]) => `${k}=${typeof v === 'object' ? JSON.stringify(v) : String(v)}`)
                        .join(', ')}
                    </div>
                  )}
                </div>

                {statusMsg && (
                  <div
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                      statusMsg.ok
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-red-200 bg-red-50 text-red-800'
                    }`}
                  >
                    {statusMsg.ok && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span>{statusMsg.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow transition disabled:opacity-60"
                  style={{ backgroundColor: accent }}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{sending ? 'Sending...' : 'Send Report'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
