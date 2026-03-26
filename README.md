# Linea de 3 Frontend

Frontend React + Vite para la barberia `linea-de-3` dentro de una plataforma SaaS multi-tenant.

Este repositorio contiene una landing publica desacoplada del backend. Su responsabilidad es renderizar la experiencia visual de la barberia, consumir endpoints publicos de la API compartida y enviar el contexto de tenant correcto en cada request.

## Contexto de plataforma

Ubicaciones locales relevantes:

- Plataforma raiz: `C:\proyectos\barberia2`
- Frontend actual: `C:\proyectos\barberia2\frontends\linea-de-3 v1`
- API compartida: `C:\proyectos\barberia2\api-shared`

Este frontend no es una app aislada desde el punto de vista de negocio. Forma parte de una arquitectura multi-tenant donde varias barberias comparten una sola API y una sola base de datos, con aislamiento por tenant en backend.

## Responsabilidad del frontend

Este proyecto debe:

- renderizar la landing publica de `linea-de-3`
- consumir endpoints publicos de la API compartida
- enviar el tenant correcto por header
- mantener la identidad visual propia de la barberia
- seguir siendo un frontend desacoplado, simple de desplegar y simple de iterar

Este proyecto no debe:

- implementar logica de aislamiento tenant en frontend como sustituto del backend
- asumir datos globales compartidos entre barberias
- duplicar reglas de negocio sensibles del backend
- reintroducir dependencias del sistema anterior

## Stack actual

- React 18
- Vite 6
- Tailwind CSS 3
- Framer Motion
- TanStack Query
- JavaScript con alias `@` hacia `src`

## Estado actual del proyecto

El frontend fue desacoplado de una exportacion previa. Hoy el camino principal de la app ya no depende de ese sistema anterior para iniciar o renderizar la landing.

Entrada principal:

- `src/main.jsx`
- `src/App.jsx`
- `src/pages/Landing.jsx`

Secciones activas de la landing:

- `src/components/landing/Navbar.jsx`
- `src/components/landing/Hero.jsx`
- `src/components/landing/Services.jsx`
- `src/components/landing/Manifesto.jsx`
- `src/components/landing/Barbers.jsx`
- `src/components/landing/Gallery.jsx`
- `src/components/landing/Booking.jsx`
- `src/components/landing/Footer.jsx`

## Contrato con la API compartida

La fuente de verdad backend es `C:\proyectos\barberia2\api-shared`.

La API multi-tenant espera que cada frontend independiente envie uno de estos headers:

- `x-barbershop-id`
- `x-barbershop-slug`

Para este frontend, el tenant esperado es:

- `x-barbershop-slug: linea-de-3`

Segun la documentacion de `api-shared`, el flujo publico correcto es:

- `GET /api/public/barbershop` para bootstrap/configuracion del tenant
- `GET /api/public/services`
- `GET /api/public/barbers`
- `GET /api/public/gallery`
- `GET /api/public/appointments/occupied`
- `POST /api/public/appointments`

## Implementacion actual del cliente API

Archivo actual:

- `src/lib/api.js`

Hoy el cliente usa:

- `BASE_URL = "https://www.turnify.com.ar"`
- header fijo `x-barbershop-slug: linea-de-3`

Esto implica dos cosas importantes:

1. El proyecto ya esta orientado al modelo multi-tenant correcto por header.
2. La base URL todavia esta hardcodeada y deberia migrarse a una variable de entorno cuando se haga la siguiente iteracion operativa.

## Mejora recomendada pendiente

El estado objetivo deberia ser:

- `VITE_API_BASE_URL` para la URL base
- tenant por configuracion explicita del frontend o bootstrap controlado
- `GET /api/public/barbershop` como primer request de configuracion publica

Mientras eso no ocurra, cualquier cambio en `src/lib/api.js` debe hacerse con cuidado para no romper el contrato del tenant `linea-de-3`.

## Estructura de assets

Assets locales relevantes:

- `src/assets/images/services/`
- `src/assets/manifesto/`

Convencion sugerida:

- guardar assets por seccion
- usar imports locales desde componentes
- no depender de URLs externas para imagenes de marca o composicion principal

## Decisiones visuales actuales

- Las imagenes laterales de `Services` usan assets locales y un tratamiento visual propio.
- La imagen principal de `Manifesto` usa un asset local y un parallax sutil solo en desktop.
- El footer fue rediseñado tomando como referencia `the-noble-cut-main`, pero adaptado a la tipografia y lenguaje visual de este proyecto.

## Seguridad y multi-tenant

Este frontend no define la seguridad real del sistema, pero si puede romper expectativas del backend si se edita mal.

Reglas operativas:

- no eliminar el envio del header de tenant
- no hardcodear datos sensibles
- no asumir que el frontend puede omitir el tenant y que el backend resolvera correctamente
- no modelar estados SaaS globales en frontend
- no introducir secretos en el repositorio

## Archivos heredados o secundarios

Existen archivos heredados del flujo anterior que hoy no forman parte del camino principal de renderizado:

- `src/lib/AuthContext.jsx`
- `src/lib/app-params.js`

No deben reactivarse sin una decision explicita de arquitectura. Si en una futura limpieza se eliminan, hay que verificar imports y build. Si se mantienen, deben tratarse como legado aislado, no como referencia para nuevo desarrollo.

## Desarrollo local

Instalacion:

```powershell
cd "C:\proyectos\barberia2\frontends\linea-de-3 v1"
npm install
```

Desarrollo:

```powershell
npm run dev
```

Build:

```powershell
npm run build
```

Lint:

```powershell
npm run lint
```

## Checklist antes de entregar cambios

- `npm run build`
- `npm run lint`
- revisar que el header tenant siga presente en `src/lib/api.js`
- revisar que no reaparezcan imports o dependencias del sistema anterior
- revisar que cambios visuales en desktop tambien tengan comportamiento razonable en mobile

## Direccion futura recomendada

Prioridades razonables para siguientes iteraciones:

1. mover `BASE_URL` a `VITE_API_BASE_URL`
2. incorporar bootstrap real desde `GET /api/public/barbershop`
3. limpiar legado no usado del sistema anterior si ya no hay dependencia real
4. mantener este frontend como tenant-specific shell sobre la API compartida, sin duplicar negocio

