# Revisión: clase 71 (rayo y distancia, ADR 0158)

Marca con `x` lo que ya revisaste: `- [x]`. En VS Code, abre este archivo con
`Ctrl+Shift+V` para verlo con casillas y marca directo en el texto.

## 1. Pruebas automáticas

- [ ] `npm test` pasa (la última vez: 2397 pruebas)
- [ ] `npm run lint` pasa

## 2. Leer el código

- [ ] [tests/progress/rays.test.js](../tests/progress/rays.test.js): qué debe pasar
- [ ] [public/progress/js/rays.js](../public/progress/js/rays.js): cómo lo hace
- [ ] `practice.js` (busca `fillRayQuestion`, `rayHint`)
- [ ] `board-input.js` (busca `showPaths`, `'ray'`)
- [ ] `board.js` (busca `drawPath`)
- [ ] `unit-4-lesson-2.js` (busca `step: 'ray'`, `step: 'shortest'`)
- [ ] [ADR 0158](decisions/0158-rays-and-distance-in-class-71.md)

## 3. Probar en el navegador (320 px)

Preparar: `npm run emulators` (terminal 1), `npm run seed` (terminal 2),
Live Server, entrar como **Bruno**, clase 71, ejercicio 1.

**Pantalla 1: «Traza el rayo CD»**

- [ ] Solo aparece el botón «Rayo»
- [ ] Tocar D y luego C: dice «Ese rayo empieza en D…»
- [ ] Tocar C y un punto del lado contrario: sale el mensaje general
- [ ] Tocar C y un punto más allá de D: es correcto
- [ ] Tocar C y un punto entre C y D: es correcto

**Pantalla 2: «¿Cómo se llama?»**

- [ ] El rayo tiene flecha solo en un extremo
- [ ] Elegir «rayo DC» da una explicación que se entiende

**Pantalla 7: «¿Cuál es el más corto?»**

- [ ] Las medidas («10 cm») se leen y no tapan las líneas
- [ ] Los tres caminos son del mismo color
- [ ] Al acertar, el mensaje dice qué es la distancia

**Todas las pantallas**

- [ ] Ningún texto se parte feo («rayo CD», «8 cm»)
- [ ] Repetir la práctica: las letras y los números cambian

## 4. Celular real y cierre

- [ ] Probado en un celular Android (los toques sobre los puntos)
- [ ] Decidido cómo hacer el commit (junto con la clase 73 o separado)
- [ ] `firebase deploy`

## Problemas encontrados

Anota aquí lo que se vea mal (pantalla, qué pasó, qué esperabas):

-
