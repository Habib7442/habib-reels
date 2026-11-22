import { redirect } from "next/navigation";

/** The gallery lives on the landing page (prompt decision 1). */
export default function TemplatesIndex(): never {
  redirect("/#templates");
}
