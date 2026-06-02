# Portafolio accesible de Jaime

Este repositorio contiene el portafolio personal accesible de **Jaime Berrios**, un sitio web estático creado para presentar sus habilidades, proyectos tecnológicos y datos de contacto con buenas prácticas de accesibilidad y SEO.

## Objetivo

El proyecto busca ofrecer una experiencia clara, inclusiva y fácil de navegar para todas las personas, incluyendo usuarias y usuarios que navegan con teclado, lectores de pantalla o dispositivos móviles.

## Tecnologías usadas

- **HTML5 semántico** para estructurar correctamente el contenido.
- **CSS3 responsivo** con variables, grid, flexbox y soporte para `prefers-reduced-motion`.
- **JavaScript** para validar el formulario de contacto de forma accesible.
- **Font Awesome** para iconos de tecnologías, redes y elementos visuales sin depender de imágenes decorativas innecesarias.
- **Google Fonts** para las tipografías Open Sans y Oswald.
- **Schema.org JSON-LD**, etiquetas Open Graph y metadatos SEO para mejorar la indexación.

## Mejoras de accesibilidad

- Enlace de salto al contenido principal.
- Navegación con anclas internas funcionales.
- Jerarquía de encabezados ordenada.
- Etiquetas visibles y asociadas a los campos del formulario.
- Mensajes de error con `aria-live`, `aria-invalid` y foco al primer campo inválido.
- Contraste alto entre texto, fondo y estados interactivos.
- Estados `focus-visible` claros para teclado.
- Contenido adaptable a pantallas pequeñas.
- Respeto de la preferencia `prefers-reduced-motion`.

## Mejoras SEO

- Título descriptivo y metadescripción personalizada.
- Metadatos de autor, robots, keywords, Open Graph y Twitter Card.
- Contenido centrado en Jaime Berrios y sus proyectos.
- Datos estructurados `Person` con tecnologías conocidas y perfil de GitHub.
- Imágenes de proyectos con textos alternativos descriptivos y carga diferida.

## Estructura del proyecto

```text
.
├── css/
│   └── styles.css
├── img/
│   ├── project1.png
│   ├── project2.png
│   ├── project3.png
│   ├── project4.png
│   └── project5.png
├── js/
│   └── script.js
├── index.html
└── README.md
```

## Cómo ejecutar el sitio

Puedes abrir `index.html` directamente en el navegador o levantar un servidor local:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.
