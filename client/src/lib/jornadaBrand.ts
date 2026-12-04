import { SISTEMICAR_CATEGORY } from "./sistemicarCategory";

/** Dual Kernel — flujo de producción de Jornada (anti-freeze). */
export const JORNADA_V4_PATH = "/jornada-v4" as const;

/** Hub de Proyectos / Centros (Norte). */
export const PROYECTOS_HUB_PATH = "/proyectos" as const;

/** Centro de Comando (menú principal). */
export const MENU_PRINCIPAL_PATH = "/menu" as const;

/** True en `/jornada-v4` (query, slash). Usado para no montar el reloj clásico. */
export function isJornada4Path(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return path === JORNADA_V4_PATH || path.startsWith(`${JORNADA_V4_PATH}/`);
}

/** True en `/proyectos` (listado o `?id=`). */
export function isProyectosHubPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return path === PROYECTOS_HUB_PATH || path.startsWith(`${PROYECTOS_HUB_PATH}/`);
}

/** True en `/menu` (Centro de Comando). */
export function isMenuPrincipalPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return path === MENU_PRINCIPAL_PATH || path.startsWith(`${MENU_PRINCIPAL_PATH}/`);
}

/**
 * Casas / recintos de escritura y consola.
 * Una sola web: cada recinto es un chunk, no un sitio. El hilo es para el gesto
 * (escribir, elegir código), no para el reloj 1s de Jornada.
 * 10 componentes ≠ 10 webs — 10 chunks lazy + motores callados.
 */
const HOUSE_RECINTO_PREFIXES = [
  "/esperanza",
  "/deposito",
  "/deposito-v2",
  "/deposito-v3",
  "/espejo",
  "/umbral",
  "/alquimia",
  "/proyector",
] as const;

export function isHouseRecintoPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return HOUSE_RECINTO_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  );
}

/**
 * Rutas donde el App shell debe callar motores (Centinela / SegmentAttention / Cierre)
 * durante toda la visita — no solo en soft-start.
 */
/** Panel admin: sin FAB/Doctor/Centinela robando toques en Android. */
export function isAdminPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return path === "/admin-gilson" || path.startsWith("/admin-gilson/")
    || path === "/admin-semillas" || path.startsWith("/admin-semillas/");
}

/** Paquete de módulos futuros (un solo ítem en el menú). */
export function isEnCaminoPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return path === "/en-camino" || path.startsWith("/en-camino/");
}

export function isAppShellQuietPath(pathname: string | null | undefined): boolean {
  return (
    isProyectosHubPath(pathname) ||
    isMenuPrincipalPath(pathname) ||
    isCommercialEntryPath(pathname) ||
    isHouseRecintoPath(pathname) ||
    isAdminPath(pathname) ||
    isEnCaminoPath(pathname)
  );
}

/**
 * Landings / embudos públicos (anuncios, vendedor).
 * Sin chrome de app y sin motores que roben el primer toque en Android.
 */
export function isCommercialEntryPath(
  pathname: string | null | undefined,
): boolean {
  if (!pathname) return false;
  const path = pathname.split("?")[0] ?? pathname;
  return (
    path === "/" ||
    path === "/bienvenida" ||
    path.startsWith("/bienvenida/") ||
    path === "/jornada-base" ||
    path.startsWith("/jornada-base/") ||
    path === "/ventas-jornada" ||
    path.startsWith("/ventas-jornada/") ||
    path === "/vendedor" ||
    path.startsWith("/vendedor/") ||
    path === "/ventas-espejo"
  );
}

/** Pathname actual (SSR-safe). Para hot paths sin hooks (launch ms0). */
export function isJornada4WindowPath(): boolean {
  if (typeof window === "undefined") return false;
  return isJornada4Path(window.location.pathname);
}

export function isProyectosHubWindowPath(): boolean {
  if (typeof window === "undefined") return false;
  return isProyectosHubPath(window.location.pathname);
}

export function isMenuPrincipalWindowPath(): boolean {
  if (typeof window === "undefined") return false;
  return isMenuPrincipalPath(window.location.pathname);
}

export const JORNADA_MODULE = {
  title: "Jornada",
  titleUpper: "JORNADA",
  /** Leyenda secundaria del header — entrenador de ventanas temporales. */
  tagline: "MÓDULO LA JORNADA · Entrenador de Intención Panorámica",
  taglineShort: "Base · Ritmo · Norte",
  /** Línea comercial en checkout (Planificación Base, etc.). */
  productLine: "Planificación",
  category: SISTEMICAR_CATEGORY,
} as const;
