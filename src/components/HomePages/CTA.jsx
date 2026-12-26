import CtaBand from "../ui/CtaBand";
import WhatsappButton from "../ui/WhatsappButton";

function CTA() {
  return (
    <CtaBand
      id="contato"
      title="Pronto para automatizar o seu negócio?"
      action={<WhatsappButton />}
    >
      Fale agora com a nossa equipe e descubra como transformar processos
      manuais em sistemas inteligentes.
    </CtaBand>
  );
}

export default CTA;
