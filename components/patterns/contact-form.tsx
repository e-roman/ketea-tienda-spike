"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field } from "@/components/ui/field"
import { FormInput } from "@/components/ui/form-input"
import { Textarea } from "@/components/ui/input"

type ContactField = "nombre" | "apellido" | "email" | "mensaje"
type ContactData = Record<ContactField, string>

const EMPTY: ContactData = { nombre: "", apellido: "", email: "", mensaje: "" }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(d: ContactData): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {}
  if (!d.nombre.trim()) errors.nombre = "Ingresá tu nombre"
  if (!d.apellido.trim()) errors.apellido = "Ingresá tu apellido"
  if (!d.email.trim()) errors.email = "Ingresá tu email"
  else if (!EMAIL_RE.test(d.email.trim())) errors.email = "Revisá el formato del email"
  if (!d.mensaje.trim()) errors.mensaje = "Contanos en qué podemos ayudarte"
  return errors
}

/**
 * Formulario de contacto (página /contacto): nombre, apellido, email y consulta.
 * Valida al salir de cada campo y al enviar. El envío es simulado (sin backend en el spike).
 * Clases de styles/patterns/page-parts.css (.contact-form*).
 */
export function ContactForm() {
  const [data, setData] = useState<ContactData>(EMPTY)
  const [touched, setTouched] = useState<Set<ContactField>>(new Set())
  const [submitted, setSubmitted] = useState(false)
  const errors = validate(data)

  const shown = (f: ContactField) => submitted || touched.has(f)
  const errorOf = (f: ContactField) => (shown(f) ? errors[f] : undefined)
  const validOf = (f: ContactField) => shown(f) && !errors[f]
  const touch = (f: ContactField) => () => setTouched((s) => new Set(s).add(f))
  const bind = (f: ContactField) => ({
    value: data[f],
    error: errorOf(f),
    valid: validOf(f),
    onBlur: touch(f),
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setData((d) => ({ ...d, [f]: e.target.value })),
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return
    toast.success("¡Recibimos tu consulta! Te respondemos a la brevedad.")
    setData(EMPTY)
    setTouched(new Set())
    setSubmitted(false)
  }

  return (
    <Card tone="subtle" radius="xl" padding="panel">
      <form onSubmit={handleSubmit} noValidate className="contact-form">
        <div className="contact-form__row">
          <FormInput label="Nombre *" placeholder="Tu nombre" autoComplete="given-name" {...bind("nombre")} />
          <FormInput label="Apellido *" placeholder="Tu apellido" autoComplete="family-name" {...bind("apellido")} />
        </div>
        <FormInput label="Email *" type="email" placeholder="Tu email" autoComplete="email" {...bind("email")} />
        <Field label="Tu consulta *" error={errorOf("mensaje")}>
          <Textarea
            rows={4}
            placeholder="¿En qué podemos ayudarte?"
            aria-invalid={errorOf("mensaje") ? true : undefined}
            value={data.mensaje}
            onBlur={touch("mensaje")}
            onChange={(e) => setData((d) => ({ ...d, mensaje: e.target.value }))}
          />
        </Field>
        <Button type="submit" variant="primary" fullWidth>Enviar consulta</Button>
      </form>
    </Card>
  )
}
