"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getTowel, type Towel } from "@/data/products";

/**
 * Enquiry list — spec "Behaviour / Enquiry list".
 *
 * A list of towel ids shared across pages and kept in localStorage. Storage
 * is read and written inside try/catch: private windows and blocked storage
 * must never break the page, they just lose persistence.
 */

const STORAGE_KEY = "smt-enquiry-v1";

type EnquiryContextValue = {
  ids: string[];
  towels: Towel[];
  has: (id: string) => boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  /** False until localStorage has been read, so the bar does not flash. */
  hydrated: boolean;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

function readStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? /* Only towels that still exist and are switched on (`active`). */
        parsed.filter((v): v is string => typeof v === "string" && !!getTowel(v)?.active)
      : [];
  } catch {
    return [];
  }
}

function writeStorage(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* Storage unavailable; the list still works for this page view. */
  }
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setIds(readStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeStorage(ids);
  }, [ids, hydrated]);

  const toggle = useCallback((id: string) => {
    setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }, []);
  const remove = useCallback((id: string) => {
    setIds((cur) => cur.filter((x) => x !== id));
  }, []);
  const clear = useCallback(() => setIds([]), []);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      ids,
      towels: ids.map(getTowel).filter((t): t is Towel => !!t && t.active),
      has: (id) => ids.includes(id),
      toggle,
      remove,
      clear,
      hydrated,
    }),
    [ids, toggle, remove, clear, hydrated],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}
