import React, { useEffect, useMemo, useRef } from "react";
import { useFocusTrap } from "../hooks/useFocusTrap.js";

export default function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  const titleId = useMemo(() => `modal-title-${product?.id ?? "x"}`, [product?.id]);
  const descId = useMemo(() => `modal-desc-${product?.id ?? "x"}`, [product?.id]);

  useFocusTrap(Boolean(product), dialogRef, closeBtnRef);

  // ESC fecha
  useEffect(() => {
    if (!product) return;

    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  // bloquear scroll
  useEffect(() => {
    if (!product) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [product]);

  if (!product) return null;

  function onBackdrop(e) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className="modal__backdrop"
      role="presentation"
      onMouseDown={onBackdrop}
      aria-hidden="false"
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        ref={dialogRef}
      >
        <header className="modal__header">
          <h2 id={titleId} className="modal__title">
            {product.title}
          </h2>
          <button
            ref={closeBtnRef}
            className="btn btn--ghost"
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </header>

        <div className="modal__content">
          <div className="modal__grid">
            <div className="modal__imgWrap">
              <img className="modal__img" src={product.image} alt={product.title} />
            </div>

            <div className="modal__info">
              <p id={descId} className="modal__desc">
                {product.description}
              </p>

              <div className="modal__row">
                <span className="pill">{product.category}</span>
                <strong className="price">R$ {Number(product.price).toFixed(2)}</strong>
              </div>

              <p className="muted" style={{ margin: 0 }} aria-label={`ID do produto: ${product.id}`}>
                ID: <strong style={{ color: "inherit" }}>{String(product.id)}</strong>
                {product.__local ? <span className="pill" style={{ marginLeft: 10 }}>local</span> : null}
              </p>

              <div className="modal__actions">
                <button className="btn" type="button" onClick={onClose}>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          Modal aberto. Pressione ESC para fechar.
        </span>
      </div>
    </div>
  );
}
