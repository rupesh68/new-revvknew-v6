// // 'use client';

// // import { Fragment, useEffect, useRef, useSyncExternalStore } from 'react';

// // const photo = (name) => `https://bydot.co/gallery/${name}.webp`;
// // const DEFAULT_IMAGES = [
// //   photo('minimalist-geometric-composition'),
// //   photo('crystalline-minerals-collection'),
// //   photo('hillside-stroll-scene'),
// //   photo('artistic-creamy-strokes'),
// //   photo('solitary-figure-in-field'),
// // ];

// // const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';
// // const MAX_PROJECTS = 10;
// // const NARROW = 760;

// // const motionQuery = '(prefers-reduced-motion: reduce)';
// // const subscribeMotion = (onChange) => {
// //   const mq = window.matchMedia(motionQuery);
// //   mq.addEventListener('change', onChange);
// //   return () => mq.removeEventListener('change', onChange);
// // };
// // const usePrefersReducedMotion = () =>
// //   useSyncExternalStore(
// //     subscribeMotion,
// //     () => window.matchMedia(motionQuery).matches,
// //     () => false,
// //   );

// // const googleFontUrl = (family, axes) =>
// //   `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, '+')}${axes}&display=swap`;

// // function loadGoogleFont(family, weights) {
// //   const list = [...new Set(weights)].sort((a, b) => a - b);
// //   const id = `dot-google-font-${family.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${list.join('-')}`;
// //   if (document.getElementById(id)) return;
// //   const tries = [`:wght@${list.join(';')}`, ''];
// //   const link = document.createElement('link');
// //   link.id = id;
// //   link.rel = 'stylesheet';
// //   let attempt = 0;
// //   link.href = googleFontUrl(family, tries[0]);
// //   link.onerror = () => {
// //     attempt++;
// //     if (attempt < tries.length) link.href = googleFontUrl(family, tries[attempt]);
// //     else link.onerror = null;
// //   };
// //   document.head.appendChild(link);
// // }

// // /** The nearest ancestor that scrolls, or null for the page */
// // function scrollParent(el) {
// //   for (
// //     let n = el?.parentElement ?? null;
// //     n && n !== document.body && n !== document.documentElement;
// //     n = n.parentElement
// //   ) {
// //     const oy = getComputedStyle(n).overflowY;
// //     if (oy === 'auto' || oy === 'scroll' || oy === 'overlay') return n;
// //   }
// //   return null;
// // }

// // const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// // const smooth = (v) => v * v * (3 - 2 * v);
// // const pad2 = (n) => String(n).padStart(2, '0');
// // const split = (text, sep) => (text ?? '').split(sep).map((s) => s.trim());

// // const titleLines = (title) => title.split(/\s+\/\s+/).filter(Boolean);

// // function buildProjects(props) {
// //   const resolve = (p) => {
// //     const lines = titleLines(p.title ?? '');
// //     return {
// //       lines,
// //       label: lines.join(' '),
// //       year: p.year ?? '',
// //       role: p.role ?? '',
// //       description: p.description ?? '',
// //       image: p.image ?? '',
// //       alt: p.alt ?? '',
// //       href: p.href ?? '',
// //     };
// //   };
// //   if (props.projects && props.projects.length)
// //     return props.projects.slice(0, MAX_PROJECTS).map(resolve);
// //   const titles = split(props.titles, /\s*,\s*/).filter(Boolean);
// //   const years = split(props.years, /\s*,\s*/);
// //   const roles = split(props.roles, /\s*\|\s*/);
// //   const descriptions = split(props.descriptions, /\s*\|\s*/);
// //   const links = split(props.links, /\s*,\s*/);
// //   const images = (props.images ?? []).filter(Boolean);
// //   return titles.slice(0, MAX_PROJECTS).map((title, i) =>
// //     resolve({
// //       title,
// //       year: years[i],
// //       role: roles[i],
// //       description: descriptions[i],
// //       image: images.length ? images[i % images.length] : '',
// //       href: links[i],
// //     }),
// //   );
// // }

// // const CSS = `
// // .sws{--sws-small:clamp(14px,1.1cqw,17px);position:relative;box-sizing:border-box;width:100%;container-type:inline-size;background:var(--sws-bg);color:var(--sws-ink);font-family:var(--sws-body);-webkit-font-smoothing:antialiased}
// // .sws-in{padding:clamp(48px,7cqw,112px) clamp(16px,3.4cqw,52px) clamp(56px,8cqw,128px)}
// // .sws *,.sws *::before,.sws *::after{box-sizing:border-box}
// // .sws :where(p,h2,h3,ol){margin:0;padding:0}
// // .sws-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding-bottom:clamp(20px,3cqw,40px)}
// // .sws-kicker{font-size:var(--sws-small);line-height:1.4;color:var(--sws-muted);margin-bottom:clamp(10px,1.4cqw,18px)}
// // .sws-heading{font-family:var(--sws-title);font-weight:var(--sws-weight);font-size:clamp(40px,7.6cqw,124px);line-height:.92;letter-spacing:-.04em}
// // .sws-heading .sws-hl{display:block}
// // .sws-count{font-size:.2em;letter-spacing:0;vertical-align:top;margin-left:.35em;color:var(--sws-accent);font-variant-numeric:tabular-nums;position:relative;top:.55em}
// // .sws-cta{flex:none;display:inline-flex;align-items:center;gap:8px;color:inherit;text-decoration:none;font-size:var(--sws-small);line-height:1.3;padding-bottom:4px;border-bottom:1px solid currentColor;transition:color .25s ease}
// // .sws-cta svg{transition:transform .35s cubic-bezier(.2,.7,.1,1)}
// // .sws-cta:hover{color:var(--sws-accent)}
// // .sws-cta:hover svg{transform:translateX(4px)}
// // .sws-cta:focus-visible{outline:2px solid var(--sws-accent);outline-offset:4px}
// // .sws-list{list-style:none;border-bottom:1px solid var(--sws-line)}
// // .sws-row{position:relative;display:grid;grid-template-columns:var(--sws-text) minmax(0,1fr);column-gap:clamp(20px,3cqw,48px);padding:clamp(18px,2.2cqw,32px) 0 clamp(28px,3.4cqw,56px);border-top:1px solid var(--sws-line)}
// // .sws-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0;font-size:var(--sws-small);line-height:1.45}
// // .sws-top{display:flex;gap:1.6em;line-height:1;margin:-.08em 0 clamp(16px,1.8cqw,28px);font-variant-numeric:tabular-nums}
// // .sws-index{color:var(--sws-accent)}
// // .sws-year{color:var(--sws-muted)}
// // .sws-title{font-family:var(--sws-title);font-weight:var(--sws-weight);font-size:clamp(28px,3.3cqw,54px);line-height:1;letter-spacing:-.03em}
// // .sws-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
// // .sws-line>span{display:block;transition:transform .95s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--k,0) * 80ms)}
// // .sws-link{color:inherit;text-decoration:none;outline:none}
// // .sws-link::after{content:"";position:absolute;inset:0;z-index:1}
// // .sws-link:focus-visible::after{outline:2px solid var(--sws-accent);outline-offset:8px}
// // .sws-role{margin-top:clamp(12px,1.2cqw,18px)}
// // .sws-foot{margin-top:auto;display:flex;flex-direction:column;align-items:flex-start;gap:16px;padding-top:24px}
// // .sws-desc{color:var(--sws-muted);max-width:34ch}
// // .sws-go{display:inline-flex;align-items:center;gap:8px;line-height:1.3;padding-bottom:3px;border-bottom:1px solid currentColor;transition:color .25s ease}
// // .sws-go svg{transition:transform .35s cubic-bezier(.2,.7,.1,1)}
// // .sws-fade{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.7,.1,1);transition-delay:.18s}
// // .sws-media{position:relative;width:100%;aspect-ratio:var(--sws-aspect);min-width:0}
// // .sws-frame{position:absolute;inset:0;overflow:hidden;border-radius:var(--sws-radius);transform-origin:100% 0;background:var(--sws-wash);will-change:transform;backface-visibility:hidden}
// // .sws-zoom{width:100%;height:100%;transition:scale 1s cubic-bezier(.2,.7,.1,1)}
// // .sws-img{display:block;width:100%;height:100%;object-fit:cover;will-change:transform;user-select:none;-webkit-user-drag:none}
// // .sws-empty{width:100%;height:100%;background:linear-gradient(135deg,var(--sws-wash),transparent)}
// // .sws[data-ready] .sws-row:not([data-in]) .sws-line>span{transform:translateY(105%)}
// // .sws[data-ready] .sws-row:not([data-in]) .sws-fade{opacity:0;transform:translateY(10px)}
// // @media (hover:hover){
// // .sws[data-hover] .sws-row:hover .sws-zoom{scale:1.045}
// // .sws[data-hover] .sws-row:hover .sws-go{color:var(--sws-accent)}
// // .sws[data-hover] .sws-row:hover .sws-go svg{transform:translateX(4px)}
// // }
// // .sws[data-hover] .sws-row:focus-within .sws-zoom{scale:1.045}
// // @container (max-width:${NARROW - 1}px){
// // .sws-head{flex-wrap:wrap;align-items:flex-start}
// // .sws-row{grid-template-columns:minmax(0,1fr)}
// // .sws-copy{display:contents}
// // .sws-top{margin-bottom:14px}
// // .sws-role{margin-top:10px}
// // .sws-media{margin-top:20px}
// // .sws-foot{order:1;margin-top:0;padding-top:18px}
// // }
// // @media (prefers-reduced-motion:reduce){
// // .sws .sws-frame,.sws .sws-img{transform:none!important}
// // .sws .sws-line>span,.sws .sws-fade{transform:none!important;opacity:1!important;transition:none!important}
// // .sws .sws-zoom{transition:none}
// // }
// // `;

// // function Arrow() {
// //   return (
// //     <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden focusable="false">
// //       <path
// //         d="M1 7h11M8 3l4 4-4 4"
// //         stroke="currentColor"
// //         strokeWidth="1.4"
// //         strokeLinecap="square"
// //       />
// //     </svg>
// //   );
// // }

// // function SelectedWorkScroll({
// //   projects,
// //   titles = 'Atelier / Forme, Quartz / Collective, High / Meadow, Sunday / Paint, Still / Air',
// //   years = '2026, 2025, 2025, 2024, 2023',
// //   roles = 'Brand identity | Packaging & art direction | Campaign & film | Product launch | Editorial & website',
// //   descriptions = 'Identity for an architecture practice, built on one red square. | Gift boxes and a lookbook for a mineral jewellery studio. | An outdoor campaign shot over twelve days in the mountains. | Launch kit and colour stories for a paint brand’s first range. | A slow, image-led website for a landscape photographer.',
// //   images = DEFAULT_IMAGES,
// //   links = '',
// //   heading = 'Selected / work',
// //   kicker = 'Case studies, 2023–2026',
// //   ctaLabel = 'All projects',
// //   ctaHref = '#',
// //   showIndex = true,
// //   textWidth = 32,
// //   minScale = 0.4,
// //   fillAt = 30,
// //   shrinkOnExit = true,
// //   aspect = 1.6,
// //   radius = 0,
// //   smoothness = 0.5,
// //   zoom = 0.25,
// //   intro = true,
// //   hoverZoom = true,
// //   backgroundColor = '#F3F1EC',
// //   inkColor = '#141414',
// //   accentColor = '#FF5A1F',
// //   titleFont = 'Inter Tight',
// //   titleWeight = 500,
// //   fontFamily = '',
// //   className,
// //   style,
// // }) {
// //   const rootRef = useRef(null);
// //   const reduce = usePrefersReducedMotion();
// //   const list = buildProjects({
// //     projects,
// //     titles,
// //     years,
// //     roles,
// //     descriptions,
// //     images,
// //     links,
// //   });
// //   const count = list.length;
// //   const imageKey = list.map((p) => (p.image ? 1 : 0)).join('');

// //   const lo = Math.min(1, Math.max(0.1, Number(minScale) || 0));
// //   const zoomAmount = Math.min(0.8, Math.max(0, Number(zoom) || 0));
// //   const fill = Math.min(0.9, Math.max(0, (Number(fillAt) || 0) / 100));
// //   const soft = Math.min(1, Math.max(0, Number(smoothness) || 0));

// //   const family = titleFont?.trim();
// //   useEffect(() => {
// //     if (family) loadGoogleFont(family, [titleWeight, 400]);
// //   }, [family, titleWeight]);

// //   // Pictures follow the scroll: each row's target size comes from where it sits on screen, and the
// //   // drawn size eases toward it. Work happens only on scroll or resize while the section is visible.
// //   useEffect(() => {
// //     const root = rootRef.current;
// //     if (!root) return;
// //     const rows = Array.from(root.querySelectorAll('.sws-row'));
// //     const frames = rows.map((r) => r.querySelector('.sws-frame'));
// //     const pics = rows.map((r) => r.querySelector('.sws-img'));
// //     const draw = (i, s, min) => {
// //       const frame = frames[i];
// //       if (frame) frame.style.transform = `scale(${s.toFixed(4)})`;
// //       const pic = pics[i];
// //       if (pic)
// //         pic.style.transform = `scale(${(1 + zoomAmount * (min < 1 ? clamp01((1 - s) / (1 - min)) : 0)).toFixed(4)})`;
// //     };
// //     if (reduce) {
// //       rows.forEach((_, i) => draw(i, 1, 1));
// //       return;
// //     }

// //     const scroller = scrollParent(root);
// //     const eventTarget = scroller ?? window;
// //     const current = rows.map(() => lo);
// //     const rate = 34 - soft * 28;
// //     let visible = true;
// //     let raf = 0;
// //     let last = 0;

// //     const minNow = () => (root.clientWidth < NARROW ? Math.max(lo, 0.62) : lo);
// //     const targets = () => {
// //       const view = scroller
// //         ? scroller.getBoundingClientRect()
// //         : { top: 0, height: window.innerHeight };
// //       const h = view.height || 1;
// //       const min = minNow();
// //       return rows.map((row) => {
// //         const box = row.getBoundingClientRect();
// //         const top = box.top - view.top;
// //         const tall = box.height || 1;
// //         // Full once the row's top reaches the fill line, or once the whole row is on screen if it's tall
// //         const fullAt = Math.max(0, Math.min(h * fill, h - tall));
// //         const grow = smooth(clamp01((h - top) / Math.max(1, h - fullAt)));
// //         const leave = shrinkOnExit ? smooth(clamp01((-tall * 0.08 - top) / (tall * 0.85))) : 0;
// //         return min + (1 - min) * grow * (1 - leave);
// //       });
// //     };

// //     const tick = (now) => {
// //       raf = 0;
// //       const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
// //       last = now;
// //       const goal = targets();
// //       const min = minNow();
// //       const k = 1 - Math.exp(-dt * rate);
// //       let moving = false;
// //       goal.forEach((g, i) => {
// //         const next = current[i] + (g - current[i]) * k;
// //         current[i] = Math.abs(g - next) < 0.0006 ? g : next;
// //         if (current[i] !== g) moving = true;
// //         draw(i, current[i], min);
// //       });
// //       if (moving && visible) raf = requestAnimationFrame(tick);
// //       else last = 0;
// //     };
// //     const kick = () => {
// //       if (!raf && visible) raf = requestAnimationFrame(tick);
// //     };

// //     rows.forEach((_, i) => draw(i, current[i], minNow()));
// //     kick();
// //     eventTarget.addEventListener('scroll', kick, { passive: true });
// //     window.addEventListener('resize', kick);
// //     const io = new IntersectionObserver(
// //       ([entry]) => {
// //         visible = entry.isIntersecting;
// //         if (visible) kick();
// //       },
// //       { root: scroller, rootMargin: '15% 0px' },
// //     );
// //     io.observe(root);
// //     const ro = new ResizeObserver(kick);
// //     ro.observe(root);
// //     return () => {
// //       cancelAnimationFrame(raf);
// //       eventTarget.removeEventListener('scroll', kick);
// //       window.removeEventListener('resize', kick);
// //       io.disconnect();
// //       ro.disconnect();
// //     };
// //   }, [reduce, count, imageKey, lo, fill, soft, zoomAmount, shrinkOnExit]);

// //   // Titles slide up the first time each row comes into view
// //   useEffect(() => {
// //     const root = rootRef.current;
// //     if (!root || !intro || reduce) return;
// //     const rows = Array.from((root.querySelectorAll < HTMLElement) > '.sws-row');
// //     root.setAttribute('data-ready', '');
// //     const io = new IntersectionObserver(
// //       (entries) => {
// //         entries.forEach((entry) => {
// //           if (!entry.isIntersecting) return;
// //           entry.target.setAttribute('data-in', '');
// //           io.unobserve(entry.target);
// //         });
// //       },
// //       { root: scrollParent(root), threshold: 0.12 },
// //     );
// //     rows.forEach((row) => {
// //       if (!row.hasAttribute('data-in')) io.observe(row);
// //     });
// //     return () => {
// //       io.disconnect();
// //       root.removeAttribute('data-ready');
// //     };
// //   }, [intro, reduce, count]);

// //   // Keyboard users land on rows before they've scrolled into view; show them straight away
// //   const reveal = (e) => e.currentTarget.setAttribute('data-in', '');

// //   const headingLines = titleLines(heading);
// //   const headingId = `sws-${
// //     headingLines
// //       .join('-')
// //       .toLowerCase()
// //       .replace(/[^a-z0-9]+/g, '-')
// //       .slice(0, 32) || 'work'
// //   }`;
// //   const titleStack = family ? `"${family.replace(/"/g, '')}", ${SANS}` : SANS;
// //   const vars = {
// //     '--sws-bg': backgroundColor,
// //     '--sws-ink': inkColor,
// //     '--sws-accent': accentColor,
// //     '--sws-muted': `color-mix(in srgb, ${inkColor} 58%, transparent)`,
// //     '--sws-line': `color-mix(in srgb, ${inkColor} 18%, transparent)`,
// //     '--sws-wash': `color-mix(in srgb, ${inkColor} 7%, transparent)`,
// //     '--sws-title': titleStack,
// //     '--sws-body': fontFamily || titleStack,
// //     '--sws-weight': titleWeight,
// //     '--sws-text': `${Math.min(50, Math.max(20, Number(textWidth) || 32))}%`,
// //     '--sws-aspect': String(Math.max(0.4, Number(aspect) || 1.6)),
// //     '--sws-radius': `${Math.max(0, Number(radius) || 0)}px`,
// //   };

// //   return (
// //     <section
// //       ref={rootRef}
// //       className={['sws', className].filter(Boolean).join(' ')}
// //       aria-labelledby={headingLines.length ? headingId : undefined}
// //       data-hover={hoverZoom ? '' : undefined}
// //       style={{ ...vars, ...style }}
// //     >
// //       <style>{CSS}</style>
// //       <div className="sws-in">
// //         {(headingLines.length > 0 || kicker || ctaLabel) && (
// //           <header className="sws-head">
// //             <div>
// //               {kicker && <p className="sws-kicker">{kicker}</p>}
// //               {headingLines.length > 0 && (
// //                 <h2 className="sws-heading" id={headingId}>
// //                   {headingLines.map((line, k) => (
// //                     <Fragment key={k}>
// //                       {k > 0 && ' '}
// //                       <span className="sws-hl">
// //                         {line}
// //                         {showIndex && k === headingLines.length - 1 && count > 0 && (
// //                           <span className="sws-count" aria-hidden>
// //                             ({pad2(count)})
// //                           </span>
// //                         )}
// //                       </span>
// //                     </Fragment>
// //                   ))}
// //                 </h2>
// //               )}
// //             </div>
// //             {ctaLabel && (
// //               <a className="sws-cta" href={ctaHref || '#'}>
// //                 {ctaLabel}
// //                 <Arrow />
// //               </a>
// //             )}
// //           </header>
// //         )}
// //         <ol className="sws-list">
// //           {list.map((p, i) => {
// //             const title = p.lines.map((line, k) => (
// //               <Fragment key={k}>
// //                 {k > 0 && ' '}
// //                 <span className="sws-line">
// //                   <span style={{ '--k': k }}>{line}</span>
// //                 </span>
// //               </Fragment>
// //             ));
// //             return (
// //               <li key={i} className="sws-row" onFocus={reveal}>
// //                 <div className="sws-copy">
// //                   {(showIndex || p.year) && (
// //                     <div className="sws-top sws-fade">
// //                       {showIndex && (
// //                         <span className="sws-index" aria-hidden>
// //                           {pad2(i + 1)}
// //                         </span>
// //                       )}
// //                       {p.year && <span className="sws-year">{p.year}</span>}
// //                     </div>
// //                   )}
// //                   <h3 className="sws-title">
// //                     {p.href ? (
// //                       <a className="sws-link" href={p.href}>
// //                         {title}
// //                       </a>
// //                     ) : (
// //                       title
// //                     )}
// //                   </h3>
// //                   {p.role && <p className="sws-role sws-fade">{p.role}</p>}
// //                   {(p.description || p.href) && (
// //                     <div className="sws-foot sws-fade">
// //                       {p.description && <p className="sws-desc">{p.description}</p>}
// //                       {p.href && (
// //                         <span className="sws-go" aria-hidden>
// //                           View project
// //                           <Arrow />
// //                         </span>
// //                       )}
// //                     </div>
// //                   )}
// //                 </div>
// //                 <div className="sws-media">
// //                   <div className="sws-frame" style={{ transform: `scale(${lo})` }}>
// //                     <div className="sws-zoom">
// //                       {p.image ? (
// //                         // eslint-disable-next-line @next/next/no-img-element -- any image URL, on any site
// //                         <img
// //                           className="sws-img"
// //                           src={p.image}
// //                           alt={p.alt}
// //                           loading="lazy"
// //                           decoding="async"
// //                           draggable={false}
// //                           style={{ transform: `scale(${1 + zoomAmount})` }}
// //                         />
// //                       ) : (
// //                         <div className="sws-empty" />
// //                       )}
// //                     </div>
// //                   </div>
// //                 </div>
// //               </li>
// //             );
// //           })}
// //         </ol>
// //       </div>
// //     </section>
// //   );
// // }

// // const settings = {
// //   images: [
// //     'https://cdn.21st.dev/assets/mirror/8a/8ad2113acb4a3819481714cb4b53bc807d4468748e20cd165c7a99d9763fcc3d.webp',
// //     'https://cdn.21st.dev/assets/mirror/63/635e8f734ab7a75a1124d985782db8dfe6dfb5afd31b54eee45b3365fdac0150.webp',
// //     'https://cdn.21st.dev/assets/mirror/c7/c707d7f20e498f6d853a283b1581dd5bd73d02c54f14461cbd1fa32e119a5a4b.webp',
// //     'https://cdn.21st.dev/assets/mirror/4a/4ab791f778bb971554cc5fe635cd0edf4899afeaaf11597543d529fbfcd3469e.webp',
// //     'https://cdn.21st.dev/assets/mirror/54/540b8701cc3d295ee6a08f01e4629351804c53c46f36a2bf364ba5127587c4e3.webp',
// //   ],
// //   titles: 'Atelier / Forme, Quartz / Collective, High / Meadow, Sunday / Paint, Still / Air',
// //   years: '2026, 2025, 2025, 2024, 2023',
// //   roles:
// //     'Brand identity | Packaging & art direction | Campaign & film | Product launch | Editorial & website',
// //   descriptions:
// //     'Identity for an architecture practice, built on one red square. | Gift boxes and a lookbook for a mineral jewellery studio. | An outdoor campaign shot over twelve days in the mountains. | Launch kit and colour stories for a paint brand’s first range. | A slow, image-led website for a landscape photographer.',
// //   links: '',
// //   heading: 'Selected / work',
// //   minScale: 0.4,
// //   backgroundColor: '#F3F1EC',
// //   inkColor: '#141414',
// //   accentColor: '#FF5A1F',
// //   titleFont: 'Inter Tight',
// // };

// // export function WorkScroll(props) {
// //   const s = { ...settings, ...props };
// //   return <SelectedWorkScroll {...s} />;
// // }
// 'use client';

// import { Fragment, useEffect, useId, useRef, useSyncExternalStore } from 'react';

// import DownloadGate from './DownloadGate';
// import { KITS } from './media-kits-data';

// const NARROW = 760;

// const motionQuery = '(prefers-reduced-motion: reduce)';
// const subscribeMotion = (onChange) => {
//   const mq = window.matchMedia(motionQuery);
//   mq.addEventListener('change', onChange);
//   return () => mq.removeEventListener('change', onChange);
// };
// const usePrefersReducedMotion = () =>
//   useSyncExternalStore(
//     subscribeMotion,
//     () => window.matchMedia(motionQuery).matches,
//     () => false,
//   );

// /** The nearest ancestor that scrolls, or null for the page */
// function scrollParent(el) {
//   for (
//     let n = el?.parentElement ?? null;
//     n && n !== document.body && n !== document.documentElement;
//     n = n.parentElement
//   ) {
//     const oy = getComputedStyle(n).overflowY;
//     if (oy === 'auto' || oy === 'scroll' || oy === 'overlay') return n;
//   }
//   return null;
// }

// const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
// const smooth = (v) => v * v * (3 - 2 * v);
// const pad2 = (n) => String(n).padStart(2, '0');
// const titleLines = (title) => title.split(/\s+\/\s+/).filter(Boolean);

// const CSS = `
// .sws{--sws-small:clamp(14px,1.1cqw,17px);--sws-accent:var(--primary);--sws-muted:var(--muted-foreground);--sws-line:var(--border);--sws-wash:var(--muted);position:relative;box-sizing:border-box;width:100%;container-type:inline-size;background:var(--background);color:var(--foreground);font-family:inherit;-webkit-font-smoothing:antialiased}
// .sws-in{padding:clamp(48px,7cqw,112px) clamp(16px,3.4cqw,52px) clamp(56px,8cqw,128px)}
// .sws *,.sws *::before,.sws *::after{box-sizing:border-box}
// .sws :where(p,h2,h3,ol){margin:0;padding:0}
// .sws-head{padding-bottom:clamp(20px,3cqw,40px)}
// .sws-kicker{font-size:var(--sws-small);line-height:1.4;color:var(--sws-muted);margin-bottom:clamp(10px,1.4cqw,18px)}
// .sws-heading{font-weight:500;font-size:clamp(40px,7.6cqw,124px);line-height:.92;letter-spacing:-.04em}
// .sws-heading .sws-hl{display:block}
// .sws-count{font-size:.2em;letter-spacing:0;vertical-align:top;margin-left:.35em;color:var(--sws-accent);font-variant-numeric:tabular-nums;position:relative;top:.55em}
// .sws-list{list-style:none;border-bottom:1px solid var(--sws-line)}
// .sws-row{position:relative;display:grid;grid-template-columns:var(--sws-text) minmax(0,1fr);column-gap:clamp(20px,3cqw,48px);padding:clamp(18px,2.2cqw,32px) 0 clamp(28px,3.4cqw,56px);border-top:1px solid var(--sws-line)}
// .sws-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0;font-size:var(--sws-small);line-height:1.45}
// .sws-top{display:flex;gap:1.6em;line-height:1;margin:-.08em 0 clamp(16px,1.8cqw,28px);font-variant-numeric:tabular-nums}
// .sws-index{color:var(--sws-accent)}
// .sws-title{font-weight:500;font-size:clamp(26px,2.8cqw,44px);line-height:1;letter-spacing:-.03em}
// .sws-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
// .sws-line>span{display:block;transition:transform .95s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--k,0) * 80ms)}
// .sws-foot{margin-top:auto;display:flex;flex-direction:column;align-items:flex-start;gap:16px;padding-top:24px;width:100%}
// .sws-desc{color:var(--sws-muted);max-width:34ch}
// .sws-fade{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.7,.1,1);transition-delay:.18s}
// .sws-media{position:relative;width:100%;aspect-ratio:var(--sws-aspect);min-width:0}
// .sws-frame{position:absolute;inset:0;overflow:hidden;border-radius:var(--radius);transform-origin:100% 0;background:var(--sws-wash);will-change:transform;backface-visibility:hidden}
// .sws-zoom{width:100%;height:100%;transition:scale 1s cubic-bezier(.2,.7,.1,1)}
// .sws-img{display:block;width:100%;height:100%;object-fit:cover;will-change:transform;user-select:none;-webkit-user-drag:none}
// .sws[data-ready] .sws-row:not([data-in]) .sws-line>span{transform:translateY(105%)}
// .sws[data-ready] .sws-row:not([data-in]) .sws-fade{opacity:0;transform:translateY(10px)}
// @media (hover:hover){
// .sws[data-hover] .sws-row:hover .sws-zoom{scale:1.045}
// }
// .sws[data-hover] .sws-row:focus-within .sws-zoom{scale:1.045}
// @container (max-width:${NARROW - 1}px){
// .sws-row{grid-template-columns:minmax(0,1fr)}
// .sws-copy{display:contents}
// .sws-top{margin-bottom:14px}
// .sws-media{margin-top:20px}
// .sws-foot{order:1;margin-top:0;padding-top:18px}
// }
// @media (prefers-reduced-motion:reduce){
// .sws .sws-frame,.sws .sws-img{transform:none!important}
// .sws .sws-line>span,.sws .sws-fade{transform:none!important;opacity:1!important;transition:none!important}
// .sws .sws-zoom{transition:none}
// }
// `;

// export function WorkScroll({
//   kits = KITS,
//   heading = 'Media / kits',
//   kicker = 'Download center',
//   showIndex = true,
//   textWidth = 32,
//   minScale = 0.4,
//   fillAt = 30,
//   shrinkOnExit = true,
//   aspect = 1.6,
//   smoothness = 0.5,
//   zoom = 0.25,
//   intro = true,
//   hoverZoom = true,
//   onSubmit,
//   className,
//   style,
// }) {
//   const rootRef = useRef(null);
//   const headingId = useId();
//   const reduce = usePrefersReducedMotion();
//   const count = kits.length;

//   const lo = Math.min(1, Math.max(0.1, Number(minScale) || 0));
//   const zoomAmount = Math.min(0.8, Math.max(0, Number(zoom) || 0));
//   const fill = Math.min(0.9, Math.max(0, (Number(fillAt) || 0) / 100));
//   const soft = Math.min(1, Math.max(0, Number(smoothness) || 0));

//   // Pictures follow the scroll: each row's target size comes from where it sits on screen, and the
//   // drawn size eases toward it. Work happens only on scroll or resize while the section is visible.
//   useEffect(() => {
//     const root = rootRef.current;
//     if (!root) return;
//     const rows = Array.from(root.querySelectorAll('.sws-row'));
//     const frames = rows.map((r) => r.querySelector('.sws-frame'));
//     const pics = rows.map((r) => r.querySelector('.sws-img'));
//     const draw = (i, s, min) => {
//       const frame = frames[i];
//       if (frame) frame.style.transform = `scale(${s.toFixed(4)})`;
//       const pic = pics[i];
//       if (pic)
//         pic.style.transform = `scale(${(1 + zoomAmount * (min < 1 ? clamp01((1 - s) / (1 - min)) : 0)).toFixed(4)})`;
//     };
//     if (reduce) {
//       rows.forEach((_, i) => draw(i, 1, 1));
//       return;
//     }

//     const scroller = scrollParent(root);
//     const eventTarget = scroller ?? window;
//     const current = rows.map(() => lo);
//     const rate = 34 - soft * 28;
//     let visible = true;
//     let raf = 0;
//     let last = 0;

//     const minNow = () => (root.clientWidth < NARROW ? Math.max(lo, 0.62) : lo);
//     const targets = () => {
//       const view = scroller
//         ? scroller.getBoundingClientRect()
//         : { top: 0, height: window.innerHeight };
//       const h = view.height || 1;
//       const min = minNow();
//       return rows.map((row) => {
//         const box = row.getBoundingClientRect();
//         const top = box.top - view.top;
//         const tall = box.height || 1;
//         // Full once the row's top reaches the fill line, or once the whole row is on screen if it's tall
//         const fullAt = Math.max(0, Math.min(h * fill, h - tall));
//         const grow = smooth(clamp01((h - top) / Math.max(1, h - fullAt)));
//         const leave = shrinkOnExit ? smooth(clamp01((-tall * 0.08 - top) / (tall * 0.85))) : 0;
//         return min + (1 - min) * grow * (1 - leave);
//       });
//     };

//     const tick = (now) => {
//       raf = 0;
//       const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
//       last = now;
//       const goal = targets();
//       const min = minNow();
//       const k = 1 - Math.exp(-dt * rate);
//       let moving = false;
//       goal.forEach((g, i) => {
//         const next = current[i] + (g - current[i]) * k;
//         current[i] = Math.abs(g - next) < 0.0006 ? g : next;
//         if (current[i] !== g) moving = true;
//         draw(i, current[i], min);
//       });
//       if (moving && visible) raf = requestAnimationFrame(tick);
//       else last = 0;
//     };
//     const kick = () => {
//       if (!raf && visible) raf = requestAnimationFrame(tick);
//     };

//     rows.forEach((_, i) => draw(i, current[i], minNow()));
//     kick();
//     eventTarget.addEventListener('scroll', kick, { passive: true });
//     window.addEventListener('resize', kick);
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         visible = entry.isIntersecting;
//         if (visible) kick();
//       },
//       { root: scroller, rootMargin: '15% 0px' },
//     );
//     io.observe(root);
//     const ro = new ResizeObserver(kick);
//     ro.observe(root);
//     return () => {
//       cancelAnimationFrame(raf);
//       eventTarget.removeEventListener('scroll', kick);
//       window.removeEventListener('resize', kick);
//       io.disconnect();
//       ro.disconnect();
//     };
//   }, [reduce, count, lo, fill, soft, zoomAmount, shrinkOnExit]);

//   // Titles slide up the first time each row comes into view
//   useEffect(() => {
//     const root = rootRef.current;
//     if (!root || !intro || reduce) return;
//     const rows = Array.from(root.querySelectorAll('.sws-row'));
//     root.setAttribute('data-ready', '');
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (!entry.isIntersecting) return;
//           entry.target.setAttribute('data-in', '');
//           io.unobserve(entry.target);
//         });
//       },
//       { root: scrollParent(root), threshold: 0.12 },
//     );
//     rows.forEach((row) => {
//       if (!row.hasAttribute('data-in')) io.observe(row);
//     });
//     return () => {
//       io.disconnect();
//       root.removeAttribute('data-ready');
//     };
//   }, [intro, reduce, count]);

//   // Keyboard users land on rows before they've scrolled into view; show them straight away
//   const reveal = (e) => e.currentTarget.setAttribute('data-in', '');

//   const headingLines = titleLines(heading);
//   const vars = {
//     '--sws-text': `${Math.min(50, Math.max(20, Number(textWidth) || 32))}%`,
//     '--sws-aspect': String(Math.max(0.4, Number(aspect) || 1.6)),
//   };

//   return (
//     <section
//       ref={rootRef}
//       className={['sws', className].filter(Boolean).join(' ')}
//       aria-labelledby={headingLines.length ? headingId : undefined}
//       data-hover={hoverZoom ? '' : undefined}
//       style={{ ...vars, ...style }}
//     >
//       <style>{CSS}</style>
//       <div className="sws-in">
//         {(headingLines.length > 0 || kicker) && (
//           <header className="sws-head">
//             {kicker && <p className="sws-kicker">{kicker}</p>}
//             {headingLines.length > 0 && (
//               <h2 className="sws-heading" id={headingId}>
//                 {headingLines.map((line, k) => (
//                   <Fragment key={k}>
//                     {k > 0 && ' '}
//                     <span className="sws-hl">
//                       {line}
//                       {showIndex && k === headingLines.length - 1 && count > 0 && (
//                         <span className="sws-count" aria-hidden>
//                           ({pad2(count)})
//                         </span>
//                       )}
//                     </span>
//                   </Fragment>
//                 ))}
//               </h2>
//             )}
//           </header>
//         )}

//         <ol className="sws-list">
//           {kits.map((kit, i) => {
//             const lines = titleLines(kit.title);
//             return (
//               <li key={kit.title} className="sws-row" onFocus={reveal}>
//                 <div className="sws-copy">
//                   {showIndex && (
//                     <div className="sws-top sws-fade">
//                       <span className="sws-index" aria-hidden>
//                         {pad2(i + 1)}
//                       </span>
//                     </div>
//                   )}
//                   <h3 className="sws-title">
//                     {lines.map((line, k) => (
//                       <Fragment key={k}>
//                         {k > 0 && ' '}
//                         <span className="sws-line">
//                           <span style={{ '--k': k }}>{line}</span>
//                         </span>
//                       </Fragment>
//                     ))}
//                   </h3>
//                   <div className="sws-foot sws-fade">
//                     <p className="sws-desc">{kit.description}</p>
//                     <DownloadGate
//                       downloadUrl={kit.downloadUrl}
//                       onSubmit={(values) => onSubmit?.({ ...values, kit: lines.join(' ') })}
//                     />
//                   </div>
//                 </div>

//                 <div className="sws-media">
//                   <div className="sws-frame" style={{ transform: `scale(${lo})` }}>
//                     <div className="sws-zoom">
//                       {/* eslint-disable-next-line @next/next/no-img-element -- remote image, no next/image config needed */}
//                       <img
//                         className="sws-img"
//                         src={kit.image}
//                         alt={`${lines.join(' ')} preview`}
//                         loading="lazy"
//                         decoding="async"
//                         draggable={false}
//                         style={{ transform: `scale(${1 + zoomAmount})` }}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </li>
//             );
//           })}
//         </ol>
//       </div>
//     </section>
//   );
// }
