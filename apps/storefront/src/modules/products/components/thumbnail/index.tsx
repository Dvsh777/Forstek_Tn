import { clx } from "@modules/common/components/ui"
import Image from "next/image"
import React from "react"

import PlaceholderImage from "@modules/common/icons/placeholder-image"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: { url?: string }[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  className?: string
  alt?: string
  /**
   * Draws the hairline frame and hover border. Pass `false` when the parent
   * already frames the thumbnail (cards, cart rows).
   */
  framed?: boolean
  "data-testid"?: string
}

/**
 * Product image stage: a dark studio plate instead of a bare white block. The
 * photo is held slightly dimmed with a soft vignette, and lights up when the
 * surrounding card (`.group`) is hovered. Corner ticks mark the larger stages.
 */
const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured,
  className,
  alt = "",
  framed = true,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url
  const hasAccents = size === "full" || size === "medium" || size === "large"

  return (
    <div
      className={clx(
        "relative isolate overflow-hidden bg-[#0c0d0f]",
        framed &&
          "border border-white/[0.09] transition-colors duration-500 group-hover:border-white/[0.2]",
        {
          "aspect-[11/14]": isFeatured && size !== "square",
          "aspect-[4/5]": !isFeatured && size === "full",
          "aspect-[9/16]":
            !isFeatured && size !== "square" && size !== "full",
          "aspect-[1/1]": size === "square",
          "w-[180px]": size === "small",
          "w-[290px]": size === "medium",
          "w-[440px]": size === "large",
          "w-full": size === "full" || size === "square",
        },
        className
      )}
      data-testid={dataTestid}
    >
      <ImageOrPlaceholder image={initialImage} size={size} alt={alt} />

      {/* Studio vignette and glass edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_42%,transparent_55%,rgba(5,6,8,0.4)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-white/[0.25] to-transparent"
      />

      {hasAccents && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 z-[2] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        >
          <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-white/40" />
          <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-white/40" />
          <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40" />
          <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-white/40" />
        </div>
      )}
    </div>
  )
}

const ImageOrPlaceholder = ({
  image,
  size,
  alt,
}: Pick<ThumbnailProps, "size" | "alt"> & { image?: string }) => {
  return image ? (
    <Image
      src={image}
      alt={alt ?? ""}
      className="absolute inset-0 object-cover object-center brightness-[0.88] contrast-[1.03] transition-[filter,transform] duration-700 ease-out group-hover:brightness-100"
      draggable={false}
      quality={50}
      sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
      fill
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center text-zinc-600">
      <PlaceholderImage size={size === "small" ? 16 : 24} />
    </div>
  )
}

export default Thumbnail
