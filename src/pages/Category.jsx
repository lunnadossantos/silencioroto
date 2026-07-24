import { useState } from "react";
import Card from "../components/Card";
import { CATALOGO_PELIS } from "../data/movies";
import heroProgram from "../assets/img/hero-program.webp";

const Category = () => {
  const [selectedDay, setSelectedDay] = useState("16");

  const peliculasFiltradas = CATALOGO_PELIS.filter(
    (peli) => peli.proyeccion === selectedDay + "/10"
  );

  return (
    <main>
      {/* HERO */}
      <section className="relative mb-6">
        <img
          src={heroProgram}
          alt="Programa oficial"
          className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover"
        />

        <h1
          className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40"
          style={{ fontFamily: "Mirtha Display" }}
        >
          PROGRAMA OFICIAL
        </h1>
      </section>

      <div className="px-6 md:px-8 lg:px-40">

        {/* INTRO */}
        <section className="py-8 lg:py-12">
          <h2
            className="text-[var(--color-orange)] mb-4 text-sm md:text-base"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            EDICIÓN 2026
          </h2>

          <p
            className="text-base lg:text-lg text-[var(--color-gray)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            Las obras programadas abordan investigaciones, testimonios y acontecimientos que han dejado huella en la sociedad, invitando a la reflexión y al debate. Todas las proyecciones se presentan en versión original.
          </p>
        </section>

        {/* SELECTOR DÍAS */}
        <section className="mb-12">
          <div className="flex gap-10 justify-center md:gap-25 lg:gap-40 border-b border-[var(--color-gray)]">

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
                  className={` cursor-pointer text-sm lg:text-base uppercase transition-colors
            ${selectedDay === item.day
                      ? "text-[var(--color-orange)]"
                      : "text-[var(--color-gray)]"
                    }
          `}
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  {item.label}
                </span>
              </button>
            ))}

          </div>
        </section>

        {/* GRID PELÍCULAS */}
        <section className="pb-16 lg:pb-24">
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center
            "
          >
            {peliculasFiltradas.map((peli) => (
              <Card
                key={peli.id}
                info={peli}
              />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
};

export default Category;