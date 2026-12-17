import type { DictionaryResult } from "./dictionaryApi";

const api = import.meta.env.VITE_DATABASE_URL;

export type PocketWord = DictionaryResult & {
  id: string;
  createdAt: string;
};

async function readError(response: Response): Promise<Error> {
  const body = await response.json().catch(() => null) as { error?: string } | null;
  return new Error(body?.error ?? `Request failed (${response.status})`);
}

export async function getPocketWords(): Promise<PocketWord[]> {
  const response = await fetch(`${api}/pocket`, { credentials: "include" });
  if (!response.ok) throw await readError(response);
  const body = await response.json() as { data: PocketWord[] };
  return body.data;
}

export async function savePocketWord(word: DictionaryResult): Promise<PocketWord> {
  const response = await fetch(`${api}/pocket`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(word),
  });
  if (!response.ok) throw await readError(response);
  const body = await response.json() as { data: PocketWord };
  return body.data;
}

export async function deletePocketWord(id: string): Promise<void> {
  const response = await fetch(`${api}/pocket/${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!response.ok) throw await readError(response);
}
