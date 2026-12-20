# 📋 Tablero Kanban · React + TypeScript

Tablero de tareas estilo Trello, con **arrastrar y soltar** entre columnas, hecho con **React** y **TypeScript en modo estricto**.

🔗 **Demo en vivo:** https://bravo234.github.io/kanban-ts/

![Captura del tablero](img/captura.png)

## ✨ Funcionalidades

- 🖱️ **Drag & drop nativo** de HTML5, sin librerías.
- ⬅️➡️ Botones para mover tarjetas, que sirven en **celulares** y con **teclado**.
- 🏷️ **Etiquetas de colores** (frontend, backend, diseño, bug) y filtro por etiqueta.
- 📊 **Barra de progreso** con el porcentaje de tareas terminadas.
- 💾 Se guarda automáticamente en `localStorage`.
- 📱 Diseño responsive: en celulares las columnas se apilan.

## 🔷 Cómo usa TypeScript

| Técnica | Ejemplo en el código |
|---|---|
| **Union types** | `type ColumnaId = "por-hacer" \| "en-progreso" \| "hecho"` |
| **Interfaces** | `interface Tarjeta { id; titulo; etiqueta; columna }` |
| **Discriminated unions** | Acciones del reducer: `{ tipo: "MOVER"; id; destino }` |
| **`Record<K, V>`** | Colores obligatorios para cada etiqueta |
| **Props tipadas** | Cada componente declara sus `Props` |
| **Modo `strict`** | Activado en `tsconfig.json` |

El comando `npm run build` primero revisa los tipos (`tsc --noEmit`). Si hay un error de tipos, **no se publica**.

## 🛠️ Tecnologías

React 18 · TypeScript 5 · Vite · HTML5 Drag and Drop API · GitHub Actions · GitHub Pages

## 🚀 Cómo ejecutarlo

```bash
git clone https://github.com/bravo234/kanban-ts.git
cd kanban-ts
npm install
npm run dev         # abre http://localhost:5173/kanban-ts/
npm run typecheck   # revisa los tipos
```

## 📂 Estructura

```
src/
├── tipos.ts                  # todos los tipos de la app
├── tablero.ts                # reducer, columnas y localStorage
├── App.tsx                   # componente principal
└── components/
    ├── NuevaTarjeta.tsx      # formulario + filtros
    ├── ColumnaKanban.tsx     # columna (zona donde se suelta)
    └── TarjetaKanban.tsx     # tarjeta (se puede arrastrar)
```

## 📚 Qué aprendí

- Modelar los datos con tipos **antes** de escribir la interfaz.
- Usar la API nativa de Drag & Drop (`dataTransfer`, `onDragOver`, `onDrop`).
- Pensar en la accesibilidad: no todos pueden arrastrar con un mouse.

---
Hecho por [Gabriel V](https://github.com/bravo234)
