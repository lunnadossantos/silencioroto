import { Link } from 'react-router-dom';
import Button from "../components/Button";

function EventCard({ info }) {
  const {
    imagen,
    invitado,
    profesion,
    descripcion,
  } = info;

  return (
    
    
    <article className="w-full border border-[var(--color-beige)] bg-black flex flex-col">

      {/* Imagen */}
      <img
        src={imagen}
        alt={invitado}
        className="w-full h-[200px] object-cover p-2"
      />

      {/* Contenido */}
      <div className="flex flex-col flex-1 px-4 mb-3">

        {/* Nombre + profesión */}
        <div className="flex flex-col gap-4 mb-4">
          <h2
            className="text-[var(--color-beige)] text-3xl"
            style={{ fontFamily: "Mirtha Display" }}
          >
            {invitado}
          </h2>

          <p
            className="text-[var(--color-orange)]"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {profesion}
          </p>
        </div>

        {/* Descripción */}
        <p
          className="
            text-[var(--color-gray)]
            flex-1 min-h-[100px]
            min-[650px]:min-h-[150px]
            min-xl:min-h-[100px]
          "
          style={{ fontFamily: "Plus Jakarta Sans" }}
        >
          {descripcion}
        </p>

      </div>

      {/* Botón */}
      <Button
        to="/actividades"
        text="DETALLES"
        variant="secondary"
      />

    </article>
  );
}

export default EventCard;