import { clx } from "@modules/common/components/ui"

/**
 * The four category drawings, built to one recipe so the cards read as a set:
 * - a 100x100 grid and a similar footprint,
 * - solid shapes lit from above, outlined at 1.2,
 * - a few secondary lines at 0.7 and 60% opacity.
 * The Clothing garment swings on its hanger while hovered; the others grow
 * slightly.
 */

/** Where an emblem sits in its stage. Larger on phones, where cards are narrow. */
const boxClass =
  "left-[17%] top-[17%] h-[66%] w-[66%] xsmall:left-[22%] xsmall:top-[22%] xsmall:h-[56%] xsmall:w-[56%]"

const growClass = "group-hover:scale-105"

/**
 * The soft top light shared by all four stages. It fades out before the edges,
 * because a stage has no border to contain it.
 */
export const StageLight = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.08),transparent_48%)]"
  />
)

const Emblem = ({
  lightId,
  className,
  children,
}: {
  /** Id of the fill that shapes use: `fill={`url(#${lightId})`}`. */
  lightId: string
  className: string
  children: React.ReactNode
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={clx(
      "absolute overflow-visible text-white/55 transition-[transform,color] duration-700 group-hover:text-white/90",
      className
    )}
  >
    <defs>
      <linearGradient id={lightId} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2b2c31" />
        <stop offset="1" stopColor="#111214" />
      </linearGradient>
    </defs>
    {children}
  </svg>
)

const Detail = ({ children }: { children: React.ReactNode }) => (
  <g strokeWidth="0.7" opacity="0.6">
    {children}
  </g>
)

/** A T-shirt on a hanger. */
export const GarmentEmblem = () => {
  const lightId = "fk-emblem-clothing"

  return (
    <Emblem
      lightId={lightId}
      // Shifted down on phones to stay clear of the swing tag.
      className="left-[10%] top-[28%] h-[66%] w-[80%] xsmall:left-[22%] xsmall:top-[22%] xsmall:h-[56%] xsmall:w-[56%]"
    >
      {/* The outer group centres the drawing; the inner one is free to swing. */}
      <g transform="translate(0 7)">
        <g className="fk-sway">
          <path d="M50 31v-8.5c0-2.8 5-3.2 5-7a5 5 0 0 0-10 0" />
          <path
            fill={`url(#${lightId})`}
            d="M41 29 26.5 35.5 18 49.5l9.5 5 4.5-7V80q18 3.5 36 0V47.5l4.5 7 9.5-5-8.5-14L59 29c-4.5 2.5-13.5 2.5-18 0Z"
          />
          <path d="M41 29c2 8.5 16 8.5 18 0" />
          <Detail>
            {/* Collar rib and hems */}
            <path d="M38.3 30.2c1.8 12.6 21.6 12.6 23.4 0" />
            <path d="M19.4 47.2l9.5 5M80.6 47.2l-9.5 5M32 75.5q18 3.5 36 0" />
          </Detail>
        </g>
      </g>
    </Emblem>
  )
}

/** A loaded dumbbell. */
export const DumbbellEmblem = () => {
  const lightId = "fk-emblem-sports"
  const fill = `url(#${lightId})`

  return (
    <Emblem lightId={lightId} className={clx(boxClass, growClass)}>
      <rect fill={fill} x="36" y="46" width="28" height="8" />
      <rect fill={fill} x="27" y="30" width="9" height="40" rx="2.5" />
      <rect fill={fill} x="64" y="30" width="9" height="40" rx="2.5" />
      <rect fill={fill} x="19.5" y="37" width="7.5" height="26" rx="2" />
      <rect fill={fill} x="73" y="37" width="7.5" height="26" rx="2" />
      <path d="M19.5 50h-4M80.5 50h4" />
      <Detail>
        {/* Grip knurling and plate edges */}
        <path d="M44 46v8M48 46v8M52 46v8M56 46v8M31.5 35v30M68.5 35v30" />
      </Detail>
    </Emblem>
  )
}

/** A processor. */
export const ChipEmblem = () => {
  const lightId = "fk-emblem-electronics"

  return (
    <Emblem lightId={lightId} className={clx(boxClass, growClass)}>
      <path d="M40 22v9M50 22v9M60 22v9M40 69v9M50 69v9M60 69v9M22 40h9M22 50h9M22 60h9M69 40h9M69 50h9M69 60h9" />
      <rect
        fill={`url(#${lightId})`}
        x="31"
        y="31"
        width="38"
        height="38"
        rx="4"
      />
      <rect x="42" y="42" width="16" height="16" rx="1.5" />
      <Detail>
        {/* Inner edge and the first-pin mark */}
        <rect x="35" y="35" width="30" height="30" rx="2" />
        <circle cx="38.5" cy="38.5" r="1.3" />
      </Detail>
    </Emblem>
  )
}

/** A table lamp, sized to sit inside the Lifestyle card's picture frame. */
export const LampEmblem = () => {
  const lightId = "fk-emblem-lifestyle"
  const fill = `url(#${lightId})`

  return (
    <Emblem
      lightId={lightId}
      className={clx(
        "left-[10%] top-[10%] h-[80%] w-[80%] xsmall:left-[14%] xsmall:top-[14%] xsmall:h-[72%] xsmall:w-[72%]",
        growClass
      )}
    >
      <path d="M50 54v22" />
      <path fill={fill} d="M38 24h24l11 30H27Z" />
      <path fill={fill} d="M35 82c0-8 30-8 30 0Z" />
      {/* Pull chain */}
      <path d="M62 54v11" />
      <circle cx="62" cy="67.5" r="2.5" />
      <Detail>
        {/* Shade trim and the table */}
        <path d="M36 29.5h28M29.7 48.5h40.6M23 82h54" />
      </Detail>
    </Emblem>
  )
}
