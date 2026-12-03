import { useState } from "react";
import Card from "../components/Card";
import { CATALOGO_PELIS } from "../data/movies";
import heroProgram from "../assets/img/hero-program.webp";
import PageHero from "../components/PageHero";

const Category = () => {
  const [selectedDay, setSelectedDay] = useState("16");

  const peliculasFiltradas = CATALOGO_PELIS.filter(
    (peli) => peli.proyeccion === selectedDay + "/10"
  );

  return (
    <div>
      {/* HERO */}
      <PageHero image={heroProgram} title="PROGRAMA OFICIAL" />

      <div className="px-6 md:px-8 lg:px-40">

        {/* INTRO */}
        <section className="py-8 lg:py-12">
          <h2
            className="text-orange mb-4 text-sm md:text-base"
          >
            EDICIÓN 2026
          </h2>

          <p
            className="text-base lg:text-lg text-gray"
          >
            Selección de documentales que exploran casos reales de crimen, justicia y memoria. Todas las proyecciones se presentan en versión original.
          </p>
        </section>

        {/* SELECTOR DÍAS */}
        <section className="mb-12">
          <div className="flex gap-10 justify-center md:gap-25 lg:gap-40 border-b border-gray">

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
                      ? "text-orange"
                      : "text-gray"
                    }
          `}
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
    </div>
  );
};

export default Category;