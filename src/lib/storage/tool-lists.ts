import { createLocalList } from "@/lib/storage/local-list";

const MAX_RECENT_TOOLS = 3;

export const recentToolsList = createLocalList("pexlora-recent-tools", MAX_RECENT_TOOLS);
