/**
 * The FORSTEK diagonal light sweep (see `.fk-glint` in styles/globals.css). It
 * crosses its positioned parent while the surrounding `.group` is hovered.
 */
const Glint = () => (
  <div
    aria-hidden="true"
    className="fk-glint pointer-events-none absolute inset-0 z-10 overflow-hidden"
  >
    <div className="fk-glint-beam absolute left-1/2 top-1/2 h-[240%] w-[28%] -translate-x-1/2 -translate-y-1/2 rotate-[45deg]" />
  </div>
)

export default Glint
