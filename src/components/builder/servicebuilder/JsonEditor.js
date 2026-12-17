// 'use client';

// import { controlClass } from './fields';

// export function JsonEditor({ text, error, onChange, onReset }) {
//   return (
//     <div className="grid gap-3">
//       <textarea
//         value={text}
//         onChange={(e) => onChange(e.target.value)}
//         spellCheck={false}
//         rows={Math.min(22, Math.max(8, text.split('\n').length + 1))}
//         aria-label="Section JSON"
//         aria-invalid={!!error}
//         className={`${controlClass} resize-y font-mono text-[0.8125rem] leading-relaxed ${error ? 'ring-2 ring-destructive/50' : ''}`}
//       />
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         {error ? (
//           <p role="alert" className="text-sm text-destructive">
//             {error}
//           </p>
//         ) : (
//           <p className="text-xs text-muted-foreground">Valid JSON. Changes here appear in the form.</p>
//         )}
//         <button type="button" onClick={onReset} className="rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
//           Reset to example
//         </button>
//       </div>
//     </div>
//   );
// }
