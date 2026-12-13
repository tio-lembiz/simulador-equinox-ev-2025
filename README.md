# Simulador de Pantalla — Chevrolet Equinox EV 2025

Simulador interactivo de la pantalla de infoentretenimiento del **Chevrolet Equinox EV 2025**, diseñado para capacitar a nuevos agentes de *call center* en la navegación del sistema y la resolución de dudas frecuentes de clientes.

## Características principales
- **Arquitectura limpia en Vanilla JS:** Desarrollado con HTML5, CSS3 (CSS Grid y diseño *responsive*) y JavaScript modular (ES Modules), sin *frameworks* ni dependencias pesadas.
- **Soporte multi-idioma (i18n):** Cambio instantáneo entre **Español (`ES`)**, **Portugués de Brasil (`PT-BR`)** e **Inglés de EE. UU. (`EN-US`)** mediante archivos JSON en `locales/`.
- **Iconografía vectorial (SVG):** Contenedores preparados para iconos exportados desde Illustrator con interacción *hover* enfocada en cada icono.
- **Diseño *responsive*:** Adaptado para visualizaciones en *desktop*, *tablet* y *móvil*.

## Estructura del proyecto
```text
simulador-equinox-ev/
├── index.html
├── README.md
├── .gitignore
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── grid-layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── router.js
│   ├── i18n.js
│   ├── state.js
│   └── modules/
├── locales/
│   ├── es.json
│   ├── pt-BR.json
│   └── en-US.json
└── assets/
    ├── icons/
    └── images/