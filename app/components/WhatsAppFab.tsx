import { whatsappLink } from "../lib/data";
import { WhatsApp } from "./Icons";

export default function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hi Trekkers Clan! I have a question about a trip.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Trekkers Clan on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/25 transition hover:scale-105"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40" aria-hidden />
      <WhatsApp className="h-7 w-7" />
    </a>
  );
}
