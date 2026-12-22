# Talent Pipeline Tracker — Nexova

Sistema de seguimiento de candidatos para procesos de selección técnica. Construido con **Next.js 16**, **React 19**, **TypeScript 5** y **Tailwind CSS 4**.

## 🚀 Stack tecnológico

| Tecnología   | Versión                        |
| ------------ | ------------------------------ |
| Next.js      | 16.5.3 (App Router, Turbopack) |
| React        | 19.3.1                         |
| TypeScript   | 5.x (strict mode)              |
| Tailwind CSS | 4.3.3                          |
| ESLint       | 10.x (next/core-web-vitals)    |
| Node.js      | 20+                            |

**Sin dependencias externas de estado, UI kits ni HTTP clients.** Todo el fetching se hace con `fetch()` nativo de JavaScript y los componentes son una mezcla de Server y Client Components de React.

## 📁 Estructura del proyecto

```
uis/talent-pipeline-tracker/
├── app/
│   ├── globals.css              # Estilos globales Tailwind + personalizados
│   ├── layout.tsx               # Layout raíz (español, Nexova branding)
│   ├── page.tsx                 # Dashboard (lista de candidatos)
│   └── candidates/
│       ├── [id]/
│       │   ├── page.tsx         # Detalle de candidato (Server Component)
│       │   └── edit/
│       │       └── page.tsx     # Editar candidato (Server Component)
│       └── new/
│           └── page.tsx         # Nuevo candidato (Client Component)
├── components/
│   ├── CandidateDetail.tsx      # Detalle completo con editor inline
│   ├── CandidateFilters.tsx     # Filtros: búsqueda, estado, etapa
│   ├── CandidateForm.tsx        # Formulario crear/editar con validación
│   ├── CandidateList.tsx        # Tabla (desktop) / tarjetas (mobile)
│   ├── CandidateNotes.tsx       # CRUD de notas con confirmación
│   ├── DashboardStats.tsx       # Tarjetas de estadísticas
│   ├── EditCandidate.tsx        # Wrapper client para edición
│   ├── EmptyState.tsx           # Estado vacío reutilizable
│   ├── ErrorState.tsx           # Estado de error con reintento
│   ├── Header.tsx               # Navegación superior Nexova
│   ├── LoadingState.tsx         # Spinner accesible
│   ├── Pagination.tsx           # Paginación inteligente con elipsis
│   └── StatusStageEditor.tsx    # Editor inline de estado/etapa
├── hooks/
│   └── useCandidates.ts         # Hook: fetching, filtros, paginación
├── lib/
│   └── constants.ts             # Constantes: estados, etapas, colores
├── services/
│   └── api.ts                   # API client: candidates + notes CRUD
└── types/
    └── candidate.ts             # Interfaces TypeScript
```

## ⚙️ Instalación

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd uis/talent-pipeline-tracker

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar NEXT_PUBLIC_API_URL con la URL base de la API

# 4. Iniciar en desarrollo
npm run dev
```

## 🔐 Variables de entorno

| Variable              | Descripción             | Ejemplo                                        |
| --------------------- | ----------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | URL base de la API REST | `https://playground.4geeks.com/tracker/api/v1` |

## 📡 Endpoints de la API

La aplicación consume una API REST desde `NEXT_PUBLIC_API_URL`:

### Candidatos

| Método  | Endpoint                                           | Descripción                 |
| ------- | -------------------------------------------------- | --------------------------- |
| `GET`   | `/records?page=&limit=`                            | Listar registros paginados  |
| `GET`   | `/records?search=&search_by_email=&status=&stage=` | Filtrar registros           |
| `GET`   | `/records/:id`                                     | Obtener registro por ID     |
| `POST`  | `/records`                                         | Crear registro              |
| `PUT`   | `/records/:id`                                     | Actualizar registro         |
| `PATCH` | `/records/:id`                                     | Actualizar estado y/o etapa |

### Notas

| Método   | Endpoint                     | Descripción                  |
| -------- | ---------------------------- | ---------------------------- |
| `GET`    | `/records/:id/notes`         | Obtener notas de un registro |
| `POST`   | `/records/:id/notes`         | Crear nota                   |
| `DELETE` | `/records/:id/notes/:noteId` | Eliminar nota                |

### Estados y etapas oficiales

| Código de estado | Etiqueta visible |
| ---------------- | ---------------- |
| `received`       | Recibida         |
| `in_progress`    | En proceso       |
| `selected`       | Seleccionada     |
| `discarded`      | Descartada       |

| Código de etapa       | Etiqueta visible      |
| --------------------- | --------------------- |
| `pending`             | Pendiente de revisión |
| `review`              | En revisión           |
| `personal_interview`  | Entrevista personal   |
| `technical_interview` | Entrevista técnica    |
| `offer_presented`     | Oferta presentada     |

## ✨ Funcionalidades

### Dashboard (`/`)

- **Estadísticas**: total y conteos por estado calculados sobre todos los registros; se solicita la API por páginas de hasta 100. La lista visual conserva 20 candidatos por página.
- **Lista de candidatos**: tabla en desktop, tarjetas en mobile
- **Búsqueda**: por nombre o email con debounce de 400ms
- **Filtros**: por los cuatro estados y las cinco etapas oficiales del proceso
- **Paginación**: navegación inteligente con elipsis, "Página X de Y"
- **Estados**: loading (spinner), error (con reintento), vacío (con icono)

### Detalle de candidato (`/candidates/[id]`)

- Información completa: nombre, email, teléfono, puesto, LinkedIn, CV, experiencia
- **Editor inline de estado/etapa**: PATCH sin recargar la página
- **Notas**: crear, listar y eliminar notas con confirmación
- Estados: loading, error, vacío

### Nuevo candidato (`/candidates/new`)

- Formulario con validación client-side
- Redirección al detalle tras crear
- Validación de campos requeridos y formato de email

### Editar candidato (`/candidates/[id]/edit`)

- Precarga los datos existentes
- Misma validación que creación
- Redirección al detalle tras guardar

## ♿ Accesibilidad

- Roles ARIA (`role="status"`, `role="alert"`)
- Textos ocultos para lectores de pantalla (`sr-only`)
- `aria-live="polite"` en estados de carga
- Contraste suficiente en todos los componentes
- Estados de foco visibles (`focus-visible`)

## 🧪 Scripts

```bash
npm run dev       # Desarrollo con Turbopack
npm run build     # Build de producción
npm run start     # Servir build de producción
npm run lint      # ESLint
npx tsc --noEmit  # TypeScript check
```

## 🏗️ Arquitectura

### Server Components

- `app/candidates/[id]/page.tsx` y `app/candidates/[id]/edit/page.tsx` son **Server Components** que resuelven `params` de forma asíncrona y delegan el contenido interactivo a Client Components.
- `export const instant = false` permite renderizado dinámico con PPR (Partial Prerender).

### Client Components

- Todos los componentes en `components/` usan `"use client"` para interactividad.
- Los hooks (`useState`, `useEffect`, `useCallback`) manejan fetching, filtros y formularios.

### Prevención de Race Conditions

- El hook `useCandidates` usa `useRef` con un `fetchIdRef` para descartar respuestas de peticiones anteriores.
- Cada efecto de fetching incrementa el ID; solo la última respuesta actualiza el estado.

### Sin estado global

- No se usa Redux, Zustand, Jotai ni Context API.
- Cada página gestiona su propio estado local con hooks.
- La comunicación entre componentes padre e hijo es por props.

## 🌐 Idioma

Toda la interfaz está en **español** (etiquetas, mensajes, botones, placeholders).

## 📱 Responsive

- **Desktop** (≥1024px): tabla completa con columnas
- **Tablet** (768-1023px): tabla con scroll horizontal
- **Mobile** (<768px): tarjetas verticales con badges de color

## 📄 Licencia

Proyecto interno — Nexova / 4Geeks Academy.
