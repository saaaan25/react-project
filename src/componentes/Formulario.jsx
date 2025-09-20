import { useState } from "react";
import DOMPurify from "dompurify";
import "../App.css";

export default function Formulario() {
  const [name, setName] = useState("");
  const [safeOutput, setSafeOutput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación básica
    if (name.trim().length < 3) {
      alert("El nombre debe tener al menos 3 caracteres");
      return;
    }

    // Sanitización contra XSS
    const clean = DOMPurify.sanitize(name);
    setSafeOutput(clean);
  };

  return (
    <div className="card card-secure">
      <h2>Formulario Seguro</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ingresa tu nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
      {safeOutput && <p>Hola, <strong>{safeOutput}</strong> 👋</p>}
    </div>
  );
}
