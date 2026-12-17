import { BlockRenderer } from './blocks';

export function ServicePageView({ page }) {
  const blocks = Array.isArray(page.blocks) ? page.blocks : [];

  return (
    <main>
      {blocks.map((block, i) => (
        <BlockRenderer key={`${block?.key}-${i}`} block={block} />
      ))}
    </main>
  );
}
