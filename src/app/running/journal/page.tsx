import { redirect } from "next/navigation";

/** Legacy path — journal content now lives under Journey + Gallery. */
export default function JournalRedirect() {
  redirect("/running/journey");
}
