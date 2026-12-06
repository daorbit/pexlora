import { createLocalList } from "@/lib/storage/local-list";

const MAX_RECENT_TOOLS = 3;
const MAX_FAVORITE_TOOLS = 24;

export const recentToolsList = createLocalList("pexlora-recent-tools", MAX_RECENT_TOOLS);
export const favoriteToolsList = createLocalList("pexlora-favorite-tools", MAX_FAVORITE_TOOLS);
