import teamHero from "../assets/img/hero-team.webp";

function Nosotros() {
  const teamMembers = [
    {
      id: "01",
      name: "SOL BRAVO",
      role: "PRODUCCIÓN Y COORDINACIÓN",
      description:
        "Apasionada por la organización de eventos culturales, coordina la producción y logística de las distintas actividades que forman parte de Silencio Roto.",
    },
    {
      id: "02",
      name: "CARLA GIL",
      role: "COMUNICACIÓN Y COMUNIDAD",
      description:
        "Especializada en comunicación digital, trabaja en la difusión del festival y en la creación de vínculos entre el proyecto y su comunidad.",
    },
    {
      id: "03",
      name: "DANIEL MOLINA",
      role: "PROGRAMACIÓN Y CONTENIDOS",
      description:
        "Su interés por la investigación audiovisual y los relatos basados en hechos reales le lleva a colaborar en la selección de obras y contenidos.",
    },
    {
      id: "04",
      name: "PEDRO RAMOS",
      role: "DISEÑO Y EXPERIENCIA DIGITAL",
      description:
        "Diseñador digital enfocado en experiencias culturales y editoriales. Desarrolla la identidad visual y los elementos interactivos que conectan al público con la experiencia del festival.",
    },
    {
      id: "05",
      name: "ESTELA MEDINA",
      role: "DIRECCIÓN Y PROGRAMACIÓN",
      description:
        "Interesada en el cine documental y las narrativas de no ficción, participa en la dirección y programación del festival, buscando historias capaces de generar reflexión y debate.",
    },
  ];

  return (
    <main className="bg-black min-h-screen text-[var(--color-beige)]">
      <div>
        {/* Hero */}
        <section className="relative mb-6">
          <img
            src={teamHero}
            alt="Equipo Silencio Roto"
            className="w-full h-[220px] md:h-[320px] lg:h-[300px] object-cover object-[center_40%]"
          />

          <h1
            className="absolute -bottom-8 left-0 px-6 text-5xl lg:text-6xl text-[var(--color-beige)] md:px-8 lg:px-40"
            style={{ fontFamily: "Mirtha Display" }}
          >
            SOBRE NOSOTROS
          </h1>
        </section>

        <div className="mx-auto px-6 md:px-8 lg:px-40">
          {/* Intro con espacio inferior recortado */}
          <section className="py-8 lg:py-12">
            <p 
              className="text-sm md:text-base text-[var(--color-gray)]"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              Silencio Roto es el resultado del trabajo de cinco personas unidas por un interés común: el cine documental, las historias reales y el poder de las narrativas para generar reflexión.Desde ámbitos como la programación, la comunicación, el diseño y la gestión cultural, el equipo trabaja de forma conjunta para construir una experiencia que va más allá de las proyecciones.
            </p>
          </section>

          {/* Sección de Equipo con espacio superior recortado */}
          <section className="pt-6 pb-16 flex flex-col gap-12">
            <h2 className="text-[var(--color-orange)] text-xs uppercase tracking-[0.2em] font-semibold font-sans">
              // EL EQUIPO DETRÁS DEL FESTIVAL
            </h2>

            <div className="flex flex-col w-full">
              {teamMembers.map((member, index) => (
                <article 
                  key={member.name}
                  className="group relative border-b border-[var(--color-gray)]/20 py-10 lg:py-14 flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-8 hover:bg-[var(--color-gray)]/5 transition-all duration-300 px-4 -mx-4 rounded"
                >
                  {/* Número identificativo con fuente display */}
                  <div className="md:col-span-2 flex items-start">
                    <span 
                      className="text-4xl md:text-5xl lg:text-6xl text-[var(--color-orange)]"
                      style={{ fontFamily: "Mirtha Display" }}
                    >
                      {member.id}
                    </span>
                  </div>

                  {/* Nombre y Cargo */}
                  <div className="md:col-span-4 flex flex-col justify-start">
                    <h3
                      className="text-[var(--color-beige)] text-2xl lg:text-3xl tracking-wide uppercase mb-1"
                      style={{ fontFamily: "Mirtha Display" }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-[var(--color-orange)] font-mono text-xs tracking-widest uppercase font-semibold"
                      style={{ fontFamily: "Plus Jakarta Sans" }}
                    >
                      {member.role}
                    </p>
                  </div>

                  {/* Descripción */}
                  <div className="md:col-span-6 flex items-center mt-2 md:mt-0">
                    <p
                      className="text-[var(--color-gray)] text-sm md:text-base leading-relaxed opacity-90 "
                      style={{ fontFamily: "Plus Jakarta Sans" }}
                    >
                      {member.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default Nosotros;