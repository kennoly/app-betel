import React from "react";

export default function ProductCard({ product, onOpen, onEdit, onDelete }) {
  const canManage = Boolean(product?.__local) && (onEdit || onDelete);

  return (
    <article className="card card--withActions">
      {canManage ? (
        <div className="card__actions" aria-label="Ações do produto">
          {onEdit ? (
            <button
              className="iconBtn"
              type="button"
              onClick={() => onEdit(product)}
              aria-label={`Editar ${product.title}`}
              title="Editar"
            >
              ✎
            </button>
          ) : null}

          {onDelete ? (
            <button
              className="iconBtn"
              type="button"
              onClick={() => onDelete(product)}
              aria-label={`Apagar ${product.title}`}
              title="Apagar"
            >
              🗑
            </button>
          ) : null}
        </div>
      ) : null}

      <button
        className="card__button"
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`Ver detalhes de ${product.title}`}
      >
        <div className="card__imageWrap">
          <img className="card__image" src={product.image} alt={product.title} loading="lazy" />
        </div>

        <div className="card__body">
          <h3 className="card__title" title={product.title}>
            {product.title}
          </h3>

          <div className="card__meta">
            <span className="pill" aria-label={`Categoria: ${product.category}`}>
              {product.category}
            </span>
            <span className="price" aria-label={`Preço: ${product.price} reais`}>
              R$ {Number(product.price).toFixed(2)}
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
