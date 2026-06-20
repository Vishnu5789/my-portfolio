import { revalidatePath } from "next/cache";

export function revalidatePortfolio() {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
}
