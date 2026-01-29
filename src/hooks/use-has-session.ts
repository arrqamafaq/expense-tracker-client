import { getAccessToken } from "@/lib/session";
import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  // fired when login or logout happens in another tab
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

// null on the server, where local storage is not available
const useHasSession = () =>
  useSyncExternalStore<boolean | null>(
    subscribe,
    () => getAccessToken() !== null,
    () => null,
  );

export default useHasSession;
