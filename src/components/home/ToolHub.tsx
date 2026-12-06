"use client";

import { hubCategories, hubItems, type HubCategory } from "@/config/tool-hub";
import { hubCopy } from "@/content/landing";
import { hubSearchCopy } from "@/content/tool-finder";
import { useHubSearch } from "@/hooks/useHubSearch";
import { useSearchParamState } from "@/hooks/useSearchParamState";
import { SearchInput } from "@/components/ui/SearchInput";
import { Segmented } from "@/components/ui/Segmented";
import { SelectSheet } from "@/components/ui/SelectSheet";
import { HubSearchResults } from "@/components/home/HubSearchResults";
import { HubTileList } from "@/components/home/HubTileList";
import { SavedToolsStrip } from "@/components/home/SavedToolsStrip";

type Filter = HubCategory | "all";

const filterOptions = hubCategories.map((category) => ({ value: category.id, label: category.label }));
const filterIds = hubCategories.map((category) => category.id);

export function ToolHub() {
  const [filter, setFilter] = useSearchParamState<Filter>("tools", filterIds, "all");
  const search = useHubSearch();
  const items = filter === "all" ? hubItems : hubItems.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-8">
      <SearchInput
        size="lg"
        value={search.query}
        onChange={search.setQuery}
        label={hubSearchCopy.label}
        placeholder={hubSearchCopy.placeholder}
        className="w-full max-w-2xl"
      />
      {search.searching ? (
        <HubSearchResults query={search.query} results={search.results} onClear={search.clear} />
      ) : (
        <>
          <SavedToolsStrip />
          <SelectSheet<Filter>
            label={hubCopy.filterShortLabel}
            value={filter}
            options={filterOptions}
            onChange={setFilter}
            closeLabel={hubCopy.filterClose}
            className="sm:hidden"
          />
          <Segmented<Filter>
            label={hubCopy.filterLabel}
            value={filter}
            options={filterOptions}
            onChange={setFilter}
            layout="chips"
            className="max-sm:hidden"
          />
          <HubTileList key={filter} items={items} />
        </>
      )}
    </div>
  );
}
