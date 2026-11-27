import { useEffect, useRef } from "react";
import { registerScene } from "./scrollEngine.js";

export function useScene(ref, { mode = "pass", onProgress } = {}) {
  const cbRef = useRef(onProgress);
  cbRef.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    return registerScene(el, { mode, cb: (p) => cbRef.current && cbRef.current(p) });
  }, [ref, mode]);
}
