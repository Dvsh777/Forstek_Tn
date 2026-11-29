"use client"

import { useSelectedLayoutSegments } from "next/navigation"

/**
 * Renders its children on every route of the layout except the homepage. Place
 * it directly in the `(main)` layout: no segments below it means the homepage,
 * whatever country code the URL carries.
 */
const HideOnHome = ({ children }: { children: React.ReactNode }) => {
  const segments = useSelectedLayoutSegments()

  return segments.length ? <>{children}</> : null
}

export default HideOnHome
