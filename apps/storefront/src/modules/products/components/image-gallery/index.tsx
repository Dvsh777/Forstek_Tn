import { useT } from "@lib/i18n/provider"
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const pad = (value: number) => String(value).padStart(2, "0")

/**
 * Each image sits in its own dark glass frame with a mono `01 / 04` counter,
 * instead of a bare slab. The photo is held a touch dimmed under a soft
 * vignette so white-background product shots do not glare against the page.
 */
const ImageGallery = ({ images }: ImageGalleryProps) => {
  const t = useT()
  const total = images.length

  return (
    <div className="flex flex-col gap-y-4">
      {images.map((image, index) => (
        <figure
          key={image.id}
          id={image.id}
          className="relative isolate border border-white/[0.09] bg-[#0b0c0f]/90 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          data-testid="product-image-frame"
        >
          <div className="relative aspect-[29/34] w-full overflow-hidden border border-white/[0.07] bg-[#0c0d0f]">
            {!!image.url && (
              <Image
                src={image.url}
                priority={index <= 2 ? true : false}
                className="absolute inset-0 object-cover brightness-[0.94] contrast-[1.02]"
                alt={t("product.gallery.imageAlt", { number: index + 1 })}
                fill
                sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
                style={{
                  objectFit: "cover",
                }}
              />
            )}

            {/* Studio vignette and glass edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,transparent_60%,rgba(5,6,8,0.32)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.25] to-transparent"
            />

            {/* Corner ticks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 opacity-70"
            >
              <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-white/40" />
              <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-white/40" />
              <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-white/40" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-white/40" />
            </div>
          </div>

          <figcaption className="flex items-center justify-between gap-4 px-1 pb-0.5 pt-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
            <span className="rtl:tracking-normal">
              FORSTEK <span className="text-zinc-700">/</span>{" "}
              <span aria-hidden="true" dir="ltr">
                {pad(index + 1)} <span className="text-zinc-700">/</span>{" "}
                {pad(total)}
              </span>
              <span className="sr-only">
                {t("product.gallery.frame", { number: index + 1, total })}
              </span>
            </span>
            <span aria-hidden="true" className="h-1 w-1 bg-white/40" />
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default ImageGallery
