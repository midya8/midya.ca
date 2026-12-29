import { renderToString } from "react-dom/server";
import { zipcratePages } from "../data/zipcrate";
import { ZipCrateApp } from "./ZipCrateApp";

export { zipcratePages };

export function renderZipCrate(path: string): string {
  return renderToString(<ZipCrateApp path={path} />);
}
