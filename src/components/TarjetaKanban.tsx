import type { DragEvent } from "react";
import type { ColumnaId, Tarjeta } from "../tipos";
import { COLORES_ETIQUETA, columnaVecina } from "../tablero";

interface Props {
  tarjeta: Tarjeta;
  onMover: (id: string, destino: ColumnaId) => void;
  onEliminar: (id: string) => void;
}

export default function TarjetaKanban({ tarjeta, onMover, onEliminar }: Props) {
  const anterior = columnaVecina(tarjeta.columna, -1);
  const siguiente = columnaVecina(tarjeta.columna, 1);

  // Al empezar a arrastrar, guardamos el id de la tarjeta
  function alEmpezar(e: DragEvent<HTMLLIElement>) {
    e.dataTransfer.setData("text/plain", tarjeta.id);
    e.dataTransfer.effectAllowed = "move";
  }

  return (
    <li className="tarjeta" draggable onDragStart={alEmpezar}>
      <span className="etiqueta" style={{ background: COLORES_ETIQUETA[tarjeta.etiqueta] }}>
        {tarjeta.etiqueta}
      </span>
      <p>{tarjeta.titulo}</p>

      {/* Botones para mover sin arrastrar: útiles en celulares y con teclado */}
      <div className="tarjeta__acciones">
        <button disabled={!anterior} onClick={() => anterior && onMover(tarjeta.id, anterior)} aria-label="Mover a la columna anterior">←</button>
        <button disabled={!siguiente} onClick={() => siguiente && onMover(tarjeta.id, siguiente)} aria-label="Mover a la columna siguiente">→</button>
        <button className="eliminar" onClick={() => onEliminar(tarjeta.id)} aria-label={`Eliminar ${tarjeta.titulo}`}>🗑️</button>
      </div>
    </li>
  );
}
