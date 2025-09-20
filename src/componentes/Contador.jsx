import { useState } from "react";
import "../App.css";

export default function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div className="card card-counter">
      <h2>Contador de Clics</h2>
      <p>
        Has hecho clic <span className="count">{count}</span> veces
      </p>
      <button onClick={() => setCount(count + 1)}>¡Haz clic!</button>
    </div>
  );
}
