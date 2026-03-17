import { useState } from "react";
import { formaciones } from "../data/formaciones";
import players from "../data/players";
import "./campo.css";

function Campo({ formation }) {
  const [playersCampo, setPlayersCampo] = useState([]);
  console.log(playersCampo)

  const handleDrop = (e, index) => {
    const playerId = Number(e.dataTransfer.getData("playerId"));
    const playerFull = players.find(player => player.id === playerId);

    if (playerFull) {
      setPlayersCampo(prev => {
        const newPlayers = [...prev];
        newPlayers[index] = playerFull;
        return newPlayers
      });
    }
  };

  const handleDelete = (index) => {
    setPlayersCampo(prev => {
      const newPlayers = [...prev];
      newPlayers[index] = null;
      return newPlayers
    })
  }

  return (
    <div className="campo">
      <img src="/images/campo-futbol.jpg" alt="campo de fútbol" />
      {formaciones[formation].map((p, i) => (
        <div
          key={i}
          className="posicion"
          style={{ left: p.x, top: p.y }}
          onDrop={(e) => handleDrop(e, i)}
          onDragOver={(e) => e.preventDefault()}
        >
          {playersCampo[i]?.photo && (
            <div style={{position: "relative"}}>
              <img src={playersCampo[i]?.photo} style={{ borderRadius: 999, objectFit: "cover", height: 64, width: 64 }} />
              <button onClick={() => handleDelete(i)} style={{ position: "absolute", top: -4, right: -4, borderRadius: 99, border: "none", padding: "1px 6px" }}>
                x
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Campo;