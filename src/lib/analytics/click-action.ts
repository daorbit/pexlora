import { routes } from "@/config/site";

const HOME_NAME = "home";
const BLOG_POST_NAME = "blog_post";

export function clickAction(dest: string) {
  if (dest.startsWith(`${routes.blog}/`)) return `click_${BLOG_POST_NAME}`;
  const name = dest.replace(/[^a-z\d]+/gi, "_").replace(/^_+|_+$/g, "").toLowerCase();
  return `click_${name || HOME_NAME}`;
}
