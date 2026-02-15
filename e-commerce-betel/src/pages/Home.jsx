import React, { useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts.js";
import { useDebounce } from "../hooks/useDebounce.js";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import {
  getLocalProducts,
  updateLocalProduct,
  deleteLocalProduct,
} from "../services/localProducts.js";

import FiltersBar from "../components/FiltersBar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductModal from "../components/ProductModal.jsx";

const LS_KEY = "fakestore.filters.v1";

export default function Home() {
  const { data, categories, status, error } = useProducts();
  const [selected, setSelected] = useState(null);

  
  const [localTick, setLocalTick] = useState(0);

  const [filters, setFilters] = useLocalStorageState(LS_KEY, {
    search: "",
    searchId: "", //  NOVO: buscar por ID
    category: "all",
    sort: "none",
  });

  const debouncedSearch = useDebounce(filters.search, 350);
  const debouncedSearchId = useDebounce(filters.searchId, 200);

  //  Puxa produtos locais e junta com API
  const merged = useMemo(() => {
    const apiList = Array.isArray(data) ? data : [];
    const localList = getLocalProducts().map((p) => ({ ...p, __local: true })); // marca como local
    return [...localList, ...apiList]; // local primeiro
  }, [data, localTick]);

  //  categorias incluindo as locais
  const mergedCategories = useMemo(() => {
    const set = new Set([...(categories || [])]);
    for (const p of merged) {
      if (p?.category) set.add(p.category);
    }
    return Array.from(set);
  }, [categories, merged]);

  const filtered = useMemo(() => {
    let list = Array.isArray(merged) ? [...merged] : [];

    const qName = (debouncedSearch || "").trim().toLowerCase();
    if (qName) {
      list = list.filter((p) => (p.title || "").toLowerCase().includes(qName));
    }

    const qId = (debouncedSearchId || "").trim().toLowerCase();
    if (qId) {
      list = list.filter((p) => String(p.id).toLowerCase().includes(qId));
    }

    if (filters.category && filters.category !== "all") {
      list = list.filter((p) => p.category === filters.category);
    }

    if (filters.sort === "price-asc") {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (filters.sort === "price-desc") {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return list;
  }, [merged, debouncedSearch, debouncedSearchId, filters.category, filters.sort]);

  function update(partial) {
    setFilters((prev) => ({ ...prev, ...partial }));
  }

  function handleEdit(product) {
    if (!product.__local) {
      alert("Só pode editar os produtos cadastrados (locais). Os da API são apenas leitura.");
      return;
    }

 
    const newTitle = window.prompt("Novo nome do produto:", product.title ?? "");
    if (newTitle === null) return;

    const newPriceStr = window.prompt("Novo preço:", String(product.price ?? ""));
    if (newPriceStr === null) return;
    const newPrice = Number(newPriceStr);

    if (!Number.isFinite(newPrice)) {
      alert("Preço inválido. Digita um número (ex: 19.90).");
      return;
    }

   
    updateLocalProduct(product.id, { title: newTitle.trim(), price: newPrice });
    setLocalTick((t) => t + 1);

    
    if (selected?.id === product.id) {
      setSelected((prev) => ({ ...prev, title: newTitle.trim(), price: newPrice }));
    }
  }

  function handleDelete(product) {
    if (!product.__local) {
      alert("Só dá pra apagar os produtos cadastrados (locais). Os da API são só leitura.");
      return;
    }

    const ok = window.confirm(`Apagar "${product.title}"? (ID: ${product.id})`);
    if (!ok) return;

    deleteLocalProduct(product.id);
    setLocalTick((t) => t + 1);

    if (selected?.id === product.id) setSelected(null);
  }

  return (
    <div className="page">
      <div className="page__head">
        <h2 className="page__title">Produtos</h2>
        <p className="page__sub">Busca, filtro, ordenação e modal acessível.</p>
      </div>

      <FiltersBar
        search={filters.search}
        onSearch={(v) => update({ search: v })}
        searchId={filters.searchId}                
        onSearchId={(v) => update({ searchId: v })} 
        category={filters.category}
        onCategory={(v) => update({ category: v })}
        sort={filters.sort}
        onSort={(v) => update({ sort: v })}
        categories={mergedCategories}
      />

      {status === "loading" && (
        <div className="state" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          Carregando produtos…
        </div>
      )}

      {status === "error" && (
        <div className="state state--error" role="alert">
          <strong>Deu ruim:</strong> {error || "Erro ao carregar"}
          <p className="muted">Dica: verifica tua internet ou se a API caiu.</p>
        </div>
      )}

      {status === "success" && (
        <>
          <div className="results">
            <span className="muted">
              Mostrando <strong>{filtered.length}</strong> de <strong>{merged.length}</strong>
            </span>

            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => update({ search: "", searchId: "", category: "all", sort: "none" })}
              aria-label="Limpar filtros"
            >
              Limpar filtros
            </button>
          </div>

          <section className="grid" aria-label="Lista de produtos">
            {filtered.map((p) => (
              <ProductCard
                key={`${p.__local ? "local-" : ""}${p.id}`}
                product={p}
                onOpen={setSelected}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </section>

          {filtered.length === 0 && (
            <div className="state" role="status" aria-live="polite">
              Nada encontrado com esses filtros.
            </div>
          )}
        </>
      )}

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
