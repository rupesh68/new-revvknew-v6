export default function SectionHeader({ id, eyebrow, title, description }) {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-medium tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">{description}</p>
      )}
    </header>
  );
}
