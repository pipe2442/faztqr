---
name: FaztQR
description: Generador de QR estáticos gratis. Tres pasos en una tarjeta blanca y una vista previa a la vista; azul real como único color de marca.
colors:
  accent: "oklch(0.49 0.21 263)"
  accent-hover: "oklch(0.43 0.2 264)"
  accent-soft: "oklch(0.945 0.035 262)"
  accent-text: "oklch(0.42 0.18 264)"
  on-accent: "oklch(1 0 0)"
  canvas: "oklch(0.978 0.007 258)"
  surface: "oklch(1 0 0)"
  well: "oklch(0.955 0.012 258)"
  line: "oklch(0.905 0.012 258)"
  ink: "oklch(0.21 0.04 262)"
  muted: "oklch(0.47 0.03 262)"
  warn: "oklch(0.5 0.13 62)"
  warn-soft: "oklch(0.955 0.05 85)"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  step:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  data:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  control: "10px"
  surface: "16px"
spacing:
  step: "36px"
  field: "20px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "12px"
    padding: "14px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  intent-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "14px 8px"
  intent-tile-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px"
---

# Design System: FaztQR

## Overview

Una pantalla que se lee de arriba abajo como una receta: título, una tarjeta blanca con tres pasos numerados (qué es tu QR, datos, color) y, al lado, la vista previa con el botón de descargar. Los estilos (colores a medida, formas, logo) están a la vista en el paso 4, agrupados para poder ofrecerlos como plan de pago más adelante. Pensada para dueños de negocios pequeños que quieren terminar en un minuto, sin jerga. Es una herramienta (modo Operate): controles conocidos, una sola familia tipográfica y un único color de marca.

## Colors

- **Azul real (`accent`):** única marca. Tile activo, botón de descargar, enlaces y foco. El QR nace en negro (`#111111`), también cuando aún no hay datos; el azul es la segunda opción de color.
- **Suelo y tarjetas:** `canvas` es un blanco azulado muy leve; las tarjetas son `surface` blanco. `well` tinta la vista previa y los segmentados.
- **Aviso (`warn`):** solo para riesgos de lectura (contraste bajo, puntos claros sobre fondo oscuro).
- **Sin verde.** Ni en la interfaz ni en el QR. Solo tema claro: no hay modo oscuro ni interruptor.

## Typography

Figtree en todo (títulos en 700, cuerpo en 400, etiquetas en 600). Geist Mono solo para el dato codificado y los códigos hex. Sin segunda familia de títulos.

## Layout

Contenedor de 72rem. Título centrado, luego dos columnas desde 1024px: tarjeta de pasos flexible y vista previa de 25rem, pegajosa. En móvil la vista previa va después de los pasos. Los pasos se separan con 36px de aire, sin tarjetas anidadas.

## Elevation & Depth

Las tarjetas blancas llevan una sombra suave tintada de azul y ningún borde; la vista previa es un pozo plano con el QR en su propia tarjeta. Los controles se separan con borde.

## Shapes

Controles 10px, tiles y botones 12px, superficies 16px; círculos solo para los muestras de color y los números de paso.

## Components

- **Pasos:** número en círculo `accent-soft` y título corto ("What is your QR for?", "Enter the details", "Pick a color").
- **Intenciones:** cuatro tiles en fila (icono + "Website or menu", "Home Wi-Fi", "WhatsApp", "Any text"); una línea de ayuda en lenguaje llano debajo del elegido.
- **Colores:** cinco círculos (Black, Blue, Berry, Orange, Inverted), el activo con anillo `accent`, y debajo tres selectores para colores a medida.
- **Make it yours (paso 4):** forma de puntos, forma de esquinas y logo en el centro, siempre visibles.
- **Vista previa:** el código se ve siempre con el color y la forma elegidos (de ejemplo hasta que haya datos). Debajo: contenido codificado, tamaño (512/1024/2048 px), tamaño impreso y veredicto de lectura.
- **Descargar:** PNG como botón azul a todo el ancho; SVG como enlace subrayado. Deshabilitados en `line`.

## Idioma

Todo el texto vive en `src/i18n/en.ts` y `es.ts` (misma forma, tipada). El selector EN/ES va en el encabezado como segmentado pequeño. Los textos en español pueden ser ~15% más largos: no fijes anchos a las etiquetas.

## Do's and Don'ts

- Haz que cada paso quepa en una mirada y use palabras del negocio, no del formato.
- Mantén los estilos visibles: son lo que la gente probará antes de un futuro plan de pago.
- No agregues un segundo color de marca ni verde.
- No metas tarjetas dentro de tarjetas ni sombras en controles.
- No animes más que el asentado inicial de la tarjeta del QR.
