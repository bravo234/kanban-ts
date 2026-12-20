import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

// El "!" le dice a TypeScript: "confía en mí, este elemento sí existe"
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
