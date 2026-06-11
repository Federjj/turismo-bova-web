import { CONTACT } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <a
      href={CONTACT.whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con Turismo Bova"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-30 h-14 w-14 grid place-items-center rounded-full bg-[var(--color-success)] text-white shadow-[0_14px_30px_-10px_oklch(58%_0.15_152_/_0.5)] transition-transform duration-200 hover:scale-105 active:scale-[0.96]"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-7 w-7">
        <path d="M20.52 3.48A11.94 11.94 0 0012.04 0C5.5 0 .2 5.3.2 11.84c0 2.08.55 4.11 1.6 5.9L0 24l6.4-1.68a11.86 11.86 0 005.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84a11.8 11.8 0 00-3.37-8.44zM12.04 21.7h-.01a9.85 9.85 0 01-5.02-1.37l-.36-.21-3.8 1 1.02-3.7-.24-.38a9.84 9.84 0 1118.2-5.34c0 5.44-4.43 9.86-9.79 9.86zm5.4-7.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.66.15-.2.3-.76.97-.93 1.17-.17.2-.34.22-.63.07-.3-.15-1.25-.46-2.39-1.48-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.58-.49-.5-.66-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.87 1.21 3.07.15.2 2.09 3.2 5.06 4.49.71.3 1.26.49 1.69.62.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34z"/>
      </svg>
    </a>
  );
}
