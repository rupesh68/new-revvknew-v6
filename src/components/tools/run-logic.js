import { evaluate } from 'mathjs';

export function runLogic(tool, values) {
  const scope = {};

  for (const f of tool.fields ?? []) {
    const raw = values[f.id];
    const n = Number(raw);
    scope[f.id] = f.type === 'input' || !Number.isNaN(n) ? n : raw;
  }

  const out = {};
  for (const step of tool.logic ?? []) {
    let v;
    if (step.type === 'lookup') {
      v = step.values[values[step.field]];
    } else if (step.type === 'tier') {
      const n = Number(scope[step.compare]);
      v = step.ranges.find((r) => n <= r.max)?.label;
    } else {
      v = evaluate(step.formula, scope);
    }

    if (typeof v === 'number' && !Number.isFinite(v)) {
      throw new Error('Please check your values (division by zero or invalid number).');
    }
    scope[step.id] = v;
    out[step.id] = v;
  }
  return out;
}

export function formatValue(value, { prefix = '', suffix = '' } = {}) {
  if (typeof value !== 'number') return String(value ?? '-');
  return `${prefix}${value.toLocaleString('en-IN', { maximumFractionDigits: 2 })}${suffix}`;
}
