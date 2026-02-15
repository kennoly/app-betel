import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addLocalProduct } from "../services/localProducts.js";
import Field from "../components/Field.jsx";

const DEFAULT_IMAGE =
  "https://via.placeholder.com/300x300.png?text=Produto";

export default function CreateProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [touched, setTouched] = useState({});
  const [createdId, setCreatedId] = useState(null);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const errors = useMemo(() => {
    const next = {};
    const title = form.title.trim();
    const category = form.category.trim();
    const priceNum = Number(form.price);
    const image = form.image.trim();

    if (!title) next.title = "Nome é obrigatório.";

    if (!form.price.trim()) next.price = "Preço é obrigatório.";
    else if (!Number.isFinite(priceNum) || priceNum < 0) next.price = "Preço inválido (ex: 19.90).";

    if (!category) next.category = "Categoria é obrigatória.";

    if (image) {
      try {
        // valida URL (não bloqueia se estiver vazio)
        // eslint-disable-next-line no-new
        new URL(image);
      } catch {
        next.image = "URL inválida.";
      }
    }

    if (!form.description.trim()) next.description = "Descrição é obrigatória.";
    return next;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const imagePreview = useMemo(() => {
    const url = form.image.trim();
    if (!url) return DEFAULT_IMAGE;
    if (errors.image) return DEFAULT_IMAGE;
    return url;
  }, [form.image, errors.image]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setCreatedId(null);

    // marca tudo como touched pra mostrar erros
    setTouched({ title: true, price: true, category: true, description: true, image: true });

    if (!isValid) {
      setMsg("Corrige os campos em vermelho antes de salvar.");
      return;
    }

    const title = form.title.trim();
    const category = form.category.trim();
    const priceNum = Number(form.price);

    setSaving(true);

    try {
      //  addLocalProduct já garante ID automático no teu localProducts.js
      const created = addLocalProduct({
        __local: true,
        title,
        category,
        price: priceNum,
        description: form.description.trim(),
        image: form.image.trim() || DEFAULT_IMAGE,
      });

      setCreatedId(created?.id ?? null);
      setMsg(`Produto cadastrado com sucesso! ID: ${created?.id ?? "(sem id)"}`);

      // limpa formulário
      setForm({
        title: "",
        price: "",
        category: "",
        description: "",
        image: "",
      });

      // volta pra lista
      navigate("/");
    } catch (err) {
      setMsg(err?.message || "Erro ao cadastrar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="page">
      <div className="page__head">
        <h2 className="page__title">Cadastrar produto</h2>
      </div>

      <form className="form" onSubmit={handleSubmit} aria-label="Formulário de cadastro">
        <div className="form__grid">
          <Field
            label="Nome"
            name="title"
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, title: true }))}
            placeholder="Ex: Camisa Polo"
            error={touched.title ? errors.title : ""}
          />

          <Field
            label="Preço"
            name="price"
            value={form.price}
            onChange={(e) => setField("price", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, price: true }))}
            placeholder="Ex: 99.90"
            error={touched.price ? errors.price : ""}
          />

          <Field
            label="Categoria"
            name="category"
            value={form.category}
            onChange={(e) => setField("category", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, category: true }))}
            placeholder="Ex: eletrônicos"
            error={touched.category ? errors.category : ""}
          />

          <Field
            label="Imagem (URL)"
            name="image"
            value={form.image}
            onChange={(e) => setField("image", e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, image: true }))}
            placeholder="https://..."
            error={touched.image ? errors.image : ""}
          />

          <div className="imagePreview" aria-label="Prévia da imagem">
            <img
              className="imagePreview__img"
              src={imagePreview}
              alt="Prévia da imagem do produto"
              onError={(e) => {
                e.currentTarget.src = DEFAULT_IMAGE;
              }}
            />
          </div>

          <div style={{ gridColumn: "1 / -1" }}>
            <Field
              label="Descrição"
              name="description"
              as="textarea"
              rows={4}
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, description: true }))}
              placeholder="Detalhes do produto..."
              error={touched.description ? errors.description : ""}
            />
          </div>
        </div>

        {msg ? (
          <p className="muted" role="status" aria-live="polite" style={{ marginTop: 12 }}>
            {msg}
          </p>
        ) : null}

        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <button className="btn" type="submit" disabled={saving || !isValid}>
            {saving ? "Salvando..." : "Salvar produto"}
          </button>

          <button className="btn btn--ghost" type="button" onClick={() => navigate("/")}>
            Voltar
          </button>
        </div>
      </form>

      {createdId ? (
        <p className="muted" style={{ marginTop: 16 }}>
          Último ID gerado: <strong style={{ color: "inherit" }}>{String(createdId)}</strong>
        </p>
      ) : null}
    </div>
  );
}
