import type { Accion, Columna, ColumnaId, Etiqueta, Tarjeta } from "./tipos";

export const COLUMNAS: Columna[] = [
  { id: "por-hacer", titulo: "Por hacer", emoji: "📝" },
  { id: "en-progreso", titulo: "En progreso", emoji: "⚙️" },
  { id: "hecho", titulo: "Hecho", emoji: "✅" },
];

// Record<K, V> = objeto que tiene TODAS las claves K con valores V.
// Si agregas una etiqueta nueva en tipos.ts y olvidas ponerla aquí, TypeScript da error.
export const COLORES_ETIQUETA: Record<Etiqueta, string> = {
  frontend: "#3b82f6",
  backend: "#10b981",
  diseño: "#a855f7",
  bug: "#ef4444",
};

export const ETIQUETAS = Object.keys(COLORES_ETIQUETA) as Etiqueta[];

// Tarjetas de ejemplo para que el tablero no empiece vacío
export const TARJETAS_EJEMPLO: Tarjeta[] = [
  { id: "1", titulo: "Diseñar la pantalla de inicio", etiqueta: "diseño", columna: "hecho", creadaEn: 1 },
  { id: "2", titulo: "Crear endpoint de login", etiqueta: "backend", columna: "en-progreso", creadaEn: 2 },
  { id: "3", titulo: "Arreglar menú en celulares", etiqueta: "bug", columna: "por-hacer", creadaEn: 3 },
  { id: "4", titulo: "Componente de tarjeta reutilizable", etiqueta: "frontend", columna: "por-hacer", creadaEn: 4 },
];

// Reducer tipado: TypeScript sabe qué datos trae cada tipo de acción
export function tableroReducer(tarjetas: Tarjeta[], accion: Accion): Tarjeta[] {
  switch (accion.tipo) {
    case "AGREGAR":
      return [
        ...tarjetas,
        {
          id: crypto.randomUUID(),
          titulo: accion.titulo,
          etiqueta: accion.etiqueta,
          columna: "por-hacer",
          creadaEn: Date.now(),
        },
      ];
    case "MOVER":
      return tarjetas.map((t) => (t.id === accion.id ? { ...t, columna: accion.destino } : t));
    case "ELIMINAR":
      return tarjetas.filter((t) => t.id !== accion.id);
    case "LIMPIAR_HECHAS":
      return tarjetas.filter((t) => t.columna !== "hecho");
  }
}

// Devuelve la columna anterior o siguiente (para los botones ← →)
export function columnaVecina(actual: ColumnaId, direccion: -1 | 1): ColumnaId | null {
  const indice = COLUMNAS.findIndex((c) => c.id === actual) + direccion;
  return COLUMNAS[indice]?.id ?? null;
}

const CLAVE = "kanban-tarjetas";

export function cargarTarjetas(): Tarjeta[] {
  try {
    const guardadas = localStorage.getItem(CLAVE);
    return guardadas ? (JSON.parse(guardadas) as Tarjeta[]) : TARJETAS_EJEMPLO;
  } catch {
    return TARJETAS_EJEMPLO;
  }
}

export function guardarTarjetas(tarjetas: Tarjeta[]): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(tarjetas));
  } catch {
    /* almacenamiento no disponible: seguimos sin guardar */
  }
}
