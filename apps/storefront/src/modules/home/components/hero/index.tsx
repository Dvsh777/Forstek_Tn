import { getT } from "@lib/i18n/server"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ArrowIcon from "@modules/home/components/arrow-icon"
import Glint from "@modules/home/components/glint"
import Thumbnail from "@modules/products/components/thumbnail"

/** Entrance order for the `.fk-rise` elements. */
const delay = (ms: number) => ({ "--fk-delay": `${ms}ms` } as React.CSSProperties)

/**
 * Two columns: headline, description and primary action on the left, and a
 * framed showcase of one Medusa product on the right. With no product the frame
 * stays, with a placeholder that leads to the store.
 */
const Hero = async ({ product }: { product?: HttpTypes.StoreProduct }) => {
  const t = await getT()
  const price = product ? getProductPrice({ product }).cheapestPrice : null

  return (
    <section
      aria-labelledby="hero-heading"
      data-testid="home-hero"
      className="w-full text-white"
    >
      <div className="content-container grid grid-cols-1 items-center gap-10 py-10 xsmall:py-14 small:grid-cols-[1.1fr_1fr] small:gap-14">
        <div className="min-w-0">
          <h1
            id="hero-heading"
            className="text-[clamp(3rem,7vw,6.75rem)] font-semibold leading-[0.92] tracking-[-0.06em] [text-wrap:balance] rtl:leading-[1.25] rtl:tracking-normal"
          >
            <span className="fk-rise block">{t("home.hero.titleLine1")}</span>
            <span className="fk-rise mt-2 block text-zinc-400" style={delay(90)}>
              {t("home.hero.titleLine2")}
            </span>
          </h1>

          <p
            className="fk-rise mt-8 max-w-[48ch] text-base leading-relaxed text-zinc-300 rtl:max-w-none"
            style={delay(180)}
          >
            {t("home.hero.intro")}
          </p>

          <div className="fk-rise mt-8" style={delay(270)}>
            <LocalizedClientLink
              href="/store"
              data-testid="hero-cta"
              className="group inline-flex min-h-[52px] items-center gap-4 border border-white bg-white px-7 py-3 text-sm font-semibold text-black transition-[transform,background-color,color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-white hover:shadow-[0_0_35px_rgba(255,255,255,0.15)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black rtl:ml-auto rtl:flex rtl:w-fit"
            >
              {t("home.hero.cta")}
              <ArrowIcon />
            </LocalizedClientLink>
          </div>
        </div>

        {/* Showcase frame */}
        <div className="fk-rise min-w-0" style={delay(200)}>
        <LocalizedClientLink
          href={product ? `/products/${product.handle}` : "/store"}
          data-testid="hero-showcase"
          className="group relative block border border-white/[0.11] bg-white/[0.025] p-2 backdrop-blur-2xl transition-[border-color,background-color,box-shadow] duration-500 hover:border-white/30 hover:bg-white/[0.055] hover:shadow-[0_20px_80px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          {/* Glass reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100"
          />

          <div className="relative overflow-hidden">
            <Thumbnail
              thumbnail={product?.thumbnail}
              images={product?.images}
              alt={product?.title}
              size="full"
              className="!aspect-auto h-[320px] xsmall:h-[400px] small:h-[clamp(360px,52vh,520px)] [&_img]:group-hover:scale-[1.04]"
            />
            <Glint />
          </div>

          <div className="flex items-end justify-between gap-4 px-3 pb-2 pt-4">
            <div className="min-w-0">
              {product ? (
                <>
                  <span className="block text-xs text-zinc-400">
                    {t("home.hero.showcaseLabel")}
                  </span>
                  <span className="mt-1 block text-lg font-semibold leading-snug [overflow-wrap:anywhere]">
                    {product.title}
                  </span>
                  {price && (
                    <span className="mt-1 block text-sm tabular-nums text-zinc-300">
                      {price.calculated_price}
                    </span>
                  )}
                </>
              ) : (
                <span className="block text-sm text-zinc-300">
                  {t("home.hero.showcaseEmpty")}
                </span>
              )}
            </div>

            <span className="flex min-h-[44px] shrink-0 items-center gap-2 border border-white/[0.15] bg-white/[0.035] px-3 transition-[background-color,border-color,color,box-shadow] duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_35px_rgba(255,255,255,0.15)]">
              <span className="sr-only xsmall:not-sr-only xsmall:text-xs">
                {product ? t("home.hero.showcaseCta") : t("home.hero.cta")}
              </span>
              <ArrowIcon />
            </span>
          </div>
        </LocalizedClientLink>
        </div>
      </div>
    </section>
  )
}

export default Hero
