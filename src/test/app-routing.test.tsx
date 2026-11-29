import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");
    const galleryMatches = router.matchRoutes("/gallery");
    const productDetailMatches = router.matchRoutes("/products/red-onion");
    const guideMatches = router.matchRoutes("/guides/indian-fresh-produce-export-process");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(galleryMatches.at(-1)?.routeId).toBe("/gallery");
    expect(productDetailMatches.at(-1)?.routeId).toBe("/products/$slug");
    expect(guideMatches.at(-1)?.routeId).toBe("/guides/$slug");
  });
});
