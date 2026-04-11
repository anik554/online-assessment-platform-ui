import { getAuthSession } from "@/lib/auth/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await getAuthSession();
  if (session.isAuthenticated) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
