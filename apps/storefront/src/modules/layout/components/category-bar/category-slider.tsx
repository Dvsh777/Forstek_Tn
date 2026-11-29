"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { useT } from "@lib/i18n/provider"
import type { StoreCategoryNode } from "@lib/util/store-categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"

/** Pointer travel (px) before a press on the track counts as a drag. */
const DRAG_THRESHOLD = 5

type CategorySliderProps = {
  categories: StoreCategoryNode[]
  /** The category being viewed (exact match), if any. */
  activeId: string | null
  /** The slider block that contains the category being viewed, if any. */
  activeRootId: string | null
}

const arrowClass =
  "group relative hidden w-9 shrink-0 items-center justify-center text-zinc-400 transition-colors duration-300 hover:bg-white/[0.05] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 disabled:pointer-events-none disabled:text-zinc-700 xsmall:flex small:w-10"

/**
 * One horizontal track of category blocks: arrows, mouse drag, wheel and touch
 * scrolling. The track is always left to right (the page layout is not
 * mirrored in Arabic), so the arrows are physical left and right and are not
 * flipped.
 */
const CategorySlider = ({
  categories,
  activeId,
  activeRootId,
}: CategorySliderProps) => {
  const t = useT()
  const trackRef = useRef<HTMLUListElement>(null)
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    pressed: false,
    moved: false,
  })
  const [edges, setEdges] = useState({ canPrev: false, canNext: false })

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const canPrev = track.scrollLeft > 1
    const canNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 1

    setEdges((previous) =>
      previous.canPrev === canPrev && previous.canNext === canNext
        ? previous
        : { canPrev, canNext }
    )
  }, [])

  // Keeps the arrow states in step with scrolling, resizing and new content.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    track.addEventListener("scroll", schedule, { passive: true })
    const observer = new ResizeObserver(schedule)
    observer.observe(track)

    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", schedule)
      observer.disconnect()
    }
  }, [measure, categories])

  // Brings the block of the category being viewed into view in the track.
  useEffect(() => {
    const track = trackRef.current
    if (!track || !activeRootId) return

    const item = Array.from(
      track.querySelectorAll<HTMLElement>("[data-category-id]")
    ).find((element) => element.dataset.categoryId === activeRootId)
    if (!item) return

    const target = item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2
    track.scrollTo({ left: Math.max(0, target), behavior: "auto" })
  }, [activeRootId])

  const slide = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return

    const first = track.firstElementChild as HTMLElement | null
    const itemWidth = first?.offsetWidth || track.clientWidth
    // Moves by the blocks in view minus one, so the last block of the old view
    // stays visible and the track reads as one continuous line.
    const step = Math.max(1, Math.round(track.clientWidth / itemWidth) - 1)
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    track.scrollBy({
      left: direction * itemWidth * step,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  // Mouse drag-to-scroll. Touch and trackpad use the browser's own scrolling.
  const onPointerDown = (event: React.PointerEvent<HTMLUListElement>) => {
    const track = trackRef.current
    if (!track || event.pointerType !== "mouse" || event.button !== 0) return

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      pressed: true,
      moved: false,
    }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!track || !drag.pressed || event.pointerId !== drag.pointerId) return

    const delta = event.clientX - drag.startX

    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return
      drag.moved = true
      track.setPointerCapture(event.pointerId)
      track.dataset.dragging = "true"
    }

    track.scrollLeft = drag.startScroll - delta
  }

  const endDrag = (event: React.PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!drag.pressed) return

    drag.pressed = false

    if (track) {
      delete track.dataset.dragging
      if (track.hasPointerCapture(event.pointerId)) {
        track.releasePointerCapture(event.pointerId)
      }
    }
  }

  // A drag that ends over a block must not open that block's link.
  const onClickCapture = (event: React.MouseEvent<HTMLUListElement>) => {
    if (!dragRef.current.moved) return

    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  return (
    <div className="flex min-w-0 flex-1 items-stretch" dir="ltr">
      <button
        type="button"
        onClick={() => slide(-1)}
        disabled={!edges.canPrev}
        aria-label={t("layout.categoryBar.previous")}
        data-testid="category-bar-prev"
        className={clx(arrowClass, "border-r border-white/[0.09]")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m14.5 6-6 6 6 6" />
        </svg>
      </button>

      <ul
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        data-testid="category-bar-track"
        className="no-scrollbar relative m-0 flex min-w-0 flex-1 cursor-grab list-none flex-nowrap overflow-x-auto overscroll-x-contain p-0 data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none"
      >
        {categories.map((category, index) => {
          const isExact = category.id === activeId
          const isActive = category.id === activeRootId

          return (
            <li
              key={category.id}
              data-category-id={category.id}
              className="relative flex min-w-[6.5rem] shrink-0 grow-0 basis-[46%] border-r border-white/[0.07] xsmall:min-w-[8rem] xsmall:basis-1/3 small:basis-1/5"
            >
              <LocalizedClientLink
                href={`/store?category=${encodeURIComponent(category.handle)}`}
                draggable={false}
                aria-current={isExact ? "page" : isActive ? "true" : undefined}
                data-testid="category-bar-link"
                className={clx(
                  "group relative flex min-h-[46px] w-full items-center gap-2 px-3 py-2.5 transition-colors xsmall:gap-3 xsmall:px-4 duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60",
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                )}
              >
                <span
                  className={clx(
                    "hidden shrink-0 font-mono text-[9px] tabular-nums tracking-[0.16em] transition-colors duration-300 xsmall:inline",
                    isActive
                      ? "text-white"
                      : "text-zinc-600 group-hover:text-zinc-300"
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 text-[12px] font-medium leading-[1.3] [overflow-wrap:anywhere]">
                  {category.label}
                </span>

                {/* Hairline that draws in on hover and stays on the active block */}
                <span
                  aria-hidden="true"
                  className={clx(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </LocalizedClientLink>
            </li>
          )
        })}
      </ul>

      <button
        type="button"
        onClick={() => slide(1)}
        disabled={!edges.canNext}
        aria-label={t("layout.categoryBar.next")}
        data-testid="category-bar-next"
        className={clx(arrowClass, "border-x border-white/[0.09]")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9.5 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  )
}

export default CategorySlider
