## 1. Diseño De Arquitectura
```mermaid
flowchart LR
    A["Frontend React"] --> B["Cliente HTTP tipado"]
    B --> C["API .NET 8 FastEndpoints"]
    C --> D["PostgreSQL"]
    A --> E["Estado global con Zustand"]
    A --> F["React Router"]
    A --> G["Validación de formularios"]
    B --> H["Autenticación por API Key"]
```

## 2. Descripción Tecnológica
- Frontend: React 18 + TypeScript + Vite + Tailwind CSS + React Router DOM + Zustand
- Inicialización: `vite-init` con plantilla `react-ts`
- Formularios: React Hook Form + Zod
- Consumo HTTP: `fetch` con wrapper tipado y manejo centralizado de headers/errores
- Componentes visuales: componentes propios sobre Tailwind, `lucide-react` para iconos
- Testing: Vitest + Testing Library

## 3. Definición De Rutas
| Ruta | Propósito |
|------|-----------|
| / | Redirecciona al mantenimiento de clientes |
| /clientes | Pantalla principal de mantenimiento con tabla, filtros y paginación |

## 4. Definición De API
La API ya existe en `Back` y el frontend debe consumirla a través de un cliente centralizado que agregue `X-API-KEY` y normalice errores de negocio.

### 4.1 Tipos Principales
```ts
export type ClientStatus = 'Active' | 'Inactive' | 'Suspended' | string;

export interface ClientDto {
  id: string;
  name: string;
  rfc: string;
  email: string;
  phone?: string | null;
  status: ClientStatus;
  createdAtUtc: string;
  updatedAtUtc: string;
  version: number;
  allowedTransitions: string[];
}

export interface PagedClientResponse {
  items: ClientDto[];
  page: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
}

export interface ApiError {
  code: string;
  message: string;
  traceId: string;
  details?: Array<{
    propertyName?: string;
    errorMessage?: string;
  }>;
}
```

### 4.2 Endpoints Consumidos
| Método | Ruta | Uso en frontend |
|--------|------|-----------------|
| GET | /api/clients?search=&page=&pageSize= | Obtener listado paginado |
| GET | /api/clients/{id} | Obtener detalle para edición o refresco |
| POST | /api/clients | Crear cliente |
| PUT | /api/clients/{id} | Editar cliente con control de versión |
| PATCH | /api/clients/{id}/status | Cambiar estado con endpoint dedicado |

### 4.3 Esquemas De Request
```ts
export interface CreateClientPayload {
  name: string;
  rfc: string;
  email: string;
  phone?: string;
}

export interface UpdateClientPayload extends CreateClientPayload {
  version: number;
}

export interface ChangeStatusPayload {
  newStatus: string;
  version: number;
}
```

## 5. Arquitectura De Frontend
```mermaid
flowchart TD
    A["Página Clientes"] --> B["Store Zustand"]
    A --> C["Componentes de filtros y tabla"]
    A --> D["Panel de formulario"]
    A --> E["Panel de cambio de estado"]
    B --> F["Servicios de API"]
    F --> G["Wrapper de fetch"]
    G --> H["Manejo común de errores"]
```

## 6. Modelo De Datos De UI
### 6.1 Modelo De Estado
```mermaid
erDiagram
    CLIENT_UI {
        string id
        string name
        string rfc
        string email
        string phone
        string status
        number version
    }

    LIST_STATE {
        string search
        number page
        number pageSize
        number totalCount
        number totalPages
    }

    FORM_STATE {
        string mode
        boolean open
        boolean submitting
        string selectedClientId
    }

    STATUS_STATE {
        boolean open
        string selectedClientId
        string nextStatus
    }
```

### 6.2 Estructura De Proyecto Prevista
```text
Front/
  src/
    components/
      clients/
      layout/
      feedback/
    hooks/
    pages/
      ClientsPage.tsx
    utils/
    services/
    store/
    types/
```

### 6.3 Reglas Técnicas De Implementación
- El frontend debe vivir fuera de `Back`, en una carpeta nueva `Front`.
- La aplicación debe leer `VITE_API_BASE_URL` y `VITE_API_KEY` desde variables de entorno.
- Toda llamada HTTP debe pasar por un único módulo `apiClient`.
- Los errores `401`, `403`, `409`, `422` y `request.validation_error` deben mapearse a mensajes específicos en UI.
- La paginación debe ser controlada por estado global para conservar contexto al refrescar datos.
- La pantalla debe poder refrescar la fila o el listado completo tras crear, editar o cambiar estado.
- La acción de cambio de estado debe usar exclusivamente `allowedTransitions`.
- El diseño debe ser desktop-first, sobrio, distintivo y con apariencia de consola premium para backoffice.

## 7. Definición Inicial De Variables De Entorno
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_API_KEY=super-secret-local-key
```

## 8. Estrategia De Pruebas
- Pruebas unitarias de componentes de tabla, formulario y badges de estado.
- Pruebas de integración del store con servicios mockeados.
- Verificación de flujos críticos: búsqueda, paginación, alta, edición, conflicto `409` y cambio de estado.
- Validación final con `npm run check` y prueba manual en navegador contra la API local.
