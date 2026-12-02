"use client"

import { addToCart } from "@lib/data/cart"
import { removeFavorite } from "@lib/data/favorites"
import { useT } from "@lib/i18n/provider"
import { notifyCartUpdated } from "@lib/util/cart-events"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useParams, useRouter } from "next/navigation"
import { useState, useTransition } from "react"

type FavoriteActionsProps = {
  productId: string
  handle: string
  /** Set when the product has exactly one variant that is in stock. */
  variantId: string | null
  outOfStock: boolean
}

const actionClass =
  "flex min-h-10 flex-1 items-center justify-center border px-3 py-2 text-center font-mono text-[9px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-not-allowed rtl:tracking-normal"

/** Open, add to cart and remove actions for one saved product. */
const FavoriteActions = ({
  productId,
  handle,
  variantId,
  outOfStock,
}: FavoriteActionsProps) => {
  const t = useT()
  const router = useRouter()
  const { countryCode } = useParams<{ countryCode: string }>()
  const [isAdding, setIsAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const [isRemoving, startRemoving] = useTransition()

  const handleAdd = async () => {
    if (!variantId) return

    setIsAdding(true)
    setAdded(false)

    try {
      await addToCart({ variantId, quantity: 1, countryCode })
      notifyCartUpdated()
      setAdded(true)
    } finally {
      setIsAdding(false)
    }
  }

  const handleRemove = () => {
    startRemoving(async () => {
      await removeFavorite(productId)
      router.refresh()
    })
  }

  return (
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex gap-2">
        {outOfStock ? (
          <button
            type="button"
            disabled
            className={`${actionClass} border-white/[0.08] text-zinc-600`}
          >
            {t("favorites.card.outOfStock")}
          </button>
        ) : variantId ? (
          <button
            type="button"
            onClick={handleAdd}
            disabled={isAdding}
            aria-busy={isAdding}
            data-testid="favorite-add-to-cart"
            className={`${actionClass} border-white bg-white text-black hover:bg-zinc-200`}
          >
            {isAdding
              ? t("favorites.card.adding")
              : added
              ? t("favorites.card.added")
              : t("favorites.card.addToCart")}
          </button>
        ) : (
          <LocalizedClientLink
            href={`/products/${handle}`}
            className={`${actionClass} border-white bg-white text-black hover:bg-zinc-200`}
          >
            {t("favorites.card.chooseOptions")}
          </LocalizedClientLink>
        )}

        <LocalizedClientLink
          href={`/products/${handle}`}
          className={`${actionClass} border-white/[0.14] text-zinc-300 hover:border-white/40 hover:bg-white/[0.05] hover:text-white`}
        >
          {t("favorites.card.view")}
        </LocalizedClientLink>
      </div>

      <button
        type="button"
        onClick={handleRemove}
        disabled={isRemoving}
        aria-busy={isRemoving}
        data-testid="favorite-remove"
        className="w-fit font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500 transition-colors hover:text-red-400 disabled:cursor-wait rtl:tracking-normal"
      >
        {isRemoving ? t("favorites.card.removing") : t("favorites.card.remove")}
      </button>
    </div>
  )
}

export default FavoriteActions
