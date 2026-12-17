// 'use client';

// import { SegmentedControl } from './fields';
// import { BLOCKS, BLOCK_MAP, GROUPS, UNIQUE_BLOCKS } from './blockRegistry';
// import { JsonEditor } from './JsonEditor';
// import { SchemaFields } from './SchemaForm';
// import { cloneSample, createBlockState } from './serviceUtils';

// const iconBtn =
//   'grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30';

// const Icon = ({ d, className = 'size-4' }) => (
//   <svg
//     viewBox="0 0 24 24"
//     className={className}
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d={d} />
//   </svg>
// );

// export function BlockList({ blocks, onChange }) {
//   const used = new Set(blocks.map((b) => b.key));

//   const patch = (uid, p) => onChange(blocks.map((b) => (b.uid === uid ? { ...b, ...p } : b)));
//   const remove = (uid) => onChange(blocks.filter((b) => b.uid !== uid));
//   const add = (key) => onChange([...blocks, createBlockState(key)]);

//   const move = (i, dir) => {
//     const to = i + dir;
//     if (to < 0 || to >= blocks.length) return;
//     const next = [...blocks];
//     [next[i], next[to]] = [next[to], next[i]];
//     onChange(next);
//   };

//   const changeView = (b, view) => {
//     if (view === 'json')
//       patch(b.uid, { view, jsonText: JSON.stringify(b.data, null, 2), jsonError: null });
//     else if (!b.jsonError) patch(b.uid, { view });
//   };

//   const onJson = (b, text) => {
//     try {
//       const parsed = JSON.parse(text);
//       if (parsed && typeof parsed === 'object' && !Array.isArray(parsed))
//         patch(b.uid, { jsonText: text, data: parsed, jsonError: null });
//       else
//         patch(b.uid, {
//           jsonText: text,
//           jsonError: 'The section data must be a JSON object, like { "heading": "…" }.',
//         });
//     } catch (e) {
//       patch(b.uid, { jsonText: text, jsonError: e.message });
//     }
//   };

//   const resetSample = (b) => {
//     const data = cloneSample(b.key);
//     patch(b.uid, { data, jsonText: JSON.stringify(data, null, 2), jsonError: null });
//   };

//   return (
//     <div className="grid gap-4">

//       {blocks.length === 0 ? (
//         <p className="rounded-3xl bg-muted px-6 py-12 text-center text-sm text-muted-foreground">
//           No sections yet. Pick one below to start.
//         </p>
//       ) : null}
// <div className="rounded-3xl bg-accent/40 p-5 sm:p-6">
//         <div className="mb-4 flex items-baseline justify-between gap-3">
//           <p className="text-sm font-medium text-foreground">Add a section</p>
//           <p className="text-xs text-muted-foreground">
//             {used.size} of {BLOCKS.length} used
//           </p>
//         </div>

//         <div className="grid gap-5">
//           {GROUPS.map((g) => (
//             <div key={g.id}>
//               <p className="mb-2 text-xs text-muted-foreground">{g.label}</p>
//               <div className="flex flex-wrap gap-2">
//                 {BLOCKS.filter((b) => b.group === g.id).map((b) => {
//                   const taken = UNIQUE_BLOCKS && used.has(b.key);
//                   return (
//                     <button
//                       key={b.key}
//                       type="button"
//                       disabled={taken}
//                       onClick={() => add(b.key)}
//                       title={b.description}
//                       className="flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none disabled:pointer-events-none disabled:text-muted-foreground disabled:opacity-60"
//                     >
//                       {taken ? <Icon d="m5 12 5 5 9-10" className="size-3.5" /> : null}
//                       {b.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       {blocks.map((b, i) => {
//         const def = BLOCK_MAP[b.key];
//         return (
//           <div key={b.uid} className="rounded-3xl bg-muted p-2">
//             <div className="flex items-center justify-between gap-2 pr-2">
//               <button
//                 type="button"
//                 onClick={() => patch(b.uid, { open: !b.open })}
//                 aria-expanded={b.open}
//                 className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 text-left focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
//               >
//                 <Icon
//                   d="m6 9 6 6 6-6"
//                   className={`size-4 shrink-0 text-muted-foreground transition-transform ${b.open ? '' : '-rotate-90'}`}
//                 />
//                 <span className="text-sm text-muted-foreground">{i + 1}</span>
//                 <span className="truncate text-sm font-medium text-foreground">{def.label}</span>
//                 <code className="hidden rounded-full bg-background px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
//                   {b.key}
//                 </code>
//                 {b.jsonError ? (
//                   <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs text-destructive">
//                     Invalid JSON
//                   </span>
//                 ) : null}
//               </button>

//               <div className="flex shrink-0">
//                 <button
//                   type="button"
//                   onClick={() => move(i, -1)}
//                   disabled={i === 0}
//                   aria-label={`Move ${def.label} up`}
//                   className={iconBtn}
//                 >
//                   <Icon d="m18 15-6-6-6 6" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => move(i, 1)}
//                   disabled={i === blocks.length - 1}
//                   aria-label={`Move ${def.label} down`}
//                   className={iconBtn}
//                 >
//                   <Icon d="m6 9 6 6 6-6" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => remove(b.uid)}
//                   aria-label={`Delete ${def.label}`}
//                   className={`${iconBtn} hover:text-destructive`}
//                 >
//                   <Icon d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14" />
//                 </button>
//               </div>
//             </div>

//             {b.open ? (
//               <div className="grid gap-5 px-4 pt-2 pb-4 sm:px-5">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <p className="text-sm text-muted-foreground">{def.description}</p>
//                   <div className="w-48">
//                     <SegmentedControl
//                       label={`${def.label} editing mode`}
//                       value={b.view}
//                       onChange={(v) => changeView(b, v)}
//                       options={[
//                         { value: 'form', label: 'Form' },
//                         { value: 'json', label: 'JSON' },
//                       ]}
//                     />
//                   </div>
//                 </div>

//                 {b.view === 'json' ? (
//                   <JsonEditor
//                     text={b.jsonText}
//                     error={b.jsonError}
//                     onChange={(t) => onJson(b, t)}
//                     onReset={() => resetSample(b)}
//                   />
//                 ) : (
//                   <SchemaFields
//                     fields={def.fields}
//                     value={b.data}
//                     onChange={(data) => patch(b.uid, { data })}
//                   />
//                 )}
//                 {b.jsonError && b.view === 'json' ? (
//                   <p className="text-xs text-muted-foreground">
//                     Fix the JSON to switch back to the form.
//                   </p>
//                 ) : null}
//               </div>
//             ) : null}
//           </div>
//         );
//       })}

//     </div>
//   );
// }
