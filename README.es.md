# Silencio Roto

[English](README.md) | **Español**

**Festival de cine documental sobre crímenes reales · Málaga · 16–18 de octubre**

Silencio Roto es la web de un festival de cine **ficticio**: tres días de proyecciones de documentales sobre casos reales de crimen, con coloquios, mesas redondas y actividades. El festival nace en nombre de las víctimas. No busca lo morboso, busca darles voz y que el público conozca lo que ocurrió.

Proyecto final (TFM) del Máster en Diseño Web y Desarrollo Frontend. **Diseño y desarrollo propios**, de principio a fin.

🔗 **[Ver la web en vivo](https://silencioroto.vercel.app)**

![Página del programa oficial de Silencio Roto](docs/preview-programa.jpg)

## Qué se puede hacer en la web

- **Consultar el programa oficial** filtrando las proyecciones por día.
- **Ver la ficha de cada documental**: sinopsis, datos del caso, sede, horario y tráiler.
- **Comprar entradas** con un flujo de compra en 4 pasos (selección, datos, resumen y pago). Incluye validación de formularios y formateo automático de la tarjeta. El pago es simulado.
- **Seguir la cuenta atrás** hasta el inicio del festival.
- **Descubrir las actividades**, el equipo y las preguntas frecuentes.

## Enfoque del proyecto

- **Usabilidad y accesibilidad para todos los públicos.** Probé la web con usuarios de perfiles distintos para comprobar que cualquiera llega a lo que busca (una película, una entrada, una sede) en pocos pasos.
- **Realismo.** Aunque el festival es ficticio, quería que la web se sintiera como la de un evento real: programación, sedes, tipos de entrada y un proceso de compra completo.
- **Identidad visual propia.** Diseñé la web en Figma antes de programarla. La paleta en negro, beige y naranja, la tipografía display y la fotografía en blanco y negro buscan un tono sobrio y respetuoso con el tema.

## Tecnologías

| | |
|---|---|
| **Framework** | React 19 + Vite |
| **Estilos** | Tailwind CSS v4 |
| **Navegación** | React Router 7 (rutas dinámicas por película y página 404) |
| **Diseño** | Figma |
| **Despliegue** | Vercel |

## Ejecutarlo en local

Necesitas [Node.js](https://nodejs.org) instalado.

```bash
git clone git@github.com:lunnadossantos/silencioroto.git
cd silencioroto
npm install
npm run dev
```

La web se abrirá en `http://localhost:5173`.

## Estructura

```
src/
├── components/   # Piezas reutilizables: Header, Footer, Card, Button…
├── pages/        # Una página por ruta: Home, Programa, Película, Pago…
├── data/         # Catálogo de películas y actividades
└── assets/       # Imágenes y tipografías
```

## Próximas mejoras

- Dividir el flujo de compra en componentes más pequeños, uno por paso.
- Centralizar colores y tipografías como tokens de diseño en el tema de Tailwind.
- Migrar el proyecto a TypeScript.

## Créditos

Proyecto académico sin ánimo de lucro. Los documentales y los casos que se mencionan son reales; las imágenes pertenecen a sus respectivos autores.
