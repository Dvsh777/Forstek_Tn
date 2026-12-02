import { getFavorites } from "@lib/data/favorites"
import { getT } from "@lib/i18n/server"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import HeartIcon from "@modules/favorites/components/heart-icon"

/**
 * Header cell for the Favorites page. The count is the number of products on
 * the signed-in customer's profile; it is hidden when signed out.
 */
export default async function FavoritesLink({
  cellClass,
}: {
  cellClass: string
}) {
  const [t, favorites] = await Promise.all([
    getT(),
    getFavorites().catch(() => ({ signedIn: false, ids: [] as string[] })),
  ])

  const count = favorites.ids.length

  return (
    <LocalizedClientLink
      className={`${cellClass} gap-2.5`}
      href="/favorites"
      aria-label={t("layout.nav.favorites")}
      title={t("layout.nav.favorites")}
      data-testid="nav-favorites-link"
    >
      <span className="relative flex items-center">
        <HeartIcon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
        {count > 0 && (
          <span className="absolute -right-2 -top-2 flex h-3.5 min-w-3.5 items-center justify-center bg-white px-1 text-[8px] font-semibold text-black">
            {count}
          </span>
        )}
      </span>

      <span className="hidden medium:inline">{t("layout.nav.favorites")}</span>
    </LocalizedClientLink>
  )
}
