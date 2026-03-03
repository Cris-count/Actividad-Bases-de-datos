# Carrera de caballos con cartas

Juego automatizado en HTML, CSS y JavaScript. Actividad Bases de Datos — modelo de datos, estructuras, operadores y restricciones.

## Cómo ejecutar el juego

No requiere instalación ni dependencias. Opciones:

### Opción 1: Abrir el archivo en el navegador

1. Entra en la carpeta del proyecto.
2. Haz doble clic en `index.html` o arrástralo a una ventana del navegador.

### Opción 2: Desde la consola (Windows)

**PowerShell:**
```powershell
cd "ruta\a\Actividad Bases de datos"
Start-Process index.html
```

**CMD:**
```cmd
cd /d "ruta\a\Actividad Bases de datos"
start index.html
```

### Opción 3: Con un servidor local (opcional)

**Python 3:**
```bash
cd "ruta\a\Actividad Bases de datos"
python -m http.server 8080
```
Luego abre en el navegador: **http://localhost:8080**

**Node.js (npx):**
```bash
cd "ruta\a\Actividad Bases de datos"
npx -y serve
```
Abre la URL que muestre el comando (ej. http://localhost:3000).

## Cómo desplegar (para el enlace de entrega)

1. Sube este proyecto a un repositorio en **GitHub**.
2. En el repositorio: **Settings → Pages**.
3. En "Source" elige **Deploy from a branch**.
4. Branch: `main` (o `master`), carpeta: **/ (root)**.
5. Guarda. En unos minutos tendrás una URL como:  
   `https://tu-usuario.github.io/nombre-repo/`
6. Si el repo se llama igual que tu usuario, la raíz del proyecto debe estar en la raíz del repo (que `index.html` esté en la raíz). Si no, usa la ruta completa, ej.:  
   `https://tu-usuario.github.io/nombre-repo/` (y que `index.html` sea la página por defecto).

Alternativas: **Netlify** o **Vercel** — arrastrar la carpeta del proyecto en su web para desplegar y obtener un enlace.

## Estructura del proyecto

```
Actividad Bases de datos/
├── index.html      # Página principal del juego
├── css/
│   └── style.css   # Estilos
├── js/
│   └── game.js     # Lógica del juego (modelo de datos, reglas, render)
├── README.md       # Este archivo (instrucciones)
└── DOCUMENTACION.md # Proceso de solución (análisis, diseño, pruebas)
```

## Reglas del juego (estructura clásica)

- Puedes elegir **2, 3 o 4 caballos** (palos: Oros 🪙, Copas 🏆, Espadas ⚔, Bastos 🪵). Cada caballo recorre **7 casillas** hasta la meta.
- Al pulsar **Sacar carta** se voltea una carta; el caballo del **mismo palo** avanza **1 casilla** (el valor de la carta no cuenta).
- El primer caballo en llegar a la **casilla 7** gana.
- **Nueva carrera** reinicia el mazo y las posiciones.
