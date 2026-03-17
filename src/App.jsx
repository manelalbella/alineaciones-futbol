import { useState } from "react";
import FormationSelect from "./components/FormationSelect";
import PlayerList from "./components/PlayerList";
import Campo from "./components/Campo";
import "./App.css";

function App() {
  const [formation, setFormation] = useState("4-4-2");

  return (
    <div>
      <FormationSelect
        formation={formation}
        setFormation={setFormation}
      />
      <div className="container">
        <PlayerList />
        <Campo formation={formation} />
      </div>
    </div>
  );
}

export default App;
