import { useMemo, useState } from "react";
import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { PlayersGrid } from "../../../components/layout/PlayersGrid";
import type { PlayerProfile } from "../../../components/layout/PlayersGrid";
import { Section } from "../../../components/layout/Section";

type RosterMember = PlayerProfile & {
  team: "main" | "academy";
  bio: string;
  style: string;
  strengths: string[];
  contact: string;
};

const mainTeam: RosterMember[] = [
  {
    nickname: "Margakahn",
    role: "Top",
    team: "main",
    bio: "Nos da estabilidad cuando la partida se rompe. Juega al límite, pero nunca sin información.",
    style: "Frontline cerebral con lectura de ventanas de engage.",
    strengths: ["Control de side lane", "Shotcalls en mid game", "Teleport timings"],
    contact: "@margakahn",
  },
  {
    nickname: "Suga",
    role: "Jungla",
    team: "main",
    bio: "Motor del ritmo de partida. Cuando él acelera, todo el bloque acelera.",
    style: "Pathing agresivo + presión temprana en mapa.",
    strengths: ["Lectura de tempo", "Control de objetivos", "Setup de visión"],
    contact: "@suga",
  },
  {
    nickname: "Lady",
    role: "Mid",
    team: "main",
    bio: "Nuestro punto de claridad en fights caóticas. Si hay que ejecutar fino, responde.",
    style: "Midlane de control con picos de burst decisivos.",
    strengths: ["Wave management", "Peleas 5v5", "Decisión bajo presión"],
    contact: "@lady",
  },
  {
    nickname: "Hazard",
    role: "ADC",
    team: "main",
    bio: "Frío en late game y con nervio en early. Convierte ventaja mínima en amenaza real.",
    style: "Carry escalado con posicionamiento quirúrgico.",
    strengths: ["Kiting", "DPS constante", "Cierre de teamfights"],
    contact: "@hazard",
  },
  {
    nickname: "Huais",
    role: "Support",
    team: "main",
    bio: "Sostiene la estructura de comunicación. Si el mapa habla, normalmente empieza él.",
    style: "Support de iniciativa y control de visión avanzada.",
    strengths: ["Engage timing", "Macro calls", "Protección de backline"],
    contact: "@huais",
  },
];

const academyTeam: RosterMember[] = [
  {
    nickname: "Pato",
    role: "Top",
    team: "academy",
    bio: "Desarrollo sólido de fundamentos y mentalidad competitiva estable.",
    style: "Toplane de recursos limitados y buena lectura de matchup.",
    strengths: ["Laning disciplinado", "Adaptación draft", "Coordinación en objetivos"],
    contact: "@pato",
  },
  {
    nickname: "Arxan",
    role: "Jungla",
    team: "academy",
    bio: "Tiene iniciativa y ganas de liderar tempo. Perfil con techo alto.",
    style: "Jungla de presión temprana con enfoque en snowball controlado.",
    strengths: ["Primeros 10 minutos", "Tracking rival", "Skirmishes"],
    contact: "@arxan",
  },
  {
    nickname: "Slot abierto",
    role: "Mid",
    team: "academy",
    bio: "Buscamos un perfil con comunicación limpia y hambre de aprendizaje.",
    style: "A definir con pruebas y encaje de equipo.",
    strengths: ["Mecánica base", "Mentalidad de trabajo", "Compromiso semanal"],
    contact: "@taboogaming",
  },
  {
    nickname: "Fonkai",
    role: "ADC",
    team: "academy",
    bio: "Perfil en crecimiento con buena disciplina de entrenamiento.",
    style: "Carry orientado a consistencia de daño.",
    strengths: ["Farm bajo presión", "Posicionamiento", "Escalado"],
    contact: "@fonkai",
  },
  {
    nickname: "Kurutta",
    role: "Support",
    team: "academy",
    bio: "Muy vocal en comunicación y con buena disposición para feedback.",
    style: "Support proactivo en setup de mapa.",
    strengths: ["Shotcalls básicos", "Vision control", "Initiation"],
    contact: "@kurutta",
  },
];

function MemberDetail({ member }: { member: RosterMember }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(13,18,24,0.95),rgba(17,22,29,0.92))] p-6 shadow-(--shadow-soft) sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-['Rajdhani'] text-xs uppercase tracking-[0.16em] text-(--green-300) sm:text-sm">
            Perfil abierto
          </p>
          <h3 className="mt-2 font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
            {member.nickname}
          </h3>
          <p className="mt-1 font-['Rajdhani'] text-sm uppercase tracking-[0.14em] text-(--purple-300)">
            {member.role} · {member.team === "main" ? "Team Principal" : "Taboo Academy"}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
        {member.bio}
      </p>

      <p className="mt-4 font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--text-primary) sm:text-sm">
        Estilo: {member.style}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {member.strengths.map((strength) => (
          <span
            key={strength}
            className="rounded-sm border border-(--green-400)/45 bg-[rgba(46,159,122,0.08)] px-2.5 py-1 font-['Rajdhani'] text-xs uppercase tracking-[0.12em] text-(--green-300)"
          >
            {strength}
          </span>
        ))}
      </div>

      <p className="mt-5 text-xs text-(--text-muted) sm:text-sm">
        Contacto / red principal: {member.contact}
      </p>
    </article>
  );
}

export function RosterPage() {
  const [selectedMain, setSelectedMain] = useState(mainTeam[0].nickname);
  const [selectedAcademy, setSelectedAcademy] = useState(academyTeam[0].nickname);

  const selectedMainMember = useMemo(
    () => mainTeam.find((member) => member.nickname === selectedMain) ?? mainTeam[0],
    [selectedMain]
  );

  const selectedAcademyMember = useMemo(
    () => academyTeam.find((member) => member.nickname === selectedAcademy) ?? academyTeam[0],
    [selectedAcademy]
  );

  return (
    <>
      <PageHero
        eyebrow="Roster"
        title="Núcleo competitivo y forja de cantera"
        description="No somos una colección de nicks. Somos un bloque de trabajo. Pulsa en cada jugador y abre su perfil para ver cómo compite, qué aporta y qué estamos construyendo juntos."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      >
        <Button to="/tryouts-contacto" variant="secondary">
          Quiero entrar en tryouts
        </Button>
      </PageHero>

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(46,159,122,0.2),transparent_36%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative mb-8 max-w-3xl">
            <p className="mb-3 font-['Rajdhani'] text-xs font-semibold uppercase tracking-[0.16em] text-(--green-300) sm:text-sm">
              Team Principal
            </p>
            <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
              Taboo Gaming
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
              Aquí se ejecuta bajo presión real. Nosotros buscamos claridad en
              momentos sucios y confianza total cuando hay que decidir en segundos.
            </p>
          </div>

          <PlayersGrid
            players={mainTeam}
            team="main"
            selectedNickname={selectedMain}
            onSelectPlayer={setSelectedMain}
          />

          <div className="mt-6">
            <MemberDetail member={selectedMainMember} />
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden bg-[rgba(8,11,17,0.72)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_24%,rgba(122,63,255,0.24),transparent_38%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative mb-8 max-w-3xl">
            <p className="mb-3 font-['Rajdhani'] text-xs font-semibold uppercase tracking-[0.16em] text-(--purple-300) sm:text-sm">
              Cantera
            </p>
            <h2 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary) sm:text-4xl">
              Taboo Academy
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
              Es nuestra forja real: perfiles con hambre, disciplina y ganas de
              competir con identidad propia. Si hay trabajo, hay camino.
            </p>
          </div>

          <PlayersGrid
            players={academyTeam}
            team="academy"
            selectedNickname={selectedAcademy}
            onSelectPlayer={setSelectedAcademy}
          />

          <div className="mt-6">
            <MemberDetail member={selectedAcademyMember} />
          </div>
        </Container>
      </Section>
    </>
  );
}
