# Modelo de datos inicial

```mermaid
erDiagram
    PACIENTE ||--o{ CITA : reserva
    NUTRICIONISTA ||--o{ CITA : atiende
    CITA ||--o| CONSULTA : documenta
    PACIENTE ||--o{ PLAN_ALIMENTICIO : recibe
    PACIENTE ||--o{ PAGO : realiza
    PACIENTE ||--o{ SEGUIMIENTO : registra
    PACIENTE {
      int Id PK
      string Nombre
      string Apellido
      string Correo UK
      string Telefono
      datetime FechaRegistro
      bool Activo
    }
    NUTRICIONISTA {
      int Id PK
      string Nombre
      string Apellido
      string NumeroLicencia
      string Especialidad
    }
    CITA {
      int Id PK
      int PacienteId FK
      int NutricionistaId FK
      datetime FechaHora
      int DuracionMinutos
      string Estado
    }
```

Las tablas se crean inicialmente con `EnsureCreated` al iniciar la API. Para evolución formal del esquema, se deben incorporar migraciones de EF Core.
