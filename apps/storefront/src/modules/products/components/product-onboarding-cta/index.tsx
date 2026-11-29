import { getT } from "@lib/i18n/server"
import { cookies as nextCookies } from "next/headers"

/**
 * Shown only while the Medusa onboarding cookie is set. Uses the same dark
 * glass panel as the purchase column so it does not look like the starter.
 */
async function ProductOnboardingCta() {
  const cookies = await nextCookies()
  const t = await getT()

  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  if (!isOnboarding) {
    return null
  }

  return (
    <div className="mb-4 w-full border border-white/[0.09] bg-[#0b0c0f]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex flex-col gap-y-3">
        <p className="text-[15px] font-semibold leading-[1.3] tracking-[-0.02em] text-white [overflow-wrap:anywhere]">
          {t("product.onboarding.created")}
        </p>
        <p className="text-[12px] leading-[1.7] text-zinc-400">
          {t("product.onboarding.continueSetupText")}
        </p>
        <a
          href="http://localhost:7001/a/orders?onboarding_step=create_order_nextjs"
          className="flex min-h-11 w-full items-center justify-center border border-white bg-white px-4 py-2.5 text-center font-mono text-[10px] font-semibold uppercase leading-tight tracking-[0.18em] text-black transition-colors duration-300 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0c0f] rtl:tracking-normal"
        >
          {t("product.onboarding.continueSetup")}
        </a>
      </div>
    </div>
  )
}

export default ProductOnboardingCta
