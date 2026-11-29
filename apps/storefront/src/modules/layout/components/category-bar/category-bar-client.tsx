"use client"

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"

import { useT } from "@lib/i18n/provider"
import { PRODUCT_INDEX_NAME } from "@lib/search-client"
import {
  getAncestry,
  resolveCategoryState,
  type StoreCategoryNode,
} from "@lib/util/store-categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"
import { CATEGORY_ATTRIBUTE } from "@modules/store/components/store-refinements/attributes"

import CategorySlider from "./category-slider"

/** `product[refinementList][category][0]`: how the store page keeps filters in the URL. */
const FACET_PARAM = new RegExp(
  `^${PRODUCT_INDEX_NAME}\\[refinementList\\]\\[${CATEGORY_ATTRIBUTE}\\](\\[\\d*\\])?$`
)

const categoryHref = (category: StoreCategoryNode) =>
  `/store?category=${encodeURIComponent(category.handle)}`

/**
 * The category being viewed on the store page. The live facet filters win
 * (the store rewrites the URL to them as soon as they change); `?category=`
 * is read for the first render of a link from the bar or menu.
 */
const useActiveCategory = (categories: StoreCategoryNode[]) => {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.toString()

  return useMemo(() => {
    // Paths look like /<countryCode>/store.
    if (pathname.split("/").filter(Boolean)[1] !== "store") return null

    const params = new URLSearchParams(query)
    const selected: string[] = []
    params.forEach((value, key) => {
      if (FACET_PARAM.test(key)) selected.push(value)
    })

    if (selected.length) {
      const state = resolveCategoryState(categories, selected)
      return state.kind === "single" ? state.category : null
    }

    const handle = params.get("category")
    return handle
      ? (categories.find((category) => category.handle === handle) ?? null)
      : null
  }, [categories, pathname, query])
}

type BranchProps = {
  nodes: StoreCategoryNode[]
  childrenByParent: Map<string, StoreCategoryNode[]>
  activeId: string | null
  depth: number
  onSelect: () => void
}

/** Sub-categories of one root, at any depth. */
const CategoryBranch = ({
  nodes,
  childrenByParent,
  activeId,
  depth,
  onSelect,
}: BranchProps) => (
  <ul
    className={clx(
      "flex flex-col",
      depth > 1 && "ml-3 border-l border-white/[0.07] pl-3"
    )}
  >
    {nodes.map((node) => {
      const isActive = node.id === activeId
      const children = childrenByParent.get(node.id) ?? []

      return (
        <li key={node.id}>
          <LocalizedClientLink
            href={categoryHref(node)}
            onClick={onSelect}
            aria-current={isActive ? "page" : undefined}
            data-testid="category-menu-link"
            className={clx(
              "group flex items-center gap-2.5 py-1.5 text-[13px] leading-[1.35] transition-colors duration-300 [overflow-wrap:anywhere] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              isActive ? "text-white" : "text-zinc-400 hover:text-white"
            )}
          >
            <span
              aria-hidden="true"
              className={clx(
                "h-1 w-1 shrink-0 transition-colors duration-300",
                isActive
                  ? "bg-white"
                  : "bg-white/20 group-hover:bg-white/60"
              )}
            />
            <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-0.5">
              {node.label}
            </span>
          </LocalizedClientLink>

          {children.length > 0 && (
            <CategoryBranch
              nodes={children}
              childrenByParent={childrenByParent}
              activeId={activeId}
              depth={depth + 1}
              onSelect={onSelect}
            />
          )}
        </li>
      )
    })}
  </ul>
)

/**
 * Secondary sticky bar under the main navbar: a CATEGORIES mega-menu on the
 * left and a draggable one-line slider of the top-level categories on the
 * right. Everything shown comes from `categories` (Medusa, localized labels).
 */
const CategoryBarClient = ({
  categories,
}: {
  categories: StoreCategoryNode[]
}) => {
  const t = useT()
  const panelId = useId()
  const rootRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const pathname = usePathname()
  const searchParams = useSearchParams()
  const routeKey = `${pathname}?${searchParams.toString()}`

  // The menu is open for one specific URL, so any navigation closes it
  // without an effect.
  const [openKey, setOpenKey] = useState<string | null>(null)
  const open = openKey === routeKey
  const close = useCallback(() => setOpenKey(null), [])

  const active = useActiveCategory(categories)

  const { roots, childrenByParent } = useMemo(() => {
    const ids = new Set(categories.map((category) => category.id))
    const byParent = new Map<string, StoreCategoryNode[]>()
    const topLevel: StoreCategoryNode[] = []

    for (const category of categories) {
      // A category whose parent is not in the list (for example an inactive
      // parent) is treated as top level so it never disappears.
      if (!category.parentId || !ids.has(category.parentId)) {
        topLevel.push(category)
        continue
      }
      const siblings = byParent.get(category.parentId) ?? []
      siblings.push(category)
      byParent.set(category.parentId, siblings)
    }

    return { roots: topLevel, childrenByParent: byParent }
  }, [categories])

  const activeCategoryId = active?.id ?? null
  const activeRootId = active
    ? (getAncestry(categories, active)[0]?.id ?? active.id)
    : null

  // Outside click and Escape close the menu.
  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      close()
      triggerRef.current?.focus()
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, close])

  return (
    <nav
      ref={rootRef}
      dir="ltr"
      aria-label={t("layout.categoryBar.navLabel")}
      data-testid="category-bar"
      className="relative w-full font-sans text-white"
    >
      {/* Bar surface */}
      <div className="relative border-b border-white/[0.09] bg-[#0b0c0f]/90 backdrop-blur-2xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.035),transparent_60%)]"
        />

        <div className="relative mx-auto flex w-full max-w-[1600px] items-stretch px-4 sm:px-6 lg:px-8">
          {/* Left: CATEGORIES trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpenKey(open ? null : routeKey)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-haspopup="true"
            data-testid="category-menu-trigger"
            className={clx(
              "group relative flex shrink-0 items-center gap-2 border-x border-white/[0.09] px-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors xsmall:gap-2.5 xsmall:px-3.5 xsmall:tracking-[0.2em] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 rtl:tracking-normal small:px-5",
              open
                ? "bg-white/[0.08] text-white"
                : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
            )}
          >
            <span
              aria-hidden="true"
              className={clx(
                "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent transition-opacity duration-300",
                open ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}
            />

            {/* Grid icon */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 shrink-0"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <rect x="4" y="4" width="6.5" height="6.5" />
              <rect x="13.5" y="4" width="6.5" height="6.5" />
              <rect x="4" y="13.5" width="6.5" height="6.5" />
              <rect x="13.5" y="13.5" width="6.5" height="6.5" />
            </svg>

            <span>{t("layout.categoryBar.label")}</span>

            {/* Chevron */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className={clx(
                "h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-300 group-hover:text-white",
                open && "rotate-180 text-white"
              )}
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {/* Right: category block slider */}
          <CategorySlider
            categories={roots}
            activeId={activeCategoryId}
            activeRootId={activeRootId}
          />
        </div>
      </div>

      {/* Mega-menu panel. A sibling of the blurred bar, so it blurs the page. */}
      <div
        id={panelId}
        inert={!open}
        aria-hidden={!open}
        data-testid="category-menu-panel"
        className={clx(
          "absolute inset-x-0 top-full z-10 border-b border-white/[0.10] bg-[#0a0b0e]/95 shadow-[0_28px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1 opacity-0"
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.18] to-transparent"
        />

        <div className="mx-auto max-h-[min(70dvh,640px)] w-full max-w-[1600px] overflow-y-auto overscroll-contain px-4 py-7 [scrollbar-color:rgba(255,255,255,0.18)_transparent] [scrollbar-width:thin] sm:px-6 lg:px-8">
          {/* Panel heading */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-5 bg-white/50" />
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-500 rtl:tracking-normal">
                FORSTEK <span className="text-zinc-700">/</span>{" "}
                {t("layout.categoryBar.menuTitle")}
              </span>
            </div>

            <LocalizedClientLink
              href="/store"
              onClick={close}
              data-testid="category-menu-all"
              className="group inline-flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rtl:tracking-normal"
            >
              {t("layout.categoryBar.allProducts")}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="rtl-flip h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </LocalizedClientLink>
          </div>

          {/* Categories and sub-categories */}
          <ul className="grid grid-cols-1 gap-x-10 gap-y-8 xsmall:grid-cols-2 small:grid-cols-3 medium:grid-cols-4">
            {roots.map((root, index) => {
              const isActive = root.id === activeCategoryId
              const children = childrenByParent.get(root.id) ?? []

              return (
                <li key={root.id} className="min-w-0 border-t border-white/[0.09] pt-4">
                  <LocalizedClientLink
                    href={categoryHref(root)}
                    onClick={close}
                    aria-current={isActive ? "page" : undefined}
                    data-testid="category-menu-link"
                    className={clx(
                      "group flex items-baseline gap-3 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                      isActive ? "text-white" : "text-zinc-200 hover:text-white"
                    )}
                  >
                    <span className="shrink-0 font-mono text-[9px] tabular-nums tracking-[0.16em] text-zinc-600 transition-colors duration-300 group-hover:text-zinc-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 text-[15px] font-semibold leading-[1.25] tracking-[-0.02em] [overflow-wrap:anywhere]">
                      {root.label}
                    </span>
                  </LocalizedClientLink>

                  {children.length > 0 && (
                    <div className="mt-3">
                      <CategoryBranch
                        nodes={children}
                        childrenByParent={childrenByParent}
                        activeId={activeCategoryId}
                        depth={1}
                        onSelect={close}
                      />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default CategoryBarClient
