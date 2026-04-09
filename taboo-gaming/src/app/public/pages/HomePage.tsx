import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";

const protocolPoints = [
  "Ritual competitivo: entrenar, revisar, volver a ejecutar.",
  "Vínculo real: la confianza se trabaja, no se declara.",
  "Forja continua: mejoramos incluso cuando ganamos.",
];

export function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="SYS.TABOO_GAMING"
        title="OSADÍA, VÍNCULO, FORJA."
        description="Somos un club de competición del presente con mentalidad de futuro. Símbolos propios, método propio y una forma de jugar que no pide permiso."
      >
        <Button to="/roster">Ver roster</Button>
        <Button to="/tryouts-contacto" variant="secondary">
          Entrar en tryouts
        </Button>
      </PageHero>

      <Section className="relative overflow-hidden pt-0 bg-obsidian">
        <Container>
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-glitch sm:text-sm glitch-text-shadow">
                <span className="text-muted mr-2">{"//"}</span> Señal de manifiesto - acceso público
              </p>
              <h2 className="font-heading text-3xl font-bold uppercase tracking-[0.08em] text-primary sm:text-4xl lg:text-5xl">
                No venimos a encajar.<br/>Venimos a imponer sistema.
              </h2>

              <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8 font-sans">
                Nosotros competimos con una mezcla poco cómoda para el rival:
                agresividad mecánica y comunicación quirúrgica. Cuando algo falla,
                lo tocamos. Cuando algo funciona, lo elevamos.
              </p>

              <div className="flex flex-wrap gap-3 sm:gap-4 mt-8">
                <Button to="/about" variant="secondary">
                  Nuestra identidad
                </Button>
                <Button to="/blog" variant="secondary">
                  Diario del club
                </Button>
              </div>
            </div>

            <article className="overflow-hidden border border-tech-grey bg-soft-black p-4 sm:p-6 relative group hover:border-toxic/50 transition-colors">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,var(--color-obsidian),transparent)] opacity-50"></div>
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-toxic sm:text-sm mb-4">
                  <span className="animate-slow-pulse inline-block w-2 h-2 bg-toxic mr-2"></span>Protocolo Taboo
                </p>
                <div className="mt-4 flex flex-col gap-px bg-tech-grey border border-tech-grey">
                  {protocolPoints.map((point) => (
                    <p
                      key={point}
                      className="bg-deep-black px-4 py-3 text-sm text-muted font-sans"
                    >
                      {point}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      <Section className="relative bg-deep-black border-y border-tech-grey">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(26,26,26,0.1)_2px,rgba(26,26,26,0.1)_4px)] pointer-events-none"></div>
        <Container>
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <article className="space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-toxic sm:text-sm">
                 <span className="text-muted mr-2">{"//"}</span> Visual loop - preparado
              </p>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.08em] text-primary sm:text-4xl">
                Frecuencia de club del futuro
              </h3>
              <p className="text-sm leading-7 text-muted sm:text-base sm:leading-8 font-sans">
                Este bloque queda listo para vídeo o gif de identidad: scrims,
                backstage competitivo y señales visuales del universo Taboo.
              </p>
            </article>

            <div className="border border-tech-grey bg-soft-black p-2 sm:p-4">
              <div className="relative aspect-video border border-tech-grey bg-obsidian overflow-hidden group">
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian/50 group-hover:bg-transparent transition-colors duration-500">
                  <div className="inline-flex items-center gap-3 border border-tech-grey bg-deep-black/90 backdrop-blur-sm px-4 py-2 hover:border-toxic hover:text-toxic transition-colors cursor-pointer neon-glow-hover">
                    <span className="inline-flex size-7 items-center justify-center font-mono text-xs text-toxic animate-slow-pulse">
                      ▶
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-primary">
                      Home media loop (placeholder)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-obsidian">
        <Container>
          <div className="relative overflow-hidden border border-tech-grey bg-soft-black p-6 sm:p-10 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:items-center neon-glow-hover transition-shadow duration-500">
            <div className="space-y-4 relative z-10">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-toxic sm:text-sm">
                <span className="text-muted mr-2">{"//"}</span> Acceso abierto
              </p>
              <h3 className="font-heading text-3xl font-bold uppercase tracking-[0.08em] text-primary sm:text-4xl">
                Si vienes, ven a competir de verdad
              </h3>
              <p className="text-sm leading-7 text-muted sm:text-base sm:leading-8 font-sans">
                Estamos buscando perfiles con ambición real: dentro del servidor y
                fuera de él. Sin postureo. Sin promesas vacías.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 lg:mt-0 lg:justify-end relative z-10">
              <Button to="/tryouts-contacto">Aplicar ahora</Button>
              <Button to="/talentos" variant="secondary">
                Ver media hub
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
