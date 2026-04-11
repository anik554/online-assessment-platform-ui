import { getAuthSession } from "./auth";

export async function isEmployer(): Promise<boolean> {
  const session = await getAuthSession();
  return session.role === "EMPLOYER";
}

export async function isCandidate(): Promise<boolean> {
  const session = await getAuthSession();
  return session.role === "CANDIDATE";
}
