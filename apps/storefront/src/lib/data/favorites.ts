"use server"

import { sdk } from "@lib/config"
import { HttpTypes } from "@medusajs/types"
import { revalidateTag } from "next/cache"
import { getAuthHeaders, getCacheTag } from "./cookies"
import { retrieveCustomer } from "./customer"
import { listProducts } from "./products"

/**
 * Favorites live on the authenticated customer's profile, in
 * `customer.metadata.favorites` (an ordered array of product IDs, oldest
 * first). Nothing is stored in the browser: when nobody is signed in there are
 * no favorites to show or save.
 */
const METADATA_KEY = "favorites"
const MAX_FAVORITES = 100

export type FavoritesState = {
  signedIn: boolean
  ids: string[]
}

const parseIds = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return []
  }

  return value.filter((id): id is string => typeof id === "string")
}

/** Reads the signed-in customer's saved product IDs. */
export async function getFavorites(): Promise<FavoritesState> {
  const customer = await retrieveCustomer()

  if (!customer) {
    return { signedIn: false, ids: [] }
  }

  return {
    signedIn: true,
    ids: parseIds(customer.metadata?.[METADATA_KEY]),
  }
}

/**
 * Reads the customer without the cache so a read-modify-write never starts
 * from stale metadata.
 */
async function retrieveFreshCustomer() {
  const headers = await getAuthHeaders()

  if (!headers || !("authorization" in headers)) {
    return null
  }

  return sdk.client
    .fetch<{ customer: HttpTypes.StoreCustomer }>(`/store/customers/me`, {
      method: "GET",
      query: { fields: "id,+metadata" },
      headers,
      cache: "no-store",
    })
    .then(({ customer }) => customer)
    .catch(() => null)
}

async function saveFavorites(
  customer: HttpTypes.StoreCustomer,
  ids: string[]
): Promise<FavoritesState> {
  const headers = await getAuthHeaders()

  await sdk.store.customer.update(
    {
      metadata: {
        ...(customer.metadata ?? {}),
        [METADATA_KEY]: ids,
      },
    },
    {},
    headers
  )

  revalidateTag(await getCacheTag("customers"), { expire: 0 })

  return { signedIn: true, ids }
}

/**
 * Adds the product when it is not saved yet, removes it when it is. Returns
 * the new state, or `signedIn: false` when there is no customer session.
 */
export async function toggleFavorite(
  productId: string
): Promise<FavoritesState & { error?: boolean }> {
  const customer = await retrieveFreshCustomer()

  if (!customer) {
    return { signedIn: false, ids: [] }
  }

  const current = parseIds(customer.metadata?.[METADATA_KEY])

  const next = current.includes(productId)
    ? current.filter((id) => id !== productId)
    : [...current, productId].slice(-MAX_FAVORITES)

  try {
    return await saveFavorites(customer, next)
  } catch {
    return { signedIn: true, ids: current, error: true }
  }
}

/** Removes a product from the signed-in customer's favorites. */
export async function removeFavorite(
  productId: string
): Promise<FavoritesState & { error?: boolean }> {
  const customer = await retrieveFreshCustomer()

  if (!customer) {
    return { signedIn: false, ids: [] }
  }

  const current = parseIds(customer.metadata?.[METADATA_KEY])

  if (!current.includes(productId)) {
    return { signedIn: true, ids: current }
  }

  try {
    return await saveFavorites(
      customer,
      current.filter((id) => id !== productId)
    )
  } catch {
    return { signedIn: true, ids: current, error: true }
  }
}

/**
 * Loads the saved products with live Medusa data and region pricing, most
 * recently saved first. Products that no longer exist are skipped.
 */
export async function listFavoriteProducts(
  countryCode: string,
  ids: string[]
): Promise<HttpTypes.StoreProduct[]> {
  if (!ids.length) {
    return []
  }

  const { response } = await listProducts({
    countryCode,
    queryParams: { id: ids, limit: ids.length },
  })

  const byId = new Map(response.products.map((product) => [product.id, product]))

  return [...ids]
    .reverse()
    .map((id) => byId.get(id))
    .filter((product): product is HttpTypes.StoreProduct => Boolean(product))
}
