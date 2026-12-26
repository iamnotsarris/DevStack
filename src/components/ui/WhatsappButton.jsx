import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../../data/content";

export default function WhatsappButton({
  href = whatsappLink,
  children = "Fale com um especialista",
  className = "",
  variant = "primary",
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`btn btn-${variant} ${className}`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </a>
  );
}
