import { Container } from "./ui/Container.tsx";
import { ArrowRight } from "./icons.tsx";
import { useCallbackModal } from "../context/CallbackModalContext.tsx";

export function CtaBand() {
  const { open } = useCallbackModal();
  return (
    <section id="cta" className="bg-gold">
      <Container className="flex justify-center py-16 sm:py-20">
        <button
          type="button"
          onClick={() => open()}
          className="group inline-flex items-center gap-3 bg-night px-9 py-4 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-coal"
        >
          Уже выбрали авто? Заказать звонок
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
      </Container>
    </section>
  );
}
