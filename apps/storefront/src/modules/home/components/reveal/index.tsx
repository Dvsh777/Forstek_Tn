"use client"

import { useEffect, useRef } from "react"

/**
 * Staggers in the `.fk-reveal-item` descendants when the block scrolls into
 * view (see styles/globals.css). Content is visible by default: it is only
 * hidden when the block starts below the fold, so nothing flashes on load and
 * nothing is lost without JavaScript or with reduced motion.
 */
const Reveal = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current

    if (
      !node ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      node.getBoundingClientRect().top < window.innerHeight * 0.85
    ) {
      return
    }

    node.dataset.reveal = "hidden"

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.reveal = "visible"
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      delete node.dataset.reveal
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export default Reveal
