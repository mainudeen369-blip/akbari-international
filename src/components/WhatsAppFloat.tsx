import { site, whatsappUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <div className="contact-dock" role="group" aria-label="Quick contact">
      <a
        href={`tel:${site.primaryPhone}`}
        className="contact-dock-btn contact-dock-call"
        aria-label="Call Akbari International"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
          <path
            fill="currentColor"
            d="M7.2 3.5h2.1c.5 0 .9.3 1 .8l.7 2.8c.1.4 0 .8-.3 1.1L9.4 9.5a12.4 12.4 0 0 0 5.1 5.1l1.3-1.3c.3-.3.7-.4 1.1-.3l2.8.7c.5.1.8.5.8 1v2.1c0 .6-.4 1-1 1C10.7 18.8 5.2 13.3 5.2 4.5c0-.6.4-1 1-1z"
          />
        </svg>
        <span>Call</span>
      </a>
      <a
        href={whatsappUrl("Assalamu alaikum, I would like to enquire about Hajj or Umrah packages.")}
        className="contact-dock-btn contact-dock-wa"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
          <path
            fill="currentColor"
            d="M12.04 3.5A8.45 8.45 0 0 0 4.7 16.3L3.5 20.5l4.3-1.13A8.45 8.45 0 1 0 12.04 3.5zm0 1.5a6.95 6.95 0 0 1 5.86 10.7l-.3.46.7 2.55-2.62-.69-.45.27A6.95 6.95 0 1 1 12.04 5zm3.86 8.86c-.2-.1-1.18-.58-1.36-.65-.18-.07-.32-.1-.45.1-.13.2-.52.65-.63.78-.12.13-.23.15-.43.05-.2-.1-.84-.31-1.6-.99-.59-.53-.99-1.18-1.1-1.38-.12-.2-.01-.3.09-.4.09-.09.2-.23.3-.35.1-.12.13-.2.2-.33.07-.13.03-.25-.02-.35-.05-.1-.45-1.08-.62-1.48-.16-.39-.33-.33-.45-.34h-.38c-.13 0-.35.05-.53.25-.18.2-.7.68-.7 1.66s.72 1.93.82 2.06c.1.13 1.41 2.16 3.42 3.03.48.21.85.33 1.14.42.48.15.92.13 1.26.08.39-.06 1.18-.48 1.35-.95.17-.46.17-.86.12-.95-.05-.08-.18-.13-.38-.23z"
          />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
