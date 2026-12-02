
"use client"

import { MagnifyingGlass } from "@medusajs/icons"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import type { SearchClient } from "instantsearch.js"

import {
  Configure,
  InstantSearch,
  useHits,
  useInstantSearch,
  useSearchBox,
} from "react-instantsearch"

import { useT } from "@lib/i18n/provider"
import useSearchSettled from "@lib/hooks/use-search-settled"
import useToggleState from "@lib/hooks/use-toggle-state"
import { PRODUCT_INDEX_NAME, searchClient } from "@lib/search-client"

import SearchDrawer from "./drawer"
import SearchHit, { ProductHit } from "./hit"

const HITS_PER_PAGE = 12
const DEBOUNCE_MS = 250

const SearchPanel = ({ onNavigate }: { onNavigate: () => void }) => {
  const t = useT()
  const timer = useRef<number | undefined>(undefined)

  const queryHook = useCallback(
    (nextQuery: string, search: (value: string) => void) => {
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(
        () => search(nextQuery),
        DEBOUNCE_MS
      )
    },
    []
  )

  const { query, refine } = useSearchBox({ queryHook })
  const { items } = useHits<ProductHit>()
  const { status, error } = useInstantSearch()
  const { isSettled } = useSearchSettled()

  const [inputValue, setInputValue] = useState(query)

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [])

  const hasInput = Boolean(inputValue.trim())
  const isPending = inputValue.trim() !== query.trim()
  const hasResults = Boolean(query.trim()) && items.length > 0

  return (
    <>
      {/* Search input */}
      <div className="px-6 pb-5 pt-6">
        <label
          htmlFor="forstek-search-input"
          className="mb-3 block font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600"
        >
          {t("layout.search.whatAreYouLookingFor")}
        </label>

        <div className="group flex items-center gap-3 border-b border-white/20 pb-4 transition-colors focus-within:border-white">
          <MagnifyingGlass className="h-5 w-5 shrink-0 text-zinc-500 transition-colors group-focus-within:text-white" />

          <input
            id="forstek-search-input"
            type="search"
            value={inputValue}
            onChange={(event) => {
              const value = event.target.value
              setInputValue(value)
              refine(value)
            }}
            placeholder={t("layout.search.placeholder")}
            aria-label={t("layout.search.ariaLabel")}
            autoFocus
            className="w-full bg-transparent text-[15px] font-medium text-white outline-none placeholder:text-zinc-700"
            data-testid="search-input"
          />

          {hasInput && (
            <button
              type="button"
              onClick={() => {
                setInputValue("")
                refine("")
              }}
              className="shrink-0 text-[10px] uppercase tracking-widest text-zinc-600 transition-colors hover:text-white"
            >
              {t("layout.search.clear")}
            </button>
          )}
        </div>
      </div>

      {/* Results heading */}
      <div className="flex items-center justify-between border-y border-white/[0.07] px-6 py-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
          {hasInput
            ? t("layout.search.searchResults")
            : t("layout.search.productDiscovery")}
        </span>

        {hasResults && isSettled && (
          <span className="font-mono text-[9px] text-zinc-600">
            {t("layout.search.resultsCount", { count: items.length })}
          </span>
        )}
      </div>

      {/* Results */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        {!hasInput ? (
          <div
            className="flex flex-col items-center justify-center px-8 py-20 text-center"
            data-testid="search-empty"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center border border-white/[0.09] bg-white/[0.02]">
              <MagnifyingGlass className="h-6 w-6 text-zinc-600" />
            </div>

            <p className="text-sm font-medium text-zinc-300">
              {t("layout.search.findSomething")}
            </p>

            <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-zinc-600">
              {t("layout.search.hint")}
            </p>
          </div>
        ) : status === "error" ? (
          <div
            className="px-6 py-12 text-center"
            data-testid="search-error"
          >
            <p className="text-sm text-red-400">
              {t("layout.search.couldntSearch")}
            </p>
            <p className="mt-2 break-words text-xs text-zinc-600">
              {error?.message || t("layout.search.tryAgain")}
            </p>
          </div>
        ) : !isSettled || isPending ? (
          <div
            className="flex items-center justify-center gap-3 px-6 py-14"
            data-testid="search-loading"
          >
            <span className="h-4 w-4 animate-spin border border-white/20 border-t-white" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              {t("layout.search.searching")}
            </span>
          </div>
        ) : hasResults ? (
          <ul data-testid="search-results">
            {items.map((hit) => (
              <SearchHit
                key={hit.objectID}
                hit={hit}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        ) : (
          <div
            className="px-6 py-14 text-center"
            data-testid="search-no-results"
          >
            <p className="text-sm font-medium text-zinc-300">
              {t("layout.search.noProducts")}
            </p>

            <p className="mt-2 break-words text-xs text-zinc-600">
              {t("layout.search.noResultsFor", { query })}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

const Search = () => {
  const t = useT()
  const { state: isOpen, open, close } = useToggleState()

  const { countryCode } = useParams<{ countryCode: string }>()

  return (
    <>
      {/* Header search bar: an icon on mobile, an input-style bar from the small breakpoint up. It opens the drawer. */}
      <div className="flex h-full min-w-0 flex-1 items-center justify-center border-l border-white/[0.09] small:justify-stretch small:px-4">
        <Link
          href={`/${countryCode}/search`}
          onClick={(event) => {
            event.preventDefault()
            open()
          }}
          aria-label={t("layout.search.ariaLabel")}
          title={t("layout.search.ariaLabel")}
          className="group relative flex h-full w-full min-w-0 items-center justify-center gap-3 text-zinc-300 transition-colors duration-300 hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 small:h-10 small:justify-start small:border small:border-white/[0.12] small:bg-white/[0.03] small:px-3.5 small:hover:border-white/30"
          data-testid="nav-search-button"
        >
          <MagnifyingGlass className="h-[17px] w-[17px] shrink-0 transition-transform duration-300 group-hover:scale-110" />
          <span className="hidden min-w-0 flex-1 truncate text-start text-[12px] font-normal normal-case tracking-normal text-zinc-500 transition-colors group-hover:text-zinc-300 small:block">
            {t("layout.search.placeholder")}
          </span>
        </Link>
      </div>

      {/* Search drawer */}
      <SearchDrawer isOpen={isOpen} close={close}>
        <InstantSearch
          indexName={PRODUCT_INDEX_NAME}
          searchClient={searchClient as unknown as SearchClient}
          future={{ preserveSharedStateOnUnmount: true }}
        >
          <Configure hitsPerPage={HITS_PER_PAGE} />
          <SearchPanel onNavigate={close} />
        </InstantSearch>
      </SearchDrawer>
    </>
  )
}

export default Search
