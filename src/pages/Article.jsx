import { useParams, Navigate, useNavigate } from 'react-router-dom';
import { CATALOGO_PELIS } from '../data/movies';
import Button from '../components/Button'

const Article = () => {

  const navigate = useNavigate();
  const { slug } = useParams();
  const pelicula = CATALOGO_PELIS.find(item => item.slug === slug);
  if (!pelicula) {
    return <Navigate to="/404" replace />
  }

  const { titulo, imagen, pais, creacion, direccion, proyeccion, hora, lugar, sinopsis, protagonista, ciudad, años, ejes, trailer, fotoCaso, descripcionFotoCaso, imagePosition } = pelicula;

  const getDayKey = (proyeccionStr) => {
    if (proyeccionStr === '16/10') return 'viernes';
    if (proyeccionStr === '17/10') return 'sabado';
    if (proyeccionStr === '18/10') return 'domingo';
    return null;
  };

  const handleBuyTickets = () => {
    const dayKey = getDayKey(proyeccion);

    navigate('/pago', {
      state: {
        ticketType: 'individual',
        selectedDay: dayKey,
        selectedMovie: pelicula
      }
    });
  };

  const details = [
    { title: "Objeto de estudio", value: protagonista },
    { title: "Ciudad", value: ciudad },
    { title: "Tiempo activo", value: años },
    { title: "Ejes", value: ejes },
  ];

  const detailItemClass =
    "flex justify-between items-center border-b border-[var(--color-gray)] pb-2";

  return (
    <main className="text-[var(--color-beige)]">
      {/* HERO */}
      <section className="relative">
        <img
          src={imagen}
          alt={titulo}
          className="w-full h-[400px] md:h-[400px] lg:h-[500px] object-cover"
          style={{ objectPosition: imagePosition }}
        />

        <div className="absolute -bottom-6 md:-bottom-8 lg:-bottom-10 left-4 lg:left-40">
          <h1
            className="text-5xl md:text-6xl lg:text-6xl"
            style={{ fontFamily: "Mirtha Display" }}
          >
            {titulo}
          </h1>
        </div>
      </section>

      {/* CONTENIDO */}
      <div className="py-16 lg:py-20">

        {/* Datos película */}
        <section className="px-4 md:px-8 lg:px-50 mb-8">
          <p
            className="text-[var(--color-gray)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {pais} · {creacion} · {direccion}
          </p>
        </section>


        <ul className="px-4 md:px-8 lg:px-50">
          <li>
            {/* CUÁNDO */}
            <section className="flex justify-between border-b border-[var(--color-gray)] py-4">

              <h2
                className="text-[var(--color-orange)] uppercase mb-2"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                CUÁNDO
              </h2>

              <div
                className="flex gap-2 text-[var(--color-gray)]"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                <p>{proyeccion}</p>
                <p>·</p>
                <p>{hora}</p>
              </div>
            </section>
          </li>

          <li>
            {/* DÓNDE */}
            <section className="flex justify-between border-b border-[var(--color-gray)] py-4">
              <h2
                className="text-[var(--color-orange)] uppercase mb-2"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                DÓNDE
              </h2>

              <p className="flex gap-2 text-[var(--color-gray)]"
                style={{ fontFamily: "Plus Jakarta Sans" }}>
                {lugar}
              </p>
            </section>
          </li>
        </ul>


        {/* ENTRADAS */}
        <div className="py-16 lg:px-50">
          <Button onClick={handleBuyTickets} variant="primary" text="ENTRADAS" />
        </div>

        {/* SINOPSIS */}
        <section className="px-4 md:px-8 lg:px-50 mb-12 ">
          <h2
            className="text-[var(--color-gray)] uppercase mb-4"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            SINOPSIS
          </h2>

          <p
            className="text-[var(--color-gray)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {sinopsis}
          </p>
        </section>

        {/* FOTO CASO */}
        <section className="px-4 md:px-8 mb-12 lg:px-50  ">
          <img
            src={fotoCaso}
            alt={protagonista}
            className=" w-full"
          />

          <p
            className="text-[var(--color-orange)] mt-2"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {descripcionFotoCaso}
          </p>
        </section>


        {/* DETALLES */}
        <section className="px-4 md:px-8 mb-12 lg:px-50">
          <h2
            className="text-[var(--color-gray)] uppercase mb-6"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            DETALLES DEL CASO
          </h2>

          <ul className="space-y-4">
            {details.map((detail) => (
              <li key={detail.title} className={detailItemClass}>
                <span
                  className="tracking-wider text-2xl text-[var(--color-beige)]"
                  style={{ fontFamily: "Mirtha Display" }}
                >
                  {detail.title}
                </span>

                <span
                  className="text-[var(--color-gray)]"
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  {detail.value}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* TRÁILER */}
        <section className="px-4 md:px-8 pb-8 lg:px-50">
          <h2
            className="text-[var(--color-gray)] uppercase mb-6"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            TRÁILER
          </h2>

          <div className="aspect-video">
            <iframe
              src={trailer}
              title={titulo}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        </section>

      </div>
    </main>
  );
}


export default Article;