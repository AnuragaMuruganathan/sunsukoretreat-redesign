import { useSyncExternalStore } from "react";

// Values that must come from the visitor's clock, not the build machine's.
// Server/prerender returns the fallback; the client re-renders with the real value after hydration.
const subscribe = () => () => {};

const localDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const useToday = () => useSyncExternalStore(subscribe, localDate, () => undefined);
export const useYear = () => useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
