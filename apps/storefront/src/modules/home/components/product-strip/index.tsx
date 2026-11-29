import { getT } from "@lib/i18n/server"
import { STORE_NAME } from "@lib/util/site"
import { buildWhatsAppUrl, getWhatsAppNumber } from "@lib/util/whatsapp"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ArrowIcon from "@modules/home/components/arrow-icon"
import Reveal from "@modules/home/components/reveal"
import ProductPreview from "@modules/products/components/product-preview"

import Carousel from "./carousel"

const ProductStrip = async ({
  title,
  href,
  products,
  region,
}: {
  title: string
  /** Where "view all" leads. */
  href: string
  products: HttpTypes.StoreProduct[]
  region: HttpTypes.StoreRegion
}) => {
  if (!products.length) {
    return null
  }

  const t = await getT()
  const whatsAppNumber = getWhatsAppNumber()

  return (
    <section
      aria-labelledby="home-strip-heading"
      data-testid="home-product-strip"
      className="content-container py-10 small:py-14"
    >
      <Reveal>
        <Carousel
          headingId="home-strip-heading"
          title={title}
          previousLabel={t("home.strip.previous")}
          nextLabel={t("home.strip.next")}
          action={
            <LocalizedClientLink
              href={href}
              className="group relative flex min-h-[44px] items-center gap-2 text-sm text-zinc-300 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
            >
              {t("home.viewAll")}
              <ArrowIcon />
            </LocalizedClientLink>
          }
        >
          {products.map((product, index) => (
            // Three and a part cards on desktop, so there is always more to
            // scroll to from the fourth product on.
            <li
              key={product.id}
              className="w-[72%] shrink-0 snap-start xsmall:w-[42%] small:w-[calc((100%-3rem)/3.4)]"
            >
              <div
                className="fk-reveal-item flex flex-col"
                style={
                  {
                    "--fk-delay": `${Math.min(index, 4) * 80}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="transition-transform duration-500 ease-out hover:-translate-y-1">
                  <ProductPreview
                    product={product}
                    region={region}
                    isFeatured
                  />
                </div>

                {whatsAppNumber && (
                  <a
                    href={buildWhatsAppUrl(
                      whatsAppNumber,
                      t("home.strip.whatsappMessage", {
                        store: STORE_NAME,
                        product: product.title,
                      })
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-[44px] items-center justify-center border border-white/[0.11] bg-white/[0.025] px-3 text-center text-xs text-zinc-300 transition-[transform,border-color,color] duration-300 hover:border-brand-whatsapp hover:text-white active:scale-[0.98]"
                  >
                    {t("home.strip.whatsappAsk")}
                    <span className="sr-only">: {product.title}</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

export default ProductStrip
