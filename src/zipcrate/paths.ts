export function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function isZipCratePath(pathname: string): boolean {
  const path = normalizePath(pathname);
  return path === "/zipcrate" || path.startsWith("/zipcrate/");
}
