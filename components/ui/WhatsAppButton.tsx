"use client";

import { useT } from "@/lib/i18n/T";

/** 905-609-1818 in the international format wa.me requires. */
const WHATSAPP_URL = "https://wa.me/19056091818";

export function WhatsAppButton() {
  const label = useT()("common_whatsapp", "Chat with us on WhatsApp");
  return (
    <a className="whatsapp-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <i className="bi bi-whatsapp" aria-hidden="true" />
    </a>
  );
}
