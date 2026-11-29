import { clx } from "@modules/common/components/ui"

/**
 * "Go to" arrow used by the homepage links. It points along the reading
 * direction, so it carries `.rtl-flip` and mirrors in Arabic, including the
 * nudge it makes while the surrounding `.group` is hovered.
 */
const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    className={clx(
      "rtl-flip h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1",
      className
    )}
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
)

export default ArrowIcon
