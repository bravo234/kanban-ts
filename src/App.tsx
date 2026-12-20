import { useEffect, useMemo, useReducer, useState } from "react";
import type { ColumnaId, Etiqueta } from "./tipos";
import { COLUMNAS, cargarTarjetas, guardarTarjetas, tableroReducer } from "./tablero";
import NuevaTarjeta from "./components/NuevaTarjeta";
import ColumnaKanban from "./components/ColumnaKanban";

export default function App() {
  const [tarjetas, dispatch] = useReducer(tableroReducer, undefined, cargarTarjetas);
  const [filtro, setFiltro] = useState<Etiqueta | "todas">("todas");

  // Guardamos en el navegador cada vez que cambian las tarjetas
  useEffect(() => guardarTarjetas(tarjetas), [tarjetas]);

  const visibles = useMemo(
    () => (filtro === "todas" ? tarjetas : tarjetas.filter((t) => t.etiqueta === filtro)),
    [tarjetas, filtro]
  );

  const hechas = tarjetas.filter((t) => t.columna === "hecho").length;
  const progreso = tarjetas.length ? Math.round((hechas / tarjetas.length) * 100) : 0;

  const mover = (id: string, destino: ColumnaId) => dispatch({ tipo: "MOVER", id, destino });

  return (
    <div className="app">
      <header className="cabecera">
        <div>
          <h1>📋 Tablero Kanban</h1>
          <p>Arrastra las tarjetas entre columnas · React + TypeScript</p>
        </div>
        <div className="progreso" aria-label={`Progreso: ${progreso}%`}>
          <span>{progreso}% completado</span>
          <div className="progreso__barra">
            <div style={{ width: `${progreso}%` }} />
          </div>
        </div>
      </header>

      <NuevaTarjeta
        filtro={filtro}
        onFiltrar={setFiltro}
        onAgregar={(titulo, etiqueta) => dispatch({ tipo: "AGREGAR", titulo, etiqueta })}
      />

      <main className="tablero">
        {COLUMNAS.map((columna) => (
          <ColumnaKanban
            key={columna.id}
            columna={columna}
            tarjetas={visibles.filter((t) => t.columna === columna.id)}
            onMover={mover}
            onEliminar={(id) => dispatch({ tipo: "ELIMINAR", id })}
            onLimpiar={columna.id === "hecho" ? () => dispatch({ tipo: "LIMPIAR_HECHAS" }) : undefined}
          />
        ))}
      </main>

      <footer>
        Hecho por <a href="https://github.com/bravo234" target="_blank" rel="noopener">Gabriel V</a>
      </footer>
    </div>
  );
}
