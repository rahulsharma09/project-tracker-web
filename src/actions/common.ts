// app/actions/projectActions.ts
"use server";

import { queryGet, queryPatch, queryPost, queryDelete } from "./api";

export async function get<T>(url: string, params?: object): Promise<T> {
  return await queryGet(url, params);
}

export async function post(url: string, body: object) {
  return await queryPost(url, body);
}

export async function patch(url: string, body: object) {
  return await queryPatch(url, body);
}

export async function remove(url: string) {
  return await queryDelete(url);
}

// export async function updateTask(url:string, taskId: string, data: any) {
//   try {
//     const res = await fetch(url, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data),
//     });

//     if (!res.ok) {
//       throw new Error("Failed to update task");
//     }

//     const task = await res.json();

//     // Revalidate pages where this task might appear
//     return task;
//   } catch (error) {
//     console.error("Server Action Error:", error);
//     throw error;
//   }
// }
