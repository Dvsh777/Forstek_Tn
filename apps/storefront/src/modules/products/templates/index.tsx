import React, { Suspense } from "react"

import { getT } from "@lib/i18n/server"
import VariantImageGallery from "@modules/products/components/image-gallery/variant-image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import {
  getProductTrail,
  type StoreCategoryNode,
} from "@lib/util/store-categories"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  categories?: StoreCategoryNode[]
}

/**
 * Sticky side columns sit below the two-tier header (68px navbar + 47px
 * category bar = 116px) with a 16px gap, and scroll inside themselves when they
 * are taller than the space left, so nothing is clipped under the header.
 */
const stickyColumn =
  "small:sticky small:top-[132px] small:max-h-[calc(100dvh-148px)] small:overflow-y-auto small:overscroll-contain no-scrollbar"

/**
 * Dark glass panel. No backdrop blur on purpose: the purchase column contains a
 * `position: fixed` mobile bar, and a backdrop-filter ancestor would become its
 * containing block.
 */
const panel =
  "relative border border-white/[0.09] bg-[#0b0c0f]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"

const PanelHeading = ({ label }: { label: string }) => (
  <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-3.5">
    <span className="h-px w-5 bg-white/50" />
    <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-500 rtl:tracking-normal">
      FORSTEK <span className="text-zinc-700">/</span> {label}
    </span>
  </div>
)

const ProductTemplate = async ({
  product,
  region,
  countryCode,
  categories = [],
}: ProductTemplateProps) => {
  if (!product || !product.id) {
    return notFound()
  }

  const t = await getT()

  return (
    <>
      <div className="relative isolate">
        {/* Background atmosphere, as on the store page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-48 left-[6%] h-[480px] w-[480px] rounded-full bg-white/[0.022] blur-[150px]" />
          <div className="absolute right-[-14%] top-[30%] h-[460px] w-[460px] rounded-full bg-zinc-400/[0.016] blur-[150px]" />
          <div className="absolute inset-0 opacity-[0.016] [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:80px_80px]" />
        </div>

        <div
          className="content-container relative grid grid-cols-1 gap-y-5 py-6 small:grid-cols-[minmax(0,260px)_minmax(0,1fr)_minmax(0,280px)] small:items-start small:gap-x-6 small:py-10 medium:grid-cols-[minmax(0,320px)_minmax(0,1fr)_minmax(0,340px)]"
          data-testid="product-container"
        >
          {/* Details */}
          <div className={`${panel} min-w-0 ${stickyColumn}`}>
            <PanelHeading label={t("product.panel.details")} />
            <ProductInfo
              product={product}
              trail={getProductTrail(
                categories,
                (product.categories ?? []).map((category) => category.id)
              )}
            />
            <ProductTabs product={product} />
          </div>

          {/* Gallery */}
          <div className="relative block w-full min-w-0">
            <VariantImageGallery product={product} />
          </div>

          {/* Purchase */}
          <div className={`min-w-0 ${stickyColumn}`}>
            <ProductOnboardingCta />
            <div className={panel}>
              <PanelHeading label={t("product.panel.purchase")} />
              <ProductActions product={product} region={region} />
            </div>
          </div>
        </div>
      </div>

      <div
        className="content-container my-16 border-t border-white/[0.08] pt-12 small:my-24 small:pt-16"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div>
    </>
  )
}

export default ProductTemplate
