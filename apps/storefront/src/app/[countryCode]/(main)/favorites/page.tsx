import { Metadata } from "next"
import { notFound } from "next/navigation"

import { getRegion } from "@lib/data/regions"
import { getT } from "@lib/i18n/server"
import FavoritesTemplate from "@modules/favorites/templates"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT()

  return {
    title: t("favorites.meta.title"),
    description: t("favorites.meta.description"),
    robots: { index: false },
  }
}

export default async function FavoritesPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const region = await getRegion(countryCode)

  if (!region) {
    notFound()
  }

  return <FavoritesTemplate countryCode={countryCode} />
}
