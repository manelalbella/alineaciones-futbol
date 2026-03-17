import { formaciones } from "../data/formaciones";
import "./FormationSelect.css";

const FormationSelect = ({ formation, setFormation }) => {
  return (
    <div className="formation-select__container">
      <label htmlFor="formacion">Selecciona la formación: </label>
      <select
        id="formacion"
        value={formation}
        onChange={(e) => setFormation(e.target.value)}
      >
        {Object.keys(formaciones).map(formation => (
          <option value={formation} key={formation}>{formation}</option>
        ))}
      </select>
    </div>
  )
}

export default FormationSelect