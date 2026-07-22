import { useState } from "react";
import eventsHero from "../assets/img/hero-events.webp";
import { CATALOGO_ACTIVIDADES } from "../data/events";

const Events = () => {
  const [selectedDay, setSelectedDay] = useState("16");

  const actividadesFiltradas = CATALOGO_ACTIVIDADES.filter(
    (actividad) => actividad.fecha.split("/")[0] === selectedDay
  );

  return (
    <main>
      {/* Hero */}
      <section className="relative mb-6">
        <img
          src={eventsHero}
          alt="Actividades"
          className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover"
        />

        <h1
          className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40"
          style={{ fontFamily: "Mirtha Display" }}
        >
          ACTIVIDADES
        </h1>


      </section>
      {/* Intro */}
      <div className=" px-6 md:px-8 lg:px-40 py-12">
        <section className="mb-12">
          <p
            className="text-sm md:text-base text-[var(--color-gray)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            Encuentros, coloquios, talleres y debates que amplían la experiencia
            del festival. El acceso será libre hasta completar aforo y se realizará por orden de llegada. Se recomienda acudir con al menos 15 minutos de antelación para facilitar el acceso a la sala.
          </p>
        </section>

        {/* Selector días */}
        <section className="mb-6 lg:mb-10">
          <div className="flex gap-10 justify-center lg:gap-20 border-b border-[var(--color-gray)]">

            {[
              { day: "16", label: "VIERNES 16" },
              { day: "17", label: "SÁBADO 17" },
              { day: "18", label: "DOMINGO 18" },
            ].map((item) => (
              <button
                key={item.day}
                onClick={() => setSelectedDay(item.day)}
                className="pb-3"
              >
                <span
                  className={`cursor-pointer uppercase transition-colors ${selectedDay === item.day
                    ? "text-[var(--color-orange)]"
                    : "text-[var(--color-gray)]"
                    }`}
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Actividades */}
        <section className="flex flex-col">
          {actividadesFiltradas.map((actividad) => (
            <article
              key={actividad.id}
              className="border-b border-[var(--color-gray)]/50 py-8"
            >
              {/* Añadido lg:items-center para la alineación vertical perfecta */}
              <div className="flex flex-col gap-3 lg:flex-row lg:gap-16 lg:justify-center lg:items-center lg:py-2">

                {/* Columna Izquierda: Tipo, Titulo e Invitado */}
                <div className="lg:w-1/4 shrink-0 mb-4 lg:mb-0">

                  <p
                    className="text-[var(--color-beige)] pb-3 text-3xl"
                    style={{ fontFamily: "Mirtha Display" }}
                  >
                    {actividad.titulo}
                  </p>
                  {actividad.invitado && (
                    <p
                      className="text-xs text-[var(--color-gray)] mb-1"
                      style={{ fontFamily: "Plus Jakarta Sans" }}
                    >
                      Con {actividad.invitado}
                    </p>
                  )}
                </div>

                {/* Columna Derecha: Info, Lugar y Hora */}
                <div className="lg:max-w-[700px] w-full">
                  <p
                    className="text-sm text-[var(--color-gray)] max-w-3xl mb-4"
                    style={{ fontFamily: "Plus Jakarta Sans" }}
                  >
                    {actividad.descripcion}
                  </p>

                  {/* Contenedor agrupado a la izquierda con un punto de separación */}
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[var(--color-orange)]"
                    style={{ fontFamily: "Plus Jakarta Sans" }}
                  >
                    <span>{actividad.lugar}</span>
                    <span >•</span>
                    <span>{actividad.hora}</span>
                  </div>
                </div>

              </div>
            </article>
          ))}
        </section>
      </div>

    </main>
  );
};

export default Events;