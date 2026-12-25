import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { isZipCratePath } from "./zipcrate/paths";
import { ZipCrateApp } from "./zipcrate/ZipCrateApp";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Application root element was not found.");
}

const path = window.location.pathname;

createRoot(root).render(
  <StrictMode>
    {isZipCratePath(path) ? <ZipCrateApp path={path} /> : <App />}
  </StrictMode>,
);
