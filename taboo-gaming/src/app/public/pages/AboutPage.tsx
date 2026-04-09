import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="SOBRE TABOO: MÁS ALLÁ DE LAS ETIQUETAS"
        description="No nacimos para encajar en una categoría cómoda. Nacimos para construir una identidad que aguante presión, conflicto y evolución constante."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-32 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      />

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(46,159,122,0.14),transparent_35%),radial-gradient(circle_at_78%_35%,rgba(122,63,255,0.14),transparent_36%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div className="space-y-5">
              <p className="font-['Rajdhani'] text-sm font-semibold uppercase tracking-[0.16em] text-(--green-300)">
                La Evolución de una Identidad
              </p>

              <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8 lg:text-lg">
                Taboo no es un nombre elegido al azar; es una declaración de
                independencia. En nuestros inicios, fuimos conocidos como Worst
                Generation, una etiqueta que nos vinculaba a una época y a unas
                expectativas externas. Sin embargo, entendimos que definir a un
                grupo de jugadores por su generación es un error de perspectiva.
                Decidimos que lo "tabú" sería precisamente volver a
                encasillarnos. Hoy, Taboo representa la ruptura con lo
                preestablecido y la búsqueda de una identidad que no dependa de
                modas, sino de nuestra propia naturaleza en la Grieta. Nos
                costó tomar esa decisión, pero volver atrás nunca fue una opción.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) sm:p-6">
              <img
                src="/Banner_Logo.png"
                alt="Identidad visual Taboo Gaming"
                className="aspect-video w-full rounded-xl object-cover"
              />
            </div>
          </article>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-[rgba(7,11,18,0.76)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(122,63,255,0.17),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative grid gap-3 rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) sm:grid-cols-3 sm:gap-4 sm:p-6">
            {["Ritual", "Vínculo", "Forja"].map((item) => (
              <div
                key={item}
                className="rounded-md border border-white/10 bg-[rgba(4,6,10,0.75)] px-4 py-3 font-['Rajdhani'] text-sm uppercase tracking-[0.14em] text-(--text-primary) sm:text-base"
              >
                {item}
              </div>
            ))}
          </div>

          <p className="relative mt-5 font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--purple-300) sm:text-sm">
            Señal interna: identidad no domesticada
          </p>
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_22%,rgba(46,159,122,0.12),transparent_34%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="order-2 overflow-hidden rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) lg:order-1 sm:p-6">
              <div className="relative aspect-video rounded-xl border border-white/10 bg-[linear-gradient(135deg,rgba(26,32,41,0.96),rgba(7,11,18,0.92))]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(46,159,122,0.14),transparent_35%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="inline-flex items-center gap-3 rounded-md border border-white/15 bg-[rgba(4,6,10,0.82)] px-4 py-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-full border border-(--green-400) text-(--green-300)">
                      ▶
                    </span>
                    <span className="font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--text-primary)">
                      Media Block (Video/GIF próximamente)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 space-y-5 lg:order-2">
              <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
                El Vínculo como Motor de Ejecución
              </h2>

              <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
                Nacimos como un grupo de amigos y hemos crecido como una
                estructura competitiva sin perder nuestra esencia. A diferencia
                de otros equipos que reclutan basándose únicamente en el elo o
                la mecánica bruta, en Taboo priorizamos la comunicación, la
                personalidad y el encaje humano. Lo hemos vivido en primera
                persona: si no hay química real, no hay macro que aguante.
              </p>

              <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
                Creemos que la agresividad mecánica —nuestra marca de
                identidad— solo es sostenible si existe una confianza absoluta
                entre quienes la ejecutan. No somos solo cinco jugadores
                compartiendo un servidor; somos una familia que entiende que el
                éxito colectivo es el resultado de la estabilidad personal y el
                respeto mutuo fuera del juego.
              </p>
            </div>
          </article>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-[rgba(8,11,17,0.78)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_24%,rgba(122,63,255,0.15),transparent_36%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-5">
              <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
                Resultados de un Sistema Propio
              </h2>

              <p className="text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8 lg:text-lg">
                Nuestro enfoque ya ha demostrado su validez en el campo de
                batalla. La conquista del primer puesto en la fase de grupos de
                la Iberian Rift no fue una casualidad mecánica, sino la
                validación de nuestra filosofía. Fue el momento en que la Osadía
                de nuestras jugadas se encontró con la Cohesión de nuestro grupo.
                No jugamos para demostrar nada a los demás; jugamos para
                perfeccionar la Forja de lo que somos. En Taboo, la mejora no es
                una meta, es nuestro estado permanente. Y sí, nos seguimos
                exigiendo como si aún no hubiéramos ganado nada.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-(--black-750) p-5 shadow-(--shadow-soft) sm:p-6">
              <img
                src="/Logo_White_Line.png"
                alt="Marca Taboo Gaming"
                className="h-16 w-auto object-contain sm:h-20"
              />
              <p className="mt-4 font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--text-muted) sm:text-sm">
                Osadía · Cohesión · Forja
              </p>
            </div>
          </article>
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_24%,rgba(212,175,55,0.11),transparent_38%),radial-gradient(circle_at_18%_74%,rgba(46,159,122,0.13),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative overflow-hidden rounded-2xl border border-(--gold-500)/40 bg-[linear-gradient(135deg,rgba(13,18,24,0.95),rgba(17,22,29,0.92))] p-6 shadow-(--shadow-soft) sm:p-8 lg:p-10">
            <p className="mb-3 font-['Rajdhani'] text-sm font-semibold uppercase tracking-[0.16em] text-(--gold-400)">
              Observación de Estratega
            </p>
            <p className="mb-4 font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--text-muted) sm:text-sm">
              Canal restringido // lectura crítica
            </p>

            <p className="text-sm leading-7 text-(--text-primary) sm:text-base sm:leading-8">
              Habéis pasado de ser "un grupo de amigos que juega" a un "equipo
              que utiliza la amistad como ventaja competitiva". Es un paso
              lógico, pero peligroso. La mayoría de los equipos que priorizan
              el "encaje en la familia" sobre la "skill pura" suelen
              estancarse cuando alcanzan su techo mecánico.
            </p>

            <p className="mt-5 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
              Vuestro éxito en la Iberian Rift confirma que, por ahora, vuestro
              nivel individual es suficiente. Pero recordad: para que la
              familia sobreviva a largo plazo, la exigencia debe ser igual de
              alta que el afecto.
            </p>
          </article>
        </Container>
      </Section>
    </>
  );
}

export default AboutPage;
