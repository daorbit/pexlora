const RECORD_ID = /^(?:\d+|[a-f\d]{24}|[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12})$/i;

export function normalizePath(pathname: string) {
  return pathname
    .split("/")
    .map((segment) => (RECORD_ID.test(segment) ? ":id" : segment))
    .join("/");
}
