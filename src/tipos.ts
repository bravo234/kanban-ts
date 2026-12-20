// =========================================================
// TIPOS: describen la "forma" de los datos de la app.
// Si intentas usar un dato con la forma incorrecta, TypeScript
// te avisa ANTES de ejecutar el código.
// =========================================================

// Un "union type": la columna solo puede ser uno de estos 3 textos
export type ColumnaId = "por-hacer" | "en-progreso" | "hecho";

export type Etiqueta = "frontend" | "backend" | "diseño" | "bug";

export interface Tarjeta {
  id: string;
  titulo: string;
  etiqueta: Etiqueta;
  columna: ColumnaId;
  creadaEn: number; // fecha en milisegundos
}

export interface Columna {
  id: ColumnaId;
  titulo: string;
  emoji: string;
}

// Acciones posibles sobre el tablero (las usa el reducer)
export type Accion =
  | { tipo: "AGREGAR"; titulo: string; etiqueta: Etiqueta }
  | { tipo: "MOVER"; id: string; destino: ColumnaId }
  | { tipo: "ELIMINAR"; id: string }
  | { tipo: "LIMPIAR_HECHAS" };
