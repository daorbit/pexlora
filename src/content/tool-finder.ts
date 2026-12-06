export const favoritesCopy = {
  add: (name: string) => `Save ${name} to your tools`,
  remove: (name: string) => `Remove ${name} from your tools`,
  added: (name: string) => `${name} saved. It now shows first on the homepage and in search.`,
  removed: (name: string) => `${name} removed from your tools.`,
  saveShort: "Save Tool",
  savedShort: "Saved",
  title: "Your tools",
  hint: "Saved on this device. Tap the star on any tool to add it.",
};

export const hubSearchCopy = {
  label: "Search tools",
  placeholder: "What do you want to do? Try “compress to 50 KB”",
  results: (count: number) => `${count} ${count === 1 ? "tool" : "tools"} found`,
  noResults: (query: string) => `No tools match “${query}”.`,
  noResultsHint: "Try a file type like PDF or HEIC, or an action like compress, crop or merge.",
  clear: "Clear Search",
};

export const searchGroupCopy = {
  saved: "Your tools",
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
