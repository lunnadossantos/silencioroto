import { Link } from 'react-router-dom';
import Button from '../components/Button'

function Card({ info }) {
  const {
    imagen,
    titulo,
    slug,
    pais,
    creacion,
    duracion,
    proyeccion,
    hora,
  } = info;

  return (
    <article className="overflow-hidden max-w-[400px] border border-[var(--color-beige)] ">

      <div className="p-3">
        {/* Parte superior */}
        <div className="relative flex h-[270px]">
          {/* Imagen */}
          <div className="w-[70%]">
            <img
              src={imagen}
              alt={titulo}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Información */}
          <div className="w-[30%] flex justify-end">
            <div
              className="text-right text-[var(--color-beige)]"
              style={{ fontFamily: "Plus Jakarta Sans" }}
            >
              <p>{pais}</p>
              <p>{creacion}</p>
              <p>{duracion}</p>
            </div>

            <div
              className="absolute top-[70%] right-[17%] -translate-y-1/2 z-10 text-right text-[var(--color-beige)]"
              style={{ fontFamily: "Mirtha Display" }}
            >
              <p className="text-7xl -mr-4 ">
                {proyeccion}
              </p>

              <p className="text-7xl mt-4">
                {hora}
              </p>
            </div>
          </div>
        </div>

        {/* Título */}
        <div className="py-4">
          <h2
            className="text-[var(--color-beige)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {titulo}
          </h2>
        </div>
      </div>

      {/* Botón */}
      <Button to={`/peliculas/${slug}`} text="DETALLES" variant="secondary" />
    </article>
  );
}

export default Card;

