import { getFavorites } from "@lib/data/favorites"
import FavoriteButton from "@modules/favorites/components/favorite-button"

/** Server wrapper that reads the saved state from the customer's profile. */
export default async function ProductFavorite({
  productId,
}: {
  productId: string
}) {
  const favorites = await getFavorites().catch(() => ({
    signedIn: false,
    ids: [] as string[],
  }))

  return (
    <FavoriteButton
      productId={productId}
      signedIn={favorites.signedIn}
      initialSaved={favorites.ids.includes(productId)}
      className="border-t border-white/[0.08] px-5 pb-5 pt-5"
    />
  )
}
