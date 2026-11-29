import { useT } from "@lib/i18n/provider"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  name: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  name,
  "data-testid": dataTestId,
  disabled,
}) => {
  const t = useT()
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <fieldset className="flex min-w-0 flex-col" disabled={disabled}>
      <legend className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 rtl:tracking-normal">
        {t("product.actions.selectOption", { title })}
      </legend>
      <div className="flex flex-wrap gap-2" data-testid={dataTestId}>
        {filteredOptions.map((v) => {
          const id = `${name}-${v}`.replace(/[^A-Za-z0-9_-]/g, "-")
          const isCurrent = v === current

          return (
            <div key={v} className="min-w-[2.75rem]">
              <input
                type="radio"
                id={id}
                name={name}
                value={v}
                checked={isCurrent}
                onChange={() => updateOption(option.id, v)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={clx(
                  "flex min-h-10 cursor-pointer items-center justify-center border px-3 py-2 text-center text-[12px] font-medium leading-tight transition-all duration-300 [overflow-wrap:anywhere] peer-focus-visible:ring-2 peer-focus-visible:ring-white/70 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#0b0c0f] peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                  isCurrent
                    ? "border-white bg-white text-black"
                    : "border-white/[0.12] bg-white/[0.03] text-zinc-300 hover:border-white/40 hover:bg-white/[0.07] hover:text-white"
                )}
                data-testid="option-button"
              >
                {v}
              </label>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default OptionSelect
