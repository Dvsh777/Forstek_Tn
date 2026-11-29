import { listCategoryTree } from "@lib/data/categories"

import CategoryBarClient from "./category-bar-client"

/**
 * Sticky secondary category bar. Categories come from Medusa through the same
 * `listCategoryTree` the store page uses, so labels are already in the active
 * locale (with the default-language name as the fallback). With no categories
 * there is nothing to show, so the bar is left out.
 */
export default async function CategoryBar() {
  const categories = await listCategoryTree().catch(() => [])

  if (!categories.length) {
    return null
  }

  return <CategoryBarClient categories={categories} />
}
