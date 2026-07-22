import ticketsHero from "../assets/img/hero-entradas.webp";
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button'

const TicketCards = () => {

  const navigate = useNavigate();
  const tickets = [
    {
      id: "individual",
      titulo: "ENTRADA INDIVIDUAL",
      descripcion: "Acceso libre a una única sesión de cine a tu elección.",
      caracteristicas: [
        "Acceso para 1 única sesión de proyección.",
        "Elección libre de butaca y documental.",
        "Acceso al coloquio posterior de esa sesión.",
        "Formato digital en tu dispositivo móvil."
      ],
      precio: "5"
    },
    {
      id: "diario",
      titulo: "ABONO DIARIO",
      descripcion: "Un pase de 24 horas para acceder al festival en su totalidad.",
      caracteristicas: [
        "Acceso ilimitado a las sesiones de una jornada.",
        "A elegir entre viernes, sábado o domingo.",
        "Incluye mesas redondas de ese día.",
        "Folleto físico oficial de mano."
      ],
      precio: "15"
    },
    {
      id: "completo",
      titulo: "PASE COMPLETO",
      descripcion: "Experiencia inmersiva definitiva.",
      caracteristicas: [
        "Acceso ilimitado a las 18 proyecciones.",
        "Mesa redonda exclusiva y zona de debate.",
        "Tote bag oficial de \"Silencio Roto\".",
        "Acreditación física rígida."
      ],
      precio: "28"
    }
  ];

  return (
    <main className="bg-black min-h-screen">
      <section className="relative mb-6">
        <img
          src={ticketsHero}
          alt="Preguntas frecuentes"
          className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover"
        />

        <h1
          className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40"
          style={{ fontFamily: "Mirtha Display" }}
        >
          ENTRADAS
        </h1>
      </section>
      <div className="mx-auto px-6 md:px-8 lg:px-40">
        {/* Intro */}
        <section className="py-8 lg:py-12">
          <p
            className="text-sm md:text-base text-[var(--color-gray)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            Elige la modalidad que mejor se adapte a tu recorrido: desde sesiones individuales
            para debates puntuales, hasta pases completos para sumergirte de lleno en las 18
            proyecciones.
          </p>
        </section>

        {/* Contenedor Flex con justificación centrada para la tercera tarjeta en tablet */}
        {/* Contenedor Flex con justificación centrada para la tercera tarjeta desde el corte sm */}
        <div className="max-w-7xl mx-auto pb-12 flex flex-wrap gap-6 lg:gap-8 justify-center items-stretch">
          {tickets.map((ticket, index) => (
            <div
              key={index}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.33%-22px)] bg-black border border-[var(--color-orange)]/60 flex flex-col justify-between pt-6 transition-transform duration-300 hover:scale-105"
            >
              {/* 1. Contenido Superior (Título, Descripción y Checklists) */}
              <div className="px-6 md:px-7 flex-grow">
                <h3 className="text-[var(--color-orange)] tracking-wider mb-4 uppercase" style={{ fontFamily: "Plus Jakarta Sans" }}>
                  {ticket.titulo}
                </h3>

                {/* Min-height adaptado a sm para que las dos primeras tarjetas queden simétricas */}
                <p className="text-[var(--color-beige)] text-sm mb-6 sm:min-h-[40px]" style={{ fontFamily: "Plus Jakarta Sans" }}>
                  {ticket.descripcion}
                </p>

                <ul className="space-y-3.5 mb-8">
                  {ticket.caracteristicas.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-[var(--color-gray)]" style={{ fontFamily: "Plus Jakarta Sans" }}>
                      <svg
                        className="w-4 h-4 text-[var(--color-orange)] shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 2. Bloque del Precio */}
              <div className="flex items-baseline gap-1.5 mt-auto px-6 md:px-8 mb-8">
                <span className="text-5xl text-[var(--color-beige)]" style={{ fontFamily: "Mirtha Display" }}>
                  {ticket.precio}
                </span>
                <span className="text-3xl text-[var(--color-beige)] uppercase" style={{ fontFamily: "Mirtha Display" }}>
                  EUR
                </span>
                <span className="text-xs text-[var(--color-gray)]" style={{ fontFamily: "Plus Jakarta Sans" }}>/ I.V.A Inc.</span>
              </div>

              {/* 3. Botón Comprar */}
              <div className="w-full">
                <Button
                  variant="primary"
                  text="COMPRAR"
                  onClick={() => navigate('/pago', { state: { ticketType: ticket.id } })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default TicketCards;