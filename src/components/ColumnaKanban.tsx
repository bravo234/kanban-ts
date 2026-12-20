import { useState, type DragEvent } from "react";
import type { Columna, ColumnaId, Tarjeta } from "../tipos";
import TarjetaKanban from "./TarjetaKanban";

interface Props {
  columna: Columna;
  tarjetas: Tarjeta[];
  onMover: (id: string, destino: ColumnaId) => void;
  onEliminar: (id: string) => void;
  onLimpiar?: () => void; // el "?" significa que esta prop es opcional
}

export default function ColumnaKanban({ columna, tarjetas, onMover, onEliminar, onLimpiar }: Props) {
  const [encima, setEncima] = useState(false);

  // ===== Drag & Drop nativo de HTML5 =====
  function alArrastrarEncima(e: DragEvent<HTMLElement>) {
    e.preventDefault(); // necesario para permitir "soltar" aquí
    setEncima(true);
  }

  function alSoltar(e: DragEvent<HTMLElement>) {
    e.preventDefault();
    setEncima(false);
    const id = e.dataTransfer.getData("text/plain"); // el id que guardó la tarjeta al empezar a arrastrar
    if (id) onMover(id, columna.id);
  }

  return (
    <section
      className={`columna ${encima ? "columna--encima" : ""}`}
      onDragOver={alArrastrarEncima}
      onDragLeave={() => setEncima(false)}
      onDrop={alSoltar}
      aria-label={columna.titulo}
    >
      <header className="columna__cabecera">
        <h2>{columna.emoji} {columna.titulo}</h2>
        <span className="contador">{tarjetas.length}</span>
      </header>

      <ul className="columna__lista">
        {tarjetas.map((t) => (
          <TarjetaKanban key={t.id} tarjeta={t} onMover={onMover} onEliminar={onEliminar} />
        ))}
        {tarjetas.length === 0 && <li className="columna__vacia">Suelta tarjetas aquí</li>}
      </ul>

      {onLimpiar && tarjetas.length > 0 && (
        <button className="limpiar" onClick={onLimpiar}>Limpiar terminadas</button>
      )}
    </section>
  );
}
