import { Link } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/img/logo.svg';
import burger from '../assets/img/burger-nav.svg';
import close from '../assets/img/close-burger.svg';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { to: "/sobre-nosotros", label: "Sobre nosotros" },
    { to: "/entradas", label: "Entradas" },
    { to: "/programa-oficial", label: "Programa oficial" },
    { to: "/actividades", label: "Actividades" },
    { to: "/faq", label: "FAQ" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-black flex items-center justify-between border-b border-[var(--color-beige)] py-4 px-6">
        {/* Añadido onClick para cerrar el menú al volver a la Home */}
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Silencio Roto" />
        </Link>

        {/* Menú escritorio */}
        <nav className="hidden lg:block">
          <ul
            className="flex items-center gap-8"
            style={{ fontFamily: "Plus Jakarta Sans" }}
          >
            {menuItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[var(--color-beige)] text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Burger móvil/tablet */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          className="lg:hidden"
        >
          <img
            src={menuOpen ? close : burger}
            alt={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="w-6 h-6 cursor-pointer"
          />
        </button>
      </header>

      {/* Menú móvil/tablet */}
      {menuOpen && (
        <nav className="fixed left-0 top-12 w-full bg-black z-40 lg:hidden" style={{ height: 'calc(100vh - 3rem)' }}>
          <ul
            className="flex flex-col items-center pt-12 gap-12 pb-12"
            style={{ fontFamily: "Mirtha Display" }}
          >
            {menuItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-[var(--color-beige)] text-4xl md:text-5xl block text-center"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

export default Header;