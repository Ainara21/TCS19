import { ColorProvider } from "./context/ColorContext";
import ColorSelector from "./components/ColorSelector";
import NoteBoard from "./components/NoteBoard";
import "./styles.css";

function App() {
  return (
    <ColorProvider>
      <main className="app">
        <section className="hero">
          <p className="eyebrow">Notas adhesivas</p>
          <h1>Post-its con contexto y custom hook</h1>
          <p className="hero-text">
            Una pequeña aplicación en React para crear notas de color, cambiar
            el tono por defecto desde contexto y gestionar el tablero con un
            hook reutilizable.
          </p>
        </section>

        <ColorSelector />
        <NoteBoard />
      </main>
    </ColorProvider>
  );
}

export default App;
