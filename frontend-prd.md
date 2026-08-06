## 1. Descripción Del Producto
Aplicación web de backoffice para mantenimiento de clientes en una empresa financiera, enfocada en operaciones seguras, rápidas y comprensibles para usuarios internos.
- Resuelve la necesidad de consultar, crear, editar y cambiar el estado de clientes desde una sola interfaz conectada a la API ya construida en `.NET 8`.
- Su valor principal es reducir errores operativos, hacer visibles los conflictos de concurrencia y reflejar en UI las reglas de negocio del dominio.

## 2. Funcionalidades Principales

### 2.1 Roles De Usuario
| Rol | Método de acceso | Permisos principales |
|-----|------------------|----------------------|
| Operador de backoffice | API Key configurada en la aplicación | Consultar clientes, crear, editar y cambiar estado |

### 2.2 Módulos Funcionales
1. **Pantalla de mantenimiento de clientes**: barra superior, filtros, tabla paginada, estados de carga y resumen de resultados.
2. **Panel de detalle y edición**: formulario reutilizable para alta y edición, validaciones, errores de duplicidad y conflicto.
3. **Flujo de cambio de estado**: selector contextual de transiciones válidas, confirmación y feedback de negocio.

### 2.3 Detalle De Páginas
| Nombre de página | Nombre de módulo | Descripción funcional |
|------------------|------------------|-----------------------|
| Mantenimiento de clientes | Barra operativa | Muestra título, contexto de backoffice, API status y acción para crear cliente |
| Mantenimiento de clientes | Buscador y filtros | Permite buscar por nombre, RFC o correo y reiniciar criterios |
| Mantenimiento de clientes | Tabla paginada | Lista clientes con columnas clave, estado visual, acciones y navegación por páginas |
| Mantenimiento de clientes | Resumen de resultados | Muestra total de registros, página actual y tamaño de página |
| Mantenimiento de clientes | Modal o panel de formulario | Permite alta y edición con validación de campos y control de versión |
| Mantenimiento de clientes | Panel de cambio de estado | Permite seleccionar solo transiciones válidas y enviar al endpoint dedicado |
| Mantenimiento de clientes | Sistema de feedback | Presenta loading, éxito, errores `409`, duplicidad, validación y no autorizado |

## 3. Flujo Principal
El operador entra a la pantalla principal, consulta la lista paginada y puede filtrar por nombre, RFC o correo. Desde la misma vista puede abrir el formulario para dar de alta un cliente o seleccionar uno existente para editarlo usando su `version` actual. Si intenta guardar información obsoleta, el sistema muestra un conflicto controlado y sugiere refrescar datos. Para el cambio de estado, la UI solo presenta las transiciones permitidas por la API y confirma el resultado inmediatamente en la tabla.

```mermaid
flowchart TD
    A["Operador abre la aplicación"] --> B["La UI carga clientes con búsqueda y paginación"]
    B --> C["Operador filtra o navega páginas"]
    B --> D["Operador crea un cliente"]
    B --> E["Operador abre edición de un cliente"]
    B --> F["Operador cambia el estado de un cliente"]
    D --> G["La UI valida y envía POST /api/clients"]
    E --> H["La UI valida y envía PUT /api/clients/{id} con version"]
    F --> I["La UI envía PATCH /api/clients/{id}/status con version"]
    G --> J["API responde éxito o error de duplicidad"]
    H --> K["API responde éxito o conflicto 409"]
    I --> L["API responde éxito o error de transición"]
    J --> M["La UI actualiza tabla y feedback"]
    K --> M
    L --> M
```

## 4. Diseño De Interfaz
### 4.1 Estilo Visual
- Colores principales: base carbón profundo, paneles grafito, acentos cian petróleo y marfil cálido para contraste.
- Estilo de botones: rectangulares con bordes suaves, sombra sutil y microinteracciones de elevación.
- Tipografía: una combinación editorial sobria, con fuente display de personalidad institucional para títulos y una sans limpia para lectura operativa.
- Estilo de layout: desktop-first, composición de consola premium con tabla central, panel lateral contextual y cabecera compacta.
- Iconografía: `lucide-react`, trazos finos, consistentes y orientados a productividad.

### 4.2 Resumen De Diseño Por Página
| Nombre de página | Nombre de módulo | Elementos de UI |
|------------------|------------------|-----------------|
| Mantenimiento de clientes | Barra operativa | Título fuerte, subtítulo financiero, estado de conexión, botón primario de alta |
| Mantenimiento de clientes | Buscador y filtros | Input prominente, selector de tamaño de página, botón limpiar, feedback inline |
| Mantenimiento de clientes | Tabla paginada | Encabezados legibles, badges de estado, filas con hover elegante, botones de acción compactos |
| Mantenimiento de clientes | Formulario | Inputs con validación visible, resumen de errores, versión activa y CTA principal |
| Mantenimiento de clientes | Cambio de estado | Chips o menú de transición permitida, confirmación contextual, mensaje de negocio |
| Mantenimiento de clientes | Feedback del sistema | Toasts, banners y empty states con tono operativo y claro |

### 4.3 Responsividad
Diseño desktop-first con adaptación hacia tablet y móvil. En pantallas medianas la tabla se convierte en lista de tarjetas operativas y el formulario pasa a ocupar toda la anchura. En móvil se priorizan búsqueda, resumen y acciones principales, manteniendo legibilidad táctil y jerarquía clara.

### 4.4 Lineamientos Especiales De UX
- El formulario debe distinguir visualmente entre alta y edición.
- Los conflictos `409` deben mostrar una explicación humana y una acción sugerida: refrescar datos.
- La UI debe exponer los `allowedTransitions` que devuelve la API para evitar intentos inválidos.
- Los errores de duplicidad deben señalar claramente si el problema está en RFC o correo.
- La API Key debe configurarse desde variables de entorno del frontend y no pedirse manualmente al operador.
