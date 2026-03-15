# Prompts Iniciales — LTI ATS: Añadir Candidato

## IDE utilizado: Windsurf (Cascade AI)

---

## TICKET 1 — Base de datos (Prisma + PostgreSQL)

**Prompt usado en Windsurf:**
Estoy trabajando en el proyecto LTI (ATS - Applicant Tracking System).
El stack es: React (frontend) + Express + TypeScript (backend) + Prisma ORM + PostgreSQL (Docker).

TAREA: Modificar el schema de Prisma para añadir el modelo Candidate con los campos:
id (autoincrement, PK), firstName, lastName, email (unique), phone?, address?,
education?, workExperience?, cvFilePath?, createdAt, updatedAt.

**Archivos modificados:**

- backend/prisma/schema.prisma

**Comandos ejecutados:**

- npx prisma migrate dev --name add_candidate_model
- npx prisma generate

---

## TICKET 2 — Backend (Express + TypeScript)

**Prompt usado en Windsurf:**
Implementar el endpoint POST /candidates para añadir candidatos al sistema ATS.
Con multer para subida de archivos CV (PDF/DOCX), validación de campos obligatorios
y email, guardado en BD via Prisma, respuestas 201/400/500 con mensajes descriptivos.
Crear candidateController.ts, candidateRoutes.ts y modificar index.ts añadiendo cors.

**Archivos creados/modificados:**

- backend/src/controllers/candidateController.ts (nuevo)
- backend/src/routes/candidateRoutes.ts (nuevo)
- backend/src/index.ts (modificado)
- backend/uploads/.gitkeep (nuevo)

---

## TICKET 3 — Frontend (React + TypeScript)

**Prompt usado en Windsurf:**
Implementar la funcionalidad de añadir candidatos en el frontend React.
Crear componente AddCandidateForm.tsx con todos los campos del candidato,
validación en cliente, subida de CV (PDF/DOCX), llamada al backend con FormData,
mensajes de éxito/error, botón cancelar. Modificar App.tsx para mostrar botón
"Añadir Candidato" y controlar visibilidad del formulario con useState.

**Archivos creados/modificados:**

- frontend/src/components/AddCandidateForm.tsx (nuevo)
- frontend/src/App.tsx (modificado)

---

## VERIFICACIÓN FINAL

**Prompt usado en Windsurf:**
Revisar el proyecto LTI y comprobar si cumple con todos los criterios de aceptación,
notas y tareas técnicas de la historia de usuario. Para cada criterio indicar si
CUMPLE, NO CUMPLE o es PARCIAL, e implementar los cambios necesarios para los
que no cumplan.
