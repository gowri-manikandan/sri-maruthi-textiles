"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { isTowelType, type TowelType } from "@/data/products";

/**
 * Homepage collection filter — spec "Behaviour / Filters".
 *
 * The selected type lives in the URL as `?type=checked` so a filtered view
 * can be shared. It is deliberately NOT read with useSearchParams: in a
 * statically generated page that hook forces everything below the nearest
 * Suspense boundary to render only in the browser, which left all 33 towel
 * cards out of the HTML. Instead the server renders every card with the
 * filter at "all", and the URL is read here once the page has loaded.
 */

export type Filter = TowelType | "all";

type FilterContextValue = {
  filter: Filter;
  /** Change the filter, keep the URL in sync, optionally scroll to the list. */
  setFilter: (next: Filter, opts?: { scroll?: boolean }) => void;
};

const FilterContext = createContext<FilterContextValue | null>(null);

const SECTION_ID = "collection";

function readUrlFilter(): Filter {
  const raw = new URLSearchParams(window.location.search).get("type") ?? "";
  return isTowelType(raw) ? raw : "all";
}

function scrollToCollection() {
  /* Next frame, so the re-filtered list has been laid out first. The CSS
     scroll-behavior (smooth, or instant under reduced motion) and the
     section's scroll-margin-top both apply. */
  requestAnimationFrame(() => {
    document.getElementById(SECTION_ID)?.scrollIntoView({ block: "start" });
  });
}

export function CollectionFilterProvider({ children }: { children: React.ReactNode }) {
  const [filter, setFilterState] = useState<Filter>("all");

  /* Apply a shared link such as /?type=kora#collection after load, and keep
     following the URL on back/forward. */
  useEffect(() => {
    const fromUrl = readUrlFilter();
    if (fromUrl !== "all") {
      setFilterState(fromUrl);
      if (window.location.hash === `#${SECTION_ID}`) scrollToCollection();
    }
    const onPop = () => setFilterState(readUrlFilter());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setFilter = useCallback<FilterContextValue["setFilter"]>((next, opts) => {
    setFilterState(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("type");
    else url.searchParams.set("type", next);
    url.hash = SECTION_ID;
    window.history.replaceState(window.history.state, "", url);
    if (opts?.scroll) scrollToCollection();
  }, []);

  const value = useMemo(() => ({ filter, setFilter }), [filter, setFilter]);
  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useCollectionFilter(): FilterContextValue {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useCollectionFilter must be used inside <CollectionFilterProvider>");
  return ctx;
}
