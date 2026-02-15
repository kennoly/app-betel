const BASE_URL = "https://fakestoreapi.com";

async function request(path, options = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Erro HTTP ${res.status}. ${text}`.trim());
    }

    const contentType = res.headers.get("content-type") || "";
    if (contentType.includes("application/json")) return await res.json();
    return await res.text();
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getProducts() {
  return request("/products");
}

export async function createProduct(payload) {
  // Fake Store aceita POST e devolve um “produto” simulado
  return request("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
