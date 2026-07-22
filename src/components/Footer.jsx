import { useState } from "react";
import { Link } from "react-router-dom";
import whatsapp from "../assets/img/whatsapp-logo.svg";
import facebook from "../assets/img/facebook-logo.svg";
import instagram from "../assets/img/instagram-logo.svg";
import logo from "../assets/img/logo-footer.svg";
import Button from '../components/Button';

function Footer() {
  const [estadoSuscripcion, setEstadoSuscripcion] = useState("natural"); // "natural" o "exito"
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // Guarda el mensaje de error actual

  const footerLinks = [
    { to: "/sobre-nosotros", label: "Sobre nosotros" },
    { to: "/entradas", label: "Entradas" },
    { to: "/programa-oficial", label: "Programa oficial" },
    { to: "/actividades", label: "Actividades" },
    { to: "/faq", label: "FAQ" },
  ];

  // Función para validar la estructura del email
  const validarEmail = (correo) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };

  const handleSuscripcion = (e) => {
    e.preventDefault();
    
    // Si ya está en estado de éxito, bloqueamos clics adicionales
    if (estadoSuscripcion === "exito") return;

    // 1. Validación: Campo vacío
    if (!email.trim()) {
      setError("Por favor, introduce tu correo electrónico.");
      return;
    }

    // 2. Validación: Formato incorrecto
    if (!validarEmail(email)) {
      setError("El formato del correo electrónico no es válido.");
      return;
    }

    // Si pasa las validaciones, limpiamos errores y activamos éxito
    setError("");
    setEstadoSuscripcion("exito");
    const correoGuardado = email; // Mantenemos el valor un instante si es necesario
    setEmail("");

    // Aumentado a 3500ms (3.5 segundos) a petición del usuario
    setTimeout(() => {
      setEstadoSuscripcion("natural");
    }, 3500);
  };

  return (
    <footer className="bg-[var(--color-orange)] text-black px-6 py-8 flex flex-col gap-6 md:px-10 lg:px-16 lg:py-12">

      {/* Parte superior */}
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">

        {/* Newsletter */}
        <div className="lg:w-[40%]">
          <h2
            className="mb-4 text-5xl"
            style={{ fontFamily: "Mirtha Display" }}
          >
            Newsletter
          </h2>

          <form onSubmit={handleSuscripcion} className="flex flex-col gap-2">
            <input
              type="text" // Cambiado a text para controlar la validación nativa manualmente con nuestro diseño de error
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(""); // Limpia el texto de error mientras el usuario escribe de nuevo
              }}
              placeholder="Correo electrónico"
              className={`bg-black/[25%] border px-3 py-3 text-sm text-black placeholder-black/60 outline-none transition-colors duration-300 ${
                error ? "border-black bg-black" : "border-black"
              }`}
            />

            {/* Mensaje de error condicional con tipografía del ecosistema */}
            {error && (
              <p 
                className="text-black text-xs font-medium tracking-wide mt-0.5 mb-1"
                style={{ fontFamily: "Plus Jakarta Sans" }}
              >
                {error}
              </p>
            )}

            {/* Contenedor de animación del botón */}
            <div 
              className={`transition-all duration-500 transform active:scale-95 ${
                estadoSuscripcion === "exito" ? "scale-102 opacity-90" : ""
              }`}
            >
              <Button 
                to="#" 
                onClick={handleSuscripcion}
                text={estadoSuscripcion === "exito" ? "TE HAS SUSCRITO" : "SUSCRIBIRSE"} 
                variant="newsletter" 
              />
            </div>
          </form>
        </div>

        {/* Navegación */}
        <nav className="lg:w-[40%]">
          <ul className="flex flex-col">
            {footerLinks.map((item) => (
              <li
                key={item.to}
                className="border-b border-black py-3"
              >
                <Link
                  to={item.to}
                  className="text-sm"
                  style={{ fontFamily: "Plus Jakarta Sans" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>

      {/* Redes */}
      <div className="flex justify-center gap-6 mt-10 lg:gap-16">
        <a href="#">
          <img src={whatsapp} alt="WhatsApp" className="w-8 h-8" />
        </a>

        <a href="#">
          <img src={facebook} alt="Facebook" className="w-8 h-8" />
        </a>

        <a href="#">
          <img src={instagram} alt="Instagram" className="w-8 h-8" />
        </a>
      </div>

      {/* Info */}
      <div
        className="mt-8 flex gap-2 text-xs justify-between lg:justify-center lg:gap-40"
      >
        <p>© 2026 Silencio Roto Festival.</p>

        <p>
          Edición 2026 · Málaga, España
          <br />
          16–18 Octubre
        </p>
      </div>

      {/* Logo */}
      <div className="mt-8 lg:mt-12">
        <Link to="/">
          <img
            src={logo}
            alt="Silencio Roto"
            className="w-full max-w-[600px] mx-auto lg:max-w-[1100px]"
          />
        </Link>
      </div>

    </footer>
  );
}

export default Footer;