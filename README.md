# TerminalCoach v2.0 - Aplicación Educativa Interactiva 🖥️

¡Bienvenido a **TerminalCoach**! Una aplicación educativa e interactiva 100% del lado del cliente (sin backend) diseñada para aprender, probar y dominar comandos esenciales de la línea de comandos de **Windows (PowerShell/CMD)** y **Linux (Bash/Zsh)**.

La aplicación simula de forma realista el comportamiento de los comandos de la consola, contiene una biblioteca interactiva clasificada, un cuestionario dinámico en modo Flashcards y Desafío de opción múltiple, racha diaria, estadísticas y logros desbloqueables.

---

## 🎨 Características de Diseño y UI

1. **Selector de Entorno Inicial**:
   - Tarjetas de glassmorphism con efectos interactivos al pasar el mouse (hover scale, borde brillante y difuminado de fondo).
   - Colores adaptables: Al seleccionar **Windows**, la interfaz adopta una paleta de color azul marino profundo. Al seleccionar **Linux**, la interfaz se viste de un color rojo oscuro.

2. **Temas Adaptables (Modo Claro y Oscuro)**:
   - Se aplican 4 esquemas de color principales a través de variables de CSS:
     - **Windows Dark** (Predeterminado)
     - **Windows Light**
     - **Linux Dark** (Predeterminado)
     - **Linux Light**
   - El tema puede ser establecido manualmente en claro u oscuro o automático (siguiendo las preferencias del sistema operativo).

3. **Simulador de Terminal Realista**:
   - Prompt dinámico de comandos que cambia según la ruta actual en un sistema de archivos virtual (`root/documentos`, `root/descargas`, `root/proyectos`).
   - Soporte de comandos típicos de consola: `ls`/`dir` (tablas con metadatos), `cd` (navegar directorios), `mkdir` (crear directorios), `cat`/`type` (leer archivos de texto), `whoami`, `date`, `time`, `ver`/`uname` y simulación temporizada de `ping google.com`.
   - Historial de comandos interactivo (navegable con las teclas ↑ y ↓).

4. **Biblioteca de Comandos Expandible (Acordeones)**:
   - Dividido en 6 categorías específicas con bordes de color distintivos (Archivos, Discos, Red, Procesos, Permisos y Utilidades).
   - Buscador integrado en tiempo real y badges de dificultad (🟢 Fácil, 🟡 Medio, 🔴 Avanzado).
   - Botón rápido para copiar ejemplos directo al portapapeles con feedback instantáneo por notificaciones flotantes (toasts).

5. **Cuestionario Interactivo**:
   - **Modo Flashcards**: Tarjetas con animación 3D de volteo (perspective flip) para memorizar conceptos y comandos rápidamente.
   - **Modo Desafío**: Preguntas de opción múltiple que guardan rachas (🔥) y ofrecen retroalimentación interactiva con explicaciones detalladas.

6. **Microinteracciones y Persistencia**:
   - Sonidos generados mediante la síntesis del **Web Audio API** (sin necesidad de archivos de audio adicionales).
   - Explosiones de **Confetti en Canvas** al desbloquear logros o alcanzar rachas de respuestas correctas.
   - Todos los avances (elección de SO, tema, estadísticas totales y racha) se guardan localmente en `localStorage`.

---

## 📂 Estructura del Proyecto

```text
terminal-coach/
├── index.html               # Estructura principal y maquetado de secciones
├── css/
│   ├── styles.css           # Variables de CSS por tema/SO y diseño global
│   ├── components.css       # Estilos específicos de cartas, terminal, logros y quiz
│   ├── modal.css            # Maquetación del panel de configuración
│   └── responsive.css       # Consultas de medios para móviles y tabletas
├── js/
│   ├── main.js              # Inicialización, tabulación y listeners del navbar
│   ├── commandsData.js      # Base de datos completa con comandos e información
│   ├── commandsRenderer.js  # Renderizado y filtrado de biblioteca con acordeones
│   ├── terminal.js          # Procesador del intérprete y sistema de archivos virtual
│   ├── quiz.js              # Controlador del juego de flashcards e interactivo
│   ├── settings.js          # Sincronizador de variables de usuario y tema
│   └── utils.js             # Generador de sonidos, confeti y avisos toast
└── README.md                # Manual e información del proyecto
```

---

## 🚀 Cómo Iniciar el Proyecto

Al ser una aplicación 100% frontend estática, **no requiere ningún servidor web backend o compilador**:

1. Descarga o clona la carpeta `terminal-coach`.
2. Haz doble clic en el archivo `index.html` para abrirlo en tu navegador favorito (Chrome, Firefox, Edge, Safari, etc.).
3. ¡Comienza a aprender y dominar la consola inmediatamente!
