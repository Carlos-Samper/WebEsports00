import { Container } from "./Container";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  className = "",
}: PageHeroProps) {
  return (
    <section className={["relative isolate overflow-hidden bg-obsidian border-b border-tech-grey", className].join(" ")}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-[linear-gradient(90deg,transparent,var(--color-toxic),var(--color-glitch),transparent)] opacity-40 mix-blend-screen"
        aria-hidden="true"
      />

      <Container>
        <div className="max-w-4xl py-20 sm:py-24 lg:py-32">
          {eyebrow && (
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-toxic sm:text-sm glitch-text-shadow">
              <span className="text-muted mr-2">{"//"}</span> {eyebrow}
            </p>
          )}

          <h1 className="font-heading text-4xl font-bold uppercase tracking-[0.08em] text-primary sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>

          {description && (
            <p className="mt-8 max-w-3xl text-sm leading-7 text-muted sm:text-base sm:leading-8 lg:text-lg font-sans border-l border-tech-grey pl-4">
              {description}
            </p>
          )}

          {children && (
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
