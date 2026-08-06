# Customer Maintenance Frontend

Frontend React para backoffice de mantenimiento de clientes, conectado a la API `.NET 8` construida en `Back`. La interfaz permite listar, buscar, paginar, crear, editar y cambiar el estado de clientes, respetando reglas de negocio como concurrencia `409`, duplicidad y transiciones válidas de estado.

## Objetivos cubiertos

- Pantalla principal de mantenimiento con búsqueda, paginación y resumen de resultados.
- Formulario de alta y edición con validación cliente.
- Panel dedicado para cambio de estado usando únicamente las transiciones permitidas por la API.
- Manejo centralizado de errores de negocio: duplicidad, validación, conflicto `409`, autenticación y fallos de red.
- Cliente HTTP tipado con header `X-API-KEY`.
- Estado global con persistencia de búsqueda, página, tamaño de página, paneles y mensajes.
- Pruebas unitarias de componentes clave y mapeo de errores.

## Tecnologías utilizadas

- `React 18` con `TypeScript`.
- `Vite` como bundler y herramienta de desarrollo.
- `React Router DOM` para routing de la aplicación.
- `Zustand` para estado global de la pantalla de clientes.
- `React Hook Form` + `Zod` para validación de formularios.
- `Tailwind CSS` + CSS custom para diseño visual desktop-first.
- `lucide-react` para iconografía.
- `Vitest` + `Testing Library` + `jsdom` para pruebas.
- `clsx` + `tailwind-merge` para composición controlada de clases.

## Estructura

```text
Front/
  src/
    components/
      clients/
      feedback/
      layout/
    pages/
    services/
    store/
    test/
    types/
    utils/
```

- `components/clients`: componentes ligados al módulo (barra de filtros, tabla, paginación, badges, formularios y paneles).
- `components/feedback`: noticias inline, skeletons y estados de carga.
- `components/layout`: estructura base como `app-shell`.
- `pages`: pantalla principal de clientes.
- `services`: configuración de entorno, cliente HTTP y API de clientes.
- `store`: estado global con Zustand.
- `types`: contratos DTOs y payloads.
- `utils`: formateadores y helpers de normalización de errores.

## Prerrequisitos

- `Node.js` versión LTS compatible con React 18 y Vite 6.
- `npm`.
- Backend corriendo en la URL configurada por `VITE_API_BASE_URL`.
- Variables de entorno configuradas.

## Configuración relevante

### Variables de entorno

Crear un archivo `.env` tomando como referencia [.env.example](file:///c:/Users/rocks/www/Tekprovider-test/Front/.env.example#L1-L2):

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_API_KEY=super-secret-local-key
```

- `VITE_API_BASE_URL`: base URL de la API del módulo `Back`.
- `VITE_API_KEY`: clave enviada en el header `X-API-KEY` para autenticación.

### URL de la aplicación

- En desarrollo: `http://localhost:5173` por defecto con `vite`, o el puerto que hayas levantado con `--port`.
- La ruta principal es `/clientes`.

## Rutas principales

| Ruta        | Propósito                            |
| ----------- | ------------------------------------ |
| `/`         | Redirige a la pantalla de clientes.  |
| `/clientes` | Pantalla principal de mantenimiento. |

## Guía rápida de ejecución

Desde la carpeta `Front`:

```bash
cp .env.example .env
npm install
npm run dev
```

Con eso queda:

- el frontend disponible en `http://localhost:5173`,
- el cliente HTTP listo para invocar a la API,
- hot reload activo.

## Ejecución paso a paso

### 1. Entrar a la carpeta del frontend

```bash
cd Front
```

### 2. Definir variables de entorno

Crear `.env`:

```bash
cp .env.example .env
```

Ajustar si es necesario según el entorno:

- `VITE_API_BASE_URL`
- `VITE_API_KEY`

### 3. Instalar dependencias

```bash
npm install
```

### 4. Levantar el entorno de desarrollo

```bash
npm run dev
```

### 5. Validar navegación y flujos principales

- Abrir `http://localhost:5173/`.
- Confirmar la redirección a `/clientes`.
- Verificar que:
  - la tabla se carga cuando la API está disponible,
  - se puede abrir el panel de alta,
  - se puede editar un registro existente,
  - el cambio de estado respeta `allowedTransitions`.

### 6. Validar tipado

```bash
npm run check
```

### 7. Ejecutar pruebas

```bash
npm test
```

### 8. Generar build de producción

```bash
npm run build
```

### 9. Previsualizar build de producción

```bash
npm run preview
```

## Integración con la API

La aplicación se apoya en el módulo `services` para consumir la API `.NET` sin que los componentes conozcan detalles HTTP.

### Cliente HTTP centralizado

En [api-client.ts](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/services/api-client.ts#L1-L63):

- agrega `Content-Type: application/json`,
- agrega automáticamente `X-API-KEY` desde variables de entorno,
- normaliza URLs con query params,
- lanza `ApiClientError` cuando la respuesta no es exitosa,
- distingue entre `application/json` y respuestas sin body como `204`.

### Endpoints consumidos

- `GET /api/clients` con búsqueda y paginación.
- `GET /api/clients/{id}` para edición.
- `POST /api/clients` para crear cliente.
- `PUT /api/clients/{id}` para actualizar cliente con control de versión.
- `PATCH /api/clients/{id}/status` para cambio de estado vía endpoint dedicado.

La implementación concreta de estos contratos está en [clients-api.ts](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/services/clients-api.ts).

## Decisiones de diseño

### Enfoque de pantalla única operativa

- Se priorizó una pantalla desktop-first concentrada, con panel lateral contextual, en lugar de navegar entre múltiples vistas.
- El objetivo es reducir cambios de contexto en operadores de backoffice y mantener foco sobre los clientes consultados.

La pantalla principal está en [clients-page.tsx](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/pages/clients-page.tsx#L1-L165).

### Estado global con Zustand

- El estado de listado, paginación, búsqueda, paneles y mensajes se centraliza con Zustand.
- Esto permite conservar contexto al abrir y cerrar formularios, y refrescar datos sin perder filtros ni página.
- El store también se encarga de transformar errores API en mensajes amigables para el operador.

Ver [use-clients-store.ts](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/store/use-clients-store.ts#L1-L194).

### Validación doble: cliente + servidor

- Se usa `Zod` + `React Hook Form` para validación inmediata del formulario.
- Los errores de negocio regresados por la API se injectan como errores de campo o de banner, sin mostrar mensajes crudos de servidor.

Eso vive en [client-form-panel.tsx](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/components/clients/client-form-panel.tsx#L1-L152).

### Manejo explícito de concurrencia y errores especiales

- La UI distingue entre:
  - conflicto `409` de concurrencia,
  - `401`/`403` de acceso,
  - `404` de registro no encontrado,
  - `422` de validación o transición inválida,
  - errores de duplicidad,
  - fallos de red.
- Esto evita que operadores reciban textos genéricos como `Failed to fetch` sin contexto accionable.

El mapeo está en [error-messages.ts](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/utils/error-messages.ts).

### Cambio de estado guiado por el backend

- El panel de cambio de estado no permite cualquier valor.
- Usa `allowedTransitions` del DTO del cliente para limitar opciones visibles.
- Así la UI queda alineada con la máquina de estados del backend y no intenta enviar transiciones inválidas.

Implementado en [status-change-panel.tsx](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/components/clients/status-change-panel.tsx).

### Envío de `version` en mutaciones

- Tanto edición como cambio de estado envían el `version` que vino del backend al cargar el registro.
- Esto permite al backend detectar lost updates y devolver `409 Conflict` cuando corresponde.

### Identidad visual y UX

- Se eligió una estética de consola premium para backoffice: oscura, sobria, con acentos cian y estructura de panel premium.
- El objetivo es transmitir robustez y encajar en un entorno financiero sin depender de librerías de diseño complejas.

La base visual está en [index.css](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/index.css#L1-L200) y el shell de aplicación en [app-shell.tsx](file:///c:/Users/rocks/www/Tekprovider-test/Front/src/components/layout/app-shell.tsx).

## Proceso previo a implementación

Antes de construir la interfaz, se definieron un `PRD ligero` y una nota de arquitectura técnica para aterrizar:

- funcionalidades y flujos,
- manejo de errores `409`, duplicidad y transiciones inválidas,
- paginación y acciones permitidas,
- estructura de carpetas y responsabilidades.

Esto ayudó a evitar ambigüedades durante la integración con el backend. Los documentos quedaron en:

- [frontend-prd.md](file:///c:/Users/rocks/www/Tekprovider-test/.trae/documents/frontend-prd.md)
- [frontend-arquitectura-tecnica.md](file:///c:/Users/rocks/www/Tekprovider-test/.trae/documents/frontend-arquitectura-tecnica.md)

## Validaciones y tests

### Ejecutar tests

```bash
npm test
```

### Qué validan las pruebas actuales

| Test                                              | Qué valida                                                                                         | Por qué importa                                                                                 |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `getUserFacingErrorMessage` - conflicto 409       | Convierte el código `client.concurrency_conflict` en un mensaje claro para el operador.            | Hace que el conflicto de concurrencia no sea un error técnico, sino una instrucción accionable. |
| `getUserFacingErrorMessage` - transición inválida | Mantiene el mensaje de negocio cuando la API responde `client.status.invalid_transition`.          | Evita perder significado de negocio al mapear errores automáticamente.                          |
| `getUserFacingErrorMessage` - red                 | Traduce fallos de conexión (`Failed to fetch`) en un texto útil para operación.                    | Reduce confusión cuando el backend está apagado o hay CORS/problemas de red.                    |
| `getFieldErrors` - validación                     | Convierte `details` de validación del backend en un diccionario `{campo: mensaje}`.                | Permite asociar errores del servidor a campos concretos del formulario React Hook Form.         |
| `StatusBadge` - render de estado                  | Verifica que los estados `Active`, `Inactive`, `Suspended` rendericen etiqueta y estilo esperados. | Protege consistencia visual del componente más visible de la tabla.                             |
| `StatusBadge` - estado desconocido                | Asegura que estados no esperados no rompan el render y se muestren con estilo neutral.             | Hace el componente tolerante a futuros nuevos estados del dominio.                              |

### Importancia de la suite actual

- Aísla la capa de presentación de los detalles crudos de HTTP.
- Asegura consistencia visual y semántica en los casos más importantes de negocio.
- Documenta mediante tests cómo se comporta la UI frente a errores especiales.

### Qué no cubren todavía

- Pruebas de integración completas contra la API real.
- Pruebas E2E de flujos end-to-end como crear, editar y cambiar estado.
- Tests del store Zustand con servicios mockeados de forma exhaustiva.
- Validación visual responsive en breakpoints.

## Qué haría con más tiempo

- Agregar pruebas de integración del store y servicios mockeados.
- Incorporar tests E2E con Playwright o equivalente.
- Añadir un sistema de notificaciones tipo toast más robusto.
- Integrar el frontend al `docker-compose` del backend para despliegue local desde un solo comando.
- Ampliar responsive en pantallas táctiles y móviles.
- Añadir historial de acciones recientes y auditoría visual en la UI.
- Implementar modo lectura/edición más controlado cuando existan roles definidos.
- Pulir la interfaz para hacerla más intuitiva y amigable.

## Nota importante

- La autenticación de este frontend se apoya en una API Key configurada por entorno, tal como la prueba lo permite.
- En un entorno productivo más realista, se recomendaría migrar a JWT o flujo de sesión, manteniendo la separación entre capa HTTP y capa de UI.
