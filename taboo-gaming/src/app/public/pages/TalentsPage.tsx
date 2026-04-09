import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";

type TalentCategory = "Creadores de Contenido" | "Influencers" | "Equipo";

type TalentProfile = {
  alias: string;
  category: TalentCategory;
  voice: string;
  platform: string;
  style: string;
  handle: string;
  avatar?: string;
};

type ContentHighlight = {
  title: string;
  platform: string;
  status: string;
  by: string;
};

const talentProfiles: TalentProfile[] = [
  {
    alias: "ArcaneFrame",
    category: "Creadores de Contenido",
    voice: "Contamos la semana competitiva sin maquillaje: lo bueno, lo sucio y lo que aprendemos.",
    platform: "YouTube",
    style: "Mini-documentales + inside scrims",
    handle: "@arcaneframe",
  },
  {
    alias: "RitualCut",
    category: "Creadores de Contenido",
    voice: "Clips con intención narrativa. No hacemos highlights vacíos.",
    platform: "TikTok",
    style: "Clips rápidos con identidad visual",
    handle: "@ritualcut",
  },
  {
    alias: "NoSafeMacro",
    category: "Influencers",
    voice: "Opinión directa sobre competición y cultura de club. Sin diplomacia forzada.",
    platform: "X",
    style: "Hilos + análisis corto",
    handle: "@nosafemacro",
  },
  {
    alias: "HexaPulse",
    category: "Influencers",
    voice: "Conectamos comunidad y club con lenguaje claro y cercano.",
    platform: "Instagram",
    style: "Reels + historias de comunidad",
    handle: "@hexapulse",
  },
  {
    alias: "SignalOps",
    category: "Equipo",
    voice: "Coordinamos contenido, dirección de arte y ritmo editorial del ecosistema Taboo.",
    platform: "Interno",
    style: "Dirección de contenido",
    handle: "@taboogaming",
  },
  {
    alias: "ForgeMotion",
    category: "Equipo",
    voice: "Diseñamos piezas visuales con energía competitiva y lenguaje de marca propio.",
    platform: "Interno",
    style: "Motion + postproducción",
    handle: "@taboogaming",
  },
];

const contentHighlights: ContentHighlight[] = [
  {
    title: "VOD Breakdowns // Semana 12",
    platform: "YouTube",
    status: "Programado",
    by: "ArcaneFrame",
  },
  {
    title: "Clips de scrim con overlay rúnico",
    platform: "TikTok",
    status: "En edición",
    by: "RitualCut",
  },
  {
    title: "Hilo postpartido: decisiones clave",
    platform: "X",
    status: "Publicado",
    by: "NoSafeMacro",
  },
  {
    title: "Reel backstage: rutina de entrenamiento",
    platform: "Instagram",
    status: "Publicado",
    by: "HexaPulse",
  },
];

export function TalentsPage() {
  const categories: TalentCategory[] = [
    "Creadores de Contenido",
    "Influencers",
    "Equipo",
  ];

  return (
    <>
      <PageHero
        eyebrow="Talentos"
        title="Media hub del ecosistema Taboo"
        description="Nuestra comunidad se construye con contenido vivo. Aquí viven los mini-portfolios de talento y la capa social del club."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-32 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.92)]"
      />

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(46,159,122,0.18),transparent_34%),radial-gradient(circle_at_82%_28%,rgba(122,63,255,0.2),transparent_36%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-5">
              <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl lg:text-5xl">
                Creadores, Influencers y Equipo
              </h2>
              <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
                No es una página de presentación. Es un centro de operaciones de
                marca. Cada perfil tiene voz propia, plataforma principal y un
                rol concreto en el relato competitivo de Taboo.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) sm:p-6">
              <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--purple-300) sm:text-sm">
                Sistema de categorías
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-md border border-white/10 bg-[rgba(4,6,10,0.78)] px-3 py-2 text-center font-['Rajdhani'] text-xs uppercase tracking-[0.12em] text-(--text-primary)"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-[rgba(8,11,17,0.76)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(122,63,255,0.2),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {talentProfiles.map((talent) => (
              <article
                key={talent.alias}
                className="group rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:border-(--green-400)/45 hover:shadow-[0_0_24px_rgba(46,159,122,0.16)] sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--green-300) sm:text-sm">
                      {talent.category}
                    </p>
                    <h3 className="mt-2 font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-3xl">
                      {talent.alias}
                    </h3>
                  </div>

                  <div className="flex size-12 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(46,159,122,0.26),rgba(122,63,255,0.3))]">
                    <span className="font-['Rajdhani'] text-xs uppercase tracking-[0.12em] text-(--text-primary)">
                      {talent.alias.slice(0, 2)}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-(--text-secondary)">
                  {talent.voice}
                </p>

                <div className="mt-4 space-y-2 text-xs text-(--text-muted) sm:text-sm">
                  <p>Plataforma principal: {talent.platform}</p>
                  <p>Estilo: {talent.style}</p>
                  <p>Handle: {talent.handle}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(46,159,122,0.16),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(13,18,24,0.95),rgba(17,22,29,0.92))] p-6 shadow-(--shadow-soft) sm:p-8">
            <div className="mb-6">
              <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--purple-300) sm:text-sm">
                Promoción social
              </p>
              <h3 className="mt-2 font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
                Último contenido destacado
              </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {contentHighlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-xl border border-white/10 bg-[rgba(4,6,10,0.72)] p-4"
                >
                  <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--green-300) sm:text-sm">
                    {highlight.platform} · {highlight.status}
                  </p>
                  <p className="mt-2 font-['Rajdhani'] text-lg uppercase tracking-[0.08em] text-(--text-primary)">
                    {highlight.title}
                  </p>
                  <p className="mt-2 text-sm text-(--text-secondary)">
                    Por: {highlight.by}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}

export default TalentsPage;
