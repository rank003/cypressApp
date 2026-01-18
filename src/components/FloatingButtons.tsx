type Props = {
  instagramUrl?: string;
  whatsappUrl?: string;
};

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9A3.5 3.5 0 0 0 20 16.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6a3 3 0 0 0 0-6Zm5.25-.9a1.1 1.1 0 1 1 0 2.2a1.1 1.1 0 0 1 0-2.2Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M20.5 11.9c0 4.7-3.8 8.5-8.5 8.5c-1.5 0-2.9-.4-4.1-1.1L3 21l1.7-4.6c-.7-1.2-1.1-2.6-1.1-4.1C3.6 7.6 7.4 3.8 12.1 3.8c4.6 0 8.4 3.8 8.4 8.1Zm-8.4-6.4c-3.6 0-6.6 2.9-6.6 6.5c0 1.3.4 2.5 1.1 3.6l.2.4l-1 2.7l2.8-.9l.4.2c1.1.7 2.4 1 3.7 1c3.6 0 6.5-2.9 6.5-6.5c0-3.5-2.9-6.5-6.5-6.5Zm3.8 9.2c-.2.6-1.1 1.1-1.5 1.2c-.4.1-.8.1-1.3 0c-.3-.1-.7-.2-1.2-.4c-2.1-.9-3.5-3-3.6-3.1c-.1-.2-.8-1.1-.8-2.1c0-1 .5-1.5.7-1.7c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .4.3c.2.4.6 1.4.7 1.5c.1.2.1.3 0 .5c-.1.2-.2.3-.3.4c-.1.1-.2.2-.3.3c-.1.1-.2.3-.1.5c.1.2.5.8 1 1.3c.7.7 1.3.9 1.5 1c.2.1.4.1.5-.1c.1-.1.6-.7.7-.9c.2-.2.3-.2.5-.1c.2.1 1.4.6 1.6.7c.2.1.3.2.3.3c0 .1 0 .7-.2 1.2Z" />
    </svg>
  );
}

export default function FloatingButtons({
  instagramUrl = 'https://instagram.com',
  whatsappUrl = 'https://wa.me/2340000000000'
}: Props) {
  return (
    <div className="fixed bottom-6 right-6 z-20 flex flex-col gap-3">
      <a
        href={instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Open Instagram"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 backdrop-blur border border-white/40 shadow-soft hover:scale-[1.03] active:scale-[0.98] transition"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 text-white shadow">
          <InstagramIcon />
        </span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 backdrop-blur border border-white/40 shadow-soft hover:scale-[1.03] active:scale-[0.98] transition"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow">
          <WhatsAppIcon />
        </span>
      </a>
    </div>
  );
}
