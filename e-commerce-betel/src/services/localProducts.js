const KEY = "betel_local_products_v1";

function genId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
}

function normalizeList(list) {
  // garante que todo item tem id (inclusive os antigos que ficaram sem)
  let changed = false;

  // também garante que não existam IDs duplicados (isso causa warning de key no React)
  const used = new Set();
  const next = (Array.isArray(list) ? list : []).map((p) => {
    if (!p) return p;

    let id = p.id;

    // ids vazios / inexistentes
    if (id === undefined || id === null || id === "") {
      changed = true;
      id = genId();
    }

    // ids duplicados
    if (used.has(String(id))) {
      changed = true;
      id = genId();
    }

    used.add(String(id));
    return { ...p, id };
  });

  // se encontrou algum sem id, salva corrigido
  if (changed) {
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  return next;
}

export function getLocalProducts() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    return normalizeList(raw);
  } catch {
    return [];
  }
}

export function addLocalProduct(product) {
  const list = getLocalProducts();

  const withId = {
    ...product,
    id: product?.id ?? genId(),
  };

  list.unshift(withId);
  localStorage.setItem(KEY, JSON.stringify(list));
  return withId;
}

export function clearLocalProducts() {
  localStorage.removeItem(KEY);
}

export function updateLocalProduct(id, patch) {
  const list = getLocalProducts();
  const next = list.map((p) => (p.id === id ? { ...p, ...patch, id } : p));
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function deleteLocalProduct(id) {
  const list = getLocalProducts();
  const next = list.filter((p) => p.id !== id);
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
