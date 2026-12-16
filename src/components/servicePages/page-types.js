const MAP = {
  expertise: 'EXPERTISE',
  expertises: 'EXPERTISE',
  methodology: 'METHODOLOGY',
  methodologies: 'METHODOLOGY',
  vertical: 'VERTICAL',
  verticals: 'VERTICAL',
};

export function toPageType(value) {
  return MAP[String(value ?? '').toLowerCase()] ?? null;
}
