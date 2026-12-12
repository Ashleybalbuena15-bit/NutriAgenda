# NutriAgenda

Sistema web distribuido para la gestión de un consultorio nutricional.

**Creadora: Ashley Balbuena**

## Tecnologías
- Frontend: React, TypeScript y Vite.
- Backend: ASP.NET Core Web API (.NET 10).
- Persistencia: Entity Framework Core y SQL Server.
- Arquitectura: API, Application, Domain e Infrastructure.

## Funcionalidades
- Dashboard con indicadores y próximas citas.
- Registro y búsqueda de pacientes.
- Registro y administración de citas.
- API REST.
- Persistencia SQL Server.
- Datos de demostración.

## Ejecución

**Backend:**
```powershell
dotnet run --project backend/NutriAgenda.API
```

**Frontend:**
```powershell
cd frontend/nutriagenda-web
npm install
npm run dev
```

Frontend: http://localhost:5173

API: http://localhost:5080

## Seguridad
Esta versión es un MVP académico. No utilizar con información real de pacientes sin implementar autenticación, autorización y controles de seguridad.

## Repositorio
https://github.com/Ashleybalbuena15-bit/NutriAgenda

