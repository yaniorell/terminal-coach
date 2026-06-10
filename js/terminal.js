// Módulo de Simulación de Terminal
const terminal = {
  history: [],
  historyIndex: -1,
  
  // Árbol de archivos virtual
  vfs: {
    name: "root",
    type: "dir",
    children: {
      "documentos": {
        type: "dir",
        children: {
          "nota.txt": { type: "file", content: "¡TerminalCoach es genial! Aprender la consola es divertido." },
          "secreto.txt": { type: "file", content: "La clave del servidor es: P@ssw0rdLinuxWindows2026." }
        }
      },
      "descargas": {
        type: "dir",
        children: {
          "instalador.exe": { type: "file", content: "Ejecutable simulado de Windows" },
          "script.sh": { type: "file", content: "#!/bin/bash\necho \"Inicializando...\"" }
        }
      },
      "proyectos": {
        type: "dir",
        children: {}
      }
    }
  },

  currentPath: ["root"], // ruta actual en el VFS

  init() {
    this.history = JSON.parse(localStorage.getItem('tc-term-history')) || [];
    this.historyIndex = this.history.length;

    const input = document.getElementById('terminalInput');
    const screen = document.getElementById('terminalScreen');

    if (input) {
      // Forzar focus
      screen.addEventListener('click', () => input.focus());

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const value = input.value;
          if (value.trim()) {
            this.handleCommand(value.trim());
          }
          input.value = "";
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.navigateHistory(-1);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.navigateHistory(1);
        }
      });
    }

    this.updatePrompt();
    this.updateStats();
    this.checkAchievements(false); // Cargar estado inicial
    this.renderTryCommands();
  },

  updatePrompt() {
    const promptSpan = document.getElementById('terminalPrompt');
    if (!promptSpan) return;

    const os = main.currentOS;
    // Traducir ruta a string
    const relativePath = this.currentPath.slice(1).join('/');
    
    if (os === 'windows') {
      const winPath = relativePath ? "C:\\" + relativePath.replace(/\//g, '\\') : "C:\\Users\\Usuario";
      promptSpan.textContent = `PS ${winPath}> `;
    } else {
      const linPath = relativePath ? "~/" + relativePath : "~";
      promptSpan.textContent = `usuario@terminal:${linPath}$ `;
    }
  },

  navigateHistory(direction) {
    const input = document.getElementById('terminalInput');
    if (!input || this.history.length === 0) return;

    this.historyIndex += direction;

    if (this.historyIndex < 0) this.historyIndex = 0;
    if (this.historyIndex >= this.history.length) {
      this.historyIndex = this.history.length;
      input.value = "";
      return;
    }

    input.value = this.history[this.historyIndex];
    // Poner cursor al final
    setTimeout(() => {
      input.selectionStart = input.selectionEnd = input.value.length;
    }, 1);
  },

  handleCommand(line) {
    utils.playBeep('keypress');
    
    // Guardar en historial
    this.history.push(line);
    if (this.history.length > 50) this.history.shift(); // limitar a 50
    localStorage.setItem('tc-term-history', JSON.stringify(this.history));
    this.historyIndex = this.history.length;

    const outputContainer = document.getElementById('terminalOutput');
    const promptText = document.getElementById('terminalPrompt').textContent;

    // Mostrar el comando ingresado
    const cmdLine = document.createElement('div');
    cmdLine.className = 'terminal-line-input';
    cmdLine.innerHTML = `<span class="prompt-text">${promptText}</span><span>${this.escapeHTML(line)}</span>`;
    outputContainer.appendChild(cmdLine);

    // Separar comando y argumentos
    const parts = line.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    const resultDiv = document.createElement('div');
    resultDiv.className = 'terminal-line-output';

    let output = "";
    const os = main.currentOS;

    // Verificar si el comando es del SO correcto o genérico
    const isWindowsCmd = commandsData.windows.some(c => c.cmd === cmd);
    const isLinuxCmd = commandsData.linux.some(c => c.cmd === cmd) || cmd === '&';
    const isGeneric = ['clear', 'cls', 'help', 'ayuda', 'exit'].includes(cmd);

    if (!isGeneric) {
      if (os === 'windows' && isLinuxCmd && !isWindowsCmd) {
        output = `<span class="term-err">'${cmd}' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable.<br>💡 ¿Quizás querías usar un comando de Windows? Prueba con 'dir' o 'type'.</span>`;
        resultDiv.innerHTML = output;
        outputContainer.appendChild(resultDiv);
        this.finalizeCommand();
        return;
      }
      if (os === 'linux' && isWindowsCmd && !isLinuxCmd) {
        output = `<span class="term-err">bash: ${cmd}: orden no encontrada<br>💡 ¿Quizás querías usar un comando de Linux? Prueba con 'ls' o 'cat'.</span>`;
        resultDiv.innerHTML = output;
        outputContainer.appendChild(resultDiv);
        this.finalizeCommand();
        return;
      }
    }

    // Procesamiento
    switch (cmd) {
      case 'clear':
      case 'cls':
        outputContainer.innerHTML = "";
        this.finalizeCommand();
        return;

      case 'help':
      case 'ayuda':
        output = this.getHelpOutput(os);
        break;

      case 'whoami':
        output = os === 'windows' ? "desktop-pc\\usuario" : "usuario";
        break;

      case 'date':
        output = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        break;

      case 'time':
        output = new Date().toLocaleTimeString('es-ES');
        break;

      case 'ver':
        if (os === 'windows') {
          output = "Microsoft Windows [Versión 10.0.19045.4291]";
        } else {
          output = "bash: ver: orden no encontrada. Usa 'uname'.";
        }
        break;

      case 'uname':
        if (os === 'linux') {
          output = args.includes('-a') ? "Linux terminalcoach-vm 5.15.0-88-generic #98-Ubuntu SMP Mon Oct 2 15:18:56 UTC 2026 x86_64 x86_64 x86_64 GNU/Linux" : "Linux";
        } else {
          output = `'uname' no se reconoce como un comando interno o externo... Usa 'ver'.`;
        }
        break;

      // Navegación VFS
      case 'ls':
      case 'dir':
        output = this.vfsList(cmd === 'dir');
        break;

      case 'cd':
        output = this.vfsCd(args[0]);
        break;

      case 'mkdir':
        output = this.vfsMkdir(args[0]);
        break;

      case 'rm':
      case 'del':
        output = this.vfsDelete(args[0]);
        break;

      case 'cat':
      case 'type':
        output = this.vfsCat(args[0]);
        break;

      // Simulación avanzada con respuestas estéticas
      case 'ping':
        this.simulatePing(args[0] || "google.com", resultDiv);
        outputContainer.appendChild(resultDiv);
        this.finalizeCommand();
        return; // Retorno rápido ya que maneja su propia sincronización

      case 'ipconfig':
        output = this.getIpconfigOutput();
        break;

      case 'ifconfig':
        output = this.getIfconfigOutput();
        break;

      case 'tasklist':
        output = this.getTasklistOutput();
        break;

      case 'ps':
        output = this.getPsOutput();
        break;

      case 'systeminfo':
        output = this.getSysteminfoOutput();
        break;

      case 'top':
      case 'htop':
        output = this.getTopOutput();
        break;

      case 'df':
        output = `<pre>S.ficheros     Tamaño Usados  Disp Uso% Montado en
/dev/sda1        40G    18G   20G  48% /
tmpfs           3.9G     0   3.9G   0% /dev/shm
/dev/sdb1       916G   415G  455G  48% /home</pre>`;
        break;

      case 'du':
        output = `<pre>4.0K    ./descargas/script.sh
8.0K    ./descargas
12K     ./documentos/nota.txt
4.0K    ./documentos/secreto.txt
20K     ./documentos
4.0K    ./proyectos
32K     .</pre>`;
        break;

      case 'lsblk':
        output = `<pre>NAME   MAJ:MIN RM   SIZE RO TYPE MOUNTPOINTS
sda      8:0    0    40G  0 disk 
└─sda1   8:1    0    40G  0 part /
sdb      8:16   0  1000G  0 disk 
└─sdb1   8:17   0  1000G  0 part /home
sr0     11:0    1  1024M  0 rom  </pre>`;
        break;

      case 'chkdsk':
        output = `<pre>El tipo del sistema de archivos es NTFS.
Etiqueta de volumen es Sistema.

Etapa 1: Examen de la estructura básica del sistema de archivos...
  Se procesaron 256256 registros de archivos.
Comprobación de archivos completada.
Fase de comprobación de discos terminada con éxito.
0 KB en sectores defectuosos.</pre>`;
        break;

      case 'taskkill':
      case 'kill':
        if (!args[0]) {
          output = os === 'windows' ? "ERROR: Sintaxis incorrecta. Usa: taskkill /im [nombre]" : "kill: uso: kill [-señal] PID";
        } else {
          output = os === 'windows' ? `CORRECTO: se envió la señal de término al proceso "${args[0]}".` : `Proceso [${args[0]}] terminado con señal SIGKILL (9).`;
        }
        break;

      case 'attrib':
      case 'chmod':
        if (!args[0] || !args[1]) {
          output = os === 'windows' ? "Sintaxis: attrib [+r|-r] [+h|-h] [archivo]" : "Sintaxis: chmod [permisos] [archivo]";
        } else {
          output = `Permisos modificados con éxito para: ${args[1]}`;
        }
        break;

      case 'echo':
        output = args.join(' ');
        break;

      default:
        output = os === 'windows' 
          ? `<span class="term-err">'${cmd}' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable. Escribe 'help' para ver sugerencias.</span>`
          : `<span class="term-err">bash: ${cmd}: orden no encontrada. Escribe 'help' para ver sugerencias.</span>`;
        break;
    }

    resultDiv.innerHTML = output;
    outputContainer.appendChild(resultDiv);

    this.finalizeCommand();
  },

  finalizeCommand() {
    // Scroll al final
    const screen = document.getElementById('terminalScreen');
    if (screen) {
      screen.scrollTop = screen.scrollHeight;
    }

    // Actualizar estadísticas de comandos ejecutados
    let totalCmds = parseInt(localStorage.getItem('tc-stat-total-cmds') || '0');
    totalCmds += 1;
    localStorage.setItem('tc-stat-total-cmds', totalCmds);

    let sessionCmds = parseInt(document.getElementById('statCmdCount').textContent || '0');
    sessionCmds += 1;
    document.getElementById('statCmdCount').textContent = sessionCmds;

    // Actualizar racha y guardar hoy
    this.updateStreak();
    this.updateStats();
    this.checkAchievements(true);
  },

  updateStreak() {
    const today = new Date().toDateString();
    const lastActive = localStorage.getItem('tc-last-active');
    let streak = parseInt(localStorage.getItem('tc-stat-streak') || '0');

    if (lastActive !== today) {
      if (lastActive) {
        const diffTime = Math.abs(new Date(today) - new Date(lastActive));
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          streak += 1;
        } else if (diffDays > 1) {
          streak = 1;
        }
      } else {
        streak = 1;
      }
      localStorage.setItem('tc-stat-streak', streak);
      localStorage.setItem('tc-last-active', today);
    }
  },

  updateStats() {
    const totalCmds = localStorage.getItem('tc-stat-total-cmds') || '0';
    const streak = localStorage.getItem('tc-stat-streak') || '1';

    const countSpan = document.getElementById('statTotalCmds');
    if (countSpan) countSpan.textContent = totalCmds;

    const streakSpan = document.getElementById('statStreak');
    if (streakSpan) streakSpan.textContent = streak;

    const depthSpan = document.getElementById('statDirDepth');
    if (depthSpan) depthSpan.textContent = this.currentPath.length - 1;
  },

  checkAchievements(shouldToast = true) {
    const totalCmds = parseInt(localStorage.getItem('tc-stat-total-cmds') || '0');
    const badge1 = document.getElementById('badge1');
    const badge2 = document.getElementById('badge2');
    const badge3 = document.getElementById('badge3');

    if (totalCmds >= 1) {
      if (badge1 && badge1.classList.contains('locked')) {
        badge1.classList.remove('locked');
        badge1.querySelector('.badge-status').textContent = '✓';
        if (shouldToast) {
          utils.playBeep('achievement');
          utils.showToast("🎉 Logro desbloqueado: Primer comando!");
        }
      }
    }

    if (totalCmds >= 10) {
      if (badge2 && badge2.classList.contains('locked')) {
        badge2.classList.remove('locked');
        badge2.querySelector('.badge-status').textContent = '✓';
        if (shouldToast) {
          utils.playBeep('achievement');
          utils.showToast("🎉 Logro desbloqueado: 10 comandos!");
          utils.launchConfetti();
        }
      }
    }

    if (totalCmds >= 50) {
      if (badge3 && badge3.classList.contains('locked')) {
        badge3.classList.remove('locked');
        badge3.querySelector('.badge-status').textContent = '✓';
        if (shouldToast) {
          utils.playBeep('achievement');
          utils.showToast("🎉 Logro desbloqueado: Maestro de la Consola (50 comandos)!");
          utils.launchConfetti();
        }
      }
    }
  },

  getHelpOutput(os) {
    const commandsList = commandsData[os].map(c => c.cmd).join(', ');
    return `<div class="term-help">
      <p class="term-title">🎓 TerminalCoach Coach v2.0 - Guía Rápida</p>
      <p>Comandos disponibles en este sistema operativo (${os.toUpperCase()}):</p>
      <p style="color: var(--accent); margin: 6px 0;">${commandsList}</p>
      <p>Comandos comunes: <strong>clear / cls</strong> (limpiar), <strong>exit</strong> (cerrar sesión).</p>
      <p>💡 Tip: Escribe comandos con sus parámetros de prueba. Ej: <code>ping google.com</code></p>
    </div>`;
  },

  // Manejo del VFS
  getCurrentDir() {
    let current = this.vfs;
    for (let i = 1; i < this.currentPath.length; i++) {
      current = current.children[this.currentPath[i]];
    }
    return current;
  },

  vfsList(isWinStyle = false) {
    const dir = this.getCurrentDir();
    const children = dir.children;
    const keys = Object.keys(children);

    if (keys.length === 0) {
      return isWinStyle ? "0 archivos, 0 directorios" : "directorio vacío";
    }

    if (isWinStyle) {
      let output = ` Directorio de C:\\${this.currentPath.slice(1).join('\\')}<br><br>`;
      let dirsCount = 0;
      let filesCount = 0;

      keys.forEach(k => {
        const item = children[k];
        const dateStr = "12/05/2026  10:00 AM";
        if (item.type === 'dir') {
          output += `${dateStr}    &lt;DIR&gt;          ${k}<br>`;
          dirsCount++;
        } else {
          output += `${dateStr}                512 ${k}<br>`;
          filesCount++;
        }
      });
      output += `<br>               ${filesCount} archivos              512 bytes<br>`;
      output += `               ${dirsCount} dirs        20,480,000,000 bytes libres`;
      return output;
    } else {
      let output = `<table style="width: 100%; max-width: 400px; font-family: monospace;">`;
      keys.forEach(k => {
        const item = children[k];
        const color = item.type === 'dir' ? 'var(--accent)' : 'var(--text-primary)';
        const perm = item.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--';
        output += `<tr>
          <td style="color: var(--text-secondary); width: 100px;">${perm}</td>
          <td style="color: ${color}; font-weight: bold;">${k}${item.type === 'dir' ? '/' : ''}</td>
        </tr>`;
      });
      output += `</table>`;
      return output;
    }
  },

  vfsCd(dest) {
    if (!dest || dest === "~") {
      this.currentPath = ["root"];
      this.updatePrompt();
      return "";
    }

    if (dest === "..") {
      if (this.currentPath.length > 1) {
        this.currentPath.pop();
        this.updatePrompt();
      }
      return "";
    }

    const dir = this.getCurrentDir();
    if (dir.children[dest] && dir.children[dest].type === 'dir') {
      this.currentPath.push(dest);
      this.updatePrompt();
      return "";
    } else {
      return main.currentOS === 'windows' 
        ? `<span class="term-err">El sistema no puede encontrar la ruta especificada.</span>`
        : `<span class="term-err">bash: cd: ${dest}: No existe el archivo o el directorio</span>`;
    }
  },

  vfsMkdir(name) {
    if (!name) {
      return main.currentOS === 'windows'
        ? `<span class="term-err">Sintaxis del comando incorrecta.</span>`
        : `<span class="term-err">mkdir: falta un operando</span>`;
    }

    const dir = this.getCurrentDir();
    if (dir.children[name]) {
      return main.currentOS === 'windows'
        ? `<span class="term-err">El subdirectorio o el archivo ya existe.</span>`
        : `<span class="term-err">mkdir: no se puede crear el directorio «${name}»: El archivo ya existe</span>`;
    }

    dir.children[name] = {
      type: 'dir',
      children: {}
    };

    return "";
  },

  vfsDelete(name) {
    if (!name) {
      return main.currentOS === 'windows' ? "Falta el archivo." : "rm: falta un operando";
    }

    const dir = this.getCurrentDir();
    if (!dir.children[name]) {
      return `Archivo no encontrado: ${name}`;
    }

    delete dir.children[name];
    return "";
  },

  vfsCat(name) {
    if (!name) {
      return main.currentOS === 'windows' ? "Sintaxis del comando incorrecta." : "cat: falta un archivo";
    }

    const dir = this.getCurrentDir();
    const item = dir.children[name];

    if (!item) {
      return `No se encuentra el archivo: ${name}`;
    }

    if (item.type === 'dir') {
      return main.currentOS === 'windows' ? "Acceso denegado." : `cat: ${name}: Es un directorio`;
    }

    return `<pre style="white-space: pre-wrap; font-family: inherit;">${item.content}</pre>`;
  },

  // Simulación interactiva de ping
  simulatePing(host, element) {
    let pings = 0;
    const maxPings = 4;
    element.innerHTML = main.currentOS === 'windows'
      ? `Haciendo ping a ${host} [8.8.8.8] con 32 bytes de datos:<br>`
      : `PING ${host} (8.8.8.8) 56(84) bytes of data.<br>`;

    const interval = setInterval(() => {
      utils.playBeep('keypress');
      const time = Math.floor(Math.random() * 20) + 10;
      
      if (main.currentOS === 'windows') {
        element.innerHTML += `Respuesta desde 8.8.8.8: bytes=32 tiempo=${time}ms TTL=54<br>`;
      } else {
        element.innerHTML += `64 bytes from 8.8.8.8: icmp_seq=${pings+1} ttl=54 time=${time}.2 ms<br>`;
      }

      // Desplazarse al fondo al recibir línea
      const screen = document.getElementById('terminalScreen');
      if (screen) screen.scrollTop = screen.scrollHeight;

      pings++;
      if (pings >= maxPings) {
        clearInterval(interval);
        
        if (main.currentOS === 'windows') {
          element.innerHTML += `<br>Estadísticas de ping para 8.8.8.8:<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Paquetes: enviados = 4, recibidos = 4, perdidos = 0 (0% perdidos),<br>
          Tiempos aproximados de ida y vuelta en milisegundos:<br>
          &nbsp;&nbsp;&nbsp;&nbsp;Mínimo = 10ms, Máximo = 29ms, Media = 18ms<br>`;
        } else {
          element.innerHTML += `<br>--- ${host} ping statistics ---<br>
          4 packets transmitted, 4 received, 0% packet loss, time 3004ms<br>
          rtt min/avg/max/mdev = 10.2/18.4/29.1/4.2 ms<br>`;
        }

        if (screen) screen.scrollTop = screen.scrollHeight;
      }
    }, 400);
  },

  // Outputs extendidos realistas
  getIpconfigOutput() {
    return `<pre>Configuración IP de Windows

Adaptador de Ethernet Ethernet0:

   Sufijo DNS específico de la conexión. . : localdomain
   Vínculo: dirección IPv6 local. . . . . . : fe80::504:78ff:fe9c:e2a%4
   Dirección IPv4. . . . . . . . . . . . . . : 192.168.1.15
   Máscara de subred . . . . . . . . . . . . : 255.255.255.0
   Puerta de enlace predeterminada . . . . . : 192.168.1.1</pre>`;
  },

  getIfconfigOutput() {
    return `<pre>eth0: flags=4163&lt;UP,BROADCAST,RUNNING,MULTICAST&gt;  mtu 1500
        inet 192.168.1.15  netmask 255.255.255.0  broadcast 192.168.1.255
        inet6 fe80::504:78ff:fe9c:e2a  prefixlen 64  scopeid 0x20&lt;link&gt;
        ether 00:0c:29:9c:e2:0a  txqueuelen 1000  (Ethernet)
        RX packets 25102  bytes 18512409 (18.5 MB)
        TX packets 14209  bytes 2401824 (2.4 MB)</pre>`;
  },

  getTasklistOutput() {
    return `<pre>Nombre de imagen               PID Nombre de sesió Núm. de ses   Uso de mem
========================= ======== ================ =========== ============
System Idle Process              0 Services                   0         8 KB
System                           4 Services                   0       156 KB
smss.exe                       340 Services                   0       424 KB
csrss.exe                      512 Services                   0     3,412 KB
wininit.exe                    608 Services                   0     4,112 KB
services.exe                   744 Services                   0    12,410 KB
lsass.exe                      760 Services                   0    15,102 KB
explorer.exe                  1420 Console                    1    84,124 KB
chrome.exe                    3504 Console                    1   214,108 KB
notepad.exe                   4120 Console                    1    12,012 KB</pre>`;
  },

  getPsOutput() {
    return `<pre>  PID TTY          TIME CMD
 1042 pts/0    00:00:00 bash
 2415 pts/0    00:00:02 htop
 3510 pts/0    00:00:00 nginx
 4124 pts/0    00:00:00 ps</pre>`;
  },

  getSysteminfoOutput() {
    return `<pre>Nombre de host:                           DESKTOP-COACH
Nombre del sistema operativo:             Microsoft Windows 10 Pro
Versión del sistema operativo:            10.0.19045 N/A Compilación 19045
Fabricante del sistema operativo:         Microsoft Corporation
Configuración del sistema operativo:      Estación de trabajo independiente
Tipo de compilación del sistema:          Multiprocessor Free
Procesador(es):                           1 procesador(es) instalado(s).
                                          [01]: Intel64 Family 6 Model 158 Stepping 9 GenuineIntel ~3600 Mhz
Memoria física total:                     16,312 MB
Memoria física disponible:                8,102 MB</pre>`;
  },

  getTopOutput() {
    return `<pre>top - 12:45:10 up 2:45,  1 user,  load average: 0.12, 0.08, 0.05
Tasks:  84 total,   1 running,  83 sleeping,   0 stopped,   0 zombie
%Cpu(s):  2.3 us,  1.1 sy,  0.0 ni, 96.6 id,  0.0 wa,  0.0 hi,  0.0 si
MiB Mem :   7954.2 total,   2401.5 free,   3210.8 used,   2341.9 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   4120.4 avail Mem

  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
 2415 usuario   20   0   24.1m   4.2m   2.1m S   1.8   0.1   0:02.15 htop
 1024 root      20   0  150.2m  15.1m   8.2m S   0.5   0.2   0:14.02 nginx
 3051 mysql     20   0 1250.2m 140.2m  45.1m S   0.2   1.8   1:05.12 mysqld
    1 root      20   0  168.1m  11.2m   6.2m S   0.0   0.1   0:01.88 systemd</pre>`;
  },

  // Generar etiquetas de comandos rápidos en el panel lateral de ayuda
  renderTryCommands() {
    const tray = document.getElementById('tryCommandsTray');
    if (!tray) return;

    tray.innerHTML = "";
    
    // Tomar 6 comandos del SO actual para probar de forma aleatoria
    const os = main.currentOS;
    const commands = commandsData[os].slice(0, 6);

    commands.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'try-badge font-code-md';
      btn.textContent = c.cmd;
      btn.addEventListener('click', () => {
        const input = document.getElementById('terminalInput');
        if (input) {
          input.value = c.ex;
          input.focus();
          utils.playBeep('keypress');
        }
      });
      tray.appendChild(btn);
    });
  },

  escapeHTML(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
};
