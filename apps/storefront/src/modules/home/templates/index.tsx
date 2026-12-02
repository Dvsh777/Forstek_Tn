import { listProducts } from "@lib/data/products"
import { getT } from "@lib/i18n/server"
import { HttpTypes } from "@medusajs/types"
import CategoryShowcase from "@modules/home/components/category-showcase"
import Hero from "@modules/home/components/hero"
import ProductStrip from "@modules/home/components/product-strip"
import ValueProps from "@modules/home/components/value-props"

/** A Medusa collection with this handle fills the "Trending now" strip. */
const TRENDING_COLLECTION_HANDLE = "trending"
const STRIP_SIZE = 12

/**
 * Homepage Template
 * 1. Hero: headline and action beside a product showcase
 * 2. Category showcase: the four pillars
 * 3. Product strip: the trending collection, or else the newest products
 * 4. Store highlights
 *
 * All four float on the site background (see app/layout.tsx). Sections are
 * separated by space only: give them no background, gradient or divider of their
 * own.
 */
const HomeTemplate = async ({
  region,
  collections,
  categories,
}: {
  region: HttpTypes.StoreRegion
  collections: HttpTypes.StoreCollection[]
  categories: HttpTypes.StoreProductCategory[]
}) => {
  const t = await getT()
  const trending = collections.find(
    (collection) => collection.handle === TRENDING_COLLECTION_HANDLE
  )

  const fetchProducts = async (collectionId?: string) => {
    const {
      response: { products },
    } = await listProducts({
      regionId: region.id,
      queryParams: {
        ...(collectionId ? { collection_id: collectionId } : {}),
        // One extra, because the newest product may be taken by the hero.
        limit: STRIP_SIZE + 1,
        order: "-created_at",
        fields: "*variants.calculated_price",
      },
    })

    return products
  }

  const [latest, trendingProducts] = await Promise.all([
    fetchProducts(),
    trending ? fetchProducts(trending.id) : Promise.resolve([]),
  ])

  const isTrending = trendingProducts.length > 0
  // Do not repeat the hero product in the strip when there are enough others to
  // fill a desktop row.
  const newest = latest.length > 4 ? latest.slice(1) : latest
  const stripProducts = (isTrending ? trendingProducts : newest).slice(
    0,
    STRIP_SIZE
  )

  return (
    // `data-home-canvas` scopes the silver text selection in globals.css.
    <div data-home-canvas className="min-h-screen text-white">
      <Hero product={latest[0]} />

      <CategoryShowcase categories={categories} />

      {stripProducts.length > 0 && (
        <ProductStrip
          title={t(
            isTrending ? "home.strip.trendingTitle" : "home.strip.latestTitle"
          )}
          href={
            isTrending && trending
              ? `/collections/${trending.handle}`
              : "/store"
          }
          products={stripProducts}
          region={region}
        />
      )}

      <ValueProps currencyCode={region.currency_code} />
    </div>
  )
}

export default HomeTemplate
