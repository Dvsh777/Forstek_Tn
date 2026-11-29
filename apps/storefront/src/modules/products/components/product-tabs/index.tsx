"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"

import { useT } from "@lib/i18n/provider"
import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const t = useT()
  const tabs = [
    {
      id: "product-information",
      label: t("product.tabs.productInformation"),
      component: <ProductInfoTab product={product} />,
    },
    {
      id: "shipping-returns",
      label: t("product.tabs.shippingReturns"),
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.id}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const specLabel =
  "font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 rtl:text-right rtl:tracking-normal"
const specValue =
  "mt-1.5 text-[13px] leading-[1.5] text-zinc-200 [overflow-wrap:anywhere] rtl:text-right"

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const t = useT()

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 px-5 pb-6 pt-1">
      <div className="min-w-0">
        <dt className={specLabel}>{t("product.tabs.material")}</dt>
        <dd className={specValue}>{product.material ? product.material : "-"}</dd>
      </div>
      <div className="min-w-0">
        <dt className={specLabel}>{t("product.tabs.weight")}</dt>
        <dd className={specValue}>
          {product.weight
            ? t("product.tabs.weightValue", { weight: product.weight })
            : "-"}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className={specLabel}>{t("product.tabs.countryOfOrigin")}</dt>
        <dd className={specValue}>
          {product.origin_country ? product.origin_country : "-"}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className={specLabel}>{t("product.tabs.dimensions")}</dt>
        <dd className={specValue}>
          {product.length && product.width && product.height
            ? t("product.tabs.dimensionsValue", {
                length: product.length,
                width: product.width,
                height: product.height,
              })
            : "-"}
        </dd>
      </div>
      <div className="min-w-0">
        <dt className={specLabel}>{t("product.tabs.type")}</dt>
        <dd className={specValue}>{product.type ? product.type.value : "-"}</dd>
      </div>
    </dl>
  )
}

const ShippingInfoTab = () => {
  const t = useT()

  const items = [
    {
      icon: <FastDelivery size="16" />,
      title: t("product.tabs.fastDelivery"),
      text: t("product.tabs.fastDeliveryText"),
    },
    {
      icon: <Refresh size="16" />,
      title: t("product.tabs.simpleExchanges"),
      text: t("product.tabs.simpleExchangesText"),
    },
    {
      icon: <Back size="16" />,
      title: t("product.tabs.easyReturns"),
      text: t("product.tabs.easyReturnsText"),
    },
  ]

  return (
    <ul className="flex flex-col gap-y-5 px-5 pb-6 pt-1">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-x-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/[0.10] bg-white/[0.03] text-zinc-400"
          >
            {item.icon}
          </span>
          <div className="min-w-0">
            <span className="block text-[13px] font-medium text-zinc-200">
              {item.title}
            </span>
            <p className="mt-1 text-[12px] leading-[1.7] text-zinc-500">
              {item.text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ProductTabs
