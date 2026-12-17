// import slugify from 'slugify';
// import { BLOCK_MAP } from './blockRegistry';

// export const PAGE_TYPES = [
//   { value: 'expertise', label: 'Expertise' },
//   { value: 'methodology', label: 'Methodology' },
//   { value: 'vertical', label: 'Vertical' },
// ];

// // Keep in sync with routing.locales in features/i18n/routing
// export const LOCALES = [{ value: 'en', label: 'English' }];

// export const INITIAL_FORM = {
//   type: 'vertical',
//   locale: 'en',
//   title: '',
//   seoTitle: '',
//   seoDescription: '',
//   keywords: [],
//   published: true,
// };

// export const DEFAULT_BLOCK_KEYS = ['hero', 'stats', 'process', 'cta'];

// const uid = () => `s_${Math.random().toString(36).slice(2, 9)}`;
// const clone = (v) => JSON.parse(JSON.stringify(v));

// /** Editor-only block state: { uid, key, data, open, view, jsonText, jsonError } */
// export function createBlockState(key, open = true) {
//   return { uid: uid(), key, data: clone(BLOCK_MAP[key].sample), open, view: 'form', jsonText: '', jsonError: null };
// }

// export const defaultBlocks = () => DEFAULT_BLOCK_KEYS.map((k, i) => createBlockState(k, i === 0));

// export const cloneSample = (key) => clone(BLOCK_MAP[key].sample);

// const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

// /** Trim and drop empties, driven by the schema. Keys the schema doesn't know (added in the JSON tab) are kept. */
// export function cleanData(fields, data = {}) {
//   const known = new Set(fields.map((f) => f.name));
//   const out = {};
//   for (const [k, v] of Object.entries(data)) if (!known.has(k)) out[k] = v;

//   for (const f of fields) {
//     const v = data[f.name];
//     switch (f.type) {
//       case 'strings': {
//         const arr = (Array.isArray(v) ? v : []).map((s) => String(s ?? '').trim());
//         const kept = f.keepEmpty ? arr : arr.filter(Boolean);
//         if (kept.some(Boolean)) out[f.name] = kept;
//         break;
//       }
//       case 'toggle':
//         if (v === true) out[f.name] = true;
//         break;
//       case 'group': {
//         const c = cleanData(f.fields, isObj(v) ? v : {});
//         if (Object.keys(c).length) out[f.name] = c;
//         break;
//       }
//       case 'repeater': {
//         const arr = (Array.isArray(v) ? v : [])
//           .map((item) => cleanData(f.fields, isObj(item) ? item : {}))
//           .filter((o) => Object.keys(o).length);
//         if (arr.length) out[f.name] = arr;
//         break;
//       }
//       default: {
//         const s = typeof v === 'string' ? v.trim() : v;
//         if (s !== '' && s != null) out[f.name] = s;
//       }
//     }
//   }
//   return out;
// }

// function validateFields(fields, cleaned, where, out) {
//   for (const f of fields) {
//     const v = cleaned[f.name];
//     const missing = v == null || (Array.isArray(v) && !v.length);
//     if (f.required && missing) out.push(`${where}: ${f.label} is required.`);
//     if (f.type === 'group' && v) validateFields(f.fields, v, where, out);
//     if (f.type === 'repeater' && Array.isArray(v)) {
//       v.forEach((item, i) => validateFields(f.fields, item, `${where} › ${f.itemLabel ?? 'Item'} ${i + 1}`, out));
//     }
//   }
// }

// export function validate(form, blocks) {
//   const problems = [];
//   if (!form.title.trim()) problems.push('Add a page title.');
//   else if (!slugify(form.title.trim())) problems.push('The title needs at least one letter or number so a slug can be made.');
//   if (!blocks.length) problems.push('Add at least one section.');

//   blocks.forEach((b, i) => {
//     const def = BLOCK_MAP[b.key];
//     const where = `Section ${i + 1} (${def.label})`;
//     if (b.jsonError) {
//       problems.push(`${where}: the JSON is invalid (${b.jsonError}).`);
//       return;
//     }
//     validateFields(def.fields, cleanData(def.fields, b.data), where, problems);
//   });

//   return problems;
// }

// /** Form + blocks → the body accepted by POST /api/pages. */
// export function buildPayload(form, blocks) {
//   const seo = {};
//   if (form.seoTitle.trim()) seo.title = form.seoTitle.trim();
//   if (form.seoDescription.trim()) seo.description = form.seoDescription.trim();
//   if (form.keywords.length) seo.keywords = form.keywords;

//   return {
//     type: form.type,
//     locale: form.locale,
//     title: form.title.trim(),
//     seo,
//     blocks: blocks.map((b) => ({ key: b.key, data: cleanData(BLOCK_MAP[b.key].fields, b.data) })),
//     published: form.published,
//   };
// }
