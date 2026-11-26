import { WhatsAppIcon } from "@/components/Icons";
import ContactForm from "@/components/home/ContactForm";
import { fill, type Dictionary } from "@/lib/i18n";
import { contact, telHref, whatsappHref } from "@/lib/site";

/**
 * "Talk to us" — spec section 10. WhatsApp and call buttons, address, email
 * and GSTIN on ink, with the short form on a white card.
 */
export default function Contact({ t }: { t: Dictionary["contact"] }) {
  return (
    <section id="contact" className="on-ink bg-ink py-[104px] text-cream">
      <div className="wrap grid grid-cols-1 items-start gap-10 min-[960px]:grid-cols-2 min-[960px]:gap-16">
        <div className="reveal flex flex-col gap-6">
          <h2 className="font-serif m-0 text-[40px] font-medium leading-[1.05] text-cream min-[560px]:text-[52px]">{t.heading}</h2>
          <p className="m-0 max-w-[480px] text-lg text-cream-muted">{t.sub}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappHref(contact.whatsapp.e164)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cream px-[26px] py-[15px]"
            >
              <WhatsAppIcon />
              {fill(t.whatsapp, { number: contact.whatsapp.display })}
            </a>
            <a href={telHref(contact.phone.e164)} className="btn btn-outline-cream">
              {t.call}
            </a>
          </div>
          <address className="mt-3 flex flex-col gap-3.5 border-t border-cream/20 pt-6 text-[15px] not-italic text-cream-muted">
            <span>{t.address}</span>
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center self-start text-cream">
              {contact.email}
            </a>
            <span>{fill(t.gstin, { gstin: contact.gstin })}</span>
          </address>
        </div>

        <ContactForm t={t.form} />
      </div>
    </section>
  );
}
