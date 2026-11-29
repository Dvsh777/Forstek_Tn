const SkeletonProductPreview = () => {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] w-full border border-white/[0.09] bg-white/[0.04]" />
      <div className="mt-4 flex justify-between gap-x-3">
        <div className="h-4 w-2/5 bg-white/[0.06]"></div>
        <div className="h-4 w-1/5 bg-white/[0.06]"></div>
      </div>
    </div>
  )
}

export default SkeletonProductPreview
