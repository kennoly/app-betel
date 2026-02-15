import React from "react";

export default function FiltersBar({
  search,
  onSearch,
  searchId,
  onSearchId,
  category,
  onCategory,
  sort, 
  onSort,
  categories,
}) {
  return (
    <section className="filters" aria-label="Filtros de produtos">
      <div className="filters__grid">
        {/* 🔎 BUSCAR POR NOME */}
        <label className="field">
          <span className="field__label">Buscar</span>
          <input
            className="input"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Digite o nome do produto…"
            aria-label="Buscar por nome do produto"
          />
          <span className="field__hint">Debounce ativo (melhor performance).</span>
        </label>

        {/*  BUSCAR POR ID (NOVO) */}
        <label className="field">
          <span className="field__label">Buscar por ID</span>
          <input
            className="input"
            value={searchId}
            onChange={(e) => onSearchId(e.target.value)}
            placeholder="Ex: 12 ou p_xxx..."
            aria-label="Buscar por ID do produto"
          />
          <span className="field__hint">Funciona para API e produtos cadastrados.</span>
        </label>

        {/*  CATEGORIA */}
        <label className="field">
          <span className="field__label">Categoria</span>
          <select
            className="input"
            value={category}
            onChange={(e) => onCategory(e.target.value)}
            aria-label="Filtrar por categoria"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "Todas" : c}
              </option>
            ))}
          </select>
        </label>

        {/*  ORDENAR */}
        <label className="field">
          <span className="field__label">Ordenar</span>
          <select
            className="input"
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Ordenar por preço"
          >
            <option value="none">Sem ordenação</option>
            <option value="price-asc">Preço: crescente</option>
            <option value="price-desc">Preço: decrescente</option>
          </select>
        </label>
      </div>
    </section>
  );
}
