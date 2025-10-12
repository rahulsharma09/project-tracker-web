"use server";
import api from "@/config/axios";

// GET
export async function queryGet<T>(url: string, params?: object): Promise<T> {
  const config = { params, withCredentials: true };
  const finalUrl = api.getUri({ url, ...config }); // ✅ Build full URL

  console.log("Final URL →", finalUrl);

  const response = await api.get<T>(url, config);
  return response.data;
}

// POST
export async function queryPost<T>(url: string, body: any): Promise<T> {
  const response = await api.post<T>(url, body, { withCredentials: true });
  return response.data;
}

// PATCH
export async function queryPatch<T>(url: string, body: any): Promise<T> {
  const response = await api.patch<T>(url, body, { withCredentials: true });
  return response.data;
}

// DELETE
export async function queryDelete<T>(url: string): Promise<T> {
  const response = await api.delete<T>(url, { withCredentials: true });
  return response.data;
}
