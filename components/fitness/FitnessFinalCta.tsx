"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PURCHASE_FORM_URL, Reveal, WhatsAppButton, openLeadOffer, purchaseFormUrl, readLeadEmail, useGmailLink, useLeadsReady, whatsappUrl } from "./shared";
import BrandHubLink from "@/components/bellido-asesoramientos/BrandHubLink";

/* Contacto (PDF): el único momento centrado de la página. El objetivo es
   que escriban por WhatsApp: ese es el botón grande; el email va debajo,
   con la misma forma pero más chico y neutro. El teléfono no se repite
   (ya está detrás del botón). Pie con la marca en su tipografía, la vuelta
   al portfolio y el aviso de salud. */
export default function FitnessFinalCta() {
  const { t } = useLanguage();
  const f = t.fitness;
  const c = f.contact;
  // Abre Gmail directo: web en otra pestaña en la compu, la app en el celular (ver useGmailLink)
  const gmail = useGmailLink(c.email);
  const leadsReady = useLeadsReady();

  return (
    <>
      <section id="contacto" className="px-4 sm:px-6 md:px-16 py-24 md:py-32">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-[clamp(2rem,6vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-fg">{c.title}</h2>
          <p className="mt-6 text-base md:text-lg text-fg-soft leading-relaxed max-w-xl mx-auto">{c.desc}</p>
          <p className="mt-4 text-sm font-semibold text-cyan">{c.freeCall}</p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <WhatsAppButton message={f.whatsappMessage} label={c.cta} size="lg" />
            {/* Misma forma que el de WhatsApp (logo en círculo a la izquierda),
                más chico y neutro: es la segunda opción, no compite */}
            <a
              {...gmail}
              aria-label={c.emailLabel}
              className="fit-surface fit-focus inline-flex max-w-full h-10 items-center gap-2 rounded-full pl-1 pr-4 text-sm font-medium text-fg-soft transition-colors hover:text-fg hover:border-cyan/40 touch-manipulation"
            >
              <Image
                src="/fitness/gmail-logo.png"
                alt=""
                width={32}
                height={32}
                className="shrink-0 rounded-full shadow-[0_1px_4px_rgb(0_0_0/0.25)]"
                style={{ width: 32, height: 32 }}
              />
              <span className="truncate">{c.email}</span>
            </a>
            {/* Formulario de inicio para quien ya compró (pedido de Matías: también en
                una sección de consultas, no solo al final del carrito). Si la persona
                dejó su email en la oferta de 10 % OFF, el link lo trae completado. */}
            {PURCHASE_FORM_URL && (
              <p className="mt-2 text-sm text-fg-soft">
                {c.formQuestion}{" "}
                <a
                  href={PURCHASE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.currentTarget.href = purchaseFormUrl(readLeadEmail());
                  }}
                  className="fit-focus inline-flex min-h-11 items-center rounded font-semibold text-cyan underline underline-offset-4 hover:text-fg"
                >
                  {c.formLink}
                </a>
              </p>
            )}
          </div>
        </Reveal>
      </section>

      {/* Pie: centrado en el celular (pedido de Matías); desde md, la marca a
          la izquierda y la vuelta al portfolio a la derecha, con los textos
          alineados a la izquierda */}
      {/* pb-28: el botón flotante del carrito no tapa la última línea legal */}
      <footer className="px-4 sm:px-6 md:px-16 pb-28">
        <div className="max-w-6xl mx-auto text-center md:text-left">
          <div className="h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
          <div className="pt-8 flex flex-col items-center md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
            {/* La marca es un botón al hub de Bellido Asesoramientos */}
            <BrandHubLink />
            {/* min-h-11: 44 px de zona táctil (en el celular medía 20 px de alto) */}
            <Link href="/" className="fit-focus inline-flex min-h-11 items-center rounded text-sm font-medium text-cyan hover:underline underline-offset-4">
              {f.footer.back}
            </Link>
          </div>
          <p className="mt-4 md:mt-6 text-sm text-fg-soft">{f.footer.rights}</p>
          {/* Botón de arrepentimiento (Res. 424/2020): obligatorio en ventas
              online en Argentina; abre WhatsApp con el pedido precargado */}
          <a
            href={whatsappUrl(f.footer.withdrawalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="fit-focus mt-2 inline-flex min-h-11 items-center rounded text-sm font-semibold text-fg underline underline-offset-4 hover:text-cyan"
          >
            {f.footer.withdrawal}
          </a>
          {/* Privacidad (Ley 25.326): qué pasa con el email de la oferta y cómo borrarlo */}
          {leadsReady && (
            <p>
              <button
                type="button"
                onClick={() => openLeadOffer("privacy")}
                className="fit-focus inline-flex min-h-11 items-center rounded text-sm font-semibold text-fg underline underline-offset-4 hover:text-cyan"
              >
                {f.footer.privacy}
              </button>
            </p>
          )}
          <p className="mt-4 text-xs text-fg-muted leading-relaxed max-w-3xl mx-auto md:mx-0">{f.footer.health}</p>
        </div>
      </footer>
    </>
  );
}
