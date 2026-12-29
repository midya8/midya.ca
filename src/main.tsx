import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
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
const zipcrate = isZipCratePath(path);

if (zipcrate) {
  document.documentElement.classList.add("zipcrate-site");
}

const tree = (
  <StrictMode>
    {zipcrate ? <ZipCrateApp path={path} /> : <App />}
  </StrictMode>
);

if (zipcrate && root.hasChildNodes()) {
  hydrateRoot(root, tree);
} else {
  createRoot(root).render(tree);
}
