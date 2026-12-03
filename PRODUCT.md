# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños de negocio (restaurantes, tiendas, emprendedores) que necesitan un código QR para imprimir en menús, rótulos, volantes o mostrar en pantalla: enlace a su sitio, chat de WhatsApp, Wi-Fi del local, texto. Llegan desde un buscador con una tarea concreta, la quieren resolver en un minuto y no son técnicos.

## Product Purpose

Generador gratuito de códigos QR estáticos. El contenido se codifica directamente en el código, sin base de datos, sin acortadores de URL ni redirecciones, así que el QR no caduca. Todo se genera en el navegador. Éxito: la persona descarga un QR legible y con su estilo en menos de un minuto y no necesita volver a pagar ni a registrarse.

## Positioning

Los generadores "gratis" más conocidos entregan QR dinámicos que dejan de funcionar si se deja de pagar. FaztQR entrega QR estáticos permanentes, gratis y sin cuenta, con personalización completa (colores, formas, logo) y descarga PNG/SVG en alta resolución.

## Capabilities and Constraints

- Tipos: enlace, texto libre, Wi-Fi, WhatsApp (selector de país + número + mensaje).
- Personalización: colores de puntos, esquinas y fondo, paletas, estilo de puntos y esquinas, logo central opcional (fuerza corrección de errores alta).
- Vista previa en vivo; descarga PNG y SVG a 512, 1024 o 2048 px.
- 100% cliente: Next.js (App Router), TypeScript, Tailwind, `qr-code-styling`. Sin backend.
- Interfaz bilingüe: español para LATAM hispanohablante y España, inglés para Brasil y el resto del mundo. Rutas `/` (inglés) y `/es`; detección por cookie, país (IP) e idioma del navegador; selector EN/ES manual.
- Hoja de ruta (aún no implementado): versión gratuita más un plan de pago (~3 USD) para logo y estilos avanzados.

## Brand Commitments

El nombre FaztQR se conserva. Todo lo demás (copy, estructura, identidad visual) es libre mientras no se pierda ninguna función.

## Evidence on Hand

No hay testimonios, cifras de uso, clientes ni logos de terceros. No se deben inventar.

## Product Principles

- La tarea primero: el generador es el producto y debe estar listo para usarse en cuanto carga la página.
- Lo permanente se demuestra: mostrar qué se codifica realmente en el QR, sin intermediarios.
- Gratis sin letra pequeña: nada de cuentas, muros de pago ni funciones bloqueadas.
- Sin sorpresas al imprimir: legibilidad y resolución visibles antes de descargar.
- Voz directa y cálida, hablada a quien tiene un negocio, no jerga técnica. La interfaz está en español o inglés según el visitante.

## Accessibility & Inclusion

Sin requisito específico declarado. Se asume WCAG AA como mínimo, foco visible, navegación por teclado y respeto de `prefers-reduced-motion`.
