import { useColor } from "../context/ColorContext";

function ColorSelector() {
  const { selectedColor, setSelectedColor } = useColor();

  return (
    <section className="toolbar-card">
      <div className="toolbar-copy">
        <p className="eyebrow">Color por defecto</p>
        <h2>Selector de nuevas notas</h2>
        <p>
          El color que elijas aquí se aplicará a cada post-it nuevo que añadas
          al tablero.
        </p>
      </div>

      <label className="color-picker">
        <span>Elegir color</span>
        <input
          type="color"
          value={selectedColor}
          onChange={(event) => setSelectedColor(event.target.value)}
        />
      </label>
    </section>
  );
}

export default ColorSelector;
