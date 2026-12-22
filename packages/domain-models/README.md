# @nexova/domain-models

Paquete privado que contiene el núcleo TypeScript del Hito 2 de Nexova. Los modelos y datos de ejemplo del contexto de Nexova proporcionado para el hito están en `src/types/models.ts` y `src/data/sampleData.ts`. Las reglas implementadas y las interpretaciones acordadas se describen a continuación.

## Requisitos del entorno

- Node.js `22.23.4`.
- npm `11.21.3` para instalaciones reproducibles en este repositorio. npm 10.9.9 presentó un error interno de Arborist al resolver los peers de Vitest 4.1.12.

No se actualiza npm globalmente. Para instalar desde una copia limpia del repositorio con una CLI temporal:

```sh
NPM_CLI_DIR="$(mktemp -d)"
npm install --prefix "$NPM_CLI_DIR" --ignore-scripts --no-save --no-audit --no-fund npm@11.21.3
NPM_CLI="$NPM_CLI_DIR/node_modules/npm/bin/npm-cli.js"
node "$NPM_CLI" ci --ignore-scripts
```

La CLI temporal puede utilizarse para el resto de comandos npm:

```sh
node "$NPM_CLI" run typecheck
node "$NPM_CLI" test
node "$NPM_CLI" run demo
node "$NPM_CLI" audit
```

No uses `--legacy-peer-deps` ni `--force`: el lockfile actual se generó mediante resolución estándar con npm 11.21.3. `npm ci` no modifica los manifests ni el lockfile.

## Comandos

Desde la raíz del repositorio:

```sh
npm run typecheck
npx tsc --noEmit
npm test
npm run demo
```

`npm run demo` ejecuta `src/demo.ts`. La demo utiliza los tres candidatos y la vacante del contexto de Nexova. Los tres procesos creados para mostrar `calculateVacancyFillRate` están marcados en el código como datos sintéticos, porque el contexto proporcionado no incluye procesos oficiales de ejemplo.

## Funciones implementadas

### Colecciones (`src/utils/collections.ts`)

- `filterCandidatesBySkills`: requiere todas las habilidades; comparación sin distinguir mayúsculas.
- `filterCandidatesBySeniority`: filtra por seniority exacto.
- `filterCandidatesByAvailability`: acepta cualquiera de los estados indicados.
- `sortCandidatesBySalary`: ordena por salario esperado.
- `sortCandidatesByExperience`: ordena por experiencia.

Los dos ordenamientos aceptan `"asc"` o `"desc"`, no mutan el array recibido y conservan el orden original en empates.

### Búsqueda (`src/utils/search.ts`)

- `findCandidateById`: búsqueda lineal por ID exacto; devuelve `null` si no encuentra y la primera coincidencia si hay duplicados.
- `findCandidateByEmail`: búsqueda lineal sin distinguir mayúsculas; devuelve `null` si no encuentra y la primera coincidencia si hay duplicados.
- `binarySearchCandidateBySalary`: búsqueda binaria por `expectedSalary`; requiere una entrada ya ordenada ascendentemente y devuelve índice o `-1`.

### Scoring y reportes (`src/utils/transformations.ts`)

- `calculateCandidateScore`: calcula el match de habilidades, experiencia, seniority, inglés y salario.
- `rankCandidatesForVacancy`: devuelve candidato y score, ordenados de mayor a menor.
- `groupCandidatesBySeniority`: agrupa por todos los niveles oficiales.
- `countCandidatesByStatus`: cuenta todos los estados oficiales.
- `calculateAverageSalary`: promedia `expectedSalary` y redondea a dos decimales.
- `findTopSkills`: cuenta habilidades por candidato, devuelve las más frecuentes y conserva el orden de primera aparición en empates.
- `calculateVacancyFillRate`: calcula el porcentaje de procesos cuya etapa es `"Hired"`, redondeado a dos decimales.

### Validación (`src/utils/validations.ts`)

- `validateCandidate`: comprueba los límites de experiencia, salarios positivos, habilidades, email y teléfono no vacío.
- `validateVacancy`: comprueba habilidades requeridas, rangos de experiencia y salarios.
- `isValidEmail`: validación básica, no de producción.

Las pruebas focalizadas están en `tests/`. Cubren las reglas, fronteras y casos decididos para cada módulo.

## Interpretaciones autorizadas

Estas decisiones resuelven casos que el contexto original no especifica por completo; no son requisitos adicionales de la academia.

- Para el score de habilidades, cumplir todas las requeridas suma 40; cumplir al menos la mitad, pero no todas, suma 20; menos de la mitad suma 0. Las preferidas aportan 10 cada una, hasta 20 adicionales, sin superar 40 puntos totales de habilidades. Las habilidades requeridas vacías aportan 0 puntos base. Una habilidad que aparece en ambas listas no suma como preferida.
- Salario esperado inferior al mínimo: 0 puntos. Dentro del rango: 10. Por encima del máximo hasta un 20 % inclusive: 5. Más de un 20 % por encima: 0.
- Experiencia dentro del rango: 20 puntos; fuera hasta 2 años inclusive: 10; a más de 2 años: 0.
- Se utiliza el orden de literales oficiales para comparar seniority e inglés.
- En scoring y `findTopSkills`, se ignoran mayúsculas y espacios exteriores; una habilidad repetida cuenta una vez por candidato.
- Los empates de ranking y de ordenamientos mantienen el orden de entrada. Los empates de frecuencia mantienen el orden de primera aparición.
- Promedio y tasa de cobertura sobre listas vacías devuelven 0. `topN` no entero, no positivo o no finito devuelve un array vacío.
- `isValidEmail` exige un `@` único, texto antes y después, un punto después del `@` con texto a ambos lados y ningún espacio en blanco. Esta comprobación sigue siendo básica.
- Los validadores rechazan objetos nulos o malformados y valores numéricos no finitos, manteniendo las firmas oficiales no anulables.

El contexto de Nexova incluye ocho criterios de aceptación: seguridad de tipos, corrección de funciones, manejo de casos límite, lógica de validación, organización del código, convenciones de nombres, ausencia de mutaciones y funciones puras. Los 37 criterios generales atribuidos a la academia no se enumeran aquí porque su fuente exacta no está disponible; no se deben confundir con esos ocho criterios.
