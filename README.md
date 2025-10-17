# M7-AE4: Módulo 7 Aprendizaje Esperado 4
## Autor: Gonzalo Román
### Repositorio: https://github.com/GRomanD3v/M7-AE4.git

---

### Descripción del Proyecto
- Implementación de un componente Header reutilizable para la empresa "Te lo Vendo" con tests unitarios utilizando Vitest. Este proyecto demuestra las mejores prácticas en el desarrollo de componentes Vue 3 con testing automatizado.

### Requerimientos Cumplidos
1. Componente Header
Creación del componente: Implementación del componente MyHeader con props para personalización

Props aceptadas:

title: Título que se muestra en el header (prop requerida)

color: Color personalizado para el fondo del header

2. Archivo de Tests - MyHeader.spec.js
Prueba del título: Verificación que el componente recibe y muestra correctamente el prop title

Prueba de título y color: Validación que ambos props (title y color) se pasen y apliquen correctamente

### Estructura del Proyecto
- El proyecto sigue una estructura organizada que separa claramente los componentes, tests y configuración:

- Componente Header ubicado en src/components/MyHeader.vue

- Tests unitarios en src/components/MyHeader.spec.js

- Configuración de testing en vite.config.js

- Componente principal que consume el Header en App.vue

### Tests Implementados
#### Test 1: Renderizado del Título
Propósito: Confirmar que el componente muestra correctamente el título recibido por props

-  Enfoque: Verificación del contenido textual en el elemento h1

- Cobertura: Garantiza que el prop title se renderiza exactamente como se espera

#### Test 2: Aplicación de Estilos
Propósito: Validar que el color de fondo se aplica correctamente mediante props

- Enfoque: Verificación de atributos de estilo en el elemento header

- Cobertura: Asegura que el prop color modifica el estilo del componente

--- 
### Instalación y Ejecución
- Comandos Disponibles

### Instalación de dependencias
npm install

### Desarrollo
npm run dev

### Testing
npm test
npm run test

----
### Stack Tecnológico
- Vue 3 - Framework principal

- Vite - Herramienta de build y desarrollo

- Vitest - Framework de testing

- Vue Test Utils - Utilidades para testing de componentes

- JSDOM - Entorno de DOM para testing

- JavaScript ES6+ - Lenguaje de desarrollo

---
### Resultados de Aprendizaje, este proyecto demuestra competencia en: 
 - Desarrollo de componentes Vue 3 reutilizables
 - Implementación de tests unitarios con Vitest
 - Configuración de herramientas de build y testing
 - Manejo de props y validación de tipos
 - Aplicación de estilos dinámicos en componentes
 - Estructuración de proyectos Vue modernos

