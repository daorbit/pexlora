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

  const chooseFilter = (value: Filter) => {
    search.clear();
    setFilter(value);
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:gap-8">
      <div className="flex w-full items-center gap-2 sm:gap-4 lg:justify-between">
        <SelectSheet<Filter>
          label={hubCopy.filterShortLabel}
          value={filter}
          options={filterOptions}
          onChange={chooseFilter}
          closeLabel={hubCopy.filterClose}
          className="h-11 w-auto max-w-[48%] shrink-0 gap-2 px-3 lg:hidden"
        />
        <Segmented<Filter>
          label={hubCopy.filterLabel}
          value={filter}
          options={filterOptions}
          onChange={chooseFilter}
          layout="chips"
          className="max-lg:hidden"
        />
        <SearchInput
          value={search.query}
          onChange={search.setQuery}
          label={hubSearchCopy.label}
          placeholder={hubSearchCopy.placeholder}
          className="h-11 min-w-0 flex-1 bg-surface lg:max-w-72 lg:flex-none lg:basis-72"
        />
      </div>
      {search.searching ? (
        <HubSearchResults query={search.query} results={search.results} onClear={search.clear} />
      ) : (
        <>
          {filter === "all" && <SavedToolsStrip />}
          <HubTileList key={filter} items={items} />
        </>
      )}
    </div>
  );
}
