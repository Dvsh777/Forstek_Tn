import { clx } from "@modules/common/components/ui"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import React from "react"

type AccordionItemProps = AccordionPrimitive.AccordionItemProps & {
  title: string
  subtitle?: string
  description?: string
  required?: boolean
  tooltip?: string
  forceMountContent?: true
  headingSize?: "small" | "medium" | "large"
  customTrigger?: React.ReactNode
  complete?: boolean
  active?: boolean
  triggerable?: boolean
  children: React.ReactNode
}

type AccordionProps =
  | (AccordionPrimitive.AccordionSingleProps &
      React.RefAttributes<HTMLDivElement>)
  | (AccordionPrimitive.AccordionMultipleProps &
      React.RefAttributes<HTMLDivElement>)

const Accordion: React.FC<AccordionProps> & {
  Item: React.FC<AccordionItemProps>
} = ({ children, ...props }) => {
  return (
    <AccordionPrimitive.Root {...props}>{children}</AccordionPrimitive.Root>
  )
}

const Item: React.FC<AccordionItemProps> = ({
  title,
  subtitle,
  description,
  children,
  className,
  headingSize: _headingSize = "large",
  customTrigger = undefined,
  forceMountContent = undefined,
  triggerable: _triggerable,
  ...props
}) => {
  return (
    <AccordionPrimitive.Item
      {...props}
      className={clx(
        "group border-t border-white/[0.09] last:mb-0 last:border-b",
        className
      )}
    >
      <AccordionPrimitive.Header>
        {/* The whole row is the trigger, not just the plus. */}
        <AccordionPrimitive.Trigger className="group/trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors duration-300 hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60">
          <span className="flex min-w-0 flex-col gap-y-1">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-300 transition-colors duration-300 [overflow-wrap:anywhere] group-hover/trigger:text-white rtl:tracking-normal">
              {title}
            </span>
            {subtitle && (
              <span className="text-[12px] text-zinc-500">{subtitle}</span>
            )}
          </span>
          {customTrigger || <MorphingTrigger />}
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content
        forceMount={forceMountContent}
        className={clx(
          "overflow-hidden radix-state-closed:animate-accordion-close radix-state-open:animate-accordion-open radix-state-closed:pointer-events-none"
        )}
      >
        <div className="group-radix-state-closed:animate-accordion-close">
          {description && (
            <p className="px-5 pb-3 text-[13px] text-zinc-400">{description}</p>
          )}
          <div className="w-full">{children}</div>
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}

Accordion.Item = Item

/** Sharp plus that turns into a minus when the item is open. */
const MorphingTrigger = () => {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-7 w-7 shrink-0 items-center justify-center border border-white/[0.12] text-zinc-400 transition-colors duration-300 group-hover/trigger:border-white/30 group-hover/trigger:text-white"
    >
      <span className="absolute h-px w-3 bg-current" />
      <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-radix-state-open:rotate-90" />
    </span>
  )
}

export default Accordion
