import { redirect } from "next/navigation";

// The Academy's staff workspace is IBT only.
export default function StaffHome() {
  redirect("/staff/ibt");
}
