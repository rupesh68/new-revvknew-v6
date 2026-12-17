// export const UNIQUE_BLOCKS = true;

// export const BLOCKS = [
//   {
//     key: 'block_1',
//     label: 'Block 1',
//     description: 'Page headline and lead text.',
//     sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
//   },
//   {
//     key: 'block_2',
//     label: 'Block 2',
//     description: 'Page headline and lead text.',
//     sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
//   },
//   {
//     key: 'block_3',
//     label: 'Block 3',
//     description: 'Page headline and lead text.',
//     sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
//   },
// ];

// export const BLOCK_MAP = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));

// export function emptyFor(fields) {
//   const out = {};
//   for (const f of fields) {
//     if (f.type === 'strings' || f.type === 'repeater') out[f.name] = [];
//     else if (f.type === 'group') out[f.name] = emptyFor(f.fields);
//     else if (f.type === 'toggle') out[f.name] = false;
//     else out[f.name] = '';
//   }
//   return out;
// }
// Allow each section key only once per page. Set to false to allow repeats.
export const UNIQUE_BLOCKS = true;

/**
 * Every section a page can use.
 * key    → must match the key in components/servicePages/blocks/index.jsx
 * sample → the predefined JSON a new section starts with
 * To add a section, add one object here.
 */
export const BLOCKS = [
  {
    key: 'block_1',
    label: 'Block 1',
    description: 'Page headline and lead text.',
    sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
  },
  {
    key: 'block_2',
    label: 'Block 2',
    description: 'Page headline and lead text.',
    sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
  },
  {
    key: 'block_3',
    label: 'Block 3',
    description: 'Page headline and lead text.',
    sample: { heading: 'Build demand for every project', lead: 'Dummy lead text' },
  },
];

export const BLOCK_MAP = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));
