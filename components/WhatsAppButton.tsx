import type { Cap } from "@/data/caps";
import { whatsappNumber } from "@/data/shop";

// Opens WhatsApp with a message already written. The customer still presses send.
export default function WhatsAppButton({ cap }: { cap: Cap }) {
  const message = `Hello, I would like to order the ${cap.name} cap (${cap.note}). Is it available?`;
  const number = whatsappNumber.replace(/\D/g, ""); // keep digits only
  // encodeURIComponent makes spaces and symbols safe to put in a link
  const link = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className="btn order" href={link} target="_blank" rel="noopener noreferrer"
      aria-label={`Order ${cap.name} on WhatsApp`}
    >
      Order on WhatsApp
    </a>
  );
}
