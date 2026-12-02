
import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { getT } from "@lib/i18n/server"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import CategoryBar from "@modules/layout/components/category-bar"
import FavoritesLink from "@modules/favorites/components/favorites-link"
import HeartIcon from "@modules/favorites/components/heart-icon"
import User from "@modules/common/icons/user"
import Search from "@modules/layout/components/search"
import SideMenu from "@modules/layout/components/side-menu"

/**
 * Two-tier command bar: this header and the category bar below it share one
 * surface (near-black glass, 2xl blur, hairline borders), the same full-height
 * cells separated by vertical hairlines, and the same mono micro-labels with a
 * hairline that lights up on hover. Keep the two in step when changing either.
 */
export default async function Nav() {
  const [regions, locales, currentLocale, t] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    getT(),
  ])

  const cellClass =
    "group relative flex h-full shrink-0 items-center justify-center border-l border-white/[0.09] px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:opacity-0 before:transition-opacity before:duration-300 hover:bg-white/[0.05] hover:text-white hover:before:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 rtl:tracking-normal small:px-5"

  return (
    // No drop shadow: it would draw a band across the page background.
    <div className="sticky top-0 z-50 w-full">
      {/* z-20: the cart dropdown and side menu open from here and must paint above the category bar below */}
      <header className="relative isolate z-20 w-full border-b border-white/[0.09] bg-[#0b0c0f]/90 text-white backdrop-blur-2xl">
        {/* Glass reflection, identical to the category bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_60%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <nav className="relative mx-auto flex h-[68px] w-full max-w-[1600px] items-stretch px-4 font-sans sm:px-6 lg:px-8">
          {/* 1. Menu */}
          <div className="flex h-full shrink-0 items-stretch">
            <SideMenu
              regions={regions}
              locales={locales}
              currentLocale={currentLocale}
            />
          </div>

          {/* 2. Brand */}
          <div className="flex h-full shrink-0 items-center justify-center border-r border-white/[0.09] small:px-3">
            <LocalizedClientLink
              href="/"
              className="group relative flex items-center justify-center px-2.5 py-2 xsmall:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              data-testid="nav-store-link"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 border border-white/[0.07] bg-white/[0.025] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="relative whitespace-nowrap text-[13px] font-semibold tracking-[0.24em] text-white transition-opacity duration-300 group-hover:opacity-70">
                FORSTEK
              </span>
            </LocalizedClientLink>
          </div>

          {/* 3. Search bar (takes the remaining width) */}
          <Search />

          {/* 4. Account */}
          <LocalizedClientLink
            className={`${cellClass} gap-2.5`}
            href="/account"
            aria-label={t("layout.nav.account")}
            title={t("layout.nav.account")}
            data-testid="nav-account-link"
          >
            <User size={17} className="transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden small:inline">{t("layout.nav.account")}</span>
          </LocalizedClientLink>

          {/* 5. Cart */}
          <Suspense
            fallback={
              <LocalizedClientLink
                className={cellClass}
                href="/cart"
                data-testid="nav-cart-link"
              >
                {t("layout.nav.cartEmpty")}
              </LocalizedClientLink>
            }
          >
            <CartButton />
          </Suspense>

          {/* 6. Favorites */}
          <Suspense
            fallback={
              <LocalizedClientLink
                className={`${cellClass} border-r`}
                href="/favorites"
                aria-label={t("layout.nav.favorites")}
                data-testid="nav-favorites-link"
              >
                <HeartIcon className="h-[17px] w-[17px]" />
              </LocalizedClientLink>
            }
          >
            <FavoritesLink cellClass={`${cellClass} border-r`} />
          </Suspense>
        </nav>
      </header>

      {/* Secondary category bar: shares this sticky wrapper, so it stays attached under the navbar */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="h-[47px] border-b border-white/[0.09] bg-[#0b0c0f]/90"
          />
        }
      >
        <CategoryBar />
      </Suspense>
    </div>
  )
}
