import SocialIcon from "@/components/SocialIcon";
import { profile } from "@/data/content";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${profile.phoneIntl}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${profile.name} on WhatsApp`}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1ebe5d]"
    >
      <SocialIcon name="whatsapp" className="h-6 w-6" />
    </a>
  );
}
