import { listFavoriteProducts, getFavorites } from "@lib/data/favorites"
import { getT } from "@lib/i18n/server"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import FavoriteCard from "@modules/favorites/components/favorite-card"
import HeartIcon from "@modules/favorites/components/heart-icon"

const panel =
  "relative border border-white/[0.09] bg-[#0b0c0f]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"

const primaryLink =
  "inline-flex min-h-11 items-center justify-center border border-white bg-white px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rtl:tracking-normal"

const secondaryLink =
  "inline-flex min-h-11 items-center justify-center border border-white/20 px-6 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rtl:tracking-normal"

/**
 * Favorites page. The saved IDs come from the signed-in customer's profile and
 * the products are loaded live from Medusa, so prices follow the region. When
 * nobody is signed in it asks them to sign in instead of showing anything.
 */
const FavoritesTemplate = async ({ countryCode }: { countryCode: string }) => {
  const [t, favorites] = await Promise.all([getT(), getFavorites()])

  const products = favorites.signedIn
    ? await listFavoriteProducts(countryCode, favorites.ids).catch(() => [])
    : []

  const count = products.length

  return (
    <div className="content-container py-8 small:py-12" data-testid="favorites-page">
      <header className="mb-8 border-b border-white/[0.09] pb-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500 rtl:tracking-normal">
          {t("favorites.eyebrow")}
        </span>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white small:text-4xl">
          {t("favorites.title")}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-zinc-400">
          {t("favorites.subtitle")}
        </p>
        {favorites.signedIn && count > 0 && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 rtl:tracking-normal">
            {t(count === 1 ? "favorites.countOne" : "favorites.countOther", {
              count,
            })}
          </p>
        )}
      </header>

      {!favorites.signedIn ? (
        <div
          className={`${panel} flex flex-col items-center px-6 py-16 text-center`}
          data-testid="favorites-signed-out"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/[0.10] bg-white/[0.025] text-zinc-500">
            <HeartIcon className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-medium text-white">
            {t("favorites.signedOut.title")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            {t("favorites.signedOut.text")}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <LocalizedClientLink href="/account" className={primaryLink}>
              {t("favorites.signedOut.signIn")}
            </LocalizedClientLink>
            <LocalizedClientLink href="/account" className={secondaryLink}>
              {t("favorites.signedOut.createAccount")}
            </LocalizedClientLink>
          </div>
        </div>
      ) : count === 0 ? (
        <div
          className={`${panel} flex flex-col items-center px-6 py-16 text-center`}
          data-testid="favorites-empty"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/[0.10] bg-white/[0.025] text-zinc-500">
            <HeartIcon className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-medium text-white">
            {t("favorites.empty.title")}
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
            {t("favorites.empty.text")}
          </p>
          <LocalizedClientLink href="/store" className={`${secondaryLink} mt-7`}>
            {t("favorites.empty.explore")}
          </LocalizedClientLink>
        </div>
      ) : (
        <ul
          className="grid grid-cols-2 gap-3 small:grid-cols-3 small:gap-5 medium:grid-cols-4"
          data-testid="favorites-grid"
        >
          {products.map((product) => (
            <li key={product.id}>
              <FavoriteCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FavoritesTemplate
