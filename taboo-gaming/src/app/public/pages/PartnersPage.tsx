import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";

type Partner = {
  name: string;
  tier: "Patrocinador principal" | "Partner estratégico";
  note: string;
  impact: string;
};

const partners: Partner[] = [
  {
    name: "Circuito Tormenta de Riot Games",
    tier: "Patrocinador principal",
    note: "Nos conecta con el entorno competitivo oficial y con una escena exigente.",
    impact: "Validación de proyecto y proyección nacional.",
  },
  {
    name: "Hextech Series",
    tier: "Partner estratégico",
    note: "Aporta activación de comunidad y narrativa alrededor del club.",
    impact: "Más alcance y más identidad de marca.",
  },
];

export function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners"
        title="Alianzas que empujan el proyecto"
        description="No buscamos logos por decorar. Buscamos partners que entiendan cómo competimos, qué defendemos y hacia dónde queremos llegar."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      >
        <Button to="/tryouts-contacto" variant="secondary">
          Hablemos de partnership
        </Button>
      </PageHero>

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(46,159,122,0.16),transparent_35%),radial-gradient(circle_at_82%_32%,rgba(122,63,255,0.18),transparent_36%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative max-w-4xl space-y-6">
            <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl lg:text-5xl">
              Patrocinio con sentido competitivo
            </h2>
            <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8 lg:text-lg">
              Estamos construyendo un club sólido, no una campaña de temporada.
              Nuestra propuesta comercial mezcla rendimiento, comunidad y voz de
              marca. Si entramos juntos, avanzamos juntos.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-[rgba(8,11,17,0.76)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(122,63,255,0.2),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative space-y-5">
            {partners.map((partner) => (
              <article
                key={partner.name}
                className="group grid gap-6 rounded-2xl border border-white/10 bg-(--black-750) p-6 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-0.5 hover:border-(--green-400)/45 hover:shadow-[0_0_28px_rgba(46,159,122,0.15)] lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-8"
              >
                <div className="space-y-3">
                  <p className="font-['Rajdhani'] text-xs font-semibold uppercase tracking-[0.14em] text-(--green-300) sm:text-sm">
                    {partner.tier}
                  </p>
                  <h3 className="font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-3xl">
                    {partner.name}
                  </h3>
                  <p className="text-sm leading-7 text-(--text-secondary) sm:text-base">
                    {partner.note}
                  </p>
                  <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.12em] text-(--purple-300) sm:text-sm">
                    {partner.impact}
                  </p>
                </div>

                <div className="flex h-28 items-center justify-center rounded-xl border border-white/10 bg-[linear-gradient(135deg,rgba(26,32,41,0.96),rgba(7,11,18,0.92))] sm:h-32">
                  <span className="font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--text-muted) sm:text-sm">
                    Placeholder logo oficial
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export default PartnersPage;
