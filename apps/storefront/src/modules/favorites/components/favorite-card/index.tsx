import { getProductPrice } from "@lib/util/get-product-price"
import { isVariantInStock } from "@lib/util/inventory"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import PreviewPrice from "@modules/products/components/product-preview/price"
import Thumbnail from "@modules/products/components/thumbnail"

import FavoriteActions from "./actions"

/**
 * A saved product: the same framed dark-glass card as the store grid, with
 * live Medusa title, image and region price, and the actions underneath. The
 * image and title open the product page.
 */
export default async function FavoriteCard({
  product,
}: {
  product: HttpTypes.StoreProduct
}) {
  const { cheapestPrice } = getProductPrice({ product })

  const variants = product.variants ?? []
  const inStockVariants = variants.filter(isVariantInStock)
  const outOfStock = variants.length > 0 && inStockVariants.length === 0
  const variantId =
    variants.length === 1 && inStockVariants.length === 1
      ? inStockVariants[0].id
      : null

  const eyebrow = product.collection?.title ?? product.type?.value ?? null
  const isSale = cheapestPrice?.price_type === "sale"

  return (
    <article
      data-testid="favorite-card"
      className="relative isolate border border-white/[0.09] bg-[#0b0c0f]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl"
    >
      <LocalizedClientLink
        href={`/products/${product.handle}`}
        className="group block focus-visible:outline-none"
      >
        <div className="p-2">
          <div className="relative isolate overflow-hidden border border-white/[0.07]">
            <Thumbnail
              thumbnail={product.thumbnail}
              images={product.images}
              alt={product.title}
              size="full"
              framed={false}
            />

            {isSale && cheapestPrice && (
              <span className="absolute left-2.5 top-2.5 z-20 border border-white/25 bg-black/60 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-white backdrop-blur-md">
                -{cheapestPrice.percentage_diff}%
              </span>
            )}
          </div>
        </div>

        <div className="border-t border-white/[0.07] px-3.5 pt-3">
          <span className="block truncate font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 rtl:tracking-normal">
            FORSTEK
            {eyebrow && (
              <>
                {" "}
                <span className="text-zinc-700">/</span> {eyebrow}
              </>
            )}
          </span>

          <Text className="mt-2.5 line-clamp-2 text-[13px] font-medium leading-[1.4] text-zinc-300 transition-colors duration-300 [overflow-wrap:anywhere] group-hover:text-white">
            {product.title}
          </Text>

          {cheapestPrice && (
            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <PreviewPrice price={cheapestPrice} />
            </div>
          )}
        </div>
      </LocalizedClientLink>

      <div className="px-3.5 pb-3.5">
        <FavoriteActions
          productId={product.id}
          handle={product.handle ?? ""}
          variantId={variantId}
          outOfStock={outOfStock}
        />
      </div>
    </article>
  )
}
