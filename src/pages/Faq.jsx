import { useState } from "react";
import faqHero from "../assets/img/hero-faq.webp";
import plus from "../assets/img/plus.svg";
import minus from "../assets/img/minus.svg";

function FAQ() {
  const [openQuestion, setOpenQuestion] = useState(null);

  const faqs = [
    {
      question: "¿Las proyecciones incluyen contenido sensible?",
      answer:
        "Algunas obras abordan temas como violencia, desapariciones, crímenes o procesos judiciales. Recomendamos consultar la ficha de cada proyección antes de asistir.",
    },
    {
      question: "¿Cómo puedo comprar entradas?",
      answer:
        "Las entradas estarán disponibles a través de la web oficial del festival y en la taquilla del recinto. Se podrán adquirir entradas individuales (una única sesión), abonos diarios (pase a todas las sesiones de un día) o pases completos (acceso a todas las sesiones del festival). ",
    },
    {
      question: "¿Cuándo debería llegar a la proyección?",
      answer:
        "Se recomienda llegar al menos 15 minutos antes del inicio de la sesión. Una vez comenzada la proyección, el acceso podrá quedar restringido para evitar interrupciones.",
    },
    {
      question: "¿Las entradas son numeradas?",
      answer:
        "Las localidades se asignan por orden de llegada salvo que se indique lo contrario en la información específica de la sesión.",
    },
    {
      question: "¿Puedo devolver una entrada?",
      answer:
        "Las entradas no admiten devolución salvo cancelación o modificación de la actividad por parte de la organización.",
    },
  ];

  return (
    <main className="bg-black">
      <div>
        {/* Hero */}
        <section className="relative mb-6">
          <img
            src={faqHero}
            alt="Preguntas frecuentes"
            className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover"
          />

          <h1
            className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40"
            style={{ fontFamily: "Mirtha Display" }}
          >
            PREGUNTAS FRECUENTES
          </h1>
        </section>

        <div className="mx-auto px-6 md:px-8 lg:px-40">
          {/* Intro */}
          <section className="py-8 lg:py-12">
            <p
              className="text-sm md:text-base text-[var(--color-gray)]"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Aquí encontrarás respuestas a las preguntas más habituales sobre
              el festival, las entradas, las actividades y el acceso a las
              proyecciones.
            </p>
          </section>

          {/* FAQ UNIFICADO (MÓVIL Y ESCRITORIO) */}
          <section className=" flex flex-col gap-4 mb-18">

            <div className="flex flex-col w-full">
              {faqs.map((faq, index) => {
                const isOpen = openQuestion === index;
                return (
                  <article
                    key={faq.question}
                    className="border-b border-[var(--color-gray)]/40"
                  >
                    <button
                      onClick={() => setOpenQuestion(isOpen ? null : index)}
                      className="w-full flex justify-between items-center py-5 lg:py-6 text-left group transition-all"
                    >
                      <span
                        className="text-[var(--color-beige)] text-base  pr-4 tracking-wide group-hover:opacity-80 transition-opacity"
                        style={{ fontFamily: "Plus Jakarta Sans" }}
                      >
                        {faq.question}
                      </span>

                      <span className="shrink-0">
                        <img
                          src={isOpen ? minus : plus}
                          alt={isOpen ? "Cerrar" : "Abrir"}
                          className="w-4 h-4 lg:w-5 lg:h-5 transition-transform duration-200 cursor-pointer"
                        />
                      </span>
                    </button>

                    {/* Contenedor de respuesta animado */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen 
                          ? "grid-rows-[1fr] opacity-100 pb-5 lg:pb-6" 
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className="text-[var(--color-gray)] text-sm lg:text-base leading-relaxed"
                          style={{ fontFamily: "Plus Jakarta Sans" }}
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default FAQ;