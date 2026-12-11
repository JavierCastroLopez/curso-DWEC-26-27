import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const root = document.querySelector<HTMLDivElement>("#root");

if (!root) throw Error('No se encuentra el <div id="root">');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
