import { useSyncExternalStore } from "react";

/** Macs and iPads, whose keyboards have an Option key. Browser only. */
export function isMac() {
  return /mac|iphone|ipad/i.test(navigator.platform);
}

const subscribe = () => () => {};

/** For text that names a key. The server assumes a Mac, like the design. */
export function useIsMac() {
  return useSyncExternalStore(subscribe, isMac, () => true);
}
