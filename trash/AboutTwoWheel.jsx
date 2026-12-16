// 'use client';

// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// const DEFAULT_ITEMS = [
//   {
//     label: 'Docs',
//     path: 'M6 2.5h8.2l5.3 5.3V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5Zm7.4 1.9v4.5h4.5ZM8 12.2V14h8v-1.8Zm0 3.9v1.8h5.6v-1.8Z',
//   },
//   {
//     label: 'Chat',
//     path: 'M4 4h16a1.5 1.5 0 0 1 1.5 1.5v10.4A1.5 1.5 0 0 1 20 17.4h-9.1L6.1 21.2v-3.8H4a1.5 1.5 0 0 1-1.5-1.5V5.5A1.5 1.5 0 0 1 4 4Zm3.9 5.4a1.45 1.45 0 1 0 0 2.9a1.45 1.45 0 1 0 0-2.9Zm4.1 0a1.45 1.45 0 1 0 0 2.9a1.45 1.45 0 1 0 0-2.9Zm4.1 0a1.45 1.45 0 1 0 0 2.9a1.45 1.45 0 1 0 0-2.9Z',
//   },
//   {
//     label: 'Code',
//     path: 'M12 1.5a10.5 10.5 0 1 0 0 21a10.5 10.5 0 1 0 0-21Zm-2.3 6.6 1.3 1.3L8.4 12l2.6 2.6-1.3 1.3L5.8 12Zm4.6 0L18.2 12l-3.9 3.9-1.3-1.3 2.6-2.6-2.6-2.6Z',
//   },
//   {
//     label: 'Mail',
//     path: 'M3.5 4.8h17A1.5 1.5 0 0 1 22 6.3v11.4a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17.7V6.3a1.5 1.5 0 0 1 1.5-1.5Zm.8 2.4v1.7l7.7 5 7.7-5V7.2L12 12.2Z',
//   },
//   {
//     label: 'Spark',
//     path: 'M12 1.5Q13.3 10.7 22.5 12Q13.3 13.3 12 22.5Q10.7 13.3 1.5 12Q10.7 10.7 12 1.5Z',
//   },
//   {
//     label: 'Cloud',
//     path: 'M7.2 19.5a5.1 5.1 0 0 1-.9-10.1A6.4 6.4 0 0 1 18.4 8.7a5.4 5.4 0 0 1-.9 10.8Z',
//   },
//   { label: 'Automations', path: 'M13.6 1.5 4 13.6h6.6L9.4 22.5 20 9.7h-6.7Z' },
//   {
//     label: 'Calendar',
//     path: 'M7 2h2.1v2h5.8V2H17v2h2.5A1.5 1.5 0 0 1 21 5.5v14a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-14A1.5 1.5 0 0 1 4.5 4H7Zm-2 7.2V19h14V9.2Zm2 2.2h3.2v3.2H7Z',
//   },
//   {
//     label: 'Files',
//     path: 'M3.5 4h6.1l2.1 2.6h8.8A1.5 1.5 0 0 1 22 8.1v10.4a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13A1.5 1.5 0 0 1 3.5 4Z',
//   },
// ];

// // Geometry in design units: a 939 x 698 box (the measured section plus a margin).
// const BOX_W = 939;
// const BOX_H = 698;
// const FR = { l: 24.5, r: 915.5, t: 13.5, b: 684.5 };
// const CX = 469;
// const RING_CY = 180;
// const RING_R = 391;
// const SLOT_DEG = 25.58;
// const HUB_CY = 347;
// const FOCUS_CY = 560.5;
// const DISC_R = 36;
// const BIG = 1.735;
// const HUB_R = 62.5;
// const HALO_R = 69.5;
// const PULL = 10.5;
// const ICON = 32;

// // Timing measured from the reference at 30 fps.
// const ROT_DUR = 14.53 / 30;
// const ROT_LEAD = (66 - 50.93) / 30;
// const SWITCH_AT = 0.518;
// const SCALE_DUR = 9.5 / 30;
// const COMET_LEN = 30;
// const CHARS = '{}[]()<>/*@%&#:;+=01';

// // Code glyph tracks around the bottom slot: angle, radius at frame 0, drift per frame, visibility per frame of a 66 frame step.
// const TRACKS = [
//   [161.1, 64.72, 0.477, '000000000000001111111110111111111100000011111111111110010000000000'],
//   [-152.9, 68.57, 0.305, '000000000000011111111111111110100011111111111111111111110000000000'],
//   [62.5, 69.84, 0.387, '000000001000111111011011111111111111101111111011001110000000000000'],
//   [10.2, 66.69, 0.281, '000000000000010110011110000001111111111111111111110000000000000000'],
//   [-107.5, 64.17, 0.324, '000000000000000000000100010111111111111110001111111111101111110000'],
//   [-56.8, 65.33, 0.334, '000000000000000000000001111111111111111111111111001111111111000000'],
//   [114.4, 67.82, 0.097, '000000000000000000000000000000111111111101001111100000000000000000'],
// ];

// const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
// const mod = (a, n) => ((a % n) + n) % n;

// function readThemeTokens(el) {
//   if (typeof window === 'undefined' || !el) {
//     return {
//       background: '#fdfdfd',
//       surface: '#fdfdfd',
//       color: '#000000',
//       mutedColor: '#525252',
//       accent: '#d74a7e',
//       signal: '#d74a7e',
//       lineColor: '#e7e7ee',
//       font: 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif',
//       uiFont: 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif',
//       monoFont: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
//     };
//   }
//   const s = getComputedStyle(el);
//   const pick = (prop, fallback) => s.getPropertyValue(prop).trim() || fallback;
//   const primary = pick('--color-primary', '') || pick('--primary', '#d74a7e');
//   const accentFg = pick('--color-accent-foreground', '') || pick('--accent-foreground', primary);
//   return {
//     background: pick('--color-background', '') || pick('--background', '#fdfdfd'),
//     surface: pick('--color-card', '') || pick('--card', '#fdfdfd'),
//     color: pick('--color-foreground', '') || pick('--foreground', '#000000'),
//     mutedColor: pick('--color-muted-foreground', '') || pick('--muted-foreground', '#525252'),
//     accent: primary,
//     signal: accentFg,
//     lineColor: pick('--color-border', '') || pick('--border', '#e7e7ee'),
//     font: pick('--font-sans', 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif'),
//     uiFont: pick('--font-sans', 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif'),
//     monoFont: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
//   };
// }

// export function ToolWheelDemo({
//   items = DEFAULT_ITEMS,
//   active,
//   defaultActive = 0,
//   onActiveChange,
//   autoplay = true,
//   interval = 2.2,
//   pauseOnHover = true,
//   eyebrow = 'CONNECTIONS',
//   title = 'Every tool. One shared workspace.',
//   subtitle = 'Plug the apps your team already works in into one shared view. Less switching. More time on the work itself.',
//   markPath = 'RM',
//   markViewBox = '337 309 532 544',
//   background,
//   surface,
//   color,
//   mutedColor,
//   accent,
//   signal,
//   lineColor,
//   frame = true,
//   font,
//   uiFont,
//   monoFont,
//   className,
//   style,
// }) {
//   const rootRef = useRef(null);
//   const canvasRef = useRef(null);
//   const [size, setSize] = useState({ w: 0, h: 0 });
//   const [announce, setAnnounce] = useState('');
//   const [focusRing, setFocusRing] = useState(false);
//   const [theme, setTheme] = useState(() => readThemeTokens(null));

//   useEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     const sync = () => setTheme(readThemeTokens(el));
//     sync();
//     const mo = new MutationObserver(sync);
//     mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
//     return () => mo.disconnect();
//   }, []);

//   const resolvedBg = background ?? theme.background;
//   const resolvedSurface = surface ?? theme.surface;
//   const resolvedColor = color ?? theme.color;
//   const resolvedMuted = mutedColor ?? theme.mutedColor;
//   const resolvedAccent = accent ?? theme.accent;
//   const resolvedSignal = signal ?? theme.signal;
//   const resolvedLine = lineColor ?? theme.lineColor;
//   const resolvedFont = font ?? theme.font;
//   const resolvedUiFont = uiFont ?? theme.uiFont;
//   const resolvedMonoFont = monoFont ?? theme.monoFont;

//   const n = Math.max(1, items.length);
//   const controlled = active !== undefined;
//   const start = mod(Math.round(controlled ? active : defaultActive), n);

//   const live = useRef({
//     T: 0,
//     last: -1,
//     rot0: start,
//     rot1: start,
//     animStart: -1,
//     animDur: ROT_DUR,
//     nextStepAt: interval - ROT_LEAD,
//     manualEnd: -10,
//     shown: start,
//     scales: new Map([
//       [start, { from: 0, to: 1, start: -0.25 }],
//       [start - 1, { from: 1, to: 0, start: -0.25 }],
//     ]),
//     hover: false,
//     onscreen: true,
//     reduced: false,
//   });

//   const props = useRef({
//     items,
//     n,
//     autoplay,
//     interval,
//     pauseOnHover,
//     controlled,
//     onActiveChange,
//     focusRing,
//   });
//   props.current = {
//     items,
//     n,
//     autoplay,
//     interval,
//     pauseOnHover,
//     controlled,
//     onActiveChange,
//     focusRing,
//   };

//   const paths = useMemo(() => {
//     if (typeof Path2D === 'undefined') return [];
//     return items.map((it) => (it.path ? new Path2D(it.path) : null));
//   }, [items]);
//   const mark = useMemo(
//     () => (typeof Path2D === 'undefined' || !markPath ? null : new Path2D(markPath)),
//     [markPath],
//   );
//   const markBox = useMemo(() => markViewBox.split(/[\s,]+/).map(Number), [markViewBox]);

//   const rotAt = (T) => {
//     const L = live.current;
//     if (L.animStart < 0 || T >= L.animStart + L.animDur) return L.rot1;
//     if (T <= L.animStart) return L.rot0;
//     return L.rot0 + (L.rot1 - L.rot0) * ((T - L.animStart) / L.animDur);
//   };
//   const scaleOf = (j, T) => {
//     const L = live.current;
//     const tw = L.scales.get(j);
//     if (!tw) return 0;
//     const d = L.reduced ? 0 : SCALE_DUR;
//     const p = d <= 0 ? 1 : easeInOutQuad(clamp01((T - tw.start) / d));
//     return tw.from + (tw.to - tw.from) * p;
//   };

//   const goTo = useCallback((target) => {
//     const L = live.current;
//     const { n: count } = props.current;
//     const cur = L.rot1;
//     let delta = mod(target - mod(cur, count), count);
//     if (delta > count / 2) delta -= count;
//     if (delta === 0) return;
//     const now = L.T;
//     const from = rotAt(now);
//     L.rot0 = from;
//     L.rot1 = cur + delta;
//     L.animStart = now;
//     L.animDur = L.reduced ? 0.0001 : ROT_DUR * Math.sqrt(Math.abs(L.rot1 - from));
//     L.manualEnd = now + L.animDur;
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     const el = textRef.current;
//     if (!el || size.w === 0) return;
//     const measure = () => {
//       const k = Math.min(size.w / BOX_W, size.h / BOX_H);
//       const extra = Math.max(0, el.offsetHeight - 131.3 * k - 1.5);
//       setTextExtra((prev) => (Math.abs(prev - extra) > 0.5 ? extra : prev));
//     };
//     measure();
//     document.fonts?.ready?.then(measure);
//   }, [size.w, size.h, eyebrow, title, subtitle, resolvedFont, resolvedUiFont]);

//   useEffect(() => {
//     if (controlled) goTo(mod(Math.round(active), n));
//   }, [active, controlled, n, goTo]);

//   useEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
//     ro.observe(el);
//     setSize({ w: el.clientWidth, h: el.clientHeight });
//     return () => ro.disconnect();
//   }, []);

//   useEffect(() => {
//     const L = live.current;
//     const mq =
//       typeof window !== 'undefined' && window.matchMedia
//         ? window.matchMedia('(prefers-reduced-motion: reduce)')
//         : null;
//     const upd = () => (L.reduced = !!mq?.matches);
//     upd();
//     mq?.addEventListener?.('change', upd);
//     let io = null;
//     if (rootRef.current && typeof IntersectionObserver !== 'undefined') {
//       io = new IntersectionObserver((es) => (L.onscreen = es[es.length - 1].isIntersecting));
//       io.observe(rootRef.current);
//     }
//     return () => {
//       mq?.removeEventListener?.('change', upd);
//       io?.disconnect();
//     };
//   }, []);

//   const [textExtra, setTextExtra] = useState(0);
//   const textRef = useRef(null);
//   const extraRef = useRef(0);
//   extraRef.current = textExtra;
//   const layout = (w, h) => {
//     const k = Math.min(w / BOX_W, h / BOX_H);
//     const dy = Math.min(extraRef.current, Math.max(0, h - BOX_H * k));
//     return { k, ox: (w - BOX_W * k) / 2, oy: (h - BOX_H * k - dy) / 2, dy };
//   };

//   const placeItems = (T) => {
//     const rot = rotAt(T);
//     const out = [];
//     const lo = Math.floor(rot) - 6;
//     const hi = Math.ceil(rot) + 6;
//     for (let j = lo; j <= hi; j++) {
//       const off = j - rot;
//       if (Math.abs(off) > 5.6) continue;
//       const deg = 90 + off * SLOT_DEG;
//       const dd = Math.abs(deg - 90);
//       const pull = PULL * Math.max(0, 1 - (dd / 12) * (dd / 12));
//       const a = (deg * Math.PI) / 180;
//       const r = RING_R - pull;
//       out.push({
//         j,
//         x: CX + r * Math.cos(a),
//         y: RING_CY + r * Math.sin(a),
//         s: 1 + (BIG - 1) * scaleOf(j, T),
//       });
//     }
//     out.sort((p, q) => p.s - q.s);
//     return out;
//   };

//   const colors = useRef({
//     background: resolvedBg,
//     surface: resolvedSurface,
//     color: resolvedColor,
//     accent: resolvedAccent,
//     signal: resolvedSignal,
//     lineColor: resolvedLine,
//     monoFont: resolvedMonoFont,
//     frame,
//   });
//   colors.current = {
//     background: resolvedBg,
//     surface: resolvedSurface,
//     color: resolvedColor,
//     accent: resolvedAccent,
//     signal: resolvedSignal,
//     lineColor: resolvedLine,
//     monoFont: resolvedMonoFont,
//     frame,
//   };

//   useEffect(() => {
//     const cv = canvasRef.current;
//     if (!cv || size.w === 0 || size.h === 0) return;
//     const ctx = cv.getContext('2d');
//     if (!ctx) return;
//     const dpr = Math.min(3, window.devicePixelRatio || 1);
//     cv.width = Math.round(size.w * dpr);
//     cv.height = Math.round(size.h * dpr);
//     const { k, ox, oy, dy } = layout(size.w, size.h);
//     const L = live.current;
//     let raf = 0;

//     const commitActive = (T) => {
//       const rot = rotAt(T);
//       const next = Math.floor(rot + (1 - SWITCH_AT));
//       while (L.shown !== next) {
//         const dir = next > L.shown ? 1 : -1;
//         const to = L.shown + dir;
//         const cross = dir > 0 ? to - (1 - SWITCH_AT) : L.shown - (1 - SWITCH_AT);
//         let tc = T;
//         if (L.animStart >= 0 && L.rot1 !== L.rot0)
//           tc = L.animStart + L.animDur * ((cross - L.rot0) / (L.rot1 - L.rot0));
//         if (!(tc <= T)) tc = T;
//         const prev = L.shown;
//         L.scales.set(prev, { from: scaleOf(prev, tc), to: 0, start: tc });
//         L.scales.set(to, { from: scaleOf(to, tc), to: 1, start: tc });
//         L.shown = to;
//         const idx = mod(to, props.current.n);
//         props.current.onActiveChange?.(idx);
//         setAnnounce(`${props.current.items[idx]?.label ?? ''}, ${idx + 1} of ${props.current.n}`);
//       }
//       for (const [j, tw] of L.scales)
//         if (tw.to === 0 && T - tw.start > SCALE_DUR + 0.05) L.scales.delete(j);
//     };

//     const draw = (T) => {
//       const C = colors.current;
//       const P = props.current;
//       const X = (x) => ox + x * k;
//       const Y = (y) => oy + dy + y * k;
//       const textBottom =
//         dy > 0 && textRef.current ? oy + 31 * k + textRef.current.offsetHeight + 6 : -1;
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       ctx.clearRect(0, 0, size.w, size.h);

//       if (C.frame) {
//         ctx.fillStyle = C.lineColor;
//         const lw = Math.max(1, k);
//         ctx.fillRect(X(FR.l) - lw / 2, 0, lw, size.h);
//         ctx.fillRect(X(FR.r) - lw / 2, 0, lw, size.h);
//         ctx.fillRect(X(FR.l), oy + FR.t * k - lw / 2, (FR.r - FR.l) * k, lw);
//         ctx.fillRect(X(FR.l), Y(FR.b) - lw / 2, (FR.r - FR.l) * k, lw);
//       }

//       ctx.save();
//       ctx.beginPath();
//       const clipTop = Math.max(oy + (FR.t + 0.5) * k, textBottom);
//       ctx.rect(X(FR.l + 0.5), clipTop, (FR.r - FR.l - 1) * k, Y(FR.b - 0.5) - clipTop);
//       ctx.clip();

//       ctx.strokeStyle = C.lineColor;
//       ctx.lineWidth = Math.max(1, k);
//       ctx.beginPath();
//       ctx.arc(X(CX), Y(RING_CY), RING_R * k, 0, Math.PI * 2);
//       ctx.stroke();
//       ctx.beginPath();
//       ctx.moveTo(X(CX), Y(HUB_CY + HALO_R));
//       ctx.lineTo(X(CX), Y(FOCUS_CY - HALO_R));
//       ctx.stroke();

//       const halo = (cy) => {
//         ctx.beginPath();
//         ctx.arc(X(CX), Y(cy), HALO_R * k, 0, Math.PI * 2);
//         ctx.fillStyle = C.background;
//         ctx.fill();
//         ctx.strokeStyle = C.lineColor;
//         ctx.lineWidth = Math.max(1, k);
//         ctx.stroke();
//       };
//       halo(HUB_CY);
//       halo(FOCUS_CY);

//       const disc = (x, y, r, s) => {
//         ctx.save();
//         ctx.beginPath();
//         ctx.arc(x, y, r, 0, Math.PI * 2);
//         ctx.fillStyle = C.surface;
//         ctx.shadowColor = 'rgba(0, 0, 0, 0.03)';
//         ctx.shadowBlur = 6 * k * dpr;
//         ctx.shadowOffsetY = 3.5 * k * dpr;
//         ctx.fill();
//         ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
//         ctx.shadowBlur = 2.4 * k * dpr;
//         ctx.shadowOffsetY = 1.1 * k * dpr;
//         ctx.fill();
//         ctx.restore();
//       };

//       for (const it of placeItems(T)) {
//         const x = X(it.x);
//         const y = Y(it.y);
//         const r = DISC_R * it.s * k;
//         if (y + r * 1.4 < oy + FR.t * k) continue;
//         disc(x, y, r, it.s);
//         const p = paths[mod(it.j, P.n)];
//         const sz = ICON * it.s * k;
//         ctx.save();
//         ctx.translate(x - sz / 2, y - sz / 2);
//         ctx.scale(sz / 24, sz / 24);
//         ctx.fillStyle = C.color;
//         if (p) ctx.fill(p, 'evenodd');
//         else {
//           ctx.beginPath();
//           ctx.arc(12, 12, 4, 0, Math.PI * 2);
//           ctx.fill();
//         }
//         ctx.restore();
//       }

//       disc(X(CX), Y(HUB_CY), HUB_R * k, BIG);
//       if (mark && markBox.length === 4) {
//         const [mx, my, mw, mh] = markBox;
//         const hgt = 48.5 * k;
//         const sc = hgt / mh;
//         ctx.save();
//         ctx.translate(X(CX) - (mw * sc) / 2, Y(HUB_CY) - hgt / 2);
//         ctx.scale(sc, sc);
//         ctx.translate(-mx, -my);
//         ctx.fillStyle = C.accent;
//         ctx.fill(mark);
//         ctx.restore();
//       }

//       if (!L.reduced) {
//         const cycle = mod(T, P.interval);
//         const cf = (cycle / P.interval) * 66;
//         const fi = Math.floor(cf);
//         ctx.fillStyle = C.signal;
//         ctx.font = `400 ${Math.max(6, 10 * k)}px ${C.monoFont}`;
//         ctx.textAlign = 'center';
//         ctx.textBaseline = 'middle';
//         const stepNo = mod(Math.floor(T / P.interval), P.n);
//         TRACKS.forEach(([ang, r0, dr, mask], ti) => {
//           if (mask[fi] !== '1') return;
//           const rr = r0 + dr * cf;
//           const a = (ang * Math.PI) / 180;
//           const h =
//             Math.imul(ti + 1, 73856093) ^ Math.imul(Math.floor(cf / 3) + 1 + stepNo * 31, 19349663);
//           const ch = CHARS[(h >>> 0) % CHARS.length];
//           ctx.fillText(ch, X(CX + rr * Math.cos(a)), Y(FOCUS_CY + rr * Math.sin(a)));
//         });
//         const LOOP = 2 * Math.PI * HALO_R;
//         const SEG = FOCUS_CY - HALO_R - (HUB_CY + HALO_R);
//         const TOTAL = 2 * LOOP + 2 * SEG;
//         const at = (s) => {
//           s = mod(s, TOTAL);
//           if (s < LOOP) {
//             const th = Math.PI / 2 - s / HALO_R;
//             return [CX + HALO_R * Math.cos(th), HUB_CY + HALO_R * Math.sin(th)];
//           }
//           s -= LOOP;
//           if (s < SEG) return [CX, HUB_CY + HALO_R + s];
//           s -= SEG;
//           if (s < LOOP) {
//             const th = -Math.PI / 2 + s / HALO_R;
//             return [CX + HALO_R * Math.cos(th), FOCUS_CY + HALO_R * Math.sin(th)];
//           }
//           s -= LOOP;
//           return [CX, FOCUS_CY - HALO_R - s];
//         };
//         const head = (cycle / P.interval) * TOTAL + 3;
//         ctx.strokeStyle = C.signal;
//         ctx.lineWidth = Math.max(0.8, 1.25 * k);
//         ctx.lineCap = 'round';
//         const steps = 12;
//         for (let i = 0; i < steps; i++) {
//           const s0 = head - COMET_LEN + (COMET_LEN * i) / steps;
//           const s1 = head - COMET_LEN + (COMET_LEN * (i + 1)) / steps;
//           const u = (i + 0.5) / steps;
//           ctx.globalAlpha = 0.9 * Math.min(1, Math.sin(Math.PI * Math.min(1, u * 1.15)) * 1.6);
//           const [ax, ay] = at(s0);
//           const [bx, by] = at((s0 + s1) / 2);
//           const [cx2, cy2] = at(s1);
//           ctx.beginPath();
//           ctx.moveTo(X(ax), Y(ay));
//           ctx.quadraticCurveTo(
//             X(2 * bx - (ax + cx2) / 2),
//             Y(2 * by - (ay + cy2) / 2),
//             X(cx2),
//             Y(cy2),
//           );
//           ctx.stroke();
//         }
//         ctx.globalAlpha = 1;
//       }
//       ctx.restore();

//       if (P.focusRing) {
//         ctx.beginPath();
//         ctx.arc(X(CX), Y(FOCUS_CY), (HALO_R + 4) * k, 0, Math.PI * 2);
//         ctx.strokeStyle = C.color;
//         ctx.lineWidth = 2;
//         ctx.stroke();
//       }
//     };

//     const tick = () => {
//       raf = requestAnimationFrame(tick);
//       const now = performance.now() / 1000;
//       const visible = typeof document === 'undefined' || document.visibilityState !== 'hidden';
//       if (L.last < 0) L.last = now;
//       const dt = Math.min(0.1, Math.max(0, now - L.last));
//       L.last = now;
//       if (!visible || !L.onscreen) return;
//       L.T += dt;
//       const P = props.current;
//       const T = L.T;
//       const held = (P.pauseOnHover && L.hover) || L.reduced || P.controlled || !P.autoplay;
//       while (T >= L.nextStepAt) {
//         const at = L.nextStepAt;
//         L.nextStepAt += P.interval;
//         const settled = L.animStart < 0 || at >= L.animStart + L.animDur;
//         if (held || !settled || at - L.manualEnd < P.interval * 0.6) continue;
//         L.rot0 = L.rot1;
//         L.rot1 = L.rot1 + 1;
//         L.animStart = at;
//         L.animDur = ROT_DUR;
//       }
//       commitActive(T);
//       draw(T);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [size.w, size.h, paths, mark, markBox, textExtra, theme]);

//   const hit = (e) => {
//     const el = rootRef.current;
//     if (!el) return null;
//     const rc = el.getBoundingClientRect();
//     const { k, ox, oy, dy } = layout(rc.width, rc.height);
//     const px = (e.clientX - rc.left - ox) / k;
//     const py = (e.clientY - rc.top - oy - dy) / k;
//     if (py < FR.t) return null;
//     let best = null;
//     for (const it of placeItems(live.current.T)) {
//       if (Math.hypot(px - it.x, py - it.y) <= DISC_R * it.s + 2) best = it.j;
//     }
//     return best;
//   };

//   const fontPx = (v, floor) =>
//     `${Math.max(floor, v * layout(size.w || BOX_W, size.h || BOX_H).k).toFixed(2)}px`;
//   const { k, oy } = layout(size.w || BOX_W, size.h || BOX_H);

//   return (
//     <div
//       ref={rootRef}
//       className={['font-sans', className].filter(Boolean).join(' ')}
//       tabIndex={0}
//       role="group"
//       aria-roledescription="tool wheel"
//       aria-label={title || 'Tools'}
//       onKeyDown={(e) => {
//         const L = live.current;
//         if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
//           e.preventDefault();
//           const t = mod(L.rot1 + 1, n);
//           controlled ? onActiveChange?.(t) : goTo(t);
//         } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
//           e.preventDefault();
//           const t = mod(L.rot1 - 1, n);
//           controlled ? onActiveChange?.(t) : goTo(t);
//         }
//       }}
//       onFocus={(e) => setFocusRing(e.currentTarget.matches(':focus-visible'))}
//       onBlur={() => setFocusRing(false)}
//       onPointerEnter={(e) => (live.current.hover = e.pointerType === 'mouse')}
//       onPointerLeave={(e) => {
//         live.current.hover = false;
//         e.currentTarget.style.cursor = 'default';
//       }}
//       onPointerMove={(e) => {
//         e.currentTarget.style.cursor = hit(e) !== null ? 'pointer' : 'default';
//       }}
//       onClick={(e) => {
//         const j = hit(e);
//         if (j === null) return;
//         const idx = mod(j, n);
//         controlled ? onActiveChange?.(idx) : goTo(idx);
//       }}
//       style={{
//         position: 'relative',
//         width: '100%',
//         height: '100%',
//         minHeight: 360,
//         overflow: 'hidden',
//         background: resolvedBg,
//         color: resolvedColor,
//         fontFamily: resolvedFont,
//         outline: 'none',
//         userSelect: 'none',
//         WebkitUserSelect: 'none',
//         WebkitTapHighlightColor: 'transparent',
//         ...style,
//       }}
//     >
//       <canvas
//         ref={canvasRef}
//         aria-hidden="true"
//         style={{
//           position: 'absolute',
//           inset: 0,
//           width: '100%',
//           height: '100%',
//           pointerEvents: 'none',
//         }}
//       />
//       <div
//         ref={textRef}
//         style={{
//           position: 'absolute',
//           left: 16,
//           right: 16,
//           top: oy + 31 * k,
//           textAlign: 'center',
//           pointerEvents: 'none',
//         }}
//       >
//         {eyebrow ? (
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               height: Math.max(16 * k, 13),
//               fontFamily: resolvedUiFont,
//               fontSize: fontPx(10.6, 11),
//               fontWeight: 500,
//               letterSpacing: '0.01em',
//               lineHeight: 1,
//               color: resolvedColor,
//             }}
//           >
//             <span style={{ color: resolvedMuted, fontWeight: 300 }}>[</span>
//             <span
//               style={{
//                 width: Math.max(3, 4 * k),
//                 height: Math.max(3, 4 * k),
//                 background: resolvedAccent,
//                 margin: `0 ${6 * k}px 0 ${7 * k}px`,
//               }}
//             />
//             <span>{eyebrow}</span>
//             <span
//               style={{
//                 width: Math.max(3, 4 * k),
//                 height: Math.max(3, 4 * k),
//                 background: resolvedAccent,
//                 margin: `0 ${7 * k}px 0 ${6 * k}px`,
//               }}
//             />
//             <span style={{ color: resolvedMuted, fontWeight: 300 }}>]</span>
//           </div>
//         ) : null}
//         {title ? (
//           <h2
//             style={{
//               margin: 0,
//               marginTop: eyebrow ? 26.25 * k : 0,
//               fontFamily: resolvedFont,
//               fontWeight: 400,
//               fontSize: fontPx(37, 18),
//               lineHeight: 1.1,
//               letterSpacing: '0.004em',
//               color: resolvedColor,
//               WebkitTextStroke: `${(0.12 * k).toFixed(2)}px ${resolvedColor}`,
//               textWrap: 'balance',
//             }}
//           >
//             {title}
//           </h2>
//         ) : null}
//         {subtitle ? (
//           <p
//             style={{
//               margin: '0 auto',
//               marginTop: 7.35 * k,
//               maxWidth: `${((440 * Math.max(11, 13 * k)) / 13).toFixed(1)}px`,
//               fontFamily: resolvedUiFont,
//               fontSize: fontPx(13, 11),
//               lineHeight: fontPx(20.5, 15),
//               color: resolvedMuted,
//             }}
//           >
//             {subtitle}
//           </p>
//         ) : null}
//       </div>
//       <div
//         aria-live="polite"
//         style={{
//           position: 'absolute',
//           width: 1,
//           height: 1,
//           overflow: 'hidden',
//           clip: 'rect(0 0 0 0)',
//           whiteSpace: 'nowrap',
//         }}
//       >
//         {announce}
//       </div>
//     </div>
//   );
// }
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  IconFileText,
  IconMessageCircle,
  IconCode,
  IconMail,
  IconSparkles,
  IconCloud,
  IconBolt,
  IconCalendar,
  IconFolder,
} from '@tabler/icons-react';

const DEFAULT_ITEMS = [
  { label: 'Docs', icon: IconFileText },
  { label: 'Chat', icon: IconMessageCircle },
  { label: 'Code', icon: IconCode },
  { label: 'Mail', icon: IconMail },
  { label: 'Spark', icon: IconSparkles },
  { label: 'Cloud', icon: IconCloud },
  { label: 'Automations', icon: IconBolt },
  { label: 'Calendar', icon: IconCalendar },
  { label: 'Files', icon: IconFolder },
];

// Geometry in design units: a 939 x 698 box
const BOX_W = 939;
const BOX_H = 698;
const FR = { l: 24.5, r: 915.5, t: 13.5, b: 684.5 };
const CX = 469;
const RING_CY = 180;
const RING_R = 391;
const SLOT_DEG = 25.58;
const HUB_CY = 347;
const FOCUS_CY = 560.5;
const DISC_R = 36;
const BIG = 1.735;
const HUB_R = 62.5;
const HALO_R = 69.5;
const PULL = 10.5;
const ICON = 28;

// Timing measured from the reference at 30 fps
const ROT_DUR = 14.53 / 30;
const ROT_LEAD = (66 - 50.93) / 30;
const SWITCH_AT = 0.518;
const SCALE_DUR = 9.5 / 30;
const COMET_LEN = 30;
const CHARS = '{}[]()<>/*@%&#:;+=01';

const TRACKS = [
  [161.1, 64.72, 0.477, '000000000000001111111110111111111100000011111111111110010000000000'],
  [-152.9, 68.57, 0.305, '000000000000011111111111111110100011111111111111111111110000000000'],
  [62.5, 69.84, 0.387, '000000001000111111011011111111111111101111111011001110000000000000'],
  [10.2, 66.69, 0.281, '000000000000010110011110000001111111111111111111110000000000000000'],
  [-107.5, 64.17, 0.324, '000000000000000000000100010111111111111110001111111111101111110000'],
  [-56.8, 65.33, 0.334, '000000000000000000000001111111111111111111111111001111111111000000'],
  [114.4, 67.82, 0.097, '000000000000000000000000000000111111111101001111100000000000000000'],
];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const mod = (a, n) => ((a % n) + n) % n;

function readThemeTokens(el) {
  if (typeof window === 'undefined' || !el) {
    return {
      background: '#fdfdfd',
      surface: '#fdfdfd',
      color: '#000000',
      mutedColor: '#525252',
      accent: '#d74a7e',
      signal: '#d74a7e',
      lineColor: '#e7e7ee',
      font: 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif',
      uiFont: 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif',
      monoFont: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    };
  }
  const s = getComputedStyle(el);
  const pick = (prop, fallback) => s.getPropertyValue(prop).trim() || fallback;
  const primary = pick('--color-primary', '') || pick('--primary', '#d74a7e');
  const accentFg = pick('--color-accent-foreground', '') || pick('--accent-foreground', primary);
  return {
    background: pick('--color-background', '') || pick('--background', '#fdfdfd'),
    surface: pick('--color-card', '') || pick('--card', '#fdfdfd'),
    color: pick('--color-foreground', '') || pick('--foreground', '#000000'),
    mutedColor: pick('--color-muted-foreground', '') || pick('--muted-foreground', '#525252'),
    accent: primary,
    signal: accentFg,
    lineColor: pick('--color-border', '') || pick('--border', '#e7e7ee'),
    font: pick('--font-sans', 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif'),
    uiFont: pick('--font-sans', 'var(--font-supreme), ui-sans-serif, system-ui, sans-serif'),
    monoFont: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  };
}

export function ToolWheelDemo({
  items = DEFAULT_ITEMS,
  active,
  defaultActive = 0,
  onActiveChange,
  autoplay = true,
  interval = 2.2,
  pauseOnHover = true,
  eyebrow = 'CONNECTIONS',
  title = 'Every tool. One shared workspace.',
  subtitle = 'Plug the apps your team already works in into one shared view. Less switching. More time on the work itself.',
  markSrc = '/logo/revvknew_pink.svg',
  markAlt = 'Brand mark',
  background,
  surface,
  color,
  mutedColor,
  accent,
  signal,
  lineColor,
  frame = true,
  font,
  uiFont,
  monoFont,
  className,
  style,
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const iconNodesRef = useRef([]);
  const hubNodeRef = useRef(null);

  const [size, setSize] = useState({ w: 0, h: 0 });
  const [announce, setAnnounce] = useState('');
  const [focusRing, setFocusRing] = useState(false);
  const [theme, setTheme] = useState(() => readThemeTokens(null));

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const sync = () => setTheme(readThemeTokens(el));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => mo.disconnect();
  }, []);

  const resolvedBg = background ?? theme.background;
  const resolvedSurface = surface ?? theme.surface;
  const resolvedColor = color ?? theme.color;
  const resolvedMuted = mutedColor ?? theme.mutedColor;
  const resolvedAccent = accent ?? theme.accent;
  const resolvedSignal = signal ?? theme.signal;
  const resolvedLine = lineColor ?? theme.lineColor;
  const resolvedFont = font ?? theme.font;
  const resolvedUiFont = uiFont ?? theme.uiFont;
  const resolvedMonoFont = monoFont ?? theme.monoFont;

  const n = Math.max(1, items.length);
  const controlled = active !== undefined;
  const start = mod(Math.round(controlled ? active : defaultActive), n);

  const live = useRef({
    T: 0,
    last: -1,
    rot0: start,
    rot1: start,
    animStart: -1,
    animDur: ROT_DUR,
    nextStepAt: interval - ROT_LEAD,
    manualEnd: -10,
    shown: start,
    scales: new Map([
      [start, { from: 0, to: 1, start: -0.25 }],
      [start - 1, { from: 1, to: 0, start: -0.25 }],
    ]),
    hover: false,
    onscreen: true,
    reduced: false,
  });

  const props = useRef({
    items,
    n,
    autoplay,
    interval,
    pauseOnHover,
    controlled,
    onActiveChange,
    focusRing,
  });
  props.current = {
    items,
    n,
    autoplay,
    interval,
    pauseOnHover,
    controlled,
    onActiveChange,
    focusRing,
  };

  const rotAt = (T) => {
    const L = live.current;
    if (L.animStart < 0 || T >= L.animStart + L.animDur) return L.rot1;
    if (T <= L.animStart) return L.rot0;
    return L.rot0 + (L.rot1 - L.rot0) * ((T - L.animStart) / L.animDur);
  };

  const scaleOf = (j, T) => {
    const L = live.current;
    const tw = L.scales.get(j);
    if (!tw) return 0;
    const d = L.reduced ? 0 : SCALE_DUR;
    const p = d <= 0 ? 1 : easeInOutQuad(clamp01((T - tw.start) / d));
    return tw.from + (tw.to - tw.from) * p;
  };

  const goTo = useCallback((target) => {
    const L = live.current;
    const { n: count } = props.current;
    const cur = L.rot1;
    let delta = mod(target - mod(cur, count), count);
    if (delta > count / 2) delta -= count;
    if (delta === 0) return;
    const now = L.T;
    const from = rotAt(now);
    L.rot0 = from;
    L.rot1 = cur + delta;
    L.animStart = now;
    L.animDur = L.reduced ? 0.0001 : ROT_DUR * Math.sqrt(Math.abs(L.rot1 - from));
    L.manualEnd = now + L.animDur;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [textExtra, setTextExtra] = useState(0);
  const textRef = useRef(null);
  const extraRef = useRef(0);
  extraRef.current = textExtra;

  // Responsive layout: scale proportionally to full container width so desktop fills horizontally
  const layout = (w) => {
    const safeW = w || BOX_W;
    const k = safeW / BOX_W;
    const dy = extraRef.current;
    return {
      k,
      ox: 0,
      oy: 0,
      dy,
      totalH: Math.ceil(BOX_H * k + dy),
    };
  };

  useEffect(() => {
    const el = textRef.current;
    if (!el || size.w === 0) return;
    const measure = () => {
      const k = size.w / BOX_W;
      const extra = Math.max(0, el.offsetHeight - 131.3 * k - 1.5);
      setTextExtra((prev) => (Math.abs(prev - extra) > 0.5 ? extra : prev));
    };
    measure();
    document.fonts?.ready?.then(measure);
  }, [size.w, eyebrow, title, subtitle, resolvedFont, resolvedUiFont]);

  useEffect(() => {
    if (controlled) goTo(mod(Math.round(active), n));
  }, [active, controlled, n, goTo]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const L = live.current;
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const upd = () => (L.reduced = !!mq?.matches);
    upd();
    mq?.addEventListener?.('change', upd);
    let io = null;
    if (rootRef.current && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver((es) => (L.onscreen = es[es.length - 1].isIntersecting));
      io.observe(rootRef.current);
    }
    return () => {
      mq?.removeEventListener?.('change', upd);
      io?.disconnect();
    };
  }, []);

  // Generate 13 visible slots (-6 to +6 around current rotation) for DOM Tabler icons
  const SLOTS = Array.from({ length: 13 }, (_, idx) => idx - 6);

  const placeItems = (T) => {
    const rot = rotAt(T);
    const base = Math.floor(rot);
    const out = [];
    for (const offset of SLOTS) {
      const j = base + offset;
      const off = j - rot;
      const deg = 90 + off * SLOT_DEG;
      const dd = Math.abs(deg - 90);
      const pull = PULL * Math.max(0, 1 - (dd / 12) * (dd / 12));
      const a = (deg * Math.PI) / 180;
      const r = RING_R - pull;
      out.push({
        slotIdx: offset + 6,
        j,
        visible: Math.abs(off) <= 5.6,
        x: CX + r * Math.cos(a),
        y: RING_CY + r * Math.sin(a),
        s: 1 + (BIG - 1) * scaleOf(j, T),
      });
    }
    return out;
  };

  const colors = useRef({
    background: resolvedBg,
    surface: resolvedSurface,
    color: resolvedColor,
    accent: resolvedAccent,
    signal: resolvedSignal,
    lineColor: resolvedLine,
    monoFont: resolvedMonoFont,
    frame,
  });
  colors.current = {
    background: resolvedBg,
    surface: resolvedSurface,
    color: resolvedColor,
    accent: resolvedAccent,
    signal: resolvedSignal,
    lineColor: resolvedLine,
    monoFont: resolvedMonoFont,
    frame,
  };

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || size.w === 0) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const { k, ox, oy, dy, totalH } = layout(size.w);
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(size.w * dpr);
    cv.height = Math.round(totalH * dpr);

    const L = live.current;
    let raf = 0;

    const commitActive = (T) => {
      const rot = rotAt(T);
      const next = Math.floor(rot + (1 - SWITCH_AT));
      while (L.shown !== next) {
        const dir = next > L.shown ? 1 : -1;
        const to = L.shown + dir;
        const cross = dir > 0 ? to - (1 - SWITCH_AT) : L.shown - (1 - SWITCH_AT);
        let tc = T;
        if (L.animStart >= 0 && L.rot1 !== L.rot0)
          tc = L.animStart + L.animDur * ((cross - L.rot0) / (L.rot1 - L.rot0));
        if (!(tc <= T)) tc = T;
        const prev = L.shown;
        L.scales.set(prev, { from: scaleOf(prev, tc), to: 0, start: tc });
        L.scales.set(to, { from: scaleOf(to, tc), to: 1, start: tc });
        L.shown = to;
        const idx = mod(to, props.current.n);
        props.current.onActiveChange?.(idx);
        setAnnounce(`${props.current.items[idx]?.label ?? ''}, ${idx + 1} of ${props.current.n}`);
      }
      for (const [j, tw] of L.scales)
        if (tw.to === 0 && T - tw.start > SCALE_DUR + 0.05) L.scales.delete(j);
    };

    const draw = (T) => {
      const C = colors.current;
      const P = props.current;
      const X = (x) => ox + x * k;
      const Y = (y) => oy + dy + y * k;
      const textBottom =
        dy > 0 && textRef.current ? oy + 31 * k + textRef.current.offsetHeight + 6 : -1;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size.w, totalH);

      if (C.frame) {
        ctx.fillStyle = C.lineColor;
        const lw = Math.max(1, k);
        ctx.fillRect(X(FR.l) - lw / 2, 0, lw, totalH);
        ctx.fillRect(X(FR.r) - lw / 2, 0, lw, totalH);
        ctx.fillRect(X(FR.l), oy + FR.t * k - lw / 2, (FR.r - FR.l) * k, lw);
        ctx.fillRect(X(FR.l), Y(FR.b) - lw / 2, (FR.r - FR.l) * k, lw);
      }

      ctx.save();
      ctx.beginPath();
      const clipTop = Math.max(oy + (FR.t + 0.5) * k, textBottom);
      ctx.rect(X(FR.l + 0.5), clipTop, (FR.r - FR.l - 1) * k, Y(FR.b - 0.5) - clipTop);
      ctx.clip();

      // Ring & connector line
      ctx.strokeStyle = C.lineColor;
      ctx.lineWidth = Math.max(1, k);
      ctx.beginPath();
      ctx.arc(X(CX), Y(RING_CY), RING_R * k, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(X(CX), Y(HUB_CY + HALO_R));
      ctx.lineTo(X(CX), Y(FOCUS_CY - HALO_R));
      ctx.stroke();

      const halo = (cy) => {
        ctx.beginPath();
        ctx.arc(X(CX), Y(cy), HALO_R * k, 0, Math.PI * 2);
        ctx.fillStyle = C.background;
        ctx.fill();
        ctx.strokeStyle = C.lineColor;
        ctx.lineWidth = Math.max(1, k);
        ctx.stroke();
      };
      halo(HUB_CY);
      halo(FOCUS_CY);

      const disc = (x, y, r) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = C.surface;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.03)';
        ctx.shadowBlur = 6 * k * dpr;
        ctx.shadowOffsetY = 3.5 * k * dpr;
        ctx.fill();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
        ctx.shadowBlur = 2.4 * k * dpr;
        ctx.shadowOffsetY = 1.1 * k * dpr;
        ctx.fill();
        ctx.restore();
      };

      const placed = placeItems(T).sort((p, q) => p.s - q.s);

      for (const it of placed) {
        const x = X(it.x);
        const y = Y(it.y);
        const r = DISC_R * it.s * k;
        const isClippedTop = !it.visible || y + r * 1.4 < clipTop;

        if (!isClippedTop) {
          disc(x, y, r);
        }

        // Sync Tabler icon DOM wrapper position and scale
        const node = iconNodesRef.current[it.slotIdx];
        if (node) {
          if (isClippedTop) {
            node.style.opacity = '0';
          } else {
            const sz = ICON * it.s * k;
            node.style.opacity = '1';
            node.style.width = `${sz}px`;
            node.style.height = `${sz}px`;
            node.style.transform = `translate3d(${x - sz / 2}px, ${y - sz / 2}px, 0)`;
            node.style.zIndex = it.s > 1.2 ? '12' : '10';
          }
        }
      }

      // Center Hub Disc
      disc(X(CX), Y(HUB_CY), HUB_R * k);
      if (hubNodeRef.current) {
        const hubSz = HUB_R * 2 * k;
        hubNodeRef.current.style.width = `${hubSz}px`;
        hubNodeRef.current.style.height = `${hubSz}px`;
        hubNodeRef.current.style.transform = `translate3d(${X(CX) - hubSz / 2}px, ${Y(HUB_CY) - hubSz / 2}px, 0)`;
      }

      // Code glyphs & comet signal
      if (!L.reduced) {
        const cycle = mod(T, P.interval);
        const cf = (cycle / P.interval) * 66;
        const fi = Math.floor(cf);
        ctx.fillStyle = C.signal;
        ctx.font = `400 ${Math.max(6, 10 * k)}px ${C.monoFont}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const stepNo = mod(Math.floor(T / P.interval), P.n);
        TRACKS.forEach(([ang, r0, dr, mask], ti) => {
          if (mask[fi] !== '1') return;
          const rr = r0 + dr * cf;
          const a = (ang * Math.PI) / 180;
          const h =
            Math.imul(ti + 1, 73856093) ^ Math.imul(Math.floor(cf / 3) + 1 + stepNo * 31, 19349663);
          const ch = CHARS[(h >>> 0) % CHARS.length];
          ctx.fillText(ch, X(CX + rr * Math.cos(a)), Y(FOCUS_CY + rr * Math.sin(a)));
        });

        const LOOP = 2 * Math.PI * HALO_R;
        const SEG = FOCUS_CY - HALO_R - (HUB_CY + HALO_R);
        const TOTAL = 2 * LOOP + 2 * SEG;
        const at = (s) => {
          s = mod(s, TOTAL);
          if (s < LOOP) {
            const th = Math.PI / 2 - s / HALO_R;
            return [CX + HALO_R * Math.cos(th), HUB_CY + HALO_R * Math.sin(th)];
          }
          s -= LOOP;
          if (s < SEG) return [CX, HUB_CY + HALO_R + s];
          s -= SEG;
          if (s < LOOP) {
            const th = -Math.PI / 2 + s / HALO_R;
            return [CX + HALO_R * Math.cos(th), FOCUS_CY + HALO_R * Math.sin(th)];
          }
          s -= LOOP;
          return [CX, FOCUS_CY - HALO_R - s];
        };
        const head = (cycle / P.interval) * TOTAL + 3;
        ctx.strokeStyle = C.signal;
        ctx.lineWidth = Math.max(0.8, 1.25 * k);
        ctx.lineCap = 'round';
        const steps = 12;
        for (let i = 0; i < steps; i++) {
          const s0 = head - COMET_LEN + (COMET_LEN * i) / steps;
          const s1 = head - COMET_LEN + (COMET_LEN * (i + 1)) / steps;
          const u = (i + 0.5) / steps;
          ctx.globalAlpha = 0.9 * Math.min(1, Math.sin(Math.PI * Math.min(1, u * 1.15)) * 1.6);
          const [ax, ay] = at(s0);
          const [bx, by] = at((s0 + s1) / 2);
          const [cx2, cy2] = at(s1);
          ctx.beginPath();
          ctx.moveTo(X(ax), Y(ay));
          ctx.quadraticCurveTo(
            X(2 * bx - (ax + cx2) / 2),
            Y(2 * by - (ay + cy2) / 2),
            X(cx2),
            Y(cy2),
          );
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();

      if (P.focusRing) {
        ctx.beginPath();
        ctx.arc(X(CX), Y(FOCUS_CY), (HALO_R + 4) * k, 0, Math.PI * 2);
        ctx.strokeStyle = C.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now() / 1000;
      const visible = typeof document === 'undefined' || document.visibilityState !== 'hidden';
      if (L.last < 0) L.last = now;
      const dt = Math.min(0.1, Math.max(0, now - L.last));
      L.last = now;
      if (!visible || !L.onscreen) return;
      L.T += dt;
      const P = props.current;
      const T = L.T;
      const held = (P.pauseOnHover && L.hover) || L.reduced || P.controlled || !P.autoplay;
      while (T >= L.nextStepAt) {
        const at = L.nextStepAt;
        L.nextStepAt += P.interval;
        const settled = L.animStart < 0 || at >= L.animStart + L.animDur;
        if (held || !settled || at - L.manualEnd < P.interval * 0.6) continue;
        L.rot0 = L.rot1;
        L.rot1 = L.rot1 + 1;
        L.animStart = at;
        L.animDur = ROT_DUR;
      }
      commitActive(T);
      draw(T);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, textExtra, theme]);

  const hit = (e) => {
    const el = rootRef.current;
    if (!el) return null;
    const rc = el.getBoundingClientRect();
    const { k, ox, oy, dy } = layout(rc.width);
    const px = (e.clientX - rc.left - ox) / k;
    const py = (e.clientY - rc.top - oy - dy) / k;
    if (py < FR.t) return null;
    let best = null;
    for (const it of placeItems(live.current.T)) {
      if (it.visible && Math.hypot(px - it.x, py - it.y) <= DISC_R * it.s + 2) best = it.j;
    }
    return best;
  };

  const { k, oy, totalH } = layout(size.w);
  const fontPx = (v, floor) => `${Math.max(floor, v * k).toFixed(2)}px`;
  const currentShown = mod(live.current.shown, n);

  return (
    <div
      ref={rootRef}
      className={['font-sans', className].filter(Boolean).join(' ')}
      tabIndex={0}
      role="group"
      aria-roledescription="tool wheel"
      aria-label={title || 'Tools'}
      onKeyDown={(e) => {
        const L = live.current;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const t = mod(L.rot1 + 1, n);
          controlled ? onActiveChange?.(t) : goTo(t);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const t = mod(L.rot1 - 1, n);
          controlled ? onActiveChange?.(t) : goTo(t);
        }
      }}
      onFocus={(e) => setFocusRing(e.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocusRing(false)}
      onPointerEnter={(e) => (live.current.hover = e.pointerType === 'mouse')}
      onPointerLeave={(e) => {
        live.current.hover = false;
        e.currentTarget.style.cursor = 'default';
      }}
      onPointerMove={(e) => {
        e.currentTarget.style.cursor = hit(e) !== null ? 'pointer' : 'default';
      }}
      onClick={(e) => {
        const j = hit(e);
        if (j === null) return;
        const idx = mod(j, n);
        controlled ? onActiveChange?.(idx) : goTo(idx);
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: size.w > 0 ? totalH : undefined,
        aspectRatio: size.w > 0 ? undefined : `${BOX_W} / ${BOX_H}`,
        overflow: 'hidden',
        background: resolvedBg,
        color: resolvedColor,
        fontFamily: resolvedFont,
        outline: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      {/* Tabler Icons Layer synced to canvas disc positions */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {SLOTS.map((offset, slotIdx) => {
          const itemIndex = mod(currentShown + offset, n);
          const item = items[itemIndex];
          const IconComponent = item?.icon;
          return (
            <div
              key={offset}
              ref={(el) => {
                iconNodesRef.current[slotIdx] = el;
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: resolvedColor,
                opacity: 0,
                willChange: 'transform',
              }}
            >
              {IconComponent ? (
                <IconComponent style={{ width: '100%', height: '100%' }} stroke={1.75} />
              ) : null}
            </div>
          );
        })}

        {/* Center Hub Brand Image (/demo.svg) */}
        <div
          ref={hubNodeRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 15,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '9999px',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {markSrc ? (
            <img
              src={markSrc}
              alt={markAlt}
              style={{
                width: '56%',
                height: '56%',
                objectFit: 'contain',
              }}
            />
          ) : null}
        </div>
      </div>

      {/* Header Copy */}
      <div
        ref={textRef}
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          top: oy + 31 * k,
          textAlign: 'center',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        {eyebrow ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: Math.max(16 * k, 13),
              fontFamily: resolvedUiFont,
              fontSize: fontPx(10.6, 11),
              fontWeight: 500,
              letterSpacing: '0.01em',
              lineHeight: 1,
              color: resolvedColor,
            }}
          >
            <span style={{ color: resolvedMuted, fontWeight: 300 }}>[</span>
            <span
              style={{
                width: Math.max(3, 4 * k),
                height: Math.max(3, 4 * k),
                background: resolvedAccent,
                margin: `0 ${6 * k}px 0 ${7 * k}px`,
              }}
            />
            <span>{eyebrow}</span>
            <span
              style={{
                width: Math.max(3, 4 * k),
                height: Math.max(3, 4 * k),
                background: resolvedAccent,
                margin: `0 ${7 * k}px 0 ${6 * k}px`,
              }}
            />
            <span style={{ color: resolvedMuted, fontWeight: 300 }}>]</span>
          </div>
        ) : null}
        {title ? (
          <h2
            style={{
              margin: 0,
              marginTop: eyebrow ? 26.25 * k : 0,
              fontFamily: resolvedFont,
              fontWeight: 400,
              fontSize: fontPx(37, 18),
              lineHeight: 1.1,
              letterSpacing: '0.004em',
              color: resolvedColor,
              WebkitTextStroke: `${(0.12 * k).toFixed(2)}px ${resolvedColor}`,
              textWrap: 'balance',
            }}
          >
            {title}
          </h2>
        ) : null}
        {subtitle ? (
          <p
            style={{
              margin: '0 auto',
              marginTop: 7.35 * k,
              maxWidth: `${((440 * Math.max(11, 13 * k)) / 13).toFixed(1)}px`,
              fontFamily: resolvedUiFont,
              fontSize: fontPx(13, 11),
              lineHeight: fontPx(20.5, 15),
              color: resolvedMuted,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      <div
        aria-live="polite"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clip: 'rect(0 0 0 0)',
          whiteSpace: 'nowrap',
        }}
      >
        {announce}
      </div>
    </div>
  );
}
