import { PlayerCard } from "./PlayerCard";

export type PlayerProfile = {
  nickname: string;
  role: string;
  image?: string;
};

type PlayersGridProps = {
  players: PlayerProfile[];
  team: "main" | "academy";
  selectedNickname?: string;
  onSelectPlayer?: (nickname: string) => void;
};

export function PlayersGrid({
  players,
  team,
  selectedNickname,
  onSelectPlayer,
}: PlayersGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
      {players.map((player) => (
        <PlayerCard
          key={player.nickname}
          nickname={player.nickname}
          role={player.role}
          image={player.image}
          team={team}
          selected={selectedNickname === player.nickname}
          onClick={onSelectPlayer ? () => onSelectPlayer(player.nickname) : undefined}
        />
      ))}
    </div>
  );
}
