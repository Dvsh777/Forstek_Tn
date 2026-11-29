import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import type { StoreCategoryNode } from "@lib/util/store-categories"
import ProductBreadcrumb from "@modules/products/components/product-breadcrumb"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
  trail?: StoreCategoryNode[]
}

const ProductInfo = ({ product, trail }: ProductInfoProps) => {
  return (
    <div id="product-info" className="px-5 pb-7 pt-5">
      <div className="flex flex-col gap-y-5">
        {trail && (
          <ProductBreadcrumb trail={trail} productTitle={product.title} />
        )}

        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="w-fit border border-white/[0.10] bg-white/[0.03] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400 transition-colors duration-300 hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rtl:tracking-normal"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}

        <h1
          className="text-[clamp(1.75rem,2.5vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-white [overflow-wrap:anywhere]"
          data-testid="product-title"
        >
          {product.title}
          <span className="text-zinc-600">.</span>
        </h1>

        {product.description && (
          <p
            className="whitespace-pre-line text-[13px] leading-[1.8] text-zinc-400"
            data-testid="product-description"
          >
            {product.description}
          </p>
        )}
      </div>
    </div>
  )
}

export default ProductInfo
