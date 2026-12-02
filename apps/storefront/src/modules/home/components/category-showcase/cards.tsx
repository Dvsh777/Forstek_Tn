import { VerticalKey } from "@lib/util/verticals"
import { clx } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ArrowIcon from "@modules/home/components/arrow-icon"
import Glint from "@modules/home/components/glint"

import {
  ChipEmblem,
  DumbbellEmblem,
  GarmentEmblem,
  LampEmblem,
  StageLight,
} from "./emblems"

/**
 * One card per pillar. A card has no shell of its own: a square animated stage
 * and a caption sit directly on the page background. All four share that
 * anatomy and its typography; what differs is the stage, with its own badge,
 * artwork and hover behaviour:
 * Clothing is a fitting table (tape measure, fabric, stitching and a garment on
 * its hanger), Sports a scoreboard (stripes and a meter), Electronics a circuit
 * blueprint (traces and a scan line), Lifestyle a framed room (floor plan and
 * lamp light).
 * Each one is pictured by a drawing from ./emblems, never a product photo.
 * Keep stages free of outer borders and fills, and keep new backgrounds as
 * quiet as the others so no card outweighs the rest.
 */
export type CategoryCardProps = {
  href: string
  index: string
  badge: string
  name: string
  examples: string
}

/** Dissolves a stage texture into the page before it reaches a hard edge. */
const fadeClass =
  "[mask-image:radial-gradient(closest-side,black_55%,transparent)]"

const CardShell = ({
  href,
  name,
  examples,
  thread,
  children,
}: Pick<CategoryCardProps, "href" | "name" | "examples"> & {
  /** Fills the room between the title and the arrow. */
  thread?: React.ReactNode
  /** The stage contents. */
  children: React.ReactNode
}) => (
  <LocalizedClientLink
    href={href}
    data-testid="hero-category-link"
    className="group flex flex-col transition-transform duration-500 hover:-translate-y-1.5 active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#040507]"
  >
    <div className="relative isolate aspect-square overflow-hidden">
      {children}
    </div>

    <div className="flex items-start gap-2 pt-3">
      <h3
        className={clx(
          "min-w-0 text-base font-semibold leading-6 tracking-tight [overflow-wrap:anywhere] small:text-xl small:leading-8",
          !thread && "flex-1"
        )}
      >
        {name}
      </h3>
      {thread}
      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-zinc-300 transition-[background-color,color,box-shadow] duration-500 group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_35px_rgba(255,255,255,0.15)] small:h-8 small:w-8">
        <ArrowIcon />
      </span>
    </div>
    <p className="mt-1 text-xs leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200 small:text-sm">
      {examples}
    </p>
  </LocalizedClientLink>
)

const ClothingCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <CardShell
    href={href}
    name={name}
    examples={examples}
    thread={
      // A thread that leads to the action. In Arabic it moves ahead of the
      // title, so the title stays right-aligned like on the other cards.
      <svg
        aria-hidden="true"
        className="mt-3 h-px min-w-0 flex-1 overflow-visible text-white/25 transition-colors duration-500 group-hover:text-white/70 rtl:order-first small:mt-4"
      >
        <line
          className="fk-stitch"
          x1="0"
          y1="0.5"
          x2="100%"
          y2="0.5"
          stroke="currentColor"
          strokeDasharray="4 3"
        />
      </svg>
    }
  >
    <StageLight />

    {/* Woven fabric */}
    <div
      aria-hidden="true"
      className={clx(
        "pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_5px),repeating-linear-gradient(-45deg,rgba(255,255,255,0.015)_0_1px,transparent_1px_5px)]",
        fadeClass
      )}
    />

    <div className="absolute inset-y-0 left-5 right-0">
      <GarmentEmblem />
    </div>

    {/* Tape measure: a long mark every fifth tick */}
    <div
      aria-hidden="true"
      className="absolute inset-y-0 left-0 w-5 border-r border-white/20"
    >
      <div className="h-full w-3 bg-repeat-y transition-[background-position] duration-700 [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:12px_40px,6px_8px] group-hover:[background-position:0_40px]" />
    </div>

    {/* Stitching */}
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute bottom-px left-[30px] right-px top-px h-[calc(100%-2px)] w-[calc(100%-31px)] overflow-visible text-white/25 transition-colors duration-500 group-hover:text-white/70"
    >
      <rect
        className="fk-stitch"
        width="100%"
        height="100%"
        fill="none"
        stroke="currentColor"
        strokeDasharray="4 3"
      />
    </svg>

    <Glint className={fadeClass} />

    {/* Swing tag */}
    <span className="absolute left-[38px] top-2.5 z-20 flex origin-left items-center gap-2 border border-white/25 bg-black/80 px-2 py-1 text-xs backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6 small:left-10 small:top-3">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full border border-white/70"
      />
      <span className="font-mono tabular-nums text-zinc-400">{index}</span>
      <span>{badge}</span>
    </span>
  </CardShell>
)

const SportsCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <CardShell href={href} name={name} examples={examples}>
    <StageLight />

    {/* Speed stripes */}
    <div
      aria-hidden="true"
      className={clx(
        "pointer-events-none absolute inset-0 transition-[background-position] duration-1000 ease-out [background-image:repeating-linear-gradient(115deg,transparent_0_22px,rgba(255,255,255,0.06)_22px_32px)] [background-size:200%_100%] group-hover:[background-position:100%_0]",
        fadeClass
      )}
    />

    <DumbbellEmblem />

    <Glint className={fadeClass} />

    <span className="absolute left-1 top-2.5 z-20 -skew-x-12 bg-white px-2.5 py-1 text-xs font-bold text-black transition-transform duration-300 group-hover:translate-x-1 small:top-3">
      <span className="flex skew-x-12 gap-2">
        <span className="font-mono tabular-nums">{index}</span>
        <span>{badge}</span>
      </span>
    </span>

    {/* Meter that fills segment by segment */}
    <div
      aria-hidden="true"
      className="absolute inset-x-1 bottom-0 z-20 flex gap-1"
      dir="ltr"
    >
      {Array.from({ length: 10 }, (_, segment) => (
        <span
          key={segment}
          className={clx(
            "h-2 flex-1 -skew-x-[20deg] transition-colors duration-200 group-hover:bg-white",
            segment < 3 ? "bg-white/70" : "bg-white/15"
          )}
          style={{ transitionDelay: `${segment * 45}ms` }}
        />
      ))}
    </div>
  </CardShell>
)

const TRACES = [
  "M0 22H18L28 32V46",
  "M100 30H82L72 20H58V0",
  "M0 78H14L24 68H34",
  "M100 72H84V86L74 96V100",
]

const ElectronicsCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <CardShell href={href} name={name} examples={examples}>
    <StageLight />

    {/* Blueprint grid */}
    <div
      aria-hidden="true"
      className={clx(
        "pointer-events-none absolute inset-0 opacity-80 [background-image:linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:24px_24px]",
        fadeClass
      )}
    />

    {/* Circuit traces, drawn bright on hover */}
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      className="pointer-events-none absolute inset-0 h-full w-full text-white"
    >
      {TRACES.map((trace) => (
        <g key={trace}>
          <path d={trace} strokeWidth="0.6" className="opacity-25" />
          <path
            d={trace}
            pathLength={100}
            strokeWidth="1"
            className="transition-[stroke-dashoffset] duration-1000 ease-out [stroke-dasharray:100] [stroke-dashoffset:100] group-hover:[stroke-dashoffset:0]"
          />
        </g>
      ))}
    </svg>

    <ChipEmblem />

    {/* Reticle corners that close in */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 text-white/70 transition-[inset,color] duration-500 group-hover:inset-3 group-hover:text-white"
    >
      <span className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-current" />
      <span className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-current" />
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-current" />
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-current" />
    </div>

    <span
      aria-hidden="true"
      className="fk-scan pointer-events-none absolute inset-x-0 z-10 h-px bg-white shadow-[0_0_18px_4px_rgba(255,255,255,0.55)]"
    />

    <span className="absolute bottom-2.5 left-2.5 z-20 flex items-center gap-2 border border-white/25 bg-black px-2.5 py-1 font-mono text-xs">
      <span className="tabular-nums text-zinc-400">[{index}]</span>
      <span>{badge}</span>
    </span>
  </CardShell>
)

const LifestyleCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <CardShell href={href} name={name} examples={examples}>
    {/* Floor plan with a door that swings open. The view box is cropped to the
        walls so they line up with the caption. */}
    <svg
      aria-hidden="true"
      viewBox="3.5 3.5 93 93"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      className="pointer-events-none absolute inset-0 h-full w-full text-white/25"
    >
      <path d="M4 4h92v92H62M40 96H4V4M4 38h8M88 62h8M50 4v8" />
      <path
        d="M40 96V74a22 22 0 0 1 22 22"
        pathLength={100}
        strokeWidth="0.8"
        className="transition-[stroke-dashoffset,color] duration-1000 ease-out [stroke-dasharray:100] [stroke-dashoffset:55] group-hover:text-white/90 group-hover:[stroke-dashoffset:0]"
      />
    </svg>

    {/* Framed picture */}
    <div className="absolute inset-x-[13%] bottom-[13%] top-[19%] overflow-hidden border border-white/30 bg-[#040507]/55 shadow-[0_14px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105 xsmall:top-[15%]">
      <StageLight />
      <LampEmblem />
      <Glint />
    </div>

    {/* Lamp light */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_36%,rgba(255,255,255,0.28),transparent_45%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
    />

    {/* Room label between two rules */}
    <span className="absolute inset-x-3 top-1.5 z-20 flex items-center gap-2 text-xs small:top-2.5">
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-white/20 transition-colors duration-500 group-hover:bg-white/60"
      />
      <span className="flex items-center gap-2 bg-[#040507]/60 px-1.5 py-0.5 backdrop-blur-sm">
        <span className="font-mono tabular-nums text-zinc-400">{index}</span>
        <span>{badge}</span>
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-white/20 transition-colors duration-500 group-hover:bg-white/60"
      />
    </span>
  </CardShell>
)

export const CATEGORY_CARDS: Record<
  VerticalKey,
  (props: CategoryCardProps) => React.ReactNode
> = {
  clothing: ClothingCard,
  "sports-nutrition": SportsCard,
  "electronics-gadgets": ElectronicsCard,
  "lifestyle-home": LifestyleCard,
}
