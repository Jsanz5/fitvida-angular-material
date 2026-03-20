# FitVida Wellness Studio

Aplicación web desarrollada con Angular 19 y Angular Material 3 para un centro de bienestar, con enfoque en una interfaz limpia, moderna y funcional.

## Contenido

- [Descripción](#descripción)
- [Stack tecnológico](#stack-tecnológico)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Guía de estilos y theming](#guía-de-estilos-y-theming)
- [Resolución de problemas: transición a Material 3](#resolución-de-problemas-transición-a-material-3)
- [Captura del resultado](#captura-del-resultado)
- [Créditos](#créditos)

## Descripción

FitVida Wellness Studio es un proyecto académico orientado al diseño de interfaces web, implementado con Angular y Angular Material siguiendo patrones modernos de UI.

## Stack tecnológico

- Angular 19
- Angular Material 3
- TypeScript
- Sass (SCSS)

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/Jsanz5/fitvida-angular-material.git
cd fitvida-angular-material
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Levantar el servidor de desarrollo

```bash
npx ng serve -o
```

La aplicación estará disponible en: `http://localhost:4200`.

## Guía de estilos y theming

Se implementó un sistema de temas personalizado basado en la identidad visual de FitVida:

- Color primario: Verde (`#2E7D32`), asociado a naturaleza y salud.
- Color terciario: Naranja (`#FF8F00`), usado para llamadas a la acción y sensación de energía.

## Resolución de problemas: transición a Material 3

Durante el desarrollo del componente personalizado HeroCard surgió un error de compilación de Sass al usar sintaxis de paletas antiguas.

### Error detectado: Hue no válido

Al usar valores heredados de Material 2 (por ejemplo: `50`, `700`, `900`) con `mat.get-theme-color()` en Angular Material 19, la compilación falló.

![Sass error terminal: Valid hues for primary are 0, 10, 20... Got 700](docs/images/Screenshot_error.png)

### Causa técnica

Angular Material 19 usa Material 3 por defecto. En Material 3, el sistema de color cambia de escalas tipo `50-900` a tonalidades de luminancia `0-100`.

Tonos válidos reportados por la terminal:

`0, 10, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90, 95, 98, 99, 100`

### Solución aplicada

Se mapearon los tonos antiguos a equivalentes de Material 3 para mantener intención visual y contraste:

| Intención de diseño (M2) | Valor antiguo | Valor M3 aplicado  | Resultado             |
| :----------------------- | :-----------: | :----------------: | :-------------------- |
| Fondo muy claro          |      50       |       **95**       | Cumple contraste      |
| Borde oscuro sólido      |      700      |       **40**       | Cumple contraste      |
| Texto muy oscuro         |      900      |       **10**       | Cumple accesibilidad  |
| Botón principal          | 500 (acento)  | **50** (terciario) | Tono corporativo base |

Esta adaptación asegura compatibilidad con Angular Material moderno y mantiene estándares de accesibilidad y contraste dinámico.

## Captura del resultado

![Vista final de FitVida](docs/images/Screenshot_resultadoFinal.png)

## Créditos

- Desarrollado por: Joel Otoya
- Módulo: Diseño de Interfaces Web - 2026
