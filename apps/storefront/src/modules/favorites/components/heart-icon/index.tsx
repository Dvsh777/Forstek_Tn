type HeartIconProps = {
  filled?: boolean
  className?: string
}

/** Line-art heart that matches the header's cart and account icons. */
const HeartIcon = ({ filled = false, className }: HeartIconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className={className}
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
  </svg>
)

export default HeartIcon
