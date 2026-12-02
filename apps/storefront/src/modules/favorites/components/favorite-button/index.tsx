"use client"

import { toggleFavorite } from "@lib/data/favorites"
import { useT } from "@lib/i18n/provider"
import { clx } from "@modules/common/components/ui"
import HeartIcon from "@modules/favorites/components/heart-icon"
import { useParams, useRouter } from "next/navigation"
import { useState, useTransition } from "react"

type FavoriteButtonProps = {
  productId: string
  initialSaved: boolean
  signedIn: boolean
  className?: string
}

/**
 * Saves or removes a product on the signed-in customer's profile. The saved
 * state comes from the server; nothing is kept in the browser. Signed-out
 * visitors are sent to the account page to sign in.
 */
const FavoriteButton = ({
  productId,
  initialSaved,
  signedIn,
  className,
}: FavoriteButtonProps) => {
  const t = useT()
  const router = useRouter()
  const { countryCode } = useParams<{ countryCode: string }>()
  const [saved, setSaved] = useState(initialSaved)
  const [failed, setFailed] = useState(false)
  const [isPending, startTransition] = useTransition()

  const label = !signedIn
    ? t("favorites.button.signInRequired")
    : saved
    ? t("favorites.button.remove")
    : t("favorites.button.add")

  const handleClick = () => {
    if (!signedIn) {
      router.push(`/${countryCode}/account`)
      return
    }

    const previous = saved
    setSaved(!previous)
    setFailed(false)

    startTransition(async () => {
      const result = await toggleFavorite(productId)

      if (!result.signedIn) {
        router.push(`/${countryCode}/account`)
        return
      }

      if (result.error) {
        setSaved(previous)
        setFailed(true)
        return
      }

      setSaved(result.ids.includes(productId))
      // Refreshes the header count, which is rendered on the server.
      router.refresh()
    })
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        aria-pressed={signedIn ? saved : undefined}
        aria-busy={isPending}
        data-testid="favorite-button"
        className={clx(
          "group flex min-h-11 w-full items-center justify-center gap-3 border px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 disabled:cursor-wait rtl:tracking-normal",
          saved && signedIn
            ? "border-white/40 bg-white/[0.08] text-white"
            : "border-white/[0.14] text-zinc-300 hover:border-white/40 hover:bg-white/[0.05] hover:text-white"
        )}
      >
        <HeartIcon
          filled={saved && signedIn}
          className="h-[17px] w-[17px] shrink-0 transition-transform duration-300 group-hover:scale-110"
        />
        <span>{label}</span>
      </button>

      {failed && (
        <p role="alert" className="mt-2 text-[11px] text-red-400">
          {t("favorites.button.error")}
        </p>
      )}
    </div>
  )
}

export default FavoriteButton
