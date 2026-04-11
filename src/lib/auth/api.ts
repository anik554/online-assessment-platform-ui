export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetcher(url: string, options?: RequestInit) {
  const res = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
}