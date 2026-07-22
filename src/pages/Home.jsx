import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from "../components/Card";
import EventCard from "../components/Event";
import { CATALOGO_ACTIVIDADES } from "../data/events";
import { CATALOGO_PELIS } from "../data/movies";
import Button from '../components/Button';
import heroHome from '../assets/img/hero-home.webp';

// ==========================================
// COMPONENTE PRINCIPAL HOME
// ==========================================
const Home = () => {

  // Constantes de datos
  const eventosDestacados = CATALOGO_ACTIVIDADES.filter(
    (evento) => evento.destacado
  );

  const pelisDestacadas = CATALOGO_PELIS.filter(
    (pelicula) => pelicula.destacado
  );

  const navigate = useNavigate();

  // Constantes y lógica para el Contador Regresivo (16 Octubre 2026)
  const targetDate = new Date('2026-10-16T00:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ meses: 0, dias: 0, horas: 0, isOver: false });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft(prev => ({ ...prev, isOver: true }));
        return;
      }

      const oneHour = 1000 * 60 * 60;
      const oneDay = oneHour * 24;
      const oneMonth = oneDay * 30.44;

      const meses = Math.floor(difference / oneMonth);
      const remainderAfterMonths = difference % oneMonth;
      const dias = Math.floor(remainderAfterMonths / oneDay);
      const remainderAfterDays = remainderAfterMonths % oneDay;
      const horas = Math.floor(remainderAfterDays / oneHour);

      setTimeLeft({ meses, dias, horas, isOver: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000 * 60);
    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <>
      <main className="bg-black min-h-screen pb-20 text-[var(--color-gray)] font-sans" style={{ fontFamily: "Plus Jakarta Sans" }}>

        {/* 1. SECCIÓN HERO ABSTRACTO */}

        <div className="w-full h-[calc(100dvh)] -mt-[55px] flex flex-col overflow-hidden">

  {/* 1. SECCIÓN DE LA IMAGEN: h-full y min-h-0 cortan el comportamiento elástico de la foto */}
  <section className="relative w-full h-full min-h-0">
    <img
      src={heroHome}
      alt="Silencio Roto Festival"
      className="w-full h-full object-cover object-[35%_center]"
    />
  </section>

  {/* 2. BOTÓN ENTRADAS */}
  <section className="w-full shrink-0">
    <Button to={`/entradas`} text="ENTRADAS" variant="primary" />
  </section>

</div>

        {/* CONTENEDOR CENTRAL */}
        <div className="w-full mx-auto md:max-w-2xl lg:max-w-4xl xl:max-w-6xl flex flex-col gap-20 lg:gap-30 mt-12">

          {/* 3. MANIFESTO / INTRODUCCIÓN */}
          <section className="w-full pt-12 px-6">
            <div className="w-full  mx-auto">
              <div className="border border-[var(--color-gray)] p-8 md:p-12 relative">

                <span className="absolute -top-3 left-6 bg-black px-3 text-sm md:text-base  uppercase text-[var(--color-orange)]" style={{ fontFamily: "Plus Jakarta Sans" }}>
                  Concepto
                </span>

                {/* Título */}
                <h2
                  className="text-[var(--color-beige)] text-3xl md:text-4xl tracking-widest uppercase mb-6"
                  style={{ fontFamily: "Mirtha Display" }}
                >
                  Dignificando el relato real
                </h2>

                {/* Párrafo*/}
                <p
                  className="text-sm md:text-base text-[var(--color-gray)] font-light leading-relaxed opacity-90"
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  Silencio Roto no es un festival sobre crímenes. Es un festival donde se transforma al público en parte activa de la memoria colectiva, alejándolo del consumo morboso. Simboliza el momento en el que una historia olvidada encuentra un espacio para ser escuchada.
                </p>
              </div>
            </div>
          </section>

          {/* 4. INFORMACIÓN DE CUÁNDO Y DÓNDE */}
          <section className="flex flex-col lg:flex-row lg:justify-between gap-8 px-6">
            {/* Cuándo */}
            <div className="flex flex-col gap-4">
              <span style={{ fontFamily: "Plus Jakarta Sans" }} className="text-sm md:text-base uppercase text-[var(--color-orange)] tracking-widest ">CUÁNDO</span>
              <h3 className="text-[var(--color-beige)] text-3xl tracking-wider" style={{ fontFamily: "Mirtha Display" }}>
                16 - 18 OCTUBRE
              </h3>
              <span style={{ fontFamily: "Plus Jakarta Sans" }} className="text-sm lg:text-base text-[var(--color-gray)] mt-2">Edición 2026. Málaga, España.</span>
            </div>

            {/* Dónde / Espacios */}
            <div className="flex flex-col gap-4 lg:w-3/5">
              <span style={{ fontFamily: "Plus Jakarta Sans" }} className="text-sm md:text-base uppercase text-[var(--color-orange)] tracking-widest">DÓNDE</span>
              <h3 className="text-[var(--color-beige)] text-3xl tracking-wider" style={{ fontFamily: "Mirtha Display" }}>
                ESPACIOS DEL FESTIVAL
              </h3>

              {/* Tabla de espacios */}
              <div className="flex flex-col text-sm mt-2">
                <div className="flex justify-between items-center py-3.5 border-b border-[var(--color-gray)]/60">
                  <span style={{ fontFamily: "Mirtha Display" }} className="text-[var(--color-beige)] text-2xl lg:text-3xl">Proyecciones</span>
                  <span className="text-xs lg:text-base text-[var(--color-gray)] font-light">Cine Albéniz</span>
                </div>
                <div className="flex justify-between items-center py-3.5 border-b border-[var(--color-gray)]/60">
                  <span style={{ fontFamily: "Mirtha Display" }} className="text-[var(--color-beige)] text-2xl lg:text-3xl">Voces expertas</span>
                  <span className="text-sm lg:text-base text-[var(--color-gray)] font-light">La Térmica</span>
                </div>
                <div className="flex justify-between items-center py-3.5 border-b border-[var(--color-gray)]/60">
                  <span style={{ fontFamily: "Mirtha Display" }} className="text-[var(--color-beige)] text-2xl lg:text-3xl">Apertura y clausura</span>
                  <span className="text-sm lg:text-base text-[var(--color-gray)] font-light">Teatro Cervantes</span>
                </div>
                <div className="flex justify-between items-center py-3.5 border-b border-[var(--color-gray)]/60">
                  <span style={{ fontFamily: "Mirtha Display" }} className="text-[var(--color-beige)] text-2xl lg:text-3xl">Actividades</span>
                  <span className="text-sm lg:text-base text-[var(--color-gray)] font-light">Centro Cultural La Malagueta</span>
                </div>
              </div>
            </div>
          </section>

          {/* CONTADOR REGRESIVO DISEÑO INTEGRADO */}
          {timeLeft.isOver ? (
            <section className="py-6 text-center">
              <p className="text-[var(--color-orange)] text-xl tracking-widest uppercase font-light" style={{ fontFamily: "Mirtha Display" }}>
                EL FESTIVAL HA COMENZADO
              </p>
            </section>
          ) : (
            <section className="py-6 text-center">
              {/* Título del contador */}
              <span

                className="text-sm md:text-base uppercase tracking-[0.25em] text-[var(--color-orange)] block mb-8 lg:mb-16"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                CUENTA ATRÁS PARA EL COMIENZO
              </span>

              <div className="flex justify-center gap-8 md:gap-12 lg:gap-20 text-[var(--color-beige)]">
                <div>
                  <p className="text-4xl md:text-5xl lg:text-7xl w-14 lg:w-24 mb-3" style={{ fontFamily: "Mirtha Display" }}>
                    {formatNumber(timeLeft.meses)}
                  </p>
                  <p className="text-xs lg:text-base uppercase tracking-widest text-[var(--color-gray)] mt-1">Meses</p>
                </div>
                <div>
                  <p className="text-4xl md:text-5xl lg:text-7xl font-light w-14 lg:w-24 mb-3" style={{ fontFamily: "Mirtha Display" }}>
                    {formatNumber(timeLeft.dias)}
                  </p>
                  <p className="text-xs lg:text-base uppercase tracking-widest text-[var(--color-gray)] mt-1">Días</p>
                </div>
                <div>
                  <p className="text-4xl md:text-5xl lg:text-7xl font-light w-14 lg:w-24 mb-3" style={{ fontFamily: "Mirtha Display" }}>
                    {formatNumber(timeLeft.horas)}
                  </p>
                  <p className="text-xs lg:text-base uppercase tracking-widest text-[var(--color-gray)] mt-1">Horas</p>
                </div>
              </div>
            </section>
          )}

          {/* 5. DOCUMENTALES DESTACADOS */}
          <section className="w-full px-6">
            <span className="text-sm md:text-base uppercase text-[var(--color-orange)] tracking-widest block mb-2">
              DOCUMENTALES DESTACADOS
            </span>
            <p className="text-sm md:text-base text-[var(--color-gray)] font-light mb-8">
              Obras seleccionadas por su extraordinario valor ético, rigor documental y capacidad para redescubrir la verdad desde perspectivas inéditas. Historias clave que definen la esencia de esta edición.
            </p>

            {/* Mobile */}
            <div className="flex flex-col gap-6 items-center min-[650px]:hidden">
              {pelisDestacadas.map((pelicula) => (
                <div key={pelicula.id} className="w-full max-w-[400px]">
                  <Card info={pelicula} />
                </div>
              ))}
            </div>

            {/* Tablet */}
            <div className="hidden min-[650px]:block lg:hidden">
              <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide">
                {pelisDestacadas.map((pelicula) => (
                  <div
                    key={pelicula.id}
                    className="snap-center shrink-0 w-[45%]"
                  >
                    <Card info={pelicula} />
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-8 justify-items-center">
              {pelisDestacadas.map((pelicula) => (
                <Card
                  key={pelicula.id}
                  info={pelicula}
                />
              ))}
            </div>
          </section>

          {/* 7. EVENTOS DESTACADOS */}
          <section className="w-full px-6">
            <span className="text-sm md:text-base uppercase text-[var(--color-orange)] tracking-widest block mb-2">
              EVENTOS DESTACADOS
            </span>
            <p className="text-sm md:text-base text-[var(--color-gray)] font-light mb-8">
              Nuestras citas principales con invitados excepcionales. Mesas redondas y ponencias exclusivas donde creadores, periodistas y expertos judiciales abren el debate cara a cara con el público.
            </p>

            {/* Mobile */}
            <div className="flex flex-col gap-6 items-center min-[650px]:hidden">
              {eventosDestacados.map((evento) => (
                <div key={evento.id} className="w-full max-w-[400px]">
                  <EventCard info={evento} />
                </div>
              ))}
            </div>

            {/* Tablet */}
            <div className="hidden min-[650px]:block lg:hidden">
              <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide">
                {eventosDestacados.map((evento) => (
                  <div
                    key={evento.id}
                    className="snap-center shrink-0 w-[45%]"
                  >
                    <EventCard info={evento} />
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop */}
            <div className="hidden lg:grid lg:grid-cols-3 gap-8 justify-items-center">
              {eventosDestacados.map((evento) => (
                <EventCard
                  key={evento.id}
                  info={evento}
                />
              ))}
            </div>
          </section>

          {/* PATROCINADORES */}
          <section className="w-full max-w-4xl mx-auto px-6 text-center">
            <span
              className="text-sm md:text-base uppercase tracking-[0.25em] text-[var(--color-orange)] block mb-8 lg:mb-10"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              CON EL APOYO DE
            </span>
            <div className="flex flex-col gap-3 sm:flex-row justify-center items-center sm:gap-10 ">
              <span className="text-sm lg:text-base tracking-wider text-[var(--color-gray)] whitespace-nowrap">Cervezas Victoria</span>
              <span className="text-sm lg:text-base tracking-wider text-[var(--color-gray)] whitespace-nowrap">Turismo Costa del Sol</span>
              <span className="text-sm lg:text-base tracking-wider text-[var(--color-gray)] whitespace-nowrap">Universidad de Málaga</span>
            </div>
          </section>

        </div>

      </main>
    </>
  );
};

export default Home;