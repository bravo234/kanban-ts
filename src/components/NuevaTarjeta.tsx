import { useState, type FormEvent } from "react";
import type { Etiqueta } from "../tipos";
import { COLORES_ETIQUETA, ETIQUETAS } from "../tablero";

// Las "props" también se tipan: si el padre olvida pasar una, TypeScript avisa
interface Props {
  filtro: Etiqueta | "todas";
  onFiltrar: (filtro: Etiqueta | "todas") => void;
  onAgregar: (titulo: string, etiqueta: Etiqueta) => void;
}

export default function NuevaTarjeta({ filtro, onFiltrar, onAgregar }: Props) {
  const [titulo, setTitulo] = useState("");
  const [etiqueta, setEtiqueta] = useState<Etiqueta>("frontend");

  function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const limpio = titulo.trim();
    if (!limpio) return;
    onAgregar(limpio, etiqueta);
    setTitulo("");
  }

  return (
    <section className="barra">
      <form className="nueva" onSubmit={manejarEnvio}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Nueva tarea…"
          aria-label="Título de la nueva tarea"
          maxLength={80}
        />
        <select
          value={etiqueta}
          onChange={(e) => setEtiqueta(e.target.value as Etiqueta)}
          aria-label="Etiqueta"
        >
          {ETIQUETAS.map((et) => (
            <option key={et} value={et}>{et}</option>
          ))}
        </select>
        <button type="submit">Agregar</button>
      </form>

      <div className="filtro" role="group" aria-label="Filtrar por etiqueta">
        <button className={filtro === "todas" ? "activo" : ""} onClick={() => onFiltrar("todas")}>
          todas
        </button>
        {ETIQUETAS.map((et) => (
          <button
            key={et}
            className={filtro === et ? "activo" : ""}
            onClick={() => onFiltrar(et)}
            style={{ "--color": COLORES_ETIQUETA[et] } as React.CSSProperties}
          >
            {et}
          </button>
        ))}
      </div>
    </section>
  );
}
