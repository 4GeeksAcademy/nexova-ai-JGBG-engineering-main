# BRIEFING.md — Nexova

## Hito 1: Sitio Web Público de tu Empresa

*These instructions are available in English: https://github.com/4GeeksAcademy/ai-engineering-syllabus/blob/main/content/contexts/01-web-fundamentals/nexova-BRIEFING.en.md.*

> Este documento describe tu empresa y la situación concreta para la que estás construyendo este hito. Léelo completo antes de escribir ningún código. Todo lo que construyas debe reflejar este contexto.

---

## Tu empresa

**Nexova** es una consultora de recursos humanos y adquisición de talento fundada en 2011, con sede en Valencia, España, y una oficina de expansión en Miami, Florida. Opera en tres líneas de negocio: headhunting ejecutivo y de mandos medios, outsourcing de equipos de atención al cliente para empresas tecnológicas, y formación corporativa en soft skills y liderazgo. Tiene aproximadamente 120 empleados y genera 8 millones de dólares en facturación anual. Sus clientes son principalmente empresas medianas de tecnología, retail y servicios financieros.

---

## Tu departamento y el problema que debes resolver

Trabajas en el equipo de **Marketing y Comunicaciones**, liderado por Carmen Ruiz. El sitio web corporativo de Nexova fue construido en 2019 y no ha tenido actualizaciones significativas. Es lento, no es accesible, y no refleja el posicionamiento actual de la empresa. Además, no existe un sistema para capturar leads: las personas interesadas en oportunidades laborales o servicios deben enviar un email genérico a info@nexova.com. Carmen necesita un sitio web moderno que presente profesionalmente los servicios de Nexova y capture información de candidatos potenciales de forma estructurada.

---

## Tu stakeholder

**Carmen Ruiz**, Head of Marketing

> Hola,
>
> Necesito que construyas nuestro nuevo sitio web corporativo. Debe tener una landing page que presente quiénes somos, qué hacemos, y por qué las empresas nos eligen para gestionar su talento. También necesito una página separada con un formulario para que profesionales interesados en oportunidades laborales puedan registrarse. Actualmente recibimos CVs por email sin ninguna estructura y es un caos. Quiero capturar: datos de contacto, experiencia profesional, sector de interés, nivel de inglés, y disponibilidad. El sitio debe ser responsive, accesible, y estar optimizado para SEO. Usa Tailwind para el diseño y asegúrate de que las validaciones del formulario funcionen correctamente.

---

## Alcance de idioma

- El soporte multiidioma es **opcional pero altamente recomendado** por la operación de Nexova entre España y Miami.
- Debes escoger un **idioma base** para toda la experiencia del sitio y del formulario.
- Si implementas un segundo idioma, trátalo como una mejora (sin reducir la calidad/completitud del idioma base).

## Contenido de la landing page

Tu landing page debe incluir las siguientes secciones, en este orden:

### Header

- Logo o nombre "Nexova"
- Navegación: Inicio | Servicios | Talento | Contacto

### Hero

- **Titular:** "Construimos equipos excepcionales para empresas en crecimiento"
- **Subtítulo:** "Consultora de recursos humanos y adquisición de talento con más de 10 años ayudando a empresas de tecnología, retail y servicios financieros a encontrar y desarrollar el mejor talento."
- **Call to action:** Botón "Únete a nuestro banco de talento" que enlace al formulario

### Servicios (3 columnas)

1. **Headhunting Ejecutivo**
   - Búsqueda y selección de perfiles ejecutivos y mandos medios
   - Proceso personalizado con garantía de reemplazo
2. **Outsourcing de Atención al Cliente**
   - Equipos especializados para empresas tecnológicas
   - Formación continua y supervisión dedicada
3. **Formación Corporativa**
   - Programas de soft skills y liderazgo
   - Cursos presenciales y en línea adaptados a cada organización

### Por qué Nexova (2 columnas)

- **12 años de experiencia** en el mercado latinoamericano
- **Presencia regional:** España y Estados Unidos
- **+500 procesos exitosos** de selección completados
- **Especialización sectorial** en tecnología, retail y finanzas

### Contacto

- Email: contacto@nexova.com
- Valencia: +34 960 123 456
- Miami: +1 305 555 0191

### Footer

- © 2025 Nexova. Todos los derechos reservados.
- LinkedIn | Instagram

---

## Campos del formulario de registro de talento

Tu formulario debe capturar la siguiente información:

| Campo | Tipo | Validación | Obligatorio |
|---|---|---|---|
| **Nombre completo** | text | Mínimo 2 palabras | Sí |
| **Email** | email | Formato válido de email | Sí |
| **Teléfono** | tel | Formato: +[código país] [número] (ej: +34 612 345 678) | Sí |
| **País de residencia** | select | España / Estados Unidos / Otro | Sí |
| **Años de experiencia** | number | Entre 0 y 50 | Sí |
| **Sector de interés** | select | Tecnología / Retail / Servicios Financieros / Consultoría / Otro | Sí |
| **Nivel de inglés** | select | Básico / Intermedio / Avanzado / Nativo | Sí |
| **Disponibilidad** | radio | Inmediata / 1 mes / 2-3 meses / Solo explorando | Sí |
| **LinkedIn (URL del perfil)** | url | Formato URL válido | No |
| **Comentarios adicionales** | textarea | Máximo 500 caracteres | No |
| **Acepto política de datos** | checkbox | Debe estar marcado para enviar | Sí |

## Validaciones específicas

1. **Email:** Debe validar que contenga @ y un dominio válido (ej: usuario@dominio.com)
2. **Teléfono:** Debe comenzar con + seguido del código de país
3. **Años de experiencia:** No puede ser negativo ni mayor a 50
4. **LinkedIn:** Si se proporciona, debe ser una URL válida (comenzar con http:// o https://)
5. **Comentarios:** Limitar a 500 caracteres con contador visible
6. **Política de datos:** El checkbox debe estar marcado; si no, mostrar error: "Debes aceptar la política de tratamiento de datos para continuar"

---

## Mensajes de error esperados

Cuando un campo no cumpla la validación, muestra estos mensajes específicos:

- **Nombre completo:** "El nombre debe contener al menos nombre y apellido"
- **Email:** "Ingresa un email válido (ejemplo: nombre@empresa.com)"
- **Teléfono:** "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)"
- **País:** "Selecciona tu país de residencia"
- **Años de experiencia:** "Los años de experiencia deben estar entre 0 y 50"
- **Sector:** "Selecciona el sector de tu interés"
- **Nivel de inglés:** "Indica tu nivel de inglés"
- **Disponibilidad:** "Selecciona tu disponibilidad"
- **LinkedIn:** "Si incluyes LinkedIn, debe ser una URL válida"
- **Comentarios:** "Los comentarios no pueden exceder 500 caracteres (quedan X)"
- **Política de datos:** "Debes aceptar la política de tratamiento de datos para continuar"

---

## Mensaje de éxito

Cuando el formulario se valide correctamente (simular envío), mostrar:

> **¡Gracias por tu interés en Nexova!**
>
> Hemos recibido tu información. Nuestro equipo de selección la revisará y te contactaremos en caso de que tu perfil encaje con alguna de nuestras oportunidades actuales o futuras.
>
> Mientras tanto, síguenos en LinkedIn para estar al día de nuestras vacantes y contenido sobre desarrollo profesional.

---

## Restricción específica

El formulario está diseñado para **profesionales en búsqueda activa o pasiva de oportunidades laborales**, no para empresas que buscan contratar servicios de Nexova. Si un usuario pregunta sobre contratar servicios de headhunting o formación, el formulario debe incluir un mensaje visible que diga: "¿Eres una empresa buscando talento? Escríbenos a contacto@nexova.com"

---

## Schema.org markup requerido

Implementa el siguiente marcado Schema.org en tu landing page:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Nexova",
  "description": "Consultora de recursos humanos y adquisición de talento",
  "url": "https://nexova.com",
  "foundingDate": "2011",
  "address": [
    {
      "@type": "PostalAddress",
      "addressCountry": "ES",
      "addressLocality": "Valencia",
      "addressRegion": "Comunidad Valenciana"
    },
    {
      "@type": "PostalAddress",
      "addressCountry": "US",
      "addressLocality": "Miami",
      "addressRegion": "Florida"
    }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+34-960-123-456",
    "contactType": "customer service",
    "availableLanguage": ["Spanish", "English"]
  },
  "sameAs": [
    "https://linkedin.com/company/nexova",
    "https://instagram.com/nexova"
  ]
}
```

---

## Hito 2: Contexto oficial completo de Nexova

Fuente: documento «Pasted text #1» proporcionado por el usuario el 6 de diciembre de 2026. Se reproduce íntegramente a continuación. El contenido anterior corresponde al Hito 1 y se conserva sin modificaciones. La documentación adicional de planificación aparece después del contexto oficial y no sustituye sus requisitos.

# CONTEXTO — Nexova

**Hito 2: Fundamentos de Programación**  
**Empresa:** Nexova — Consultoría de Recursos Humanos y Adquisición de Talento  
**Tu Rol:** Ingeniero de IA Junior, Equipo de Nexova AI  
**Responsable del Proyecto:** Javier Almeida, Gerente de Operaciones

---

## Acerca de Nexova

Nexova es una firma de consultoría de recursos humanos y adquisición de talento con sede en Valencia, España, y operaciones de expansión en Miami, Florida. La empresa opera tres líneas de negocio: headhunting ejecutivo, outsourcing de equipos de soporte al cliente para empresas tecnológicas, y formación corporativa. Eres parte del equipo de Ingeniería de IA recientemente formado para modernizar las operaciones de Nexova.

---

## Tu Asignación

Javier Almeida, el Gerente de Operaciones, necesita que construyas la lógica central de procesamiento de datos para el sistema de gestión de candidatos de Nexova. Los 40 consultores de selección actualmente procesan todo manualmente — leyendo CVs, puntuando candidatos, haciendo matching con vacantes, y rastreando etapas del proceso. Este hito se enfoca en construir las funciones TypeScript que alimentarán el motor automatizado de scoring de candidatos y matching de vacantes.

Esto es programación pura — sin IA, sin prompting. Javier necesita ver que puedes escribir código sólido y bien tipado que maneje lógica de negocio real correctamente.

---

## Lo que Estás Construyendo

Implementarás un conjunto de utilidades TypeScript para:

1. **Modelar datos de candidatos y vacantes** usando interfaces
2. **Filtrar y buscar candidatos** por habilidades, experiencia y disponibilidad
3. **Puntuar candidatos** contra requisitos de vacantes
4. **Rankear candidatos** para una posición dada
5. **Generar reportes de selección** con métricas agregadas
6. **Validar datos** antes de procesarlos

---

## Entidades de Negocio

### Candidato (Candidate)

Un candidato en el sistema de Nexova representa una persona en la base de datos de talento. Cada candidato tiene:

**Interfaz: `Candidate`**

```typescript
interface Candidate {
  id: string; // Identificador único (ej: "C-2024-0451")
  fullName: string; // Nombre completo
  email: string; // Email de contacto
  phone: string; // Teléfono de contacto
  yearsOfExperience: number; // Años totales de experiencia profesional
  skills: string[]; // Array de habilidades (ej: ["TypeScript", "React", "Node.js"])
  englishLevel: EnglishLevel; // Nivel de inglés
  seniority: SeniorityLevel; // Nivel profesional
  currentSalary: number; // Salario actual en USD
  expectedSalary: number; // Salario esperado en USD
  availability: AvailabilityStatus; // Disponibilidad actual
  location: string; // Ciudad y país (ej: "Valencia, España")
  remoteOnly: boolean; // Solo acepta posiciones remotas
  status: CandidateStatus; // Estado actual en la base de datos
}

type EnglishLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";
type SeniorityLevel =
  | "Junior"
  | "Semi-Senior"
  | "Senior"
  | "Lead"
  | "Executive";
type AvailabilityStatus = "Immediate" | "2 weeks" | "1 month" | "Not available";
type CandidateStatus = "Active" | "In process" | "Hired" | "Inactive";
```

**Reglas de Validación:**

- `yearsOfExperience` debe ser >= 0 y <= 50
- `currentSalary` y `expectedSalary` deben ser > 0
- El array `skills` debe contener al menos 1 habilidad
- `email` debe ser un formato de email válido (verificación básica: contiene @ y .)
- `phone` no debe estar vacío

---

### Vacante (Vacancy)

Una vacante representa una posición abierta que Nexova está intentando cubrir para un cliente.

**Interfaz: `Vacancy`**

```typescript
interface Vacancy {
  id: string; // Identificador único (ej: "V-2024-0892")
  title: string; // Título del puesto (ej: "Senior Full-Stack Developer")
  companyName: string; // Nombre de la empresa cliente
  requiredSkills: string[]; // Habilidades técnicas requeridas
  preferredSkills: string[]; // Habilidades deseables
  minYearsExperience: number; // Experiencia mínima requerida
  maxYearsExperience: number; // Experiencia máxima relevante
  requiredEnglishLevel: EnglishLevel; // Nivel mínimo de inglés
  requiredSeniority: SeniorityLevel; // Nivel de seniority requerido
  salaryRangeMin: number; // Salario mínimo ofrecido (USD)
  salaryRangeMax: number; // Salario máximo ofrecido (USD)
  isRemote: boolean; // Posición remota
  location: string; // Ubicación de oficina si no es remota
  status: VacancyStatus; // Estado actual de la vacante
}

type VacancyStatus = "Open" | "In progress" | "Closed" | "On hold";
```

**Reglas de Validación:**

- `requiredSkills` debe contener al menos 1 habilidad
- `minYearsExperience` debe ser >= 0
- `maxYearsExperience` debe ser >= `minYearsExperience`
- `salaryRangeMax` debe ser >= `salaryRangeMin`
- Ambos valores de salario deben ser > 0

---

### Proceso de Selección (SelectionProcess)

Rastrea el progreso de un candidato a través de un proceso de selección de vacante.

**Interfaz: `SelectionProcess`**

```typescript
interface SelectionProcess {
  id: string; // Identificador único (ej: "SP-2024-1523")
  candidateId: string; // Referencia al candidato
  vacancyId: string; // Referencia a la vacante
  stage: ProcessStage; // Etapa actual
  score: number; // Puntaje de match (0-100)
  notes: string; // Notas del consultor
  createdAt: Date; // Fecha de inicio del proceso
  updatedAt: Date; // Fecha de última actualización
}

type ProcessStage =
  | "Screening"
  | "Interview"
  | "Technical test"
  | "Final interview"
  | "Offer"
  | "Rejected"
  | "Hired";
```

---

## Funciones Requeridas

Implementa estas funciones en los archivos apropiados según la estructura del README.

### 1. Operaciones de Colecciones (`src/utils/collections.ts`)

**`filterCandidatesBySkills(candidates: Candidate[], requiredSkills: string[]): Candidate[]`**

- Retorna candidatos que tienen TODAS las habilidades requeridas
- El matching de habilidades debe ser case-insensitive

**`filterCandidatesBySeniority(candidates: Candidate[], seniority: SeniorityLevel): Candidate[]`**

- Retorna candidatos con el nivel de seniority especificado

**`filterCandidatesByAvailability(candidates: Candidate[], availability: AvailabilityStatus[]): Candidate[]`**

- Retorna candidatos cuya disponibilidad coincida con cualquiera de los estados proporcionados

**`sortCandidatesBySalary(candidates: Candidate[], order: "asc" | "desc"): Candidate[]`**

- Retorna candidatos ordenados por salario esperado (ascendente o descendente)
- No debe mutar el array original

**`sortCandidatesByExperience(candidates: Candidate[], order: "asc" | "desc"): Candidate[]`**

- Retorna candidatos ordenados por años de experiencia
- No debe mutar el array original

---

### 2. Operaciones de Búsqueda (`src/utils/search.ts`)

**`findCandidateById(candidates: Candidate[], id: string): Candidate | null`**

- Realiza búsqueda lineal para encontrar un candidato por ID
- Retorna el candidato si se encuentra, null en caso contrario

**`findCandidateByEmail(candidates: Candidate[], email: string): Candidate | null`**

- Realiza búsqueda lineal para encontrar un candidato por email
- La comparación de email debe ser case-insensitive
- Retorna el candidato si se encuentra, null en caso contrario

**`binarySearchCandidateBySalary(sortedCandidates: Candidate[], targetSalary: number): number`**

- Asume que el array ya está ordenado por salario esperado (ascendente)
- Realiza búsqueda binaria para encontrar el índice de un candidato con el salario objetivo
- Retorna el índice si se encuentra, -1 en caso contrario
- Nota: Si múltiples candidatos tienen el mismo salario, retorna cualquier índice válido

---

### 3. Scoring y Matching (`src/utils/transformations.ts`)

**`calculateCandidateScore(candidate: Candidate, vacancy: Vacancy): number`**

Calcula un puntaje de match (0-100) entre un candidato y una vacante basado en:

- **Match de habilidades (40 puntos máx):**
  - +40 puntos si el candidato tiene TODAS las habilidades requeridas
  - +20 puntos si el candidato tiene al menos 50% de las habilidades requeridas
  - +10 puntos por cada habilidad preferida que tenga el candidato (máx +20)

- **Match de experiencia (20 puntos máx):**
  - +20 puntos si la experiencia del candidato está dentro del rango de la vacante
  - +10 puntos si el candidato está 1-2 años fuera del rango
  - 0 puntos si está más de 2 años fuera del rango

- **Match de seniority (15 puntos máx):**
  - +15 puntos por match exacto
  - +7 puntos si el candidato está un nivel arriba o abajo
  - 0 puntos en otro caso

- **Match de nivel de inglés (15 puntos máx):**
  - +15 puntos si el candidato cumple o excede el nivel requerido
  - 0 puntos en otro caso

- **Match de salario (10 puntos máx):**
  - +10 puntos si el salario esperado del candidato está dentro del rango de la vacante
  - +5 puntos si está hasta 20% por encima del máximo
  - 0 puntos si está más del 20% por encima

**`rankCandidatesForVacancy(candidates: Candidate[], vacancy: Vacancy): Array<{candidate: Candidate, score: number}>`**

- Puntúa todos los candidatos contra la vacante
- Los retorna ordenados por puntaje (más alto primero)
- Cada elemento contiene el candidato y su puntaje

**`groupCandidatesBySeniority(candidates: Candidate[]): Record<SeniorityLevel, Candidate[]>`**

- Agrupa candidatos por nivel de seniority
- Retorna un objeto donde las claves son niveles de seniority y los valores son arrays de candidatos

---

### 4. Agregaciones y Reportes (`src/utils/transformations.ts`)

**`countCandidatesByStatus(candidates: Candidate[]): Record<CandidateStatus, number>`**

- Retorna un conteo de candidatos para cada estado

**`calculateAverageSalary(candidates: Candidate[]): number`**

- Retorna el salario esperado promedio de todos los candidatos
- Redondear a 2 decimales

**`findTopSkills(candidates: Candidate[], topN: number): Array<{skill: string, count: number}>`**

- Encuentra las N habilidades más comunes entre todos los candidatos
- Las retorna ordenadas por frecuencia (más alta primero)
- Cada elemento contiene el nombre de la habilidad y cuántos candidatos la tienen

**`calculateVacancyFillRate(processes: SelectionProcess[]): number`**

- Calcula qué porcentaje de procesos terminaron en "Hired"
- Retorna un número entre 0 y 100, redondeado a 2 decimales

---

### 5. Validaciones (`src/utils/validations.ts`)

**`validateCandidate(candidate: Candidate): { valid: boolean, errors: string[] }`**

- Valida todas las reglas de negocio para un candidato
- Retorna un objeto con:
  - `valid`: true si todas las validaciones pasan, false en caso contrario
  - `errors`: array de mensajes de error (vacío si es válido)

**`validateVacancy(vacancy: Vacancy): { valid: boolean, errors: string[] }`**

- Valida todas las reglas de negocio para una vacante
- Retorna un objeto con:
  - `valid`: true si todas las validaciones pasan, false en caso contrario
  - `errors`: array de mensajes de error (vacío si es válido)

**`isValidEmail(email: string): boolean`**

- Retorna true si el email contiene @ y . en posiciones correctas
- Validación muy básica (no es de nivel producción)

---

## Datos de Ejemplo

Usa estos datos para probar tus funciones:

### Candidatos de Ejemplo

```typescript
const sampleCandidates: Candidate[] = [
  {
    id: "C-2024-0451",
    fullName: "María González",
    email: "maria.gonzalez@email.com",
    phone: "+56912345678",
    yearsOfExperience: 5,
    skills: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    englishLevel: "B2",
    seniority: "Semi-Senior",
    currentSalary: 3500,
    expectedSalary: 4200,
    availability: "1 month",
    location: "Valencia, España",
    remoteOnly: false,
    status: "Active",
  },
  {
    id: "C-2024-0452",
    fullName: "Juan Pérez",
    email: "juan.perez@email.com",
    phone: "+56987654321",
    yearsOfExperience: 3,
    skills: ["JavaScript", "React", "CSS", "HTML"],
    englishLevel: "B1",
    seniority: "Junior",
    currentSalary: 2200,
    expectedSalary: 2800,
    availability: "Immediate",
    location: "Miami, Florida, Estados Unidos",
    remoteOnly: true,
    status: "Active",
  },
  {
    id: "C-2024-0453",
    fullName: "Carolina Silva",
    email: "carolina.silva@email.com",
    phone: "+56911223344",
    yearsOfExperience: 8,
    skills: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
    englishLevel: "C1",
    seniority: "Senior",
    currentSalary: 5500,
    expectedSalary: 6500,
    availability: "2 weeks",
    location: "Valencia, España",
    remoteOnly: false,
    status: "Active",
  },
];
```

### Vacante de Ejemplo

```typescript
const sampleVacancy: Vacancy = {
  id: "V-2024-0892",
  title: "Senior Full-Stack Developer",
  companyName: "TechCorp Solutions",
  requiredSkills: ["TypeScript", "React", "Node.js"],
  preferredSkills: ["PostgreSQL", "Docker"],
  minYearsExperience: 4,
  maxYearsExperience: 8,
  requiredEnglishLevel: "B2",
  requiredSeniority: "Senior",
  salaryRangeMin: 5000,
  salaryRangeMax: 7000,
  isRemote: true,
  location: "Remote",
  status: "Open",
};
```

---

## Criterios de Aceptación

Tu implementación será evaluada en:

1. **Type Safety:** Todas las interfaces definidas correctamente con tipos apropiados
2. **Corrección de Funciones:** Cada función produce el output esperado para los inputs dados
3. **Manejo de Casos Límite:** Las funciones manejan arrays vacíos, valores nulos y datos inválidos correctamente
4. **Lógica de Validación:** Las reglas de negocio se aplican con precisión
5. **Organización del Código:** Las funciones están en los archivos correctos según responsabilidad
6. **Convenciones de Nombres:** Variables, funciones y tipos siguen las convenciones de TypeScript
7. **Sin Mutaciones:** Las funciones de ordenamiento y filtrado no modifican los arrays originales
8. **Funciones Puras:** Las funciones solo trabajan con parámetros, sin variables globales

---

## Lo que Javier Espera

> "Mira, no necesito que esto sea perfecto. Necesito que funcione y sea mantenible. Los consultores van a usar estas funciones a través de una interfaz que construiremos después, pero primero necesito saber que la lógica es sólida. Dame código limpio en el que pueda confiar, y construiremos el resto encima."  
> — Javier Almeida, Gerente de Operaciones

---

## ¿Preguntas?

Si no estás seguro sobre algún requisito, pregunta a tu mentor/a. En un entorno de trabajo real, le escribirías a Javier por Slack .

---

_Este es un proyecto real de Nexova. Lo que construyas aquí se convertirá en parte del motor de scoring de candidatos en producción._

---

## Documentación complementaria: fuentes y alcance

Esta ampliación distingue tres categorías, que no deben confundirse:

- **Contexto oficial de Nexova:** el documento íntegro del Hito 2 reproducido arriba, incluidas sus interfaces, firmas, reglas, ejemplos y ocho criterios de aceptación. La fuente es el adjunto suministrado por el usuario; no se ha realizado una consulta independiente de su publicación o versión en la academia.
- **Requisitos generales atribuidos a la academia por el usuario:** las instrucciones generales recibidas durante la planificación, conservadas abajo. Su correspondencia con una rúbrica general publicada todavía no está verificada.
- **Decisiones técnicas e instrucciones de trabajo:** acuerdos del usuario y el asistente sobre organización, herramientas, aprendizaje, permisos y entrega. No son nuevas reglas de negocio de Javier ni sustituyen el contexto oficial.

Los estados de la matriz auditan la concordancia del plan con las fuentes, no el cumplimiento de una implementación. No hay código del Hito 2 implementado ni pruebas de ese código ejecutadas como parte de esta actualización.

## Requisitos generales de 4Geeks Academy proporcionados por el usuario

### Calidad y fundamentos de programación

- Tipos explícitos en parámetros y retornos.
- No utilizar `any`.
- Funciones puras.
- No modificar los arrays originales.
- Responsabilidad única por función.
- Nombres descriptivos.
- Manejar arrays vacíos, datos inválidos y elementos no encontrados.
- Búsqueda lineal y binaria correctamente implementadas.
- Ordenamiento ascendente, descendente y multicriterio.
- Filtrado por experiencia.
- Agregaciones, conteos, sumas, máximos, mínimos y promedios.
- Código sencillo y comprensible para un estudiante principiante.

### Configuración, ejecución y pruebas solicitadas

- Configurar TypeScript en modo estricto.
- Utilizar los datos oficiales de ejemplo del contexto de Nexova.
- Crear `src/data/sampleData.ts` y `src/demo.ts`, relativos al paquete acordado.
- Crear pruebas automatizadas; esta solicitud autoriza planificarlas, no escribirlas todavía.
- Configurar `npm run typecheck`, `npm run demo` y `npm test` para ejecutarlos desde la raíz.
- Comprobar que `npx tsc --noEmit` funciona sin errores desde la raíz.
- Evitar subir `node_modules` al repositorio.

### Documentación, evidencias y entrega solicitadas

- Documentar las funcionalidades implementadas y los comandos de instalación, ejecución y pruebas.
- Preparar evidencias reales de funcionamiento; la existencia de código o documentación no demuestra que una prueba haya pasado.
- Preparar la descripción de un Pull Request hacia `main` al llegar a la fase de entrega autorizada.
- No realizar commits, push ni merge sin autorización; tampoco crear o publicar un Pull Request durante esta fase.

El filtrado por experiencia aparece en el objetivo oficial, pero no tiene una firma propia entre las 18 funciones. El ordenamiento multicriterio y las operaciones adicionales de sumas, máximos y mínimos proceden de la solicitud general anterior. Su encaje con el alcance de las 18 funciones debe consultarse antes de añadir APIs o alterar firmas; no se consideran nuevas funciones oficiales por defecto.

## Los 37 criterios generales de evaluación

**Estado: NO VERIFICADO — documentación exacta pendiente de recepción.**

No se enumeran ni reconstruyen los 37 criterios. Cuando se reciba su texto exacto, se registrará su fuente y se añadirá su correspondencia a la matriz con autorización. No deben confundirse con los ocho criterios de aceptación del Hito 2 ni con verificaciones técnicas propuestas por el asistente.

## Registro de las tres interfaces y los seis tipos de datos

Las definiciones exactas, con sus propiedades y comentarios, están conservadas en los bloques oficiales de «Entidades de Negocio» de este documento. Su archivo de implementación previsto es `packages/domain-models/src/types/models.ts`.

| Interfaz oficial   | Propiedades | Observaciones verificadas                                                                                   |
| ------------------ | ----------- | ----------------------------------------------------------------------------------------------------------- |
| `Candidate`        | 14          | Todos los campos son obligatorios; salarios numéricos en USD y habilidades como `string[]`.                 |
| `Vacancy`          | 14          | `preferredSkills` es obligatorio como array, aunque pueda estar vacío; no es una propiedad opcional.        |
| `SelectionProcess` | 8           | `createdAt` y `updatedAt` son `Date`; las referencias de candidato y vacante son `string`.                  |
| **Total**          | **36**      | El recuento automático confirma la solicitud: 14 + 14 + 8. Se conservan todas las propiedades de la fuente. |

Los seis tipos oficiales son `EnglishLevel`, `SeniorityLevel`, `AvailabilityStatus`, `CandidateStatus`, `VacancyStatus` y `ProcessStage`. Sus valores literales están reproducidos íntegramente arriba. No se sustituirán por las opciones del formulario del Hito 1 ni por los tipos de plantilla de otro paquete.

## Registro de las 18 funciones obligatorias

Las firmas exactas y reglas de cada función están reproducidas en «Funciones Requeridas». Las rutas `src/...` oficiales son relativas a `packages/domain-models/`, según el acuerdo de organización del monorepo.

| Módulo previsto                | Funciones oficiales                                                                                                                                                                   | Cantidad |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `src/utils/collections.ts`     | `filterCandidatesBySkills`, `filterCandidatesBySeniority`, `filterCandidatesByAvailability`, `sortCandidatesBySalary`, `sortCandidatesByExperience`                                   | 5        |
| `src/utils/search.ts`          | `findCandidateById`, `findCandidateByEmail`, `binarySearchCandidateBySalary`                                                                                                          | 3        |
| `src/utils/transformations.ts` | `calculateCandidateScore`, `rankCandidatesForVacancy`, `groupCandidatesBySeniority`, `countCandidatesByStatus`, `calculateAverageSalary`, `findTopSkills`, `calculateVacancyFillRate` | 7        |
| `src/utils/validations.ts`     | `validateCandidate`, `validateVacancy`, `isValidEmail`                                                                                                                                | 3        |

Se conservan expresamente los contratos que corrigen propuestas anteriores:

- Disponibilidad recibe `AvailabilityStatus[]` y acepta cualquiera de esos estados.
- Las búsquedas lineales retornan `Candidate | null`; la comparación de email es case-insensitive.
- La búsqueda binaria recibe candidatos ya ordenados por `expectedSalary` ascendente, retorna índice o `-1` y acepta cualquier índice válido entre duplicados.
- El ranking retorna `Array<{candidate: Candidate, score: number}>`, no candidatos con una propiedad añadida por mutación ni una intersección de tipos diferente.
- El promedio salarial utiliza `expectedSalary` y se redondea a dos decimales.
- La tasa de cobertura recibe únicamente `SelectionProcess[]`: porcentaje de procesos con `stage === "Hired"` entre todos los procesos, redondeado a dos decimales. No cuenta vacantes únicas.
- Los validadores retornan `{ valid: boolean, errors: string[] }`; el email se valida de forma básica, no con exigencias de producción.

## Reglas de negocio y validaciones: conservación y límites

Las reglas oficiales de candidato, vacante y puntuación se conservan sin cambios en el contexto íntegro. Las preguntas abiertas aparecen en «Ambigüedades pendientes de resolución»; ninguna tiene una interpretación aprobada todavía.

No se incorporan automáticamente validaciones del Hito 1 al Hito 2: teléfono internacional, nombre de dos palabras, país, sector, LinkedIn, comentarios y consentimiento pertenecen al formulario anterior. Para `Candidate`, la regla oficial del teléfono solo exige que no esté vacío.

No se han definido puntuaciones adicionales por disponibilidad, modalidad remota, ubicación o estado del candidato. Tampoco se ha exigido una función `validateSelectionProcess`, una comprobación de unicidad entre colecciones o una API de persistencia. No se añadirán como requisitos oficiales sin justificación y autorización.

## Datos oficiales de ejemplo: conservación

Los bloques `sampleCandidates` y `sampleVacancy` anteriores contienen todos los valores originales. El futuro archivo `packages/domain-models/src/data/sampleData.ts` debe conservarlos exactamente:

- María González: `C-2024-0451`, experiencia 5, salario esperado 4200, disponibilidad `"1 month"`.
- Juan Pérez: `C-2024-0452`, experiencia 3, salario esperado 2800, disponibilidad `"Immediate"`.
- Carolina Silva: `C-2024-0453`, experiencia 8, salario esperado 6500, disponibilidad `"2 weeks"`.
- Vacante: `V-2024-0892`, Senior Full-Stack Developer, TechCorp Solutions, salario de 5000 a 7000 y experiencia de 4 a 8 años.

Este registro no sustituye los bloques completos. No se corregirán los teléfonos `+569...` según la ubicación ni se inferirá un período mensual o anual: la fuente solo especifica USD. No hay procesos de selección oficiales de ejemplo; cualquier caso futuro creado para pruebas deberá identificarse como sintético, no como parte de los datos oficiales.

## Registro de los ocho criterios de aceptación oficiales

Los ocho criterios completos se conservan en «Criterios de Aceptación». Para trazabilidad se identifican, respetando su orden original, como:

| Identificador documental | Criterio oficial        |
| ------------------------ | ----------------------- |
| CA1                      | Type Safety             |
| CA2                      | Corrección de Funciones |
| CA3                      | Manejo de Casos Límite  |
| CA4                      | Lógica de Validación    |
| CA5                      | Organización del Código |
| CA6                      | Convenciones de Nombres |
| CA7                      | Sin Mutaciones          |
| CA8                      | Funciones Puras         |

Los identificadores CA1–CA8 son etiquetas de referencia en este plan, no nuevos criterios. Su cumplimiento está pendiente de implementación y evidencia.

## Las nueve tareas principales y sus subtareas

Las tareas conservan la correspondencia de las nueve fases previamente planificadas. Esta actualización documental es transversal a T1 y T7, no una décima tarea de implementación. Se trabaja una tarea autorizada por vez; no se implementa el proyecto completo en una ejecución autónoma.

### T1. Fuente oficial, ambigüedades y seguridad de ramas

**Estado:** contexto oficial recibido; ampliación documental autorizada; decisiones de negocio y verificación de ramas pendientes.

- Conservar el Hito 1 íntegro y añadir el contexto completo del Hito 2, con las fuentes separadas de acuerdos técnicos e instrucciones de trabajo.
- Registrar literalmente las interfaces, tipos, firmas, reglas, datos y criterios; incorporar los 37 criterios solo cuando se disponga de la fuente exacta y permiso de actualización.
- Resolver con el usuario las preguntas abiertas antes de implementar comportamientos afectados; registrar la decisión y su autorización, sin valores por defecto ocultos.
- Revisar `main`, `feature/agent-memory-bank` y `feature/nexova-website`, el estado del trabajo y los remotos antes de comenzar la implementación autorizada.
- Comprobar la integración de la web en `main` mediante evidencia de árboles, historial y PR; SHAs distintos no prueban falta de integración y un squash puede no conservar ascendencia directa.
- Planificar `feature/domain-models` desde `main` actualizado cuando se autorice su preparación; si la base diverge o falta integrar un proyecto, comunicarlo y no integrar, copiar o sobrescribir automáticamente.
- Comprobar después de esta actualización que el contenido previo permanece íntegro y que no se modificaron otros archivos.

### T2. Configuración mínima de TypeScript y comandos raíz

**Estado:** pendiente. **Dependencia:** T1 y autorización de implementación/configuración.

- Comprobar Node.js y npm disponibles antes de elegir versiones compatibles; no instalar paquetes durante la actualización documental.
- Crear un paquete aislado en `packages/domain-models` y configuración raíz que delegue sus comandos explícitamente, sin incorporar accidentalmente las pruebas placeholder de la web.
- Configurar TypeScript estricto y comprobación de fuentes y pruebas; asegurar que `npx tsc --noEmit` desde la raíz comprueba el código real del paquete.
- Configurar `npm run typecheck`, `npm run demo` y `npm test`; separar compilación del código y ejecución de la demo cuando sea necesario.
- Planificar TypeScript, `@types/node` y un runner compatible como Vitest; son elecciones técnicas propuestas, no exigencias oficiales de Nexova ni instalaciones autorizadas ahora.
- Mantener independientes las dependencias y el lockfile de la web; excluir `node_modules` y los artefactos generados sin borrar archivos anteriores.
- Verificación futura: comprobación focal de configuración y revisión de que la instalación no altere otros proyectos.

### T3. Modelos y datos oficiales

**Estado:** pendiente. **Dependencia:** T2.

- Crear `src/types/models.ts` con las tres interfaces, sus 36 propiedades oficiales y los seis tipos exactos; no añadir campos para la interfaz gráfica.
- Conservar todos los campos obligatorios, incluidos `preferredSkills`, y las fechas `Date` de `SelectionProcess`.
- Crear `src/data/sampleData.ts` con los tres candidatos y la vacante completos, sin cambiar sus valores.
- Distinguir los fixtures oficiales de los casos sintéticos de prueba; no inventar procesos oficiales ausentes.
- Añadir una exportación pública mínima solo si resulta necesaria para el consumo del paquete; no duplicar los modelos en `packages/shared`.
- Verificación futura: typecheck y comparación de propiedades, literales y datos con la fuente recibida.

### T4. Validaciones de candidato, vacante y email

**Estado:** pendiente. **Dependencia:** T3 y decisiones que afecten a datos inválidos.

- Implementar `validateCandidate`, `validateVacancy` e `isValidEmail` en `src/utils/validations.ts` con sus firmas exactas.
- Aplicar todas las reglas oficiales de experiencia, salarios, habilidades, email y teléfono; no trasladar restricciones del formulario del Hito 1.
- Mantener el resultado `{ valid: boolean, errors: string[] }`, sin mutar, rellenar ni convertir silenciosamente el objeto recibido.
- Consultar los casos no definidos de entradas nulas o malformadas, valores no finitos, textos vacíos y mensajes de error antes de fijar una política que amplíe reglas o cambie contratos.
- Crear pruebas focalizadas en `tests/validations.test.ts` para cada regla, sus fronteras y las respuestas acordadas ante datos inválidos.
- Verificación futura: pruebas del módulo y comprobación de tipos; informar un fallo persistente tras un máximo de dos intentos de reparación.

### T5. Colecciones y búsquedas

**Estado:** pendiente. **Dependencia:** T3 y contratos aclarados en T1.

- Implementar las cinco funciones oficiales de `src/utils/collections.ts`: habilidades, seniority, disponibilidad, ordenamiento salarial y ordenamiento por experiencia.
- Respetar TODAS las habilidades y matching case-insensitive; disponibilidad acepta cualquiera de los estados de su array.
- Implementar las tres funciones de `src/utils/search.ts`: búsqueda lineal por ID, búsqueda lineal por email y búsqueda binaria por salario esperado.
- Ordenar copias en ambos sentidos; conservar la precondición ascendente de la búsqueda binaria y devolver cualquier índice válido en duplicados, sin imponer la primera coincidencia.
- Conciliar el filtrado por experiencia y el ordenamiento multicriterio solicitados con las 18 firmas oficiales; no crear funciones adicionales unilateralmente.
- Crear `tests/collections.test.ts` y `tests/search.test.ts` para vacíos, no encontrados, filtros, órdenes, límites, duplicados y ausencia de mutación.
- Verificación futura: pruebas específicas y explicación de búsqueda lineal O(n) y núcleo binario O(log n), sin atribuir O(log n) a una validación completa de orden O(n).

### T6. Puntuación, transformaciones y reportes

**Estado:** pendiente. **Dependencia:** T4, T5 y autorización de las interpretaciones ambiguas.

- Implementar las siete funciones de `src/utils/transformations.ts` con los nombres, parámetros y retornos oficiales.
- Calcular la puntuación solo después de acordar el máximo de habilidades, los salarios inferiores al mínimo y los restantes casos abiertos; no truncar ni reponderar silenciosamente.
- Rankear todos los candidatos con objetos `{ candidate, score }` ordenados de mayor a menor; no agregar propiedades al candidato original ni excluir candidatos con reglas ocultas.
- Agrupar y contar con los `Record` oficiales; planificar todos los niveles y estados exigidos por esos tipos, sin sustituirlos por resultados parciales.
- Calcular promedio de `expectedSalary`, habilidades más comunes por cantidad de candidatos y porcentaje de procesos `"Hired"`; respetar los redondeos oficiales y consultar los casos vacíos.
- Conciliar sumas, máximos y mínimos de la solicitud general sin introducir una API adicional no justificada.
- Crear `tests/transformations.test.ts` con criterios individuales, fronteras, agrupaciones, conteos y reportes; los resultados esperados serán independientes de la función probada.
- Verificación futura: pruebas específicas, no mutación y resultados calculados con las decisiones aprobadas; no afirmar puntuaciones oficiales todavía ambiguas.

### T7. Demo, documentación y evidencias de funcionamiento

**Estado:** ampliación documental autorizada; demo, configuración y pruebas pendientes. **Dependencia de implementación:** T6.

- Crear `src/demo.ts` con los datos oficiales y demostraciones reales de las 18 funciones; limitar los efectos de consola a la demo, no a las utilidades.
- Demostrar búsquedas no encontradas y casos límite según contratos acordados; ordenar una copia antes de la búsqueda binaria.
- Documentar API, reglas, decisiones, instalación, comandos, límites y complejidad en el README del paquete; añadir enlaces desde los README generales cuando se autorice modificarlos.
- Conservar en este briefing el contexto completo, los requisitos y la trazabilidad transversal; no sustituir el texto fuente por un manual resumido.
- Ejecutar desde la raíz, cuando exista implementación autorizada, `npm ci`, `npm run typecheck`, `npx tsc --noEmit`, `npm run demo` y `npm test`.
- Registrar versiones, fecha, comandos y salidas reales; ejecutar pruebas focales por fase y la suite del núcleo una vez al cierre, no repetidamente todo el monorepo.
- Evaluar CA1–CA8 con evidencias y revisar el diff para preservar web, Agent Memory Bank y proyectos anteriores, sin subir dependencias.

### T8. Interfaz opcional posterior

**Estado:** opcional y pendiente de autorización independiente. **Dependencia:** T7 verificada.

- Planificar un backoffice separado en `uis/backoffice`, con HTML, Tailwind CSS y TypeScript; Vite es una propuesta técnica de compilación, no una exigencia del stakeholder.
- Mostrar listado de candidatos, filtros de habilidades, experiencia y disponibilidad; el filtro de experiencia depende de la conciliación de alcance de T1/T5.
- Ofrecer búsqueda por ID y email, órdenes por salario y experiencia, selector de vacante y ranking con resultados reales del núcleo.
- Mostrar indicadores y reportes de selección y permitir validar datos mediante las funciones oficiales, con estados vacíos, sin resultados y errores.
- Consumir el paquete sin copiar ni simular su lógica; no añadir backend, autenticación o persistencia que no estén justificados y autorizados.
- Diseñar una interfaz profesional y responsive, accesible con teclado, con comprobación en escritorio y móvil y evidencias visuales reales.
- Iniciar un servidor en un puerto disponible y entregar la URL solo al implementar esta fase autorizada; preservar íntegra la web pública aprobada.

### T9. Preparación documental de entrega y Pull Request

**Estado:** pendiente; ninguna publicación autorizada. **Dependencia:** T7 o T8 si se incluye interfaz.

- Preparar el texto de entrega hacia `main`, con alcance, checklist, criterios, decisiones y evidencias efectivamente obtenidas.
- Confirmar la base `main`, la rama `feature/domain-models` y el remoto objetivo antes de cualquier publicación autorizada; no asumir que `origin` y `personal` son intercambiables.
- Revisar que el diff no incorpora cambios del Agent Memory Bank o de la web como parte del núcleo sin permiso.
- Documentar los límites y preguntas pendientes; no presentar una aprobación académica nueva sin evidencia.
- Solicitar autorizaciones específicas para commits, push, creación de PR y merge cuando proceda; la preparación documental no las concede.
- No borrar ramas ni sobrescribir proyectos después de la entrega.

## Matriz de trazabilidad

Fuentes: **N** = contexto oficial de Nexova recibido; **G** = requisitos generales proporcionados por el usuario; **D** = decisiones e instrucciones de trabajo acordadas. Los archivos indicados son previstos, salvo este `BRIEFING.md`; no se crean durante esta actualización.

Clasificaciones:

- **CONFIRMADO:** el requisito y su planificación coinciden con la evidencia disponible; no significa implementado ni aprobado por pruebas.
- **PARCIALMENTE CONFIRMADO:** el requisito está contemplado, pero falta acordar un comportamiento o conciliar detalles.
- **NO VERIFICADO:** falta documentación o evidencia suficiente.
- **DISCREPANCIA:** existe contradicción o diferencia entre una propuesta anterior y la fuente; se registra la corrección documental sin alterar la fuente.

Las rutas de implementación siguientes son relativas a `packages/domain-models/`. La columna de criterio enlaza con CA1–CA8 del contexto; para decisiones adicionales se indica que no son criterios oficiales.

| Requisito y fuente                                                      | Estado del plan                                                              | Tarea                  | Archivo previsto                                          | Criterio / evidencia futura                                |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------- | --------------------------------------------------------- | ---------------------------------------------------------- |
| `Candidate` y sus 14 propiedades (N)                                    | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA5, CA6; comparación literal y typecheck             |
| `Vacancy` y sus 14 propiedades (N)                                      | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA5, CA6; comparación literal y typecheck             |
| `SelectionProcess` y sus 8 propiedades (N)                              | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA5, CA6; comprobar fechas `Date`                     |
| `EnglishLevel` (N)                                                      | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `SeniorityLevel` (N)                                                    | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `AvailabilityStatus` (N)                                                | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `CandidateStatus` (N)                                                   | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `VacancyStatus` (N)                                                     | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `ProcessStage` (N)                                                      | CONFIRMADO                                                                   | T3                     | `src/types/models.ts`                                     | CA1, CA6; literales exactos                                |
| `filterCandidatesBySkills` (N)                                          | CONFIRMADO; casos no definidos se consultan                                  | T5                     | `src/utils/collections.ts`                                | CA2, CA3, CA5, CA6, CA7, CA8; TODAS y case-insensitive     |
| `filterCandidatesBySeniority` (N)                                       | CONFIRMADO                                                                   | T5                     | `src/utils/collections.ts`                                | CA2, CA3, CA5, CA6, CA7, CA8; match exacto                 |
| `filterCandidatesByAvailability` (N)                                    | DISCREPANCIA anterior corregida: array, no escalar                           | T5                     | `src/utils/collections.ts`                                | CA2, CA3, CA5, CA6, CA7, CA8; múltiples estados            |
| `sortCandidatesBySalary` (N)                                            | CONFIRMADO                                                                   | T5                     | `src/utils/collections.ts`                                | CA2, CA3, CA5, CA6, CA7, CA8; `expectedSalary`, asc/desc   |
| `sortCandidatesByExperience` (N)                                        | CONFIRMADO                                                                   | T5                     | `src/utils/collections.ts`                                | CA2, CA3, CA5, CA6, CA7, CA8; asc/desc sin mutación        |
| `findCandidateById` (N)                                                 | CONFIRMADO                                                                   | T5                     | `src/utils/search.ts`                                     | CA2, CA3, CA5, CA6, CA8; búsqueda lineal y `null`          |
| `findCandidateByEmail` (N)                                              | CONFIRMADO                                                                   | T5                     | `src/utils/search.ts`                                     | CA2, CA3, CA5, CA6, CA8; lineal, case-insensitive, `null`  |
| `binarySearchCandidateBySalary` (N)                                     | DISCREPANCIA anterior corregida: cualquier índice duplicado válido           | T5                     | `src/utils/search.ts`                                     | CA2, CA3, CA5, CA6, CA8; binaria, preorden y `-1`          |
| `calculateCandidateScore` (N)                                           | PARCIALMENTE CONFIRMADO: contradicción de habilidades y salarios sin regla   | T6                     | `src/utils/transformations.ts`                            | CA2, CA3, CA4, CA5, CA6, CA8; fronteras tras decisión      |
| `rankCandidatesForVacancy` (N)                                          | PARCIALMENTE CONFIRMADO: retorno confirmado, puntuación y empates pendientes | T6                     | `src/utils/transformations.ts`                            | CA2, CA3, CA5, CA6, CA8; objetos y orden descendente       |
| `groupCandidatesBySeniority` (N)                                        | CONFIRMADO                                                                   | T6                     | `src/utils/transformations.ts`                            | CA1, CA2, CA3, CA5, CA6, CA8; `Record` por nivel           |
| `countCandidatesByStatus` (N)                                           | CONFIRMADO                                                                   | T6                     | `src/utils/transformations.ts`                            | CA1, CA2, CA3, CA5, CA6, CA8; conteos por estado           |
| `calculateAverageSalary` (N)                                            | PARCIALMENTE CONFIRMADO: vacío no definido                                   | T6                     | `src/utils/transformations.ts`                            | CA2, CA3, CA5, CA6, CA8; promedio esperado y dos decimales |
| `findTopSkills` (N)                                                     | PARCIALMENTE CONFIRMADO: normalización, empates y `topN` pendientes          | T6                     | `src/utils/transformations.ts`                            | CA2, CA3, CA5, CA6, CA8; frecuencia por candidatos         |
| `calculateVacancyFillRate` (N)                                          | DISCREPANCIA anterior corregida: procesos, no vacantes; vacío pendiente      | T6                     | `src/utils/transformations.ts`                            | CA2, CA3, CA5, CA6, CA8; `Hired` / total y dos decimales   |
| `validateCandidate` (N)                                                 | PARCIALMENTE CONFIRMADO: reglas exactas, runtime y mensajes pendientes       | T4                     | `src/utils/validations.ts`                                | CA2, CA3, CA4, CA5, CA6, CA8; cada regla y errores         |
| `validateVacancy` (N)                                                   | PARCIALMENTE CONFIRMADO: reglas exactas, runtime y mensajes pendientes       | T4                     | `src/utils/validations.ts`                                | CA2, CA3, CA4, CA5, CA6, CA8; rangos y errores             |
| `isValidEmail` (N)                                                      | PARCIALMENTE CONFIRMADO: definición concreta de posiciones pendiente         | T4                     | `src/utils/validations.ts`                                | CA2, CA3, CA4, CA5, CA6, CA8; validación básica            |
| María González, fixture completo (N)                                    | CONFIRMADO                                                                   | T3, T7                 | `src/data/sampleData.ts`, `src/demo.ts`                   | CA1, CA2; comparación de todos los valores                 |
| Juan Pérez, fixture completo (N)                                        | CONFIRMADO                                                                   | T3, T7                 | `src/data/sampleData.ts`, `src/demo.ts`                   | CA1, CA2; comparación de todos los valores                 |
| Carolina Silva, fixture completo (N)                                    | CONFIRMADO                                                                   | T3, T7                 | `src/data/sampleData.ts`, `src/demo.ts`                   | CA1, CA2; comparación de todos los valores                 |
| Vacante TechCorp Solutions, fixture completo (N)                        | CONFIRMADO                                                                   | T3, T7                 | `src/data/sampleData.ts`, `src/demo.ts`                   | CA1, CA2; comparación de todos los valores                 |
| CA1 Type Safety (N)                                                     | CONFIRMADO como requisito; cumplimiento pendiente                            | T2, T3, T7             | configuración y modelos                                   | Typecheck y tipos oficiales                                |
| CA2 Corrección de Funciones (N)                                         | CONFIRMADO como requisito; cumplimiento pendiente                            | T4, T5, T6, T7         | `tests/*.test.ts`, `src/demo.ts`                          | Pruebas específicas de las 18 funciones                    |
| CA3 Manejo de Casos Límite (N)                                          | PARCIALMENTE CONFIRMADO: respuestas no definidas                             | T1, T4, T5, T6, T7     | módulos y pruebas                                         | Casos acordados: vacíos, nulos e inválidos                 |
| CA4 Lógica de Validación (N)                                            | CONFIRMADO como requisito; cumplimiento pendiente                            | T4, T6, T7             | validaciones, scoring y pruebas                           | Reglas y decisiones verificadas                            |
| CA5 Organización del Código (N)                                         | CONFIRMADO como requisito; cumplimiento pendiente                            | T3, T4, T5, T6, T7     | cuatro módulos oficiales                                  | Revisión de responsabilidades y rutas                      |
| CA6 Convenciones de Nombres (N)                                         | CONFIRMADO como requisito; cumplimiento pendiente                            | T3, T4, T5, T6, T7     | modelos, módulos y pruebas                                | Revisión de nombres y firmas exactas                       |
| CA7 Sin Mutaciones (N)                                                  | CONFIRMADO como requisito; cumplimiento pendiente                            | T5, T7                 | colecciones y pruebas                                     | Comprobar arrays y objetos de entrada                      |
| CA8 Funciones Puras (N)                                                 | CONFIRMADO como requisito; cumplimiento pendiente                            | T4, T5, T6, T7         | utilidades y pruebas                                      | Solo parámetros, sin estado global ni efectos              |
| Strict, tipos explícitos, no `any` y pruebas (G)                        | CONFIRMADO como solicitud; rúbrica general pendiente                         | T2, T3, T4, T5, T6, T7 | configuración, fuentes y pruebas                          | Relacionado con CA1–CA8; no nueva rúbrica                  |
| Filtrado por experiencia, multicriterio, sumas, máximos y mínimos (N/G) | PARCIALMENTE CONFIRMADO: encaje con 18 firmas pendiente                      | T1, T5, T6             | alcance por acordar                                       | No crear APIs adicionales por defecto                      |
| Comandos desde raíz y exclusión de dependencias (G/D)                   | CONFIRMADO como acuerdo; ejecución pendiente                                 | T2, T7                 | configuración raíz, `.gitignore`                          | Evidencia real de comandos y archivos Git                  |
| Los 37 criterios generales (G)                                          | NO VERIFICADO                                                                | T1, T7                 | `BRIEFING.md` raíz                                        | Recepción de documentación exacta                          |
| Preservación Hito 1, web y Agent Memory Bank (D)                        | CONFIRMADO como restricción; integración no verificada                       | T1, T7, T9             | revisión Git; ningún cambio previsto en proyectos previos | No es criterio adicional de Nexova                         |
| Rama, actualización de `main` y remoto (D)                              | NO VERIFICADO como estado actual; procedimiento previsto                     | T1, T9                 | Git, sin cambios autorizados ahora                        | Evidencia de ramas y autorización                          |
| Interfaz posterior real y responsive (D)                                | CONFIRMADO como fase opcional                                                | T8                     | `uis/backoffice/`                                         | Autorización separada y pruebas de navegador               |
| Documentación y permisos de entrega (G/D)                               | CONFIRMADO como instrucciones                                                | T7, T9                 | briefing, README y texto de entrega                       | Sin publicación no autorizada                              |

## Decisiones técnicas acordadas

- Trabajar sobre el monorepo existente `nexova-ai-JGBG-engineering-main`, respetando la organización por responsabilidades de sus README.
- Ubicar el núcleo en `packages/domain-models/src/`; las rutas oficiales `src/...` se entienden relativas a ese paquete, no a un nuevo proyecto que sobrescriba la raíz.
- Ejecutar los comandos de comprobación desde la raíz mediante configuración y delegación explícitas del paquete.
- Utilizar `feature/domain-models` desde `main` actualizado cuando se autorice su creación; no se ha creado ni cambiado de rama en esta actualización.
- Verificar primero `main`, `feature/agent-memory-bank` y `feature/nexova-website`; no inferir integración por presencia local de archivos o diferencias de SHAs.
- Preservar la web pública, cuya aprobación académica fue comunicada por el usuario; no rehacerla ni incorporar la interfaz de operaciones dentro de ella por defecto.
- Preservar el Agent Memory Bank y los proyectos anteriores; no integrar ninguna rama automáticamente ni borrar ramas.
- Mantener la interfaz gráfica como fase opcional posterior e independiente, basada en resultados reales del núcleo.
- Configurar TypeScript estricto y herramientas compatibles con el entorno comprobado. TypeScript, `@types/node`, Vitest y Vite son propuestas técnicas, no requisitos oficiales adicionales; no están instalados ni configurados por esta actualización.
- No depender del paquete de tipos de plantilla sin verificar su resolución y compatibilidad; sus fechas o metadatos no sustituyen las interfaces oficiales. No corregir archivos ajenos a este briefing dentro de la autorización actual.
- Mantener la API obligatoria de 18 funciones; propuestas anteriores como `filterCandidatesByExperience`, `sortCandidatesByMultipleCriteria` o `calculateSalaryStatistics` quedan fuera del alcance automático hasta que exista justificación y aprobación.

## Ambigüedades pendientes de resolución

Todas las preguntas siguientes quedan abiertas. No se ha adoptado una puntuación, normalización, resultado vacío, desempate o política de error por defecto.

| Identificador | Ambigüedad o discrepancia                                                                                                                                                                           | Consulta necesaria antes del comportamiento afectado                                                                                                         |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1            | Habilidades indican máximo 40, pero permiten 40 por requeridas y hasta 20 por preferidas. Una suma literal de esas partes puede alcanzar 60 y, con los otros máximos, 120 frente a la escala 0–100. | ¿Cómo se combina el bonus con el máximo de la categoría, sin modificar ponderaciones unilateralmente?                                                        |
| A2            | Tener TODAS las requeridas también cumple «al menos 50%»; el texto no indica explícitamente exclusividad.                                                                                           | ¿Son alternativas excluyentes? No sumar ambos bloques por defecto.                                                                                           |
| A3            | No hay puntuación para salario esperado inferior al mínimo. María pide 4200 y Juan 2800 frente al mínimo 5000.                                                                                      | ¿Qué puntaje corresponde? No afirmar sus puntuaciones finales antes de la decisión.                                                                          |
| A4            | Experiencia a menos de un año fuera del rango y valores fraccionarios no están cubiertos por «1–2 años» o «más de 2».                                                                               | ¿Cómo calcular distancia y puntuar esas fronteras?                                                                                                           |
| A5            | Case-insensitive está explícito para filtro de habilidades y búsqueda de email, pero no para skills de scoring o agrupación de top skills.                                                          | ¿Qué normalización se aplica en cada función? ¿Se recortan espacios?                                                                                         |
| A6            | Duplicados de skills y solapamiento entre requeridas/preferidas pueden alterar porcentajes y bonus.                                                                                                 | ¿Cómo se cuentan sin duplicar indebidamente? En top skills la frecuencia es por candidatos, no por repeticiones de una habilidad dentro del mismo candidato. |
| A7            | Arrays vacíos deben manejarse, pero no hay resultado explícito para promedio o porcentaje sin denominador, ni para listas vacías de filtros.                                                        | Acordar resultados sin adoptar `0`, excepción u otra salida unilateralmente. Los no encontrados de búsqueda sí tienen `null`/`-1` oficiales.                 |
| A8            | No se indican respuestas para `topN` cero, negativo, fraccionario o no finito, ni desempate en frecuencias o ranking.                                                                               | Acordar límites y comportamiento; no inventar orden secundario por ID o nombre.                                                                              |
| A9            | CA3 pide manejar nulos e inválidos, pero las firmas usan `Candidate[]`, `Candidate`, `Vacancy` y `SelectionProcess[]` sin admitir `null`.                                                           | Definir guardas y respuesta runtime sin alterar las firmas oficiales ni ampliar silenciosamente reglas.                                                      |
| A10           | Email exige `@` y `.` «en posiciones correctas» sin detallar todos los casos; los validadores no fijan mensajes exactos.                                                                            | Acordar ejemplos válidos/inválidos y mensajes básicos; no imponer validación de producción ni mensajes del Hito 1.                                           |
| A11           | «Un nivel arriba o abajo» y «cumple o excede» necesitan una jerarquía ordinal; el listado de literales no documenta por separado la política.                                                       | Confirmar que se usa el orden de niveles suministrado, sin cambiar la escala; respetar CA8 sin estado global.                                                |
| A12           | Filtrado por experiencia es objetivo oficial sin firma propia; multicriterio, sumas, máximos y mínimos aparecen en la solicitud general anterior.                                                   | Conciliar alcance: ¿cómo cumplirlos sin cambiar las 18 firmas o añadir funcionalidades injustificadas?                                                       |
| A13           | No se proporcionan procesos de ejemplo ni período salarial; los teléfonos no corresponden necesariamente al país de ubicación.                                                                      | No fabricar datos oficiales, inferir periodicidad ni corregir los fixtures. Casos sintéticos futuros deben identificarse.                                    |

Las diferencias de niveles de inglés, disponibilidad y validación telefónica entre Hito 1 y Hito 2 son contratos de hitos distintos. No se unificarán mediante equivalencias inventadas ni se modificarán los requisitos anteriores para hacerlos coincidir.

Corrección del informe previo del asistente: el recuento manual de 38 propiedades era incorrecto. La comprobación de las definiciones confirma las 36 indicadas por el usuario (14 + 14 + 8); no existe discrepancia con la fuente en este punto ni se ha alterado ninguna interfaz para ajustar el recuento.

## Metodología de aprendizaje e instrucciones adicionales de trabajo

Estas son instrucciones de colaboración y aprendizaje, separadas del texto oficial del stakeholder y de los criterios de evaluación:

- Actuar como ingeniero de software especializado en TypeScript y mentor técnico, explicando código y decisiones de forma comprensible para un principiante.
- Analizar antes de modificar: leer el briefing completo, revisar README en ambos idiomas, comprobar la estructura del monorepo y las ramas pertinentes.
- Mantener un plan breve antes de cada tarea no trivial y trabajar una fase autorizada por vez; no encadenar todo el proyecto en una ejecución autónoma.
- Preferir el cambio mínimo, funciones de responsabilidad única, nombres descriptivos y reutilización justificada; no refactorizar ni reparar proyectos ajenos al alcance.
- Leer contexto localizado y pertinente, sin búsquedas o lecturas masivas «por si acaso»; evitar repetir lecturas y resultados ya disponibles salvo cambios relevantes.
- Consultar al usuario ante contradicciones y decisiones de negocio ambiguas; no presentar hipótesis como reglas oficiales.
- Explicar el objetivo de la fase, el comportamiento que se espera y la comprobación que puede demostrarlo; separar propuestas técnicas de decisiones aprobadas.
- Crear las pruebas solicitadas solo al autorizar implementación; ejecutarlas por módulo durante el desarrollo y reservar la suite completa del núcleo para el cierre necesario.
- Limitar a dos intentos la reparación de un mismo fallo; si persiste, detenerse, informar del error, lo intentado y la hipótesis, y esperar instrucciones. No repetir ciclos amplios de build, fallo y edición.
- Registrar evidencias reales y concisas. No declarar cumplimiento por mera presencia de funciones, ni atribuir al asistente resultados de auditorías académicas no realizadas.
- Al finalizar una fase o cambiar de tarea, informar brevemente y permitir que el usuario decida el siguiente paso; mantener sesiones y contexto acotados.

## Restricciones y autorizaciones

### Autorización documental del 6 de diciembre de 2026

El usuario autorizó exclusivamente actualizar el `BRIEFING.md` existente en la raíz y la memoria del plan. El alcance es:

- Conservar todo el Hito 1 íntegro y añadir el contexto oficial completo del Hito 2.
- Incorporar instrucciones adicionales, requisitos generales recibidos, las nueve tareas con subtareas, las interfaces y tipos exactos, las 18 firmas, reglas, datos y ocho criterios.
- Dejar los 37 criterios generales como pendientes, separar fuentes, decisiones técnicas e instrucciones de trabajo, y registrar trazabilidad, discrepancias y ambigüedades.
- Comparar el contenido después de editar para demostrar que el original permanece íntegro; informar de lo conservado, añadido, parcialmente confirmado, no verificado y discrepante.

### Acciones no autorizadas por esta actualización

- Crear o modificar otros archivos del repositorio, incluido cualquier proyecto anterior.
- Implementar código, demo, pruebas o interfaz; los bloques TypeScript de este documento son especificaciones y datos oficiales, no una implementación creada.
- Instalar dependencias o configurar herramientas del proyecto.
- Crear, eliminar o cambiar ramas; actualizar o integrar `main` automáticamente.
- Realizar commits, push, merge, crear o publicar Pull Requests.
- Resolver las ambigüedades sin autorización expresa del usuario.
- Declarar requisitos implementados, pruebas aprobadas o integración de ramas verificada sin evidencia suficiente.

La preservación del contenido original incluye encabezados, texto, tablas, ejemplos, marcado Schema.org y formato. Se añade la ampliación al final sin reemplazar ese bloque. Una futura autorización para implementar no implicará autorización para publicar o integrar ramas: cada alcance se acordará explícitamente.

Después de la comprobación documental y el informe de esta actualización, el asistente debe detenerse y esperar instrucciones.

---

# HITO 3 — Nexova Solutions: Talent Pipeline Tracker
## Rastreador de candidaturas de talento


---

## Tu empresa

Eres parte del equipo de Ingeniería de IA de **Nexova**, una consultora de recursos humanos y adquisición de talento con oficinas en Valencia y Miami. El negocio principal de Nexova es exactamente lo que esta herramienta soporta: encontrar a las personas adecuadas. Construir este frontend no es solo un proyecto interno — es una demostración directa de las propias capacidades de Nexova.

---

## El encargo

Elena Vargas, L&D Manager, ha enviado el siguiente correo con copia a Sergio Molina, CTO:

> **Para:** Sergio Molina (CTO)
> **CC:** Equipo de Ingeniería de IA
> **Asunto:** URGENTE — Necesitamos la herramienta de gestión de candidaturas esta semana
>
> Sergio,
>
> Te escribo directamente porque la situación con el proceso de selección del **Asistente de Dirección** se ha vuelto inmanejable. Hemos recibido más de cien candidaturas y mi equipo sigue trabajando desde una hoja de cálculo compartida. Ayer encontramos entradas duplicadas y al menos un candidato cuyo estado no se había actualizado en dos semanas.
>
> Sé que el backend está listo — hablé con Javier y me lo confirmó. Necesito que alguien de tu equipo monte el frontend ahora. No podemos seguir llevando un proceso de selección para nuestra propia empresa en una hoja de cálculo. Es un problema de imagen y nos está costando candidatos.
>
> Lo que necesito que haga la herramienta:
>
> - Mostrar todas las candidaturas en un listado con nombre, puesto, estado y etapa de un vistazo.
> - Filtrar por estado y etapa, y buscar por nombre o email sin recargar la página.
> - Abrir el detalle de un candidato y actualizar su estado o etapa desde ahí.
> - Añadir notas internas después de cada llamada o entrevista, y eliminarlas cuando ya no sean necesarias.
> - Registrar candidatos que llegan por otras vías y corregir datos cuando vienen mal.
>
> Por favor, ponlo como prioridad.
>
> Elena

---

## Contexto del proceso de selección

| Campo          | Valor                                                                                           |
| -------------- | ----------------------------------------------------------------------------------------------- |
| Puesto         | Asistente de Dirección                                                                          |
| Empresa        | Nexova                                                                                          |
| Ubicación      | Sede de Valencia                                                                                |
| Perfil buscado | Experiencia en asistencia ejecutiva, gestión de agenda y viajes, inglés y español profesionales |

---

## API y datos

La API mock está desplegada de forma centralizada y es compartida por todos los contextos del curso. Los campos, valores y estructura son los definidos en la especificación técnica del backend. No es necesario adaptarlos.

### Valores de `status`

| Valor API     | Etiqueta en la UI |
| ------------- | ----------------- |
| `received`    | Recibida          |
| `in_progress` | En proceso        |
| `selected`    | Seleccionada      |
| `discarded`   | Descartada        |

### Valores de `stage`

| Valor API             | Etiqueta en la UI     |
| --------------------- | --------------------- |
| `pending`             | Pendiente de revisión |
| `review`              | En revisión           |
| `personal_interview`  | Entrevista personal   |
| `technical_interview` | Entrevista técnica    |
| `offer_presented`     | Oferta presentada     |

> Los valores crudos de la API (`in_progress`, `personal_interview`, etc.) no deben aparecer nunca en la interfaz. Usa siempre las etiquetas de esta tabla.

---

## Criterios de aceptación específicos

- Los estados y etapas muestran etiquetas legibles, nunca valores de API.
- Las notas internas son visibles únicamente en el detalle del candidato.
- El formulario de registro incluye todos los campos requeridos por la API.

---

_Documento interno — 4Geeks Academy · AI Engineering Track_
_Contexto de uso exclusivo en la generación de proyectos del programa_
