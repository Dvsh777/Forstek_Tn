"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { clx } from "@modules/common/components/ui"

/** Pointer travel (px) before a press on the track counts as a drag. */
const DRAG_THRESHOLD = 5

type CarouselProps = {
  headingId: string
  title: string
  previousLabel: string
  nextLabel: string
  /** The "view all" link, rendered by the server component. */
  action: React.ReactNode
  /** The product cards, one `li` each. */
  children: React.ReactNode
}

const buttonClass =
  "group/arrow flex h-11 w-11 items-center justify-center border border-white/[0.15] bg-white/[0.035] text-white backdrop-blur-xl transition-[transform,background-color,border-color,color,box-shadow] duration-300 hover:border-white hover:bg-white hover:text-black hover:shadow-[0_0_35px_rgba(255,255,255,0.15)] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"

const chevronProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

/**
 * Horizontal product track: arrows that step one card and wrap around at both
 * ends, mouse drag, and trackpad and touch scrolling. The track is always left
 * to right (the page layout is not mirrored in Arabic), so the two arrows are
 * physical left and right and are not flipped.
 */
const Carousel = ({
  headingId,
  title,
  previousLabel,
  nextLabel,
  action,
  children,
}: CarouselProps) => {
  const trackRef = useRef<HTMLUListElement>(null)
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startScroll: 0,
    pressed: false,
    moved: false,
  })
  const [canScroll, setCanScroll] = useState(false)

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    setCanScroll(track.scrollWidth - track.clientWidth > 1)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new ResizeObserver(measure)
    observer.observe(track)
    measure()

    return () => observer.disconnect()
  }, [measure, children])

  const step = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return

    const max = track.scrollWidth - track.clientWidth
    const current = track.scrollLeft
    const stops = Array.from(track.children, (item) =>
      Math.min((item as HTMLElement).offsetLeft, max)
    )

    let target: number

    if (direction === 1) {
      target =
        current >= max - 2 ? 0 : stops.find((stop) => stop > current + 2) ?? max
    } else {
      target =
        current <= 2
          ? max
          : stops.reverse().find((stop) => stop < current - 2) ?? 0
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    track.scrollTo({
      left: target,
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

    // The click that ends a drag fires before this runs, so it is still blocked
    // while a later click (mouse or keyboard) is not.
    window.setTimeout(() => {
      drag.moved = false
    }, 0)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current
    const track = trackRef.current
    if (!track || !drag.pressed || event.pointerId !== drag.pointerId) return

    // The button was released outside the track before the drag began.
    if (event.buttons === 0) {
      endDrag(event)
      return
    }

    const delta = event.clientX - drag.startX

    if (!drag.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return
      drag.moved = true
      track.setPointerCapture(event.pointerId)
      track.dataset.dragging = "true"
    }

    track.scrollLeft = drag.startScroll - delta
  }

  // A drag that ends over a card must not open that card's link.
  const onClickCapture = (event: React.MouseEvent<HTMLUListElement>) => {
    if (!dragRef.current.moved) return

    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  return (
    <>
      <div className="fk-reveal-item mb-5 flex flex-wrap items-center justify-between gap-4">
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-tight small:text-3xl"
        >
          {title}
        </h2>

        <div className="flex flex-wrap items-center gap-4">
          {action}

          {canScroll && (
            <div className="flex gap-2" dir="ltr">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={previousLabel}
                data-testid="product-strip-prev"
                className={buttonClass}
              >
                <svg
                  {...chevronProps}
                  className="h-4 w-4 transition-transform duration-300 group-hover/arrow:-translate-x-0.5"
                >
                  <path d="m14.5 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={nextLabel}
                data-testid="product-strip-next"
                className={buttonClass}
              >
                <svg
                  {...chevronProps}
                  className="h-4 w-4 transition-transform duration-300 group-hover/arrow:translate-x-0.5"
                >
                  <path d="m9.5 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      <div dir="ltr">
        <ul
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
          data-testid="product-strip-track"
          className={clx(
            // Snapping is for touch; with a mouse it would fight the drag.
            "no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain py-2 [@media(pointer:fine)]:snap-none",
            canScroll &&
              "cursor-grab select-none data-[dragging=true]:cursor-grabbing data-[dragging=true]:[&_a]:cursor-grabbing"
          )}
        >
          {children}
        </ul>
      </div>
    </>
  )
}

export default Carousel
