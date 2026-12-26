"use client"

import Link from "next/link"
import { buttonClasses } from "@/components/ui/button"
import { CheckoutCta } from "@/components/patterns/checkout-cta"
import { formatPrice } from "@/lib/products"
import { useDelivery } from "@/lib/delivery-context"

interface DrawerFooterProps {
  total: number
  loading?: boolean
  onCheckout: () => void
  onNavigate: () => void
}

/** Pie del drawer del carrito: total (con el envío elegido), "Iniciar compra" y link al carrito — clases de styles/patterns/order-summary.css. */
export function DrawerFooter({ total, loading, onCheckout, onNavigate }: DrawerFooterProps) {
  const { method, option, shippingCost } = useDelivery()
  // Aclara qué envío está incluido en el total
  const shippingLabel = method === "pickup" ? "Retiro en local" : method === "express" ? `Incluye ${option.label}` : "Envío a domicilio"
  return (
    <div className="drawer-footer">
      <div className="drawer-footer__row">
        <span>Total:</span>
        <span>{formatPrice(total)}</span>
      </div>
      <p className="drawer-footer__shipping" aria-live="polite">
        <span>{shippingLabel}:</span>
        <strong>{shippingCost === 0 ? "Gratis" : formatPrice(shippingCost)}</strong>
      </p>
      <CheckoutCta label="Iniciar compra" loading={loading} onClick={onCheckout} />
      <Link href="/carrito" onClick={onNavigate} className={buttonClasses({ variant: "link", fullWidth: true })}>
        Ver carrito completo
      </Link>
    </div>
  )
}
