import { clx } from "@modules/common/components/ui"

const Divider = ({ className }: { className?: string }) => (
  <div
    className={clx("h-px w-full border-b border-white/[0.09] mt-1", className)}
  />
)

export default Divider
