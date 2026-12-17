// 'use client';

// import { Field, SelectInput, TextArea, TextInput, Toggle } from './fields';
// import { emptyFor } from './blockRegistry';

// const iconBtn =
//   'grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30';

// const Icon = ({ d }) => (
//   <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d={d} />
//   </svg>
// );

// const addBtn =
//   'w-fit rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none';

// export function SchemaFields({ fields, value, onChange, className = '' }) {
//   const obj = value && typeof value === 'object' ? value : {};
//   return (
//     <div className={`grid gap-4 ${className}`}>
//       {fields.map((f) => (
//         <FieldControl key={f.name} field={f} value={obj[f.name]} onChange={(v) => onChange({ ...obj, [f.name]: v })} />
//       ))}
//     </div>
//   );
// }

// function FieldControl({ field, value, onChange }) {
//   const { type, label, hint, required, placeholder } = field;

//   switch (type) {
//     case 'text':
//     case 'url':
//       return (
//         <Field label={label} hint={hint} required={required}>
//           <TextInput type={type === 'url' ? 'url' : 'text'} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder ?? (type === 'url' ? 'https://…' : undefined)} />
//         </Field>
//       );

//     case 'textarea':
//       return (
//         <Field label={label} hint={hint} required={required}>
//           <TextArea rows={field.rows ?? 3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
//         </Field>
//       );

//     case 'select':
//       return (
//         <Field label={label} hint={hint} required={required}>
//           <SelectInput value={value ?? ''} onChange={(e) => onChange(e.target.value)} options={field.options} />
//         </Field>
//       );

//     case 'toggle':
//       return <Toggle label={label} description={hint} checked={!!value} onChange={onChange} />;

//     case 'strings':
//       return <StringList field={field} value={Array.isArray(value) ? value : []} onChange={onChange} />;

//     case 'group':
//       return (
//         <fieldset className="grid gap-3">
//           <legend className="mb-1 text-sm font-medium text-foreground">{label}</legend>
//           <SchemaFields fields={field.fields} value={value} onChange={onChange} />
//         </fieldset>
//       );

//     case 'repeater':
//       return <Repeater field={field} value={Array.isArray(value) ? value : []} onChange={onChange} />;

//     default:
//       return null;
//   }
// }

// function StringList({ field, value, onChange }) {
//   const noun = field.itemLabel ?? 'item';
//   const setAt = (i, v) => onChange(value.map((x, idx) => (idx === i ? v : x)));
//   const Control = field.multiline ? TextArea : TextInput;

//   return (
//     <Field label={field.label} hint={field.hint} required={field.required} as="div">
//       <div className="grid gap-2">
//         {value.map((item, i) => (
//           <div key={i} className="flex items-start gap-1">
//             <Control
//               {...(field.multiline ? { rows: 3 } : {})}
//               value={item}
//               onChange={(e) => setAt(i, e.target.value)}
//               aria-label={`${field.label} ${i + 1}`}
//             />
//             <button type="button" onClick={() => onChange(value.filter((_, idx) => idx !== i))} aria-label={`Remove ${noun} ${i + 1}`} className={`${iconBtn} mt-2`}>
//               <Icon d="M6 6l12 12M18 6 6 18" />
//             </button>
//           </div>
//         ))}
//         <button type="button" onClick={() => onChange([...value, ''])} className={addBtn}>
//           Add {noun}
//         </button>
//       </div>
//     </Field>
//   );
// }

// function Repeater({ field, value, onChange }) {
//   const noun = field.itemLabel ?? 'Item';
//   const setItem = (i, v) => onChange(value.map((x, idx) => (idx === i ? v : x)));
//   const move = (i, dir) => {
//     const to = i + dir;
//     if (to < 0 || to >= value.length) return;
//     const next = [...value];
//     [next[i], next[to]] = [next[to], next[i]];
//     onChange(next);
//   };

//   return (
//     <div className="grid gap-3">
//       <p className="text-sm font-medium text-foreground">
//         {field.label}
//         {field.required ? <span className="text-primary"> *</span> : null}
//       </p>

//       {value.map((item, i) => (
//         <div key={i} className="rounded-2xl bg-background p-4">
//           <div className="mb-3 flex items-center justify-between">
//             <p className="text-sm text-muted-foreground">
//               {noun} {i + 1}
//             </p>
//             <div className="flex">
//               <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${noun} ${i + 1} up`} className={iconBtn}>
//                 <Icon d="m18 15-6-6-6 6" />
//               </button>
//               <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} aria-label={`Move ${noun} ${i + 1} down`} className={iconBtn}>
//                 <Icon d="m6 9 6 6 6-6" />
//               </button>
//               <button type="button" onClick={() => onChange(value.filter((_, idx) => idx !== i))} aria-label={`Remove ${noun} ${i + 1}`} className={iconBtn}>
//                 <Icon d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14" />
//               </button>
//             </div>
//           </div>
//           {/* inputs sit on a white card here, so tint them to stay visible without borders */}
//           <SchemaFields
//             fields={field.fields}
//             value={item}
//             onChange={(v) => setItem(i, v)}
//             className="[&_input]:bg-muted [&_select]:bg-muted [&_textarea]:bg-muted"
//           />
//         </div>
//       ))}

//       <button type="button" onClick={() => onChange([...value, emptyFor(field.fields)])} className={addBtn}>
//         Add {noun.toLowerCase()}
//       </button>
//     </div>
//   );
// }
