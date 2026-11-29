import { getT } from "@lib/i18n/server"
import { TFunction } from "@lib/i18n/config"
import { STORE_NAME } from "@lib/util/site"
import { buildWhatsAppUrl, getWhatsAppNumber } from "@lib/util/whatsapp"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ArrowIcon from "@modules/home/components/arrow-icon"
import Reveal from "@modules/home/components/reveal"

type ValueProp = {
  title: string
  description: string
  /** SVG path data on a 24x24 grid. */
  icon: string
  link?: { label: string; href: string; external?: boolean }
}

const buildValueProps = (currencyCode: string, t: TFunction): ValueProp[] => {
  const whatsAppNumber = getWhatsAppNumber()

  return [
    {
      title: t("home.valueProps.deliveryTitle"),
      description: t("home.valueProps.deliveryDescription"),
      icon: "M3 6h11v10H3zM14 10h4l3 3v3h-7M7 16v2M17 16v2",
    },
    // Offered only when a business number is configured.
    ...(whatsAppNumber
      ? [
          {
            title: t("home.valueProps.whatsappTitle"),
            description: t("home.valueProps.whatsappDescription"),
            icon: "M4 5h16v11H10l-5 4v-4H4zM8 10h8",
            link: {
              label: t("home.valueProps.whatsappLink"),
              href: buildWhatsAppUrl(
                whatsAppNumber,
                t("home.valueProps.whatsappMessage", { store: STORE_NAME })
              ),
              external: true,
            },
          },
        ]
      : []),
    {
      title: t("home.valueProps.returnsTitle"),
      description: t("home.valueProps.returnsDescription"),
      icon: "M9 7 4 12l5 5M4 12h11a5 5 0 0 0 5-5V5",
      link: { label: t("home.valueProps.returnsLink"), href: "/returns" },
    },
    {
      title: t("home.valueProps.pricesTitle", {
        currency: currencyCode.toUpperCase(),
      }),
      description: t("home.valueProps.pricesDescription"),
      icon: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
    },
  ]
}

// The `after` layer stretches the link over its whole cell.
const linkClass =
  "mt-auto flex min-h-[44px] items-center gap-2 pt-3 text-sm text-white underline-offset-4 after:absolute after:inset-0 hover:underline"

export default async function ValueProps({
  currencyCode,
}: {
  currencyCode: string
}) {
  const t = await getT()
  const props = buildValueProps(currencyCode, t)

  return (
    <section
      aria-labelledby="value-props-heading"
      className="content-container pb-14 pt-4 small:pb-20"
      data-testid="value-props"
    >
      <h2 id="value-props-heading" className="sr-only">
        {t("home.valueProps.heading")}
      </h2>
      <Reveal>
        <ul
          className={`grid grid-cols-1 gap-8 ${
            props.length === 4
              ? "xsmall:grid-cols-2 small:grid-cols-4"
              : "small:grid-cols-3"
          }`}
        >
          {props.map((prop, index) => (
            <li key={prop.title} className="group relative min-w-0">
              <div
                className="fk-reveal-item flex h-full flex-col"
                style={
                  { "--fk-delay": `${index * 90}ms` } as React.CSSProperties
                }
              >
                <span className="flex h-11 w-11 items-center justify-center border border-white/[0.15] text-zinc-300 transition-[transform,background-color,border-color,color] duration-500 group-hover:-translate-y-1 group-hover:border-white group-hover:bg-white group-hover:text-black">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={prop.icon} />
                  </svg>
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {prop.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {prop.description}
                </p>
                {prop.link &&
                  (prop.link.external ? (
                    <a
                      href={prop.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {prop.link.label}
                      <ArrowIcon />
                    </a>
                  ) : (
                    <LocalizedClientLink
                      href={prop.link.href}
                      className={linkClass}
                    >
                      {prop.link.label}
                      <ArrowIcon />
                    </LocalizedClientLink>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
