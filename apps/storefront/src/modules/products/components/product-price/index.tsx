"use client"

import { clx } from "@modules/common/components/ui"

import { useT } from "@lib/i18n/provider"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const t = useT()
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    // No price for this region: say so instead of a skeleton that never resolves.
    return (
      <p
        className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 rtl:tracking-normal"
        data-testid="product-price-unavailable"
      >
        {t("product.price.unavailable")}
      </p>
    )
  }

  const isSale = selectedPrice.price_type === "sale"

  return (
    <div className="flex flex-col gap-y-1.5">
      {!variant && (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 rtl:tracking-normal">
          {t("product.price.from")}
        </span>
      )}

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span
          className={clx(
            "text-[1.75rem] font-semibold leading-none tracking-[-0.035em] tabular-nums",
            isSale ? "text-white" : "text-zinc-100"
          )}
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {selectedPrice.calculated_price}
        </span>

        {isSale && (
          <span className="border border-white/25 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-white">
            -{selectedPrice.percentage_diff}%
          </span>
        )}
      </div>

      {isSale && (
        <p className="text-[12px] text-zinc-500">
          <span>{t("product.price.original")} </span>
          <span
            className="tabular-nums line-through"
            data-testid="original-product-price"
            data-value={selectedPrice.original_price_number}
          >
            {selectedPrice.original_price}
          </span>
        </p>
      )}
    </div>
  )
}
