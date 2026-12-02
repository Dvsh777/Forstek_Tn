import { clx } from "@modules/common/components/ui"

/** Height of one run of lights. The run repeats down longer pages. */
const CYCLE_HEIGHT = 2440
/** Enough runs for a page about 14,000px tall. */
const CYCLES = 6

/**
 * Light sources. `x` is a share of the page width and `y` is pixels from the
 * top of the run, so a light stays put however tall the page is. Keep them off
 * to the sides: a glow as wide as the page would read as a horizontal band.
 */
const LIGHTS = [
  // Upper left, behind page titles and the homepage hero.
  { x: "18%", y: 465 },
  // Middle right.
  { x: "88%", y: 1046 },
  // Lower left.
  { x: "8%", y: 1651 },
  // Left of centre and dimmer, leading into the next run.
  { x: "34%", y: 2325, dim: true },
]

/**
 * The site background, mounted once in app/layout.tsx behind every page: soft
 * lights, a vignette that darkens the side edges, and a faint grain that stops
 * the gradients banding on dark monitors. The base colour is set on html and
 * body in styles/globals.css, and the parent must be `relative isolate`.
 *
 * Pages stay transparent so it shows through. Panels, drawers, sidebars and
 * popups keep their own surfaces.
 */
const AmbientBackdrop = () => (
  <div
    aria-hidden="true"
    data-testid="site-backdrop"
    className="pointer-events-none absolute inset-0 -z-10"
  >
    <div className="absolute inset-0 overflow-hidden">
      {Array.from({ length: CYCLES }, (_, cycle) =>
        LIGHTS.map(({ x, y, dim }) => (
          <div
            key={`${cycle}-${x}`}
            className={clx("fk-orb", { "opacity-80": dim })}
            style={{ left: x, top: cycle * CYCLE_HEIGHT + y }}
          />
        ))
      )}
    </div>

    <div className="absolute inset-0 [background-image:linear-gradient(90deg,rgba(0,0,0,0.22),transparent_18%,transparent_82%,rgba(0,0,0,0.22))]" />

    <div className="fk-grain absolute inset-0 opacity-[0.025]" />
  </div>
)

export default AmbientBackdrop
