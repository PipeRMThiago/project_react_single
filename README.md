# Explorador de países

Aplicación web hecha con React para consultar información de los países del mundo y guardar tus favoritos. Proyecto individual del Bootcamp Full Stack 2026.

## Funcionalidades

- Listado de países en tarjetas: bandera, nombre oficial, capital, región, idioma y moneda.
- Buscador por nombre oficial dentro de la página cargada.
- Filtrado de los países por región
- Paginación de 100 en 100.
- Favoritos guardados en `localStorage`.
- Rutas de inicio (`/`) y favoritos (`/favoritos`).
- Diseño adaptable a distintos tamaños de pantalla.

## Tecnologías

- React 19
- React Router 8
- Vite 8
- CSS Modules
- Lucide React (iconos)
- Oxlint
- API [REST Countries](https://restcountries.com) v5

## Instalación

Requisitos: Node.js 22.22 o superior y una clave de la API de REST Countries.

```bash
git clone https://github.com/PipeRMThiago/project_react_single.git
cd project_react_single
npm install
cp src/apikey.example.js src/apikey.js
```

Escribe tu clave en `src/apikey.js` y arranca el proyecto:

```bash
npm run dev
```

El archivo `apikey.js` está en `.gitignore`. La clave sí queda incluida en el código que se envía al navegador, por lo que no debe usarse así una clave sensible.

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación para producción |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Análisis del código |

## Estructura

```
src/
├── assets/        Imágenes
├── components/    cardCountry, listCountry, navbar, footer
├── context/       FavoritesContext
├── hooks/         useCountries
├── pages/         HomePage, Favoritos
├── services/      apiCountries
├── router.jsx
└── main.jsx
```

## Autor

Andrés Felipe Rincón Martínez · [@PipeRMThiago](https://github.com/PipeRMThiago)