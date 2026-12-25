import Link from "next/link";
import { FacePhoto } from "@/components/ui/FacePhoto";
import type { PersonPhoto } from "@/data/people";
import { T } from "@/lib/i18n/T";

/** Photo and consultation prompt for pages without a call-to-action section of their own. `call` offers the phone number instead, for the page the button leads to. */
export function TalkBand({ photo, call = false }: { photo: PersonPhoto; call?: boolean }) {
  return (
    <section className="mortgage-detail-cta">
      <div className="container-xl">
        <div className="detail-cta-panel detail-cta-photo">
          <FacePhoto photo={photo} />
          <div>
            <h2>
              <T k="svc_cta_title">Not Sure Where to Start?</T>
            </h2>
            <p>
              <T k="svc_cta_text">Every engagement begins with a confidential conversation.</T>
            </p>
          </div>
          {call ? (
            <a className="btn btn-gold btn-lg" href="tel:19056091818">
              <i className="bi bi-telephone-fill" /> 905-609-1818
            </a>
          ) : (
            <Link className="btn btn-gold btn-lg" href="/apply/">
              <T k="svc_cta_button">Book a Consultation</T>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
