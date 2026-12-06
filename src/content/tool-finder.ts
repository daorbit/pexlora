export const favoritesCopy = {
  add: (name: string) => `Add ${name} to favourites`,
  remove: (name: string) => `Remove ${name} from favourites`,
  added: (name: string) => `${name} added to favourites. It now shows first on the homepage and in search.`,
  removed: (name: string) => `${name} removed from favourites.`,
  saveShort: "Add to Favourites",
  savedShort: "In Favourites",
  title: "Your favourites",
  hint: "Saved on this device. Tap the heart on any tool to add it.",
};

export const hubSearchCopy = {
  label: "Search tools",
  placeholder: "Search tools, e.g. merge PDF",
  results: (count: number) => `${count} ${count === 1 ? "tool" : "tools"} found`,
  noResults: (query: string) => `No tools match “${query}”.`,
  noResultsHint: "Try a file type like PDF or HEIC, or an action like compress, crop or merge.",
  clear: "Clear Search",
};

export const searchGroupCopy = {
  saved: "Your favourites",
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
