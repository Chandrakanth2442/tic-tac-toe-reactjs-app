import { useState } from "react";

export default function Player({ name, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [pName, setPName] = useState(name);

  function handleClick() {
    setIsEditing((editing) => !editing);
    if (isEditing) onChangeName(symbol, playerName);
  }

  function handleSave(event) {
    setPName(event.target.value);
  }

  let btnCaption = "Edit";
  let playerName = <span className="player-name">{pName}</span>;
  if (isEditing) {
    playerName = (
      <div>
        <input type="text" required value={pName} onChange={handleSave} />
      </div>
    );
    btnCaption = "Save";
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {playerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      {/* {!isEditing} ?<button onClick={() => handleName()}>Edit</button>:
      <button>Save</button> */}
      <button onClick={handleClick}>{btnCaption}</button>
    </li>
  );
}
