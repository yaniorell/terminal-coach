// Módulo del Quiz (Flashcards y Cuestionario)
const quiz = {
  currentMode: 'flash', // 'flash' o 'test'
  currentIndex: 0,
  score: 0,
  streak: 0,
  answered: false,

  // Base de 15+ preguntas por sistema operativo
  questions: {
    windows: [
      {
        q: "¿Qué comando muestra la configuración de red TCP/IP completa en Windows?",
        options: ["netshow", "ipconfig /all", "ifconfig", "netstat"],
        correct: 1,
        exp: "El comando 'ipconfig /all' detalla las IPs, máscaras de subred, servidores DNS y direcciones físicas de red."
      },
      {
        q: "¿Cómo se crea una carpeta nueva en la consola CMD?",
        options: ["newfolder", "create-dir", "mkdir", "make"],
        correct: 2,
        exp: "'mkdir' (make directory) se utiliza en Windows y Unix para crear nuevos subdirectorios."
      },
      {
        q: "¿Qué parámetro de 'rmdir' elimina todos los archivos y subdirectorios de forma recursiva?",
        options: ["/s", "/f", "/r", "/q"],
        correct: 0,
        exp: "El modificador '/s' elimina el árbol de directorios completo. Se puede usar con '/q' para no pedir confirmación."
      },
      {
        q: "¿Qué comando se usa para borrar la pantalla en la consola de comandos de Windows?",
        options: ["clear", "cls", "clean", "reset"],
        correct: 1,
        exp: "'cls' (Clear Screen) borra todo el contenido de la pantalla y reposiciona el cursor arriba a la izquierda."
      },
      {
        q: "¿Qué comando se utiliza para verificar la versión exacta del sistema operativo Windows?",
        options: ["uname", "ver", "osversion", "sysinfo"],
        correct: 1,
        exp: "'ver' devuelve la versión corta de Windows, como 'Microsoft Windows [Versión 10.0.x]'."
      },
      {
        q: "¿Cómo muestras en pantalla las líneas de un archivo de texto llamado 'config.json'?",
        options: ["cat config.json", "type config.json", "show config.json", "print config.json"],
        correct: 1,
        exp: "El comando de Windows es 'type' (el equivalente a 'cat' en Linux)."
      },
      {
        q: "¿Qué comando se utiliza para detener por la fuerza un proceso en ejecución mediante su nombre?",
        options: ["taskkill /im nombre.exe /f", "tasklist /kill nombre.exe", "kill -9 nombre.exe", "stop-process nombre.exe"],
        correct: 0,
        exp: "taskkill con /im especifica el nombre de imagen y /f fuerza el cierre inmediato."
      },
      {
        q: "¿Qué utilidad inicia la administración interactiva de particiones de disco en la consola?",
        options: ["chkdsk", "fdisk", "diskpart", "format"],
        correct: 2,
        exp: "'diskpart' abre una interfaz de línea de comandos integrada que permite configurar discos y volúmenes."
      },
      {
        q: "¿Qué comando traza y detalla la ruta de enrutadores hacia una IP o dirección web en Windows?",
        options: ["traceroute", "route print", "tracert", "ping -t"],
        correct: 2,
        exp: "En Windows se usa 'tracert' (a diferencia de 'traceroute' que es común en Linux y macOS)."
      },
      {
        q: "¿Cómo se llama el comando que permite a un usuario ejecutar herramientas con permisos de administrador?",
        options: ["sudo", "runas /user:Administrador", "takeown", "icacls"],
        correct: 1,
        exp: "'runas' ejecuta un script o aplicación bajo el contexto de credenciales de otro usuario."
      },
      {
        q: "¿Qué comando busca una cadena de texto específica dentro de un archivo?",
        options: ["find", "grep", "search", "locate"],
        correct: 0,
        exp: "Windows CMD ofrece el comando 'find' (o 'findstr' para expresiones regulares)."
      },
      {
        q: "¿Cómo se renombran archivos en la terminal de Windows?",
        options: ["mv", "rename-item", "ren", "change"],
        correct: 2,
        exp: "'ren' (o 'rename') permite cambiar el nombre de un archivo o conjunto de archivos sin moverlos."
      },
      {
        q: "¿Qué comando de red realiza consultas para resolver un nombre de dominio a dirección IP?",
        options: ["ipconfig", "nslookup", "netstat", "ping"],
        correct: 1,
        exp: "'nslookup' consulta a los servidores de nombres DNS registrados."
      },
      {
        q: "¿Qué comando comprueba la estructura de archivos en un volumen y repara sectores corruptos?",
        options: ["chkdsk", "diskpart", "format", "scandisk"],
        correct: 0,
        exp: "'chkdsk' examina los metadatos y repara inconsistencias lógicas o físicas del volumen."
      },
      {
        q: "¿Cómo creas un archivo vacío o escribes texto directo en un archivo en CMD?",
        options: ["touch archivo.txt", "echo texto > archivo.txt", "type > archivo.txt", "make archivo.txt"],
        correct: 1,
        exp: "'echo texto > archivo.txt' redirecciona la salida del texto y sobrescribe el archivo especificado."
      }
    ],
    linux: [
      {
        q: "¿Qué comando de Linux lista todos los archivos, incluyendo los archivos ocultos?",
        options: ["ls -a", "ls -l", "ls -h", "dir -all"],
        correct: 0,
        exp: "El parámetro '-a' (all) muestra los archivos ocultos, que en sistemas Unix empiezan con un punto (.)"
      },
      {
        q: "¿Qué comando muestra la ruta completa del directorio de trabajo actual?",
        options: ["whereami", "path", "pwd", "cd --show"],
        correct: 2,
        exp: "'pwd' significa Print Working Directory y muestra la ruta absoluta desde la raíz (/)."
      },
      {
        q: "¿Cuál es el comando correcto para eliminar un directorio y todo su contenido recursivamente sin confirmación?",
        options: ["rmdir -r", "rm -rf", "delete -all", "rm -d"],
        correct: 1,
        exp: "'rm -rf' combina '-r' (recursivo) con '-f' (force) para eliminar todo sin emitir advertencias."
      },
      {
        q: "¿Qué comando se utiliza para cambiar los permisos de lectura, escritura y ejecución de un archivo?",
        options: ["chown", "chmod", "attrib", "perm"],
        correct: 1,
        exp: "'chmod' (Change Mode) modifica las flags de lectura (r), escritura (w) y ejecución (x) de dueños/grupos/otros."
      },
      {
        q: "¿Cómo se ejecuta un comando con privilegios de superusuario (root) en Linux?",
        options: ["runas root", "sudo [comando]", "su -run", "exec admin"],
        correct: 1,
        exp: "'sudo' (superuser do) permite a usuarios permitidos ejecutar órdenes como el administrador del sistema."
      },
      {
        q: "¿Qué comando busca patrones de texto dentro de archivos usando expresiones regulares?",
        options: ["grep", "find", "cat", "search"],
        correct: 0,
        exp: "'grep' (global regular expression print) es la herramienta por excelencia para buscar texto en terminales Unix."
      },
      {
        q: "¿Qué comando muestra en tiempo real un monitor interactivo de procesos activos y uso de CPU?",
        options: ["ps aux", "tasklist", "top", "systeminfo"],
        correct: 2,
        exp: "'top' (o su variante mejorada 'htop') muestra la tabla dinámica de procesos en tiempo real."
      },
      {
        q: "¿Qué comando descarga archivos directamente desde Internet ingresando una URL?",
        options: ["curl", "wget", "download", "fetch"],
        correct: 1,
        exp: "'wget' es una utilidad de línea de comandos para descargar archivos a través de HTTP, HTTPS y FTP."
      },
      {
        q: "¿Cómo se visualiza información detallada del kernel de Linux instalado?",
        options: ["uname -a", "ver", "kernelinfo", "sysctl"],
        correct: 0,
        exp: "'uname -a' (unix name) imprime toda la información de la arquitectura de CPU, hostname y versión de kernel."
      },
      {
        q: "¿Qué comando muestra el uso del espacio de disco en formato de lectura humana (GB, MB)?",
        options: ["du -sh", "df -h", "diskinfo", "lsblk"],
        correct: 1,
        exp: "'df -h' (disk free -human readable) resume el espacio libre y ocupado en todos los filesystems montados."
      },
      {
        q: "¿Qué comando cambia el usuario propietario y/o el grupo de un archivo?",
        options: ["chmod", "chown", "takeown", "set-owner"],
        correct: 1,
        exp: "'chown' (change owner) modifica la propiedad del archivo a un usuario y grupo específicos."
      },
      {
        q: "¿Cómo traes a primer plano un proceso suspendido o ejecutándose en background?",
        options: ["fg", "bg", "jobs", "resume"],
        correct: 0,
        exp: "'fg' (foreground) traslada un comando en segundo plano al primer plano interactivo."
      },
      {
        q: "¿Qué comando verifica las interfaces de red configuradas (reemplazando al antiguo ifconfig)?",
        options: ["ip a", "netstat", "ipconfig", "route"],
        correct: 0,
        exp: "El conjunto de herramientas de 'iproute2' reemplazó ifconfig con 'ip address' (abreviado 'ip a')."
      },
      {
        q: "¿Qué comando se utiliza para ver las primeras 10 líneas de un archivo de registro?",
        options: ["cat", "less", "head", "tail"],
        correct: 2,
        exp: "'head' muestra la cabecera (primeras líneas) y 'tail' muestra el pie (últimas líneas) de un archivo."
      },
      {
        q: "¿Qué carácter ejecuta un comando en segundo plano (background) liberando la consola?",
        options: [";", "&&", "|", "&"],
        correct: 3,
        exp: "El carácter '&' al final de una instrucción le ordena al shell ejecutar el proceso en segundo plano."
      }
    ]
  },

  init() {
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.answered = false;

    // Cargar estadísticas previas de aciertos del quiz
    this.score = parseInt(localStorage.getItem('tc-quiz-score') || '0');

    this.render();
  },

  switchMode(mode) {
    if (this.currentMode === mode) return;
    this.currentMode = mode;
    this.currentIndex = 0;
    this.answered = false;

    utils.playBeep('keypress');

    const flashBtn = document.getElementById('btnQuizFlash');
    const testBtn = document.getElementById('btnQuizTest');

    if (mode === 'flash') {
      flashBtn.classList.add('active');
      testBtn.classList.remove('active');
    } else {
      testBtn.classList.add('active');
      flashBtn.classList.remove('active');
    }

    this.render();
  },

  render() {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    container.innerHTML = "";
    const os = main.currentOS;
    const questionsList = this.questions[os] || [];

    if (questionsList.length === 0) {
      container.innerHTML = "<p>No hay preguntas disponibles.</p>";
      return;
    }

    const currentQ = questionsList[this.currentIndex];

    if (this.currentMode === 'flash') {
      this.renderFlashcard(container, currentQ, questionsList.length);
    } else {
      this.renderMCQ(container, currentQ, questionsList.length);
    }
  },

  renderFlashcard(container, item, total) {
    const cardWrapper = document.createElement('div');
    cardWrapper.className = 'quiz-flashcard-wrapper';

    cardWrapper.innerHTML = `
      <div class="flashcard glass" id="flashcardElement">
        <div class="flashcard-inner">
          <!-- Cara frontal: Pregunta -->
          <div class="flashcard-front">
            <span class="flashcard-tag font-code-md">PREGUNTA ${this.currentIndex + 1} DE ${total}</span>
            <p class="flashcard-text">${item.q}</p>
            <span class="flashcard-hint font-code-md">💡 Haz clic para voltear</span>
          </div>
          <!-- Cara posterior: Respuesta -->
          <div class="flashcard-back">
            <span class="flashcard-tag font-code-md">RESPUESTA CORRECTA</span>
            <p class="flashcard-ans font-code-md">${item.options[item.correct]}</p>
            <p class="flashcard-exp">${item.exp}</p>
          </div>
        </div>
      </div>
      <div class="quiz-controls">
        <button class="quiz-nav-btn font-code-md" id="prevCardBtn" ${this.currentIndex === 0 ? 'disabled' : ''}>
          <span class="material-symbols-outlined font-icon-sm">arrow_back</span> Anterior
        </button>
        <span class="quiz-progress-text font-code-md">${this.currentIndex + 1} / ${total}</span>
        <button class="quiz-nav-btn font-code-md" id="nextCardBtn" ${this.currentIndex === total - 1 ? 'disabled' : ''}>
          Siguiente <span class="material-symbols-outlined font-icon-sm">arrow_forward</span>
        </button>
      </div>
    `;

    container.appendChild(cardWrapper);

    // Binds
    const cardEl = cardWrapper.querySelector('#flashcardElement');
    cardEl.addEventListener('click', () => {
      utils.playBeep('keypress');
      cardEl.classList.toggle('flipped');
    });

    const prevBtn = cardWrapper.querySelector('#prevCardBtn');
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.render();
      }
    });

    const nextBtn = cardWrapper.querySelector('#nextCardBtn');
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.currentIndex < total - 1) {
        this.currentIndex++;
        this.render();
      }
    });
  },

  renderMCQ(container, item, total) {
    this.answered = false;

    const mcqWrapper = document.createElement('div');
    mcqWrapper.className = 'quiz-mcq-wrapper glass';

    // Generar opciones en cuadrícula
    let optionsHTML = "";
    item.options.forEach((opt, idx) => {
      optionsHTML += `
        <button class="mcq-option-btn font-code-md text-left" data-index="${idx}">
          <span class="option-letter font-code-md">${String.fromCharCode(65 + idx)})</span> ${opt}
        </button>
      `;
    });

    mcqWrapper.innerHTML = `
      <div class="mcq-header">
        <div class="mcq-meta font-code-md">
          <span>DESAFÍO ${this.currentIndex + 1} DE ${total}</span>
          <span class="streak-badge">Racha 🔥: ${this.streak}</span>
        </div>
        <h3 class="mcq-question">${item.q}</h3>
      </div>
      <div class="mcq-grid">
        ${optionsHTML}
      </div>
      <div class="mcq-feedback-panel" id="mcqFeedback" style="display: none;">
        <h4 class="feedback-title" id="feedbackTitle"></h4>
        <p class="feedback-desc" id="feedbackDesc"></p>
        <button class="quiz-nav-btn font-code-md mt-md" id="nextQuestionBtn">
          ${this.currentIndex === total - 1 ? 'Finalizar Desafío' : 'Siguiente Pregunta'} 
          <span class="material-symbols-outlined font-icon-sm">arrow_forward</span>
        </button>
      </div>
    `;

    container.appendChild(mcqWrapper);

    // Agregar listeners a los botones de opción
    const optionBtns = mcqWrapper.querySelectorAll('.mcq-option-btn');
    optionBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (this.answered) return;
        const selectedIdx = parseInt(btn.getAttribute('data-index'));
        this.checkMCQAnswer(selectedIdx, item, optionBtns);
      });
    });
  },

  checkMCQAnswer(selectedIdx, item, buttons) {
    this.answered = true;
    const isCorrect = selectedIdx === item.correct;

    const feedbackPanel = document.getElementById('mcqFeedback');
    const feedbackTitle = document.getElementById('feedbackTitle');
    const feedbackDesc = document.getElementById('feedbackDesc');

    // Desactivar botones y marcar aciertos/errores
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correct) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx) {
        btn.classList.add('incorrect');
      }
    });

    if (isCorrect) {
      utils.playBeep('success');
      this.streak++;
      this.score++;
      localStorage.setItem('tc-quiz-score', this.score);
      
      feedbackTitle.innerHTML = "🟢 ¡Correcto!";
      feedbackTitle.style.color = "#10B981";
      
      // Lanzar confeti si el usuario acierta 5 consecutivas
      if (this.streak > 0 && this.streak % 5 === 0) {
        utils.playBeep('achievement');
        utils.showToast(`🔥 ¡Racha de ${this.streak} aciertos seguidos!`);
        utils.launchConfetti();
      }
    } else {
      utils.playBeep('error');
      this.streak = 0;
      feedbackTitle.innerHTML = "🔴 Incorrecto";
      feedbackTitle.style.color = "#EF4444";
    }

    feedbackDesc.textContent = item.exp;
    feedbackPanel.style.display = "block";

    // Bind para el botón Siguiente
    const nextBtn = document.getElementById('nextQuestionBtn');
    nextBtn.addEventListener('click', () => {
      const os = main.currentOS;
      const total = this.questions[os].length;
      
      if (this.currentIndex < total - 1) {
        this.currentIndex++;
        this.render();
      } else {
        this.renderQuizSummary();
      }
    });
  },

  renderQuizSummary() {
    const container = document.getElementById('quizContainer');
    if (!container) return;

    const os = main.currentOS;
    const total = this.questions[os].length;
    const percent = Math.round((this.score / total) * 100);

    let emoji = "🧠";
    let message = "¡Sigue practicando para dominar la línea de comandos!";
    
    if (percent === 100) {
      emoji = "👑";
      message = "¡Increíble! Dominio total. Eres un hacker experto.";
      utils.launchConfetti();
    } else if (percent >= 80) {
      emoji = "🚀";
      message = "¡Excelente puntuación! Tienes un gran nivel.";
      utils.launchConfetti();
    } else if (percent >= 50) {
      emoji = "👍";
      message = "Buen esfuerzo. Sigue repasando los comandos.";
    }

    container.innerHTML = `
      <div class="quiz-summary-card glass text-center">
        <span class="summary-emoji">${emoji}</span>
        <h3 class="font-headline-lg mt-md">Desafío Completado</h3>
        <p class="summary-score font-code-md">Puntuación final: ${this.score} / ${total} (${percent}%)</p>
        <p class="summary-msg">${message}</p>
        <button class="quiz-nav-btn font-code-md mt-lg" id="restartQuizBtn">
          <span class="material-symbols-outlined font-icon-sm">restart_alt</span> Reiniciar Desafío
        </button>
      </div>
    `;

    const restartBtn = document.getElementById('restartQuizBtn');
    restartBtn.addEventListener('click', () => {
      this.currentIndex = 0;
      this.score = 0;
      this.streak = 0;
      this.answered = false;
      utils.playBeep('keypress');
      this.render();
    });
  }
};
