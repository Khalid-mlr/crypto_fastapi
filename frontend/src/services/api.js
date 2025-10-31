const API_BASE_URL = "http://127.0.0.1:8000/api";

export async function getTonPrice() {
  const res = await fetch(`${API_BASE_URL}/ton`);
  if (!res.ok) throw new Error("Failed to fetch TON price");
  return await res.json();
}
