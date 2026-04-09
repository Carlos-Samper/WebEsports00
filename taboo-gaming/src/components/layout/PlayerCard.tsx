import { useState } from "react";

type PlayerCardProps = {
  nickname: string;
  role: string;
  image?: string;
  team: "main" | "academy";
  selected?: boolean;
  onClick?: () => void;
};

export function PlayerCard({
  nickname,
  role,
  image,
  team,
  selected = false,
  onClick,
}: PlayerCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(image) && !imageFailed;

  const teamGlow =
    team === "main"
      ? "bg-[radial-gradient(circle_at_bottom,rgba(46,159,122,0.18),transparent_40%)]"
      : "bg-[radial-gradient(circle_at_bottom,rgba(122,63,255,0.18),transparent_40%)]";

  const borderClass = selected
    ? "border-(--green-400)/60 shadow-[0_0_30px_rgba(46,159,122,0.22)]"
    : "border-white/10 hover:border-(--green-400)/40 hover:shadow-[0_0_30px_rgba(46,159,122,0.18)]";

  return (
    <article
      className={[
        "group relative overflow-hidden rounded-2xl bg-(--black-750) shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1.5",
        borderClass,
        onClick ? "cursor-pointer" : "",
      ].join(" ")}
      onClick={onClick}
    >
      <div className="relative aspect-4/5 overflow-hidden">
        {showImage ? (
          <img
            src={image}
            alt={`Jugador ${nickname}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-linear-to-b from-(--black-700) to-(--black-900) px-6">
            <img
              src="/LOGO_ICONO_DETALLE.png"
              alt="Taboo Gaming"
              className="w-24 opacity-70 sm:w-28"
            />
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-[rgba(2,3,4,0.95)] via-[rgba(2,3,4,0.25)] to-transparent" />

        <div className={["absolute inset-0 opacity-85 transition-opacity duration-300 group-hover:opacity-100", teamGlow].join(" ")} />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <h3 className="font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-white transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-3xl">
            {nickname}
          </h3>

          <p className="mt-1 font-['Rajdhani'] text-sm uppercase tracking-[0.14em] text-(--green-300)">
            {role}
          </p>

          {onClick && (
            <p className="mt-2 font-['Rajdhani'] text-[10px] uppercase tracking-[0.16em] text-(--purple-300) sm:text-xs">
              {selected ? "Detalle abierto" : "Abrir perfil"}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
