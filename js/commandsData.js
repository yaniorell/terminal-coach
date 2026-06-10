// Base de datos de comandos para Windows (CMD/PowerShell) y Linux (Bash)
const commandsData = {
  windows: [
    // 📁 Archivos y Carpetas
    {
      cmd: "dir",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "dir [ruta] [/p] [/w]",
      desc: "Muestra una lista de archivos y subdirectorios en el directorio actual.",
      ex: "dir C:\\Users"
    },
    {
      cmd: "cd",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "cd [ruta]",
      desc: "Cambia el directorio actual de trabajo.",
      ex: "cd C:\\Windows"
    },
    {
      cmd: "mkdir",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "mkdir [nombre_directorio]",
      desc: "Crea un nuevo directorio o carpeta.",
      ex: "mkdir Proyectos"
    },
    {
      cmd: "rmdir",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "rmdir [nombre_directorio] [/s] [/q]",
      desc: "Elimina un directorio. /s elimina directorios y archivos dentro.",
      ex: "rmdir Proyectos /s /q"
    },
    {
      cmd: "del",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "del [archivo]",
      desc: "Elimina uno o más archivos.",
      ex: "del notas.txt"
    },
    {
      cmd: "copy",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "copy [origen] [destino]",
      desc: "Copia uno o más archivos en otra ubicación.",
      ex: "copy nota.txt C:\\Backup\\"
    },
    {
      cmd: "move",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "move [origen] [destino]",
      desc: "Mueve archivos o cambia el nombre de directorios.",
      ex: "move reporte.docx D:\\Documentos\\"
    },
    {
      cmd: "ren",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "ren [nombre_actual] [nuevo_nombre]",
      desc: "Cambia el nombre de uno o más archivos o carpetas.",
      ex: "ren viejo.txt nuevo.txt"
    },
    {
      cmd: "type",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "type [archivo]",
      desc: "Muestra el contenido de un archivo de texto.",
      ex: "type config.json"
    },
    {
      cmd: "find",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "find \"cadena\" [archivo]",
      desc: "Busca una cadena de texto en uno o más archivos.",
      ex: "find \"ERROR\" log.txt"
    },
    {
      cmd: "echo",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "echo [mensaje] o echo [texto] > [archivo]",
      desc: "Muestra mensajes en pantalla o escribe texto en un archivo.",
      ex: "echo Hola Mundo > saludo.txt"
    },

    // 💾 Manejo de Discos
    {
      cmd: "chkdsk",
      cat: "💾 Manejo de Discos",
      diff: "Avanzado",
      syntax: "chkdsk [unidad:] [/f] [/r]",
      desc: "Comprueba el estado de un disco y repara los errores encontrados.",
      ex: "chkdsk C: /f"
    },
    {
      cmd: "diskpart",
      cat: "💾 Manejo de Discos",
      diff: "Avanzado",
      syntax: "diskpart",
      desc: "Inicia la utilidad de línea de comandos para la administración de discos.",
      ex: "diskpart"
    },
    {
      cmd: "format",
      cat: "💾 Manejo de Discos",
      diff: "Avanzado",
      syntax: "format [unidad:] [/fs:sistema_archivos]",
      desc: "Formatea un disco para usarlo con Windows.",
      ex: "format E: /fs:NTFS"
    },

    // 🌐 Red
    {
      cmd: "ipconfig",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "ipconfig [/all] [/release] [/renew]",
      desc: "Muestra los detalles de configuración de red TCP/IP de tus adaptadores.",
      ex: "ipconfig /all"
    },
    {
      cmd: "ping",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "ping [host]",
      desc: "Envía paquetes ICMP a una dirección de red para verificar la conectividad.",
      ex: "ping google.com"
    },
    {
      cmd: "netstat",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "netstat [-a] [-b] [-n]",
      desc: "Muestra estadísticas de red y conexiones TCP/IP activas.",
      ex: "netstat -an"
    },
    {
      cmd: "tracert",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "tracert [host]",
      desc: "Traza la ruta que siguen los paquetes de red hasta un host de destino.",
      ex: "tracert 8.8.8.8"
    },
    {
      cmd: "nslookup",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "nslookup [dominio]",
      desc: "Consulta servidores de nombres DNS para obtener registros de IP.",
      ex: "nslookup github.com"
    },
    {
      cmd: "curl",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "curl [url] -o [salida]",
      desc: "Herramienta para transferir datos desde o hacia un servidor web.",
      ex: "curl https://api.github.com"
    },

    // ⚙️ Procesos
    {
      cmd: "tasklist",
      cat: "⚙️ Procesos",
      diff: "Fácil",
      syntax: "tasklist",
      desc: "Muestra una lista de todos los procesos que se están ejecutando actualmente.",
      ex: "tasklist"
    },
    {
      cmd: "taskkill",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "taskkill /pid [ID] o /im [nombre_imagen]",
      desc: "Termina uno o más procesos activos mediante su ID o su nombre de archivo.",
      ex: "taskkill /im notepad.exe /f"
    },
    {
      cmd: "start",
      cat: "⚙️ Procesos",
      diff: "Fácil",
      syntax: "start [programa] o [ruta]",
      desc: "Inicia una ventana separada para ejecutar un programa o comando específico.",
      ex: "start chrome.exe"
    },
    {
      cmd: "systeminfo",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "systeminfo",
      desc: "Muestra información detallada sobre la configuración del SO y hardware.",
      ex: "systeminfo"
    },

    // 🔒 Permisos
    {
      cmd: "attrib",
      cat: "🔒 Permisos",
      diff: "Medio",
      syntax: "attrib [+r|-r] [+h|-h] [archivo]",
      desc: "Muestra o cambia los atributos de los archivos (lectura, oculto, etc.).",
      ex: "attrib +h secreto.txt"
    },
    {
      cmd: "icacls",
      cat: "🔒 Permisos",
      diff: "Avanzado",
      syntax: "icacls [ruta] [/grant usuario:permisos]",
      desc: "Muestra o modifica las listas de control de acceso (ACL) de archivos.",
      ex: "icacls nota.txt /grant Administrador:F"
    },
    {
      cmd: "runas",
      cat: "🔒 Permisos",
      diff: "Medio",
      syntax: "runas /user:[usuario] [programa]",
      desc: "Permite a un usuario ejecutar herramientas con permisos de otra cuenta.",
      ex: "runas /user:Administrator cmd.exe"
    },
    {
      cmd: "takeown",
      cat: "🔒 Permisos",
      diff: "Avanzado",
      syntax: "takeown /f [archivo]",
      desc: "Permite a un administrador tomar posesión de un archivo o carpeta.",
      ex: "takeown /f C:\\Protegido\\"
    },

    // 🧰 Utilidades
    {
      cmd: "cls",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "cls",
      desc: "Limpia la pantalla de la terminal.",
      ex: "cls"
    },
    {
      cmd: "help",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "help [comando]",
      desc: "Muestra ayuda detallada para un comando específico de Windows.",
      ex: "help dir"
    },
    {
      cmd: "date",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "date [/t]",
      desc: "Muestra o establece la fecha del sistema.",
      ex: "date /t"
    },
    {
      cmd: "time",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "time [/t]",
      desc: "Muestra o establece la hora del sistema.",
      ex: "time /t"
    },
    {
      cmd: "whoami",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "whoami",
      desc: "Muestra la información del usuario y del grupo actual.",
      ex: "whoami"
    },
    {
      cmd: "ver",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "ver",
      desc: "Muestra la versión de Windows instalada.",
      ex: "ver"
    }
  ],
  linux: [
    // 📁 Archivos y Carpetas
    {
      cmd: "ls",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "ls [-l] [-a] [ruta]",
      desc: "Lista los archivos y directorios del directorio de trabajo actual.",
      ex: "ls -la /var/log"
    },
    {
      cmd: "cd",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "cd [ruta]",
      desc: "Cambia el directorio actual de trabajo.",
      ex: "cd /usr/local/bin"
    },
    {
      cmd: "mkdir",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "mkdir [-p] [nombre_directorio]",
      desc: "Crea uno o varios directorios nuevos.",
      ex: "mkdir -p proyectos/node"
    },
    {
      cmd: "rmdir",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "rmdir [directorio]",
      desc: "Elimina directorios que se encuentren vacíos.",
      ex: "rmdir viejo_directorio"
    },
    {
      cmd: "rm",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "rm [-r] [-f] [archivo]",
      desc: "Elimina archivos o directorios de forma permanente (-r recursivo).",
      ex: "rm -rf temporal/"
    },
    {
      cmd: "cp",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "cp [-r] [origen] [destino]",
      desc: "Copia archivos o directorios de un lugar a otro.",
      ex: "cp script.js /home/backup/"
    },
    {
      cmd: "mv",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "mv [origen] [destino]",
      desc: "Mueve archivos o carpetas, o cambia sus nombres si están en la misma ruta.",
      ex: "mv antiguo.txt nuevo.txt"
    },
    {
      cmd: "cat",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "cat [archivo]",
      desc: "Muestra el contenido de un archivo de texto directamente en la terminal.",
      ex: "cat /etc/hosts"
    },
    {
      cmd: "find",
      cat: "📁 Archivos y Carpetas",
      diff: "Medio",
      syntax: "find [ruta] -name [patrón]",
      desc: "Busca archivos en el árbol de directorios según su nombre u otros criterios.",
      ex: "find . -name \"*.log\""
    },
    {
      cmd: "echo",
      cat: "📁 Archivos y Carpetas",
      diff: "Fácil",
      syntax: "echo [mensaje] o echo [texto] > [archivo]",
      desc: "Imprime una línea de texto en la terminal o la redirige a un archivo.",
      ex: "echo \"servidor activo\" > status.txt"
    },

    // 💾 Manejo de Discos
    {
      cmd: "fsck",
      cat: "💾 Manejo de Discos",
      diff: "Avanzado",
      syntax: "fsck [particion]",
      desc: "Chequea y repara sistemas de archivos dañados de Linux.",
      ex: "sudo fsck /dev/sda1"
    },
    {
      cmd: "fdisk",
      cat: "💾 Manejo de Discos",
      diff: "Avanzado",
      syntax: "fdisk -l o fdisk [disco]",
      desc: "Muestra o manipula la tabla de particiones del disco duro.",
      ex: "sudo fdisk -l"
    },
    {
      cmd: "mount",
      cat: "💾 Manejo de Discos",
      diff: "Medio",
      syntax: "mount [dispositivo] [punto_montaje]",
      desc: "Monta un dispositivo de almacenamiento en un directorio específico.",
      ex: "sudo mount /dev/sdb1 /mnt/usb"
    },
    {
      cmd: "df",
      cat: "💾 Manejo de Discos",
      diff: "Fácil",
      syntax: "df -h",
      desc: "Muestra el espacio libre y ocupado de las particiones montadas.",
      ex: "df -h"
    },
    {
      cmd: "du",
      cat: "💾 Manejo de Discos",
      diff: "Medio",
      syntax: "du -sh [directorio]",
      desc: "Calcula y muestra el tamaño en disco de archivos o directorios.",
      ex: "du -sh /var/www"
    },
    {
      cmd: "lsblk",
      cat: "💾 Manejo de Discos",
      diff: "Fácil",
      syntax: "lsblk",
      desc: "Lista información sobre todos los dispositivos de bloque disponibles.",
      ex: "lsblk"
    },

    // 🌐 Red
    {
      cmd: "ifconfig",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "ifconfig [interfaz]",
      desc: "Muestra y configura las interfaces de red del sistema (obsoleto por 'ip a').",
      ex: "ifconfig eth0"
    },
    {
      cmd: "ping",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "ping -c [num] [host]",
      desc: "Envía paquetes ICMP ECHO_REQUEST a hosts de red para medir latencia.",
      ex: "ping -c 4 google.com"
    },
    {
      cmd: "netstat",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "netstat -tulpn",
      desc: "Muestra conexiones de red, tablas de enrutamiento y estadísticas de interfaces.",
      ex: "sudo netstat -tulpn"
    },
    {
      cmd: "traceroute",
      cat: "🌐 Red",
      diff: "Medio",
      syntax: "traceroute [host]",
      desc: "Muestra el camino y saltos que toman los paquetes en la red hacia un host.",
      ex: "traceroute 8.8.8.8"
    },
    {
      cmd: "nslookup",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "nslookup [dominio]",
      desc: "Realiza consultas a servidores de nombres DNS interactivos.",
      ex: "nslookup debian.org"
    },
    {
      cmd: "wget",
      cat: "🌐 Red",
      diff: "Fácil",
      syntax: "wget [url]",
      desc: "Descarga de archivos de forma no interactiva desde la Web.",
      ex: "wget https://example.com/file.zip"
    },

    // ⚙️ Procesos
    {
      cmd: "ps",
      cat: "⚙️ Procesos",
      diff: "Fácil",
      syntax: "ps aux",
      desc: "Muestra un informe del estado de los procesos actuales.",
      ex: "ps aux | grep nginx"
    },
    {
      cmd: "kill",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "kill -9 [PID] o killall [proceso]",
      desc: "Termina procesos en base a su ID o su nombre enviando señales.",
      ex: "kill -9 1234"
    },
    {
      cmd: "&",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "[comando] &",
      desc: "Ejecuta un comando en segundo plano (background).",
      ex: "sleep 100 &"
    },
    {
      cmd: "top",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "top",
      desc: "Muestra dinámicamente en tiempo real las tareas activas del sistema.",
      ex: "top"
    },
    {
      cmd: "htop",
      cat: "⚙️ Procesos",
      diff: "Fácil",
      syntax: "htop",
      desc: "Visualizador interactivo de procesos para la consola Linux.",
      ex: "htop"
    },
    {
      cmd: "jobs",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "jobs",
      desc: "Lista las tareas detenidas o ejecutándose en segundo plano.",
      ex: "jobs"
    },
    {
      cmd: "fg",
      cat: "⚙️ Procesos",
      diff: "Medio",
      syntax: "fg %[num_job]",
      desc: "Trae un trabajo en segundo plano a primer plano (foreground).",
      ex: "fg %1"
    },

    // 🔒 Permisos
    {
      cmd: "chmod",
      cat: "🔒 Permisos",
      diff: "Medio",
      syntax: "chmod [octal/simbolico] [archivo]",
      desc: "Cambia los permisos de lectura, escritura y ejecución de un archivo.",
      ex: "chmod 755 script.sh"
    },
    {
      cmd: "chown",
      cat: "🔒 Permisos",
      diff: "Medio",
      syntax: "chown [usuario]:[grupo] [archivo]",
      desc: "Cambia el propietario y/o el grupo de un archivo o directorio.",
      ex: "sudo chown root:root index.html"
    },
    {
      cmd: "sudo",
      cat: "🔒 Permisos",
      diff: "Fácil",
      syntax: "sudo [comando]",
      desc: "Ejecuta comandos con los privilegios de seguridad de superusuario (root).",
      ex: "sudo apt update"
    },
    {
      cmd: "umask",
      cat: "🔒 Permisos",
      diff: "Avanzado",
      syntax: "umask [mascara]",
      desc: "Establece los permisos por defecto al crear nuevos archivos.",
      ex: "umask 022"
    },

    // 🧰 Utilidades
    {
      cmd: "clear",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "clear",
      desc: "Limpia toda la pantalla del terminal de comandos.",
      ex: "clear"
    },
    {
      cmd: "man",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "man [comando]",
      desc: "Muestra el manual de ayuda e instrucciones de cualquier comando.",
      ex: "man ls"
    },
    {
      cmd: "uname",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "uname -a",
      desc: "Imprime información detallada sobre el kernel del sistema operativo.",
      ex: "uname -a"
    },
    {
      cmd: "whoami",
      cat: "🧰 Utilidades",
      diff: "Fácil",
      syntax: "whoami",
      desc: "Muestra el nombre de usuario de la sesión actual.",
      ex: "whoami"
    }
  ]
};
