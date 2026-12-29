import { redirect } from "next/navigation";
import { getTodayString } from "./lib/today";

export const dynamic = "force-dynamic";

export default function Home() {
  const [year, month] = getTodayString().split("-");

  redirect(`/month/${year}/${Number(month)}`);
}
