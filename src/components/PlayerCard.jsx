function PlayerCard({ player }) {

  const handleDragStart = (e) => {
    e.dataTransfer.setData("playerId", player.id);
  };

  return (
    <div
      className="player-card"
      draggable
      onDragStart={handleDragStart}
    >
      <img src={player.photo} style={{ width: 40, height: 40, objectFit: "cover" }} />
      <span>{player.name}</span>
    </div>
  );
}

export default PlayerCard;