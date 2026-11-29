import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { getT } from "@lib/i18n/server"
import { HttpTypes } from "@medusajs/types"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)
  const t = await getT()

  if (!region) {
    return null
  }

  // edit this function to define your related products logic
  const queryParams: HttpTypes.StoreProductListParams = {}
  if (region?.id) {
    queryParams.region_id = region.id
  }
  if (product.collection_id) {
    queryParams.collection_id = [product.collection_id]
  }
  if (product.tags) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }
  queryParams.is_giftcard = false

  const products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) => {
    return response.products.filter(
      (responseProduct) => responseProduct.id !== product.id
    )
  })

  if (!products.length) {
    return null
  }

  return (
    <div className="product-page-constraint">
      <div className="mb-8 flex flex-col gap-y-4 small:mb-12">
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-white/50" />
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-zinc-500 rtl:tracking-normal">
            FORSTEK <span className="text-zinc-700">/</span>{" "}
            {t("product.related.title")}
          </span>
        </div>
        <p className="max-w-xl text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.045em] text-white">
          {t("product.related.subtitle")}
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 small:grid-cols-3 small:gap-x-6 small:gap-y-8 medium:grid-cols-4">
        {products.map((product) => (
          <li key={product.id} className="min-w-0">
            <Product region={region} product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}
