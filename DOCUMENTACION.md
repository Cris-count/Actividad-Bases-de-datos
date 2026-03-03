# Documentación del proceso — Carrera de caballos con cartas

Este documento aplica la **metodología de solución de problemas** en el siguiente orden:

**Análisis → Alternativas → Diseño → Implementación → Pruebas → Conclusiones**

Cada sección corresponde a una fase de la metodología.

---

## 1. Análisis

En esta fase se definió el problema y los requisitos que el juego debe cumplir.

**Objetivo:** Construir un juego automatizado que evidencie modelo de datos, estructuras, operadores y restricciones.

**Requisitos identificados:**
- Juego de **carrera de caballos** vinculado a **cartas**.
- Interfaz gráfica en **HTML** y **CSS**.
- Toda la lógica y ejecución en **JavaScript** (automático al interactuar).
- Conceptos a reflejar:
  - **Modelo de datos:** entidades (carta, caballo, mazo, estado del juego) y sus atributos.
  - **Estructuras:** arrays y objetos para representar mazo, caballos y estado.
  - **Operadores:** asignación, comparación, aritméticos (avance según valor de carta).
  - **Restricciones:** reglas del juego (máximo una carta por turno, meta en 50, un caballo por palo).

**Entidades principales:**
- **Carta:** palo (suit), valor (value), pasos que otorga (steps).
- **Caballo:** palo asociado, nombre, posición actual.
- **Estado global:** mazo actual, lista de caballos, última carta sacada, si la carrera terminó.

---

## 2. Alternativas

Se evaluaron distintas formas de llevar la carrera de caballos con cartas al código y se eligió la más adecuada.

| Alternativa | Descripción | Decisión |
|-------------|-------------|----------|
| A | Carrera: cada carta avanza al caballo de su palo según el valor numérico de la carta. | **Elegida:** regla clara y fácil de implementar. |
| B | Carrera: las cartas se reparten a los jugadores y se “juegan” por turnos. | Descartada: añade turnos y más estado. |
| C | Mazo reducido (solo figuras) para carreras más cortas. | Descartada: se mantiene mazo estándar de 52 cartas. |

**Tecnología:** HTML + CSS + JavaScript sin frameworks para no requerir instalación ni build, y poder desplegar en GitHub Pages u otro hosting estático.

---

## 3. Diseño

A partir del análisis y la alternativa elegida, se definió el modelo de datos, las estructuras, operadores y restricciones, y la interfaz.

**Modelo de datos (resumen):**

- **Mazo:** array de objetos `{ suit, value, steps }`. Restricción: 52 cartas, una por combinación palo–valor.
- **Caballos:** array de objetos `{ suit, name, position }`. Restricción: un caballo por palo (4 caballos).
- **Estado:** `{ deck, horses, lastCard, finished }`. Restricciones: `finished` en true cuando algún `position >= GOAL`; no sacar carta si `finished` o mazo vacío.

**Operadores utilizados:**
- Asignación: actualizar `position`, `lastCard`, `deck`, `finished`.
- Comparación: `suit === card.suit`, `position >= GOAL`, `deck.length === 0`.
- Aritméticos: `horse.position + card.steps`, `Math.min(..., GOAL)`.

**Interfaz:**
- Cabecera: título, contador de cartas en mazo, botones “Sacar carta” y “Nueva carrera”.
- Zona “Última carta”: muestra la carta recién sacada (valor + palo, color rojo/negro).
- Pista: 4 carriles (uno por palo), barra de avance y posición del caballo; puntuación actual/meta.
- Mensaje: ganador o “mazo agotado” con líder.

---

## 4. Implementación

Se llevó el diseño al código: archivos HTML, CSS y JavaScript con la lógica y la interfaz del juego.

- **index.html:** estructura de la página (cabecera, última carta, pista, mensaje, pie).
- **css/style.css:** estilos (tema tipo hipódromo, barras de avance, responsivo).
- **js/game.js:**
  - Constantes: palos, valores, pasos por valor, meta (50).
  - `createDeck()` y `shuffle()` para el mazo.
  - `createHorses()` para los 4 caballos.
  - `drawCard()`: sacar carta, actualizar última carta, avanzar caballo del palo.
  - `advanceHorse()`: suma de pasos y detección de llegada a meta.
  - `getWinner()`: caballo con `position >= GOAL`.
  - Funciones de render: actualizar última carta, pista, botones y mensaje.
  - `init()`: reiniciar mazo, caballos y estado; enlace de “Nueva carrera” a `init()`.

El flujo es: usuario pulsa “Sacar carta” → `drawCard()` actualiza el modelo → `render()` actualiza la interfaz. No hay servidor; todo es cliente.

---

## 5. Pruebas

Se verificó que el juego se comporta según las reglas y el modelo de datos definidos.

**Comprobaciones realizadas (de forma manual o revisión de código):**

1. **Inicio:** al cargar la página, hay 52 cartas, 4 caballos en 0, última carta vacía, mensaje vacío.
2. **Sacar carta:** disminuye el mazo, aparece la carta en “Última carta”, solo el caballo del palo correspondiente avanza la cantidad correcta (A=1 … K=13).
3. **Ganador:** cuando un caballo llega a 50, se muestra “¡Ganador: [palo] [nombre]!” y el botón “Sacar carta” se deshabilita.
4. **Mazo agotado:** si se acaban las cartas sin ganador, se muestra el líder y “Sacar carta” se deshabilita.
5. **Nueva carrera:** reinicia mazo, posiciones y última carta; el juego puede jugarse de nuevo.

Con esto se verifica que el modelo de datos (mazo, caballos, estado) y las restricciones (no sacar si hay ganador o mazo vacío, tope en 50) se cumplen en la implementación.

---

## 6. Conclusiones

Cierre del proceso según la metodología de solución de problemas.

- El juego queda **automatizado** en el lenguaje elegido (HTML/CSS/JS): la interacción del usuario (sacar carta, nueva carrera) dispara la lógica en JavaScript y la interfaz se actualiza según el estado.
- Se evidencian **modelo de datos** (carta, caballo, mazo, estado), **estructuras** (arrays y objetos), **operadores** (asignación, comparación, suma) y **restricciones** (meta, un caballo por palo, no sacar carta en fin de partida o mazo vacío).
- La metodología de solución de problemas (**análisis → alternativas → diseño → implementación → pruebas → conclusiones**) quedó aplicada y documentada en este archivo para la entrega.
