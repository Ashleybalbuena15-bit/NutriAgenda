# Documento de requisitos — NutriAgenda

## Descripción
Sistema web para administrar pacientes, nutricionistas, citas, consultas, planes alimenticios, pagos y seguimiento.

## Objetivo general
Centralizar la gestión de un consultorio nutricional mediante una aplicación distribuida, segura, mantenible y adaptable.

## Roles previstos
- Administrador: gestiona usuarios, profesionales y configuración.
- Nutricionista: gestiona agenda, pacientes, consultas, planes y seguimientos.
- Recepcionista: registra pacientes, agenda citas y registra pagos.

## Requisitos funcionales
- RF-01 Autenticación y cierre de sesión (pendiente de implementación productiva).
- RF-02 Registrar y consultar pacientes.
- RF-03 Registrar nutricionistas (semilla de demostración incluida).
- RF-04 Configurar horarios (siguiente iteración).
- RF-05 Programar citas.
- RF-06 Evitar conflictos de horario del nutricionista.
- RF-07 Cambiar estado de citas.
- RF-08 Registrar consultas (entidad preparada; interfaz/API por completar).
- RF-09 Gestionar planes alimenticios (entidad preparada; interfaz/API por completar).
- RF-10 Registrar pagos (entidad preparada; interfaz/API por completar).
- RF-11 Registrar seguimiento (entidad preparada; interfaz/API por completar).
- RF-12 Mostrar indicadores en dashboard.

## Requisitos no funcionales
- HTTPS fuera del entorno local.
- Validación de entradas y autorización por rol antes de uso real.
- Protección de datos personales y clínicos.
- Registro de errores, auditoría y copias de seguridad.
- Interfaz responsive y navegación accesible.
- Código organizado en capas y versionado con Git.

## Reglas de negocio
- Un paciente puede tener muchas citas.
- Un nutricionista puede atender muchas citas.
- No se permiten citas solapadas para el mismo nutricionista.
- Una cita cancelada no bloquea disponibilidad.
- La duración de cita admitida es de 15 a 180 minutos.
- El correo del paciente debe ser único.
- Los importes de pago deben ser mayores que cero.
