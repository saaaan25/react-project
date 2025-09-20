import './App.css'
import Contador from './componentes/Contador';
import ListaTarea from './componentes/ListaTarea';
import Formulario from './componentes/Formulario';

export default function App() {
  return (
    <div style={{ padding: "20px", display: "grid", gap: "20px" }}>
      <Contador />
      <ListaTarea />
      <Formulario />
    </div>
  );
}
