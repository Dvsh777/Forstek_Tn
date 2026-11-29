import { clx } from "@modules/common/components/ui"
import { VariantPrice } from "types/global"

export default async function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  const isSale = price.price_type === "sale"

  return (
    <>
      <span
        className={clx(
          "text-[13px] font-medium tabular-nums transition-colors duration-300",
          isSale ? "text-white" : "text-zinc-200"
        )}
        data-testid="price"
      >
        {price.calculated_price}
      </span>
      {isSale && (
        <span
          className="text-[11px] tabular-nums text-zinc-600 line-through"
          data-testid="original-price"
        >
          {price.original_price}
        </span>
      )}
    </>
  )
}
