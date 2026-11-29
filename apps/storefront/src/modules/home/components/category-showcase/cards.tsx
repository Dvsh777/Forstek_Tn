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
 * One card per pillar. They share the FORSTEK glass frame and hairlines, and
 * each has its own composition, badge, artwork and hover behaviour:
 * Clothing is a fitting table (tape measure, fabric, stitching and a garment on
 * its hanger), Sports a scoreboard (stripes and a meter), Electronics a circuit
 * blueprint (traces and a scan line), Lifestyle a framed room (floor plan and
 * lamp light).
 * Each one is pictured by a drawing from ./emblems, never a product photo.
 * Keep new backgrounds as quiet as the others so no card outweighs the rest.
 */
export type CategoryCardProps = {
  href: string
  index: string
  badge: string
  name: string
  examples: string
}

const frameClass =
  "group relative flex h-full flex-col border border-white/[0.11] bg-white/[0.025] p-2 backdrop-blur-2xl transition-[transform,border-color,background-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-white/40 hover:bg-white/[0.055] hover:shadow-[0_22px_60px_rgba(0,0,0,0.55)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"

const stageClass =
  "relative isolate aspect-square overflow-hidden border border-white/[0.09] bg-[#0c0d0f]"

const arrowBoxClass =
  "flex h-10 w-10 shrink-0 items-center justify-center border border-white/[0.15] bg-white/[0.035] transition-[background-color,border-color,color,box-shadow] duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black group-hover:shadow-[0_0_35px_rgba(255,255,255,0.15)]"

const nameClass =
  "text-base font-semibold leading-tight [overflow-wrap:anywhere] small:text-2xl"

const examplesClass =
  "text-xs leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-200 small:text-sm"

const ClothingCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <LocalizedClientLink
    href={href}
    data-testid="hero-category-link"
    className={frameClass}
  >
    <div className={stageClass}>
      <StageLight />

      {/* Woven fabric */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(45deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_5px),repeating-linear-gradient(-45deg,rgba(255,255,255,0.015)_0_1px,transparent_1px_5px)]"
      />

      <div className="absolute inset-y-0 left-5 right-0">
        <GarmentEmblem />
      </div>

      {/* Tape measure: a long mark every fifth tick */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-5 border-r border-white/20 bg-[#0b0c0f]"
      >
        <div className="h-full w-3 bg-repeat-y transition-[background-position] duration-700 [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:12px_40px,6px_8px] group-hover:[background-position:0_40px]" />
      </div>

      {/* Stitching */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-[30px] right-2.5 top-2.5 h-[calc(100%-20px)] w-[calc(100%-40px)] overflow-visible text-white/25 transition-colors duration-500 group-hover:text-white/70"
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

      <Glint />

      {/* Swing tag */}
      <span className="absolute left-[38px] top-[18px] z-20 flex origin-left small:left-10 small:top-5 items-center gap-2 border border-white/25 bg-black/80 px-2 py-1 text-xs backdrop-blur-md transition-transform duration-500 group-hover:-rotate-6">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full border border-white/70"
        />
        <span className="font-mono tabular-nums text-zinc-400">{index}</span>
        <span>{badge}</span>
      </span>
    </div>

    <div className="flex flex-1 flex-col gap-2 px-1.5 pb-1.5 pt-4 small:px-2">
      <h3 className={clx(nameClass, "tracking-tight")}>{name}</h3>
      <p className={examplesClass}>{examples}</p>
      <span className="mt-auto flex items-center gap-3 pt-3">
        {/* A thread that leads to the action */}
        <svg
          aria-hidden="true"
          className="h-px min-w-0 flex-1 overflow-visible text-white/25 transition-colors duration-500 group-hover:text-white/70"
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
        <span className={arrowBoxClass}>
          <ArrowIcon />
        </span>
      </span>
    </div>
  </LocalizedClientLink>
)

const SportsCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <LocalizedClientLink
    href={href}
    data-testid="hero-category-link"
    className={frameClass}
  >
    <div className="flex flex-col gap-3 px-1.5 pb-4 pt-1.5 small:px-2">
      <div className="flex items-center justify-between gap-2">
        <span className="-skew-x-12 bg-white px-2.5 py-1 text-xs font-bold text-black transition-transform duration-300 group-hover:translate-x-1">
          <span className="inline-flex skew-x-12 gap-2">
            <span className="font-mono tabular-nums">{index}</span>
            <span>{badge}</span>
          </span>
        </span>
        <span className={arrowBoxClass}>
          <ArrowIcon />
        </span>
      </div>
      <h3
        className={clx(
          nameClass,
          "font-bold uppercase italic tracking-tight rtl:not-italic"
        )}
      >
        {name}
      </h3>
      <p className={examplesClass}>{examples}</p>
    </div>

    <div className={clx(stageClass, "mt-auto")}>
      <StageLight />

      {/* Speed stripes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-[background-position] duration-1000 ease-out [background-image:repeating-linear-gradient(115deg,transparent_0_22px,rgba(255,255,255,0.045)_22px_32px)] [background-size:200%_100%] group-hover:[background-position:100%_0]"
      />

      <DumbbellEmblem />

      <Glint />

      {/* Meter that fills segment by segment */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 flex gap-1 border-t border-white/15 bg-black/80 p-2"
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
    </div>
  </LocalizedClientLink>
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
  <LocalizedClientLink
    href={href}
    data-testid="hero-category-link"
    className={frameClass}
  >
    <div className={stageClass}>
      <StageLight />

      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:24px_24px]"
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
        className="pointer-events-none absolute inset-2 z-10 text-white/70 transition-[inset,color] duration-500 group-hover:inset-5 group-hover:text-white"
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

      <span className="absolute bottom-0 left-0 z-20 flex items-center gap-2 border-r border-t border-white/25 bg-black/85 px-2.5 py-1.5 font-mono text-xs">
        <span className="tabular-nums text-zinc-400">[{index}]</span>
        <span>{badge}</span>
      </span>
    </div>

    {/* Specification sheet: ruled rows and a divided action cell */}
    <div className="mt-2 flex flex-1 flex-col border border-white/[0.11]">
      <h3
        className={clx(
          nameClass,
          "border-b border-white/[0.11] p-2.5 tracking-tight small:p-3"
        )}
      >
        {name}
      </h3>
      <div className="flex flex-1 items-stretch">
        <p className={clx(examplesClass, "min-w-0 flex-1 p-2.5 small:p-3")}>
          {examples}
        </p>
        <span className="flex w-10 shrink-0 items-center justify-center border-l border-white/[0.11] transition-colors duration-500 group-hover:bg-white group-hover:text-black small:w-12">
          <ArrowIcon />
        </span>
      </div>
    </div>
  </LocalizedClientLink>
)

const LifestyleCard = ({
  href,
  index,
  badge,
  name,
  examples,
}: CategoryCardProps) => (
  <LocalizedClientLink
    href={href}
    data-testid="hero-category-link"
    className={frameClass}
  >
    <div className={stageClass}>
      {/* Floor plan with a door that swings open */}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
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
      <div className="absolute inset-[13%] overflow-hidden border border-white/30 bg-[#111114] shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105">
        <StageLight />
        <LampEmblem />
        <Glint />
      </div>

      {/* Lamp light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.35),transparent_65%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
    </div>

    <div className="flex flex-1 flex-col items-center gap-2 px-1.5 pb-1.5 pt-3 text-center small:px-2">
      <span className="flex w-full items-center gap-2 text-xs">
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-white/20 transition-colors duration-500 group-hover:bg-white/60"
        />
        <span className="font-mono tabular-nums text-zinc-400">{index}</span>
        <span>{badge}</span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-white/20 transition-colors duration-500 group-hover:bg-white/60"
        />
      </span>
      {/* `!text-center` keeps these centred in Arabic too. */}
      <h3 className={clx(nameClass, "!text-center font-medium")}>{name}</h3>
      <p className={clx(examplesClass, "!text-center")}>{examples}</p>
      <span className="mt-auto pt-2">
        <span className={clx(arrowBoxClass, "rounded-full")}>
          <ArrowIcon />
        </span>
      </span>
    </div>
  </LocalizedClientLink>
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
