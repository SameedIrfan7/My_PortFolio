import { useEffect, useState } from "react";

export default function useLightweightMode() {
  const [lightweight, setLightweight] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)").matches ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4)
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)");
    const update = () => setLightweight(query.matches || Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return lightweight;
}
