import repeat from "@lib/util/repeat"
import SkeletonProductPreview from "@modules/skeletons/components/skeleton-product-preview"

const SkeletonRelatedProducts = () => {
  return (
    <div className="product-page-constraint">
      <div className="mb-8 flex animate-pulse flex-col gap-y-4 small:mb-12">
        <div className="h-3 w-40 bg-white/[0.06]"></div>
        <div className="h-9 w-full max-w-md bg-white/[0.06]"></div>
      </div>
      <ul className="grid flex-1 grid-cols-2 gap-x-3 gap-y-5 small:grid-cols-3 small:gap-x-6 small:gap-y-8 medium:grid-cols-4">
        {repeat(3).map((index) => (
          <li key={index}>
            <SkeletonProductPreview />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SkeletonRelatedProducts
