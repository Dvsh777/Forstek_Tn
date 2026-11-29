import { Dialog, Transition } from "@headlessui/react"
import { clx } from "@modules/common/components/ui"
import React, { Fragment, useMemo } from "react"

import useToggleState from "@lib/hooks/use-toggle-state"
import { useT } from "@lib/i18n/provider"
import ChevronDown from "@modules/common/icons/chevron-down"
import X from "@modules/common/icons/x"

import { getProductPrice } from "@lib/util/get-product-price"
import OptionSelect from "./option-select"
import { HttpTypes } from "@medusajs/types"
import { isSimpleProduct } from "@lib/util/product"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
  options: Record<string, string | undefined>
  updateOptions: (title: string, value: string) => void
  inStock?: boolean
  handleAddToCart: () => void
  isAdding?: boolean
  show: boolean
  optionsDisabled: boolean
}

const buttonBase =
  "flex min-h-11 w-full items-center justify-center gap-3 border px-4 py-2.5 font-mono text-[10px] font-semibold uppercase leading-tight tracking-[0.18em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 disabled:cursor-not-allowed rtl:tracking-normal"

const MobileActions: React.FC<MobileActionsProps> = ({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}) => {
  const t = useT()
  const { state, open, close } = useToggleState()

  const price = getProductPrice({
    product: product,
    variantId: variant?.id,
  })

  const selectedPrice = useMemo(() => {
    if (!price) {
      return null
    }
    const { variantPrice, cheapestPrice } = price

    return variantPrice || cheapestPrice || null
  }, [price])

  const isSimple = isSimpleProduct(product)

  return (
    <>
      <div
        className={clx("lg:hidden inset-x-0 bottom-0 fixed z-50", {
          "pointer-events-none": !show,
        })}
      >
        <Transition
          as={Fragment}
          show={show}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div
            className="pb-safe relative flex h-full w-full flex-col items-stretch justify-center gap-y-3 border-t border-white/[0.12] bg-[#0b0c0f]/95 px-4 pt-4 text-white shadow-[0_-20px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
            data-testid="mobile-actions"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="flex min-w-0 items-baseline justify-between gap-x-4">
              <span
                className="line-clamp-1 min-w-0 text-[13px] font-medium text-zinc-200 [overflow-wrap:anywhere]"
                data-testid="mobile-title"
              >
                {product.title}
              </span>
              {selectedPrice ? (
                <div className="flex shrink-0 items-baseline gap-x-2 text-white">
                  {selectedPrice.price_type === "sale" && (
                    <span className="text-[11px] tabular-nums text-zinc-600 line-through">
                      {selectedPrice.original_price}
                    </span>
                  )}
                  <span className="text-[14px] font-semibold tabular-nums">
                    {selectedPrice.calculated_price}
                  </span>
                </div>
              ) : (
                <div></div>
              )}
            </div>
            <div
              className={clx("grid w-full grid-cols-2 gap-x-3", {
                "!grid-cols-1": isSimple,
              })}
            >
              {!isSimple && (
                <button
                  type="button"
                  onClick={open}
                  className={clx(
                    buttonBase,
                    "justify-between border-white/[0.14] bg-white/[0.04] text-zinc-200 hover:border-white/40 hover:bg-white/[0.08]"
                  )}
                  data-testid="mobile-actions-button"
                >
                  <span className="min-w-0 truncate">
                    {variant
                      ? Object.values(options).join(" / ")
                      : t("product.actions.selectOptions")}
                  </span>
                  <ChevronDown color="currentColor" />
                </button>
              )}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock || !variant || isAdding}
                aria-busy={isAdding}
                className={clx(
                  buttonBase,
                  "border-white bg-white text-black hover:bg-zinc-200 disabled:border-white/[0.10] disabled:bg-white/[0.04] disabled:text-zinc-600"
                )}
                data-testid="mobile-cart-button"
              >
                {isAdding
                  ? t("product.actions.adding")
                  : !variant
                  ? t("product.actions.selectVariant")
                  : !inStock
                  ? t("product.actions.outOfStock")
                  : t("product.actions.addToCart")}
              </button>
            </div>
          </div>
        </Transition>
      </div>
      <Transition appear show={state} as={Fragment}>
        <Dialog as="div" className="relative z-[75]" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed bottom-0 inset-x-0">
            <div className="flex min-h-full h-full items-center justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Dialog.Panel
                  className="flex h-full w-full transform flex-col gap-y-3 overflow-hidden text-start"
                  data-testid="mobile-actions-modal"
                >
                  <div className="flex w-full justify-end px-4">
                    <button
                      onClick={close}
                      className="flex h-11 w-11 items-center justify-center border border-white/[0.16] bg-[#0b0c0f] text-zinc-300 transition-colors duration-300 hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      data-testid="close-modal-button"
                      aria-label={t("product.actions.close")}
                    >
                      <X />
                    </button>
                  </div>
                  <div className="pb-safe border-t border-white/[0.12] bg-[#0b0c0f] px-5 py-8 text-white">
                    {(product.variants?.length ?? 0) > 1 && (
                      <div className="flex flex-col gap-y-6">
                        {(product.options || []).map((option) => {
                          return (
                            <div key={option.id}>
                              <OptionSelect
                                option={option}
                                current={options[option.id]}
                                updateOption={updateOptions}
                                title={option.title ?? ""}
                                name={`mobile-options[${option.id}]`}
                                disabled={optionsDisabled}
                              />
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileActions
