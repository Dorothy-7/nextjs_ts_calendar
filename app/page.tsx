import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function Home() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;

  redirect(`/month/${year}/${month}`);
}
