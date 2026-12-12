# Arquitectura de NutriAgenda

## Vista lógica

```mermaid
flowchart TD
    A[React + TypeScript] <-->|HTTP REST / JSON| B[ASP.NET Core API]
    B --> C[Application]
    C --> D[Domain]
    B --> E[Infrastructure]
    E --> F[Entity Framework Core]
    F --> G[(SQL Server)]
```

## Responsabilidades

- **Frontend:** presentación, formularios y consumo de API. No accede directamente a SQL Server.
- **API:** endpoints HTTP, validación de solicitudes, serialización y códigos de respuesta.
- **Application:** casos de uso, servicios, DTOs y contratos.
- **Domain:** entidades, constructores, invariantes y reglas esenciales del negocio.
- **Infrastructure:** implementación de persistencia y acceso a SQL Server.

## Distribución
Los componentes pueden desplegarse por separado: frontend en hosting estático, API en servidor de aplicaciones y SQL Server en servidor de datos. En desarrollo se ejecutan localmente en puertos distintos.

## Consideraciones
La versión inicial no implementa autenticación. Antes de desplegar con datos reales, añadir Identity/JWT, autorización por rol, HTTPS, auditoría, gestión de secretos, protección de datos y pruebas de seguridad.
