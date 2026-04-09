import { useState } from "react";
import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";

const fieldClass =
  "w-full rounded-md border border-white/10 bg-(--black-800) px-3 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors duration-200 focus:border-(--green-400) focus:outline-none";

export function TryoutsContactPage() {
  const [tryoutsSent, setTryoutsSent] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Tryouts / Contacto"
        title="Dos puertas. Un mismo objetivo."
        description="Si quieres competir con nosotros, usa tryouts. Si quieres colaborar o hablar con el club, usa contacto general. Así cada mensaje llega donde toca."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      />

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(46,159,122,0.14),transparent_35%),radial-gradient(circle_at_82%_35%,rgba(122,63,255,0.18),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative grid gap-6 lg:grid-cols-2 lg:gap-8">
            <article className="rounded-2xl border border-white/10 bg-(--black-750) p-6 shadow-(--shadow-soft) sm:p-8">
              <p className="mb-2 font-['Rajdhani'] text-xs font-semibold uppercase tracking-[0.16em] text-(--green-300) sm:text-sm">
                Formulario 1
              </p>
              <h2 className="font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-3xl">
                Postulación a Tryouts
              </h2>
              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                Cuéntanos cómo juegas, cómo te comunicas y cuándo puedes competir.
                Buscamos nivel, pero también cabeza y encaje humano.
              </p>

              <form
                className="mt-6 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setTryoutsSent(true);
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={fieldClass}
                    name="summoner"
                    placeholder="Invocador / Nick"
                    required
                  />
                  <select className={fieldClass} name="role" required defaultValue="">
                    <option value="" disabled>
                      Rol principal
                    </option>
                    <option>Top</option>
                    <option>Jungla</option>
                    <option>Mid</option>
                    <option>ADC</option>
                    <option>Support</option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={fieldClass}
                    name="rank"
                    placeholder="Rango / Elo actual"
                    required
                  />
                  <input
                    className={fieldClass}
                    name="experience"
                    placeholder="Experiencia competitiva"
                    required
                  />
                </div>

                <input
                  className={fieldClass}
                  name="availability"
                  placeholder="Disponibilidad semanal"
                  required
                />
                <textarea
                  className={fieldClass}
                  name="message"
                  placeholder="Resumen breve: cómo juegas, qué buscas y por qué Taboo."
                  rows={4}
                  required
                />

                <Button type="submit" className="w-full sm:w-auto">
                  Enviar tryout
                </Button>
              </form>

              {tryoutsSent && (
                <p className="mt-4 text-sm text-(--green-300)">
                  Recibido. Revisaremos tu perfil cuando abramos ventana de evaluación.
                </p>
              )}
            </article>

            <article className="rounded-2xl border border-white/10 bg-[rgba(12,17,24,0.92)] p-6 shadow-(--shadow-soft) sm:p-8">
              <p className="mb-2 font-['Rajdhani'] text-xs font-semibold uppercase tracking-[0.16em] text-(--purple-300) sm:text-sm">
                Formulario 2
              </p>
              <h2 className="font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-3xl">
                Contacto General
              </h2>
              <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
                Partners, colaboraciones, prensa o dudas de comunidad. Este canal
                es para hablar con nosotros sin ruido.
              </p>

              <form
                className="mt-6 space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setContactSent(true);
                }}
              >
                <input className={fieldClass} name="name" placeholder="Nombre" required />
                <input
                  className={fieldClass}
                  name="contact"
                  placeholder="Email o método de contacto"
                  required
                />
                <input className={fieldClass} name="subject" placeholder="Asunto" required />
                <textarea className={fieldClass} name="body" placeholder="Mensaje" rows={5} required />

                <Button type="submit" variant="secondary" className="w-full sm:w-auto">
                  Enviar contacto
                </Button>
              </form>

              {contactSent && (
                <p className="mt-4 text-sm text-(--green-300)">
                  Mensaje recibido. Te responderemos por el canal que nos dejaste.
                </p>
              )}
            </article>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default TryoutsContactPage;
