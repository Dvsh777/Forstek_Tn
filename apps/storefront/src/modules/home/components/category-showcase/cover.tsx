"use client"

import { clx } from "@modules/common/components/ui"
import Image from "next/image"
import { useState } from "react"

/**
 * A category picture that can never show as broken: with no source, or when the
 * file fails to load, the card's own artwork takes its place.
 */
const Cover = ({
  src,
  fallback,
  className,
}: {
  src?: string | null
  fallback: React.ReactNode
  className?: string
}) => {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return <>{fallback}</>
  }

  return (
    <Image
      src={src}
      // The card's visible name labels the link, so the picture is decorative.
      alt=""
      fill
      quality={50}
      sizes="(max-width: 1023px) 50vw, 25vw"
      draggable={false}
      onError={() => setFailed(true)}
      className={clx(
        "object-cover object-center brightness-[0.88] transition-[filter,transform] duration-700 ease-out group-hover:brightness-100",
        className
      )}
    />
  )
}

export default Cover
