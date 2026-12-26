"use client"

import { createContext, useCallback, useContext, useState, type ReactNode } from "react"
import { toast } from "sonner"
import { toastRemoved } from "@/components/ui/toaster"
import { products } from "@/lib/products"

interface FavoritesContextValue {
  ids: string[]
  isFavorite: (id: string) => boolean
  toggle: (id: string) => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

/** Favoritos en memoria (spike): no se guardan al recargar ni dependen de una cuenta. */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([])
  const isFavorite = useCallback((id: string) => ids.includes(id), [ids])
  // El aviso vive acá para que sea igual desde la card y desde la ficha.
  const toggle = useCallback((id: string) => {
    const wasFavorite = ids.includes(id)
    setIds((cur) => (wasFavorite ? cur.filter((x) => x !== id) : [...cur, id]))
    const name = products.find((p) => p.id === id)?.shortName ?? "Producto"
    if (wasFavorite) toastRemoved(`${name} eliminado de favoritos`)
    else toast.success(`${name} agregado a favoritos`)
  }, [ids])
  return <FavoritesContext.Provider value={{ ids, isFavorite, toggle }}>{children}</FavoritesContext.Provider>
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error("useFavorites debe usarse dentro de <FavoritesProvider>")
  return ctx
}
