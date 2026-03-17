import PlayerCard from "./PlayerCard";
import players from "../data/players";

function PlayerList() {

  return (
    <div className="player-list">
      <h3>Jugadores</h3>

      {players.map(player => (
        <PlayerCard key={player.id} player={player} />
      ))}
    </div>
  );
}

export default PlayerList;