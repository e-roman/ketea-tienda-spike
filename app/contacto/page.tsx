import type { ReactNode } from "react"
import Link from "next/link"
import { Mail, Instagram, Facebook, MapPin, Clock, Truck } from "lucide-react"
import { linkClasses } from "@/components/ui/link"
import { iconButtonClasses } from "@/components/ui/icon-button"
import { IconBadge } from "@/components/ui/icon-badge"
import { Heading, Text } from "@/components/ui/text"
import { PageHeader } from "@/components/patterns/page-header"
import { ContactForm } from "@/components/patterns/contact-form"

function ContactItem({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children: ReactNode }) {
  return (
    <div className="contact-item">
      <IconBadge size="tile" tone="brand-subtle" shape="tile">{icon}</IconBadge>
      <Heading as="h2" size="md" weight="medium">{title}</Heading>
      <Text size="sm" tone="secondary" relaxed>{text}</Text>
      <Text as="div" size="sm" weight="semibold">{children}</Text>
    </div>
  )
}

export default function ContactoPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
      <PageHeader eyebrow="Contacto" title="Hablá con nuestro equipo">
        Escribinos o completá el formulario y te respondemos a la brevedad. También podés revisar nuestras{" "}
        <Link href="/preguntas-frecuentes" className={linkClasses()}>
          preguntas frecuentes
        </Link>
        , capaz ya está resuelta ahí.
      </PageHeader>

      <div className="contact-layout">
        <div className="contact-info">
          <div className="contact-items">
            <ContactItem icon={<Mail className="icon-md" aria-hidden="true" />} title="Escribinos" text="Nuestro equipo está para ayudarte.">
              <a href="mailto:info@ketea.com.ar" className={linkClasses()}>info@ketea.com.ar</a>
            </ContactItem>
            <ContactItem icon={<Clock className="icon-md" aria-hidden="true" />} title="Horario de atención" text="Respondemos en estos días y horarios.">
              Lunes a viernes de 9 a 18 hs
            </ContactItem>
            <ContactItem icon={<MapPin className="icon-md" aria-hidden="true" />} title="Retiro" text="Retirá tu compra en nuestro local.">
              Ketea Ramos Mejía, Cnel. Brandsen 2230
            </ContactItem>
            <ContactItem icon={<Truck className="icon-md" aria-hidden="true" />} title="Envíos" text="Sin costo en compras grandes.">
              Gratis a partir de $99.000
            </ContactItem>
          </div>

          <div className="actions-row contact-social">
            <a
              href="https://www.instagram.com/keteapiscinas/"
              target="_blank"
              rel="noopener noreferrer"
              className={iconButtonClasses({ variant: "subtle", size: "lg" })}
              aria-label="Instagram"
            >
              <Instagram className="icon-md" />
            </a>
            <a
              href="https://www.facebook.com/keteaSA/"
              target="_blank"
              rel="noopener noreferrer"
              className={iconButtonClasses({ variant: "subtle", size: "lg" })}
              aria-label="Facebook"
            >
              <Facebook className="icon-md" />
            </a>
          </div>
        </div>

        <div className="contact-form-col">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
