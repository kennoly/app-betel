import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../services/api.js";

export function useProducts() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;

    async function load() {
      setStatus("loading");
      setError(null);

      try {
        const products = await getProducts();
        if (!alive) return;
        setData(Array.isArray(products) ? products : []);
        setStatus("success");
      } catch (e) {
        if (!alive) return;
        setError(e instanceof Error ? e.message : "Erro desconhecido");
        setStatus("error");
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(data.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [data]);

  return { data, categories, status, error };
}
