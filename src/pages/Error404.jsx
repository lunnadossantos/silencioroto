import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const Error404 = () => {
  const navigate = useNavigate();

  return (
    <main className="bg-black flex flex-col items-center justify-center px-6 text-center p-10">
      <div className="max-w-md w-full flex flex-col items-center gap-6 animate-fadeIn">
        
        {/* Número 404 grande con acento en color naranja */}
        <span 
          className="text-8xl md:text-9xl text-[var(--color-orange)] leading-none select-none"
          style={{ fontFamily: "Mirtha Display" }}
        >
          404
        </span>

        {/* Título de error */}
        <h1 
          className="text-2xl md:text-4xl text-[var(--color-beige)] tracking-widest uppercase"
          style={{ fontFamily: "Mirtha Display" }}
        >
          SE HA PERDIDO EN LA PENUMBRA
        </h1>

        {/* Texto explicativo */}
        <p 
          className="text-[var(--color-gray)] text-sm md:text-base leading-relaxed"
          style={{ fontFamily: "Plus Jakarta Sans" }}
        >
          La página que estás buscando no existe o ha sido movida fuera del programa oficial.
        </p>

        {/* Acciones principales */}
        <div className="w-full flex flex-col gap-4 mt-4">
          <Button
            variant="primary"
            text="VOLVER AL INICIO"
            onClick={() => {
              navigate("/");
              window.scrollTo(0, 0);
            }}
          />

          <button
            type="button"
            onClick={() => {
              navigate("/entradas");
              window.scrollTo(0, 0);
            }}
            className="text-xs cursor-pointer text-[var(--color-gray)] uppercase tracking-wider underline hover:text-[var(--color-beige)] transition-colors py-2"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            Ver entradas disponibles
          </button>
        </div>

      </div>
    </main>
  );
};

export default Error404;