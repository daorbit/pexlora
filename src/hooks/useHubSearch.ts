"use client";

import { useMemo, useState } from "react";
import { hubItems } from "@/config/tool-hub";
import { rankItems } from "@/lib/search/rank-items";
import { hubItemSearchable } from "@/lib/search/searchables";

export function useHubSearch() {
  const [query, setQuery] = useState("");
  const searching = query.trim().length > 0;
  const results = useMemo(() => (searching ? rankItems(hubItems, query, hubItemSearchable) : []), [query, searching]);

  return { query, setQuery, searching, results, clear: () => setQuery("") };
}
