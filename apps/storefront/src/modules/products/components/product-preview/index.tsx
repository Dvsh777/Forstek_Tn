import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

/**
 * Product card: a framed dark-glass panel around a studio image stage, with an
 * editorial footer (mono eyebrow, title, price) and an arrow that lights up on
 * hover. Everything shown comes from the Medusa product; the eyebrow uses the
 * collection or type when the query loaded one.
 */
export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  const eyebrow = product.collection?.title ?? product.type?.value ?? null
  const isSale = cheapestPrice?.price_type === "sale"

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block focus-visible:outline-none"
    >
      <div
        data-testid="product-wrapper"
        className="relative isolate border border-white/[0.09] bg-[#0b0c0f]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition-[border-color,background-color,box-shadow] duration-500 group-hover:border-white/[0.22] group-hover:bg-[#0e0f12] group-hover:shadow-[0_18px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.07)] group-focus-visible:border-white/60 group-focus-visible:ring-2 group-focus-visible:ring-white/50"
      >
        {/* Image stage */}
        <div className="p-2">
          <div className="relative isolate overflow-hidden border border-white/[0.07]">
            <Thumbnail
              thumbnail={product.thumbnail}
              images={product.images}
              alt={product.title}
              size="full"
              isFeatured={isFeatured}
              framed={false}
            />

            {/* Sale badge, from the Medusa price list */}
            {isSale && cheapestPrice && (
              <span
                data-testid="sale-badge"
                className="absolute left-2.5 top-2.5 z-20 border border-white/25 bg-black/60 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.12em] text-white backdrop-blur-md"
              >
                -{cheapestPrice.percentage_diff}%
              </span>
            )}

            {/* Diagonal glass light sweep */}
            <div
              aria-hidden="true"
              className="fk-glint pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              <div className="fk-glint-beam absolute left-1/2 top-1/2 h-[240%] w-[28%] -translate-x-1/2 -translate-y-1/2 rotate-[45deg]" />
            </div>

            {/* Static glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-br from-white/[0.04] via-transparent via-35% to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-80"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
          <span className="block truncate font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 rtl:tracking-normal">
            FORSTEK
            {eyebrow && (
              <>
                {" "}
                <span className="text-zinc-700">/</span> {eyebrow}
              </>
            )}
          </span>

          <div className="mt-2.5 flex items-start justify-between gap-x-3">
            <Text
              className="line-clamp-2 min-w-0 flex-1 text-[13px] font-medium leading-[1.4] text-zinc-300 transition-colors duration-300 [overflow-wrap:anywhere] group-hover:text-white"
              data-testid="product-title"
            >
              {product.title}
            </Text>

            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/[0.10] text-zinc-500 transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/[0.07] group-hover:text-white"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="rtl-flip h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </div>

          {cheapestPrice && (
            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <PreviewPrice price={cheapestPrice} />
            </div>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}
