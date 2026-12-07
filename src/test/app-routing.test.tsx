import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without rendering pages or invoking network-dependent loaders.
const requiredPaths = [
  "/",
  "/admin",
  "/portafolio",
  "/servicios",
  "/tarifas",
  "/marcas",
  "/opiniones",
  "/sobre-mi",
  "/contacto",
] as const;

describe("App routing", () => {
  it.each(requiredPaths)("matches the route %s instead of falling back to not found", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.some((match) => match.routeId === path)).toBe(true);
  });
});
