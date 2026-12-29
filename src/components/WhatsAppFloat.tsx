import { whatsappUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-5 sm:right-5">
      <a
        href="tel:+918197237901"
        className="float-btn flex h-12 w-12 items-center justify-center rounded-full bg-green-800 text-white shadow-lg"
        aria-label="Call Akbari International"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.4 21 3 13.6 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
        </svg>
      </a>
      <a
        href={whatsappUrl("Assalamu alaikum, I would like to enquire about Hajj or Umrah packages.")}
        className="float-btn whatsapp-pulse flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
          <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12zm-8-6.2A6.2 6.2 0 0 0 6.7 14l-.4 1.5 1.6-.4A6.2 6.2 0 1 0 12 5.8zm3.5 8.8c-.2.5-1 .9-1.4.9-.4.1-.8.2-2.6-.5-2.2-1-3.6-3.3-3.7-3.4-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .2 0 .8-.2 1.3z" />
        </svg>
      </a>
    </div>
  );
}
