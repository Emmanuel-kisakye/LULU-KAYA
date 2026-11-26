import siteData from "./site-data.json";

const message = "Hello Lulu Kaya Team, i have an inquiry";

export default function WhatsAppFloat() {
  const href = `https://wa.me/${siteData.contact.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Lulu Kaya on WhatsApp"
      title="Message us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.61 4.55 1.77 6.54L3 29l6.62-1.74A13.02 13.02 0 1 0 16.04 3Zm0 23.75c-2.02 0-4-.54-5.73-1.57l-.41-.24-3.93 1.03 1.05-3.83-.27-.42a10.7 10.7 0 1 1 9.29 5.03Zm5.88-8.02c-.32-.16-1.9-.94-2.19-1.05-.3-.1-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.59-1.88-1.78-2.2-.19-.31-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.11 1.32 3.33.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
      </svg>
    </a>
  );
}
