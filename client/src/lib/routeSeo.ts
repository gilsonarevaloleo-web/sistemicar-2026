export const SITE_ORIGIN = "https://www.sistemicar.app";

export type RouteSeo =
  | { indexable: true; canonicalPath: string; title?: string }
  | { indexable: false };

/**
 * Páginas públicas indexables con su URL canónica.
 * La landing de Jornada Base vive en "/" y /jornada-base apunta a ella.
 * Cualquier otra ruta (app, acceso, admin, componentes no estables) queda noindex.
 */
const INDEXABLE: Record<string, RouteSeo> = {
  "/": { indexable: true, canonicalPath: "/" },
  "/jornada-base": { indexable: true, canonicalPath: "/" },
  "/terminos-condiciones": {
    indexable: true,
    canonicalPath: "/terminos-condiciones",
    title: "Términos y condiciones | Sistemicar",
  },
  "/libro-reclamaciones": {
    indexable: true,
    canonicalPath: "/libro-reclamaciones",
    title: "Libro de reclamaciones | Sistemicar",
  },
};

export function resolveRouteSeo(pathname: string): RouteSeo {
  const path = pathname.split("?")[0].split("#")[0];
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return INDEXABLE[normalized] ?? { indexable: false };
}

export function canonicalUrl(canonicalPath: string): string {
  return canonicalPath === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${canonicalPath}`;
}
