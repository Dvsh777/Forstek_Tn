import { getT } from "@lib/i18n/server"
import { VERTICALS } from "@lib/util/verticals"
import { HttpTypes } from "@medusajs/types"
import { getVerticalHref } from "@modules/home/components/featured-categories"
import Reveal from "@modules/home/components/reveal"

import { CATEGORY_CARDS } from "./cards"

const CategoryShowcase = async ({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) => {
  const t = await getT()

  return (
    <section
      aria-labelledby="home-categories-heading"
      data-testid="home-categories"
      className="content-container py-10 small:py-14"
    >
      <Reveal>
        <h2
          id="home-categories-heading"
          className="fk-reveal-item mb-6 text-2xl font-semibold tracking-tight small:text-3xl"
        >
          {t("home.categories.title")}
        </h2>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 small:grid-cols-4 small:gap-x-6">
          {VERTICALS.map((vertical, position) => {
            const Card = CATEGORY_CARDS[vertical.key]

            return (
              <li
                key={vertical.key}
                className="fk-reveal-item min-w-0"
                style={
                  {
                    "--fk-delay": `${position * 90}ms`,
                  } as React.CSSProperties
                }
              >
                <Card
                  href={getVerticalHref(vertical, categories)}
                  index={vertical.position}
                  badge={t(`home.categories.badges.${vertical.key}`)}
                  name={t(`verticals.${vertical.key}.name`)}
                  examples={t(`verticals.${vertical.key}.examples`)}
                />
              </li>
            )
          })}
        </ul>
      </Reveal>
    </section>
  )
}

export default CategoryShowcase
