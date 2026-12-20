export const hubSearchCopy = {
  label: "Search tools",
  results: (count: number) => `${count} ${count === 1 ? "tool" : "tools"} found`,
  noResults: (query: string) => `No tools match “${query}”.`,
  noResultsHint: "Try a file type like PDF or HEIC, or an action like compress, crop or merge.",
  clear: "Clear Search",
};

export const searchGroupCopy = {
  recent: "Recently used",
  best: "Best matches",
};

export const siteTabCopy = {
  label: "Quick navigation",
  home: "Home",
  tools: "All tools",
  search: "Search tools",
  account: "Your account",
};
