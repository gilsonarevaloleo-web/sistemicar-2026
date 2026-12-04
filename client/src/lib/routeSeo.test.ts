import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isRealSessionUser } from "./realSession";
import { canonicalUrl, resolveRouteSeo } from "./routeSeo";

describe("isRealSessionUser", () => {
  it("rechaza anónimo, usuario simulado y null", () => {
    assert.equal(isRealSessionUser(null), false);
    assert.equal(isRealSessionUser({ isAnonymous: true, email: null }), false);
    assert.equal(isRealSessionUser({ email: "arquitecto@sistemicar.com" }), false);
    assert.equal(isRealSessionUser({ isAnonymous: false, email: null }), false);
  });
  it("acepta cuenta con email no anónima", () => {
    assert.equal(isRealSessionUser({ isAnonymous: false, email: "a@b.com" }), true);
  });
});

describe("resolveRouteSeo", () => {
  it("/ y /jornada-base comparten canonical /", () => {
    for (const p of ["/", "/jornada-base", "/jornada-base?utm=x"]) {
      const s = resolveRouteSeo(p);
      assert.ok(s.indexable);
      assert.equal(canonicalUrl((s as { canonicalPath: string }).canonicalPath), "https://www.sistemicar.app/");
    }
  });
  it("legales tienen canonical propio", () => {
    const s = resolveRouteSeo("/terminos-condiciones/");
    assert.ok(s.indexable);
    assert.equal(canonicalUrl((s as { canonicalPath: string }).canonicalPath), "https://www.sistemicar.app/terminos-condiciones");
  });
  it("rutas privadas y de otros componentes son noindex", () => {
    for (const p of ["/menu", "/acceso", "/ventas-espejo", "/ventas-deposito", "/ventas-jornada", "/admin-gilson"]) {
      assert.equal(resolveRouteSeo(p).indexable, false);
    }
  });
});
