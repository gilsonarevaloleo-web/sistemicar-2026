import { useEffect } from "react";
import { useLocation } from "wouter";
import { canonicalUrl, resolveRouteSeo } from "@/lib/routeSeo";

const DEFAULT_TITLE = "Jornada Base | Mide tus tareas en vivo - Sistemicar";

function upsertHeadTag(selector: string, create: () => HTMLElement): HTMLElement {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
}

/** Canonical / robots por ruta (el index.html es el mismo para toda la SPA). */
export function RouteSeo() {
  const [location] = useLocation();

  useEffect(() => {
    const seo = resolveRouteSeo(location);
    const robots = upsertHeadTag('meta[name="robots"]', () => {
      const m = document.createElement("meta");
      m.setAttribute("name", "robots");
      return m;
    });

    if (seo.indexable) {
      const url = canonicalUrl(seo.canonicalPath);
      robots.setAttribute("content", "index,follow");
      const link = upsertHeadTag('link[rel="canonical"]', () => {
        const l = document.createElement("link");
        l.setAttribute("rel", "canonical");
        return l;
      });
      link.setAttribute("href", url);
      upsertHeadTag('meta[property="og:url"]', () => {
        const m = document.createElement("meta");
        m.setAttribute("property", "og:url");
        return m;
      }).setAttribute("content", url);
      document.title = seo.title ?? DEFAULT_TITLE;
    } else {
      robots.setAttribute("content", "noindex,nofollow");
      document.head.querySelector('link[rel="canonical"]')?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
  }, [location]);

  return null;
}
