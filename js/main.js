// Módulo principal (Inicialización, Navegación y Controladores globales)
const main = {
  currentOS: 'windows', // 'windows' o 'linux'
  currentTab: 'commands', // 'commands', 'terminal' o 'quiz'

  init() {
    // 1. Inicializar Ajustes (Tema, Sonido, Animación) desde settings.js
    settings.init();

    // 2. Verificar si ya se eligió un SO previamente
    const savedOS = localStorage.getItem('tc-os');
    
    if (savedOS && (savedOS === 'windows' || savedOS === 'linux')) {
      // Ocultar splash y mostrar app de inmediato
      const splash = document.getElementById('splashScreen');
      const app = document.getElementById('appContainer');
      if (splash) splash.classList.add('hidden');
      if (app) app.classList.add('active');
      
      this.applyOS(savedOS);
    } else {
      // Mostrar splash (onboarding)
      const splash = document.getElementById('splashScreen');
      if (splash) splash.classList.add('active');
    }

    // 3. Registrar eventos de la pantalla de bienvenida (Splash Card Clicks)
    const winCard = document.getElementById('winSplashCard');
    const linCard = document.getElementById('linSplashCard');

    if (winCard) {
      winCard.addEventListener('click', () => {
        this.selectOS('windows');
      });
    }

    if (linCard) {
      linCard.addEventListener('click', () => {
        this.selectOS('linux');
      });
    }

    // 4. Registrar navegadores de pestañas (Tab buttons)
    const tabButtons = document.querySelectorAll('.nav-tab-btn');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetTab = btn.getAttribute('data-tab');
        this.switchTab(targetTab);
      });
    });

    // 5. Registrar eventos de cabecera (Header toggles/buttons)
    const osBadgeBtn = document.getElementById('osBadgeBtn');
    if (osBadgeBtn) {
      osBadgeBtn.addEventListener('click', () => {
        // Alternar de forma sencilla
        const nextOS = this.currentOS === 'windows' ? 'linux' : 'windows';
        this.selectOS(nextOS);
      });
    }

    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
        settings.theme = nextTheme;
        localStorage.setItem('tc-theme', nextTheme);
        settings.applyTheme();
        utils.playBeep('keypress');
        utils.showToast(nextTheme === 'dark' ? "🌙 Modo oscuro activado" : "☀️ Modo claro activado");
      });
    }

    const openSettingsBtn = document.getElementById('openSettingsBtn');
    if (openSettingsBtn) {
      openSettingsBtn.addEventListener('click', () => {
        settings.openModal();
      });
    }

    // 6. Registrar listeners del Modal de Ajustes
    const saveSettingsBtn = document.getElementById('saveSettings');
    if (saveSettingsBtn) {
      saveSettingsBtn.addEventListener('click', () => {
        settings.saveSettings();
      });
    }

    const closeSettingsBtn = document.getElementById('closeSettings');
    const modalCloseSpan = document.getElementById('modalCloseSpan');
    
    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', () => settings.closeModal());
    if (modalCloseSpan) modalCloseSpan.addEventListener('click', () => settings.closeModal());

    const resetProgressBtn = document.getElementById('resetProgress');
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener('click', () => {
        settings.resetProgress();
      });
    }

    // 7. Acciones rápidas de la Terminal (Simulación de barra inferior)
    const randomCmdBtn = document.getElementById('randomCmdBtn');
    if (randomCmdBtn) {
      randomCmdBtn.addEventListener('click', () => {
        const osCmds = commandsData[this.currentOS];
        const random = osCmds[Math.floor(Math.random() * osCmds.length)];
        const input = document.getElementById('terminalInput');
        if (input) {
          input.value = random.ex;
          input.focus();
          utils.playBeep('keypress');
        }
      });
    }

    const clearTermBtn = document.getElementById('clearTermBtn');
    if (clearTermBtn) {
      clearTermBtn.addEventListener('click', () => {
        const output = document.getElementById('terminalOutput');
        if (output) output.innerHTML = "";
        utils.playBeep('keypress');
      });
    }

    const copyLastCmdBtn = document.getElementById('copyLastCmdBtn');
    if (copyLastCmdBtn) {
      copyLastCmdBtn.addEventListener('click', () => {
        if (terminal.history.length > 0) {
          const last = terminal.history[terminal.history.length - 1];
          navigator.clipboard.writeText(last);
          utils.playBeep('keypress');
          utils.showToast("📋 Último comando copiado!");
        } else {
          utils.showToast("❌ No hay comandos en el historial");
        }
      });
    }

    // 8. Botones del selector del quiz
    const btnQuizFlash = document.getElementById('btnQuizFlash');
    const btnQuizTest = document.getElementById('btnQuizTest');

    if (btnQuizFlash) {
      btnQuizFlash.addEventListener('click', () => {
        quiz.switchMode('flash');
      });
    }
    if (btnQuizTest) {
      btnQuizTest.addEventListener('click', () => {
        quiz.switchMode('test');
      });
    }

    // 9. Mobile Hamburguer Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinksContainer');

    if (mobileMenuBtn && navLinksContainer) {
      mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
      });
    }
  },

  selectOS(os) {
    utils.playBeep('success');
    
    // Guardar selección
    this.currentOS = os;
    localStorage.setItem('tc-os', os);

    // Animación de salida del splash si está visible
    const splash = document.getElementById('splashScreen');
    const app = document.getElementById('appContainer');

    if (splash && splash.classList.contains('active')) {
      splash.classList.remove('active');
      
      // Mostrar loader sutil al cambiar de SO
      const loader = document.getElementById('appLoader');
      if (loader) {
        loader.classList.add('active');
      }

      setTimeout(() => {
        if (loader) loader.classList.remove('active');
        if (app) app.classList.add('active');
        this.applyOS(os);
      }, 1000);
    } else {
      // Cambio rápido de SO desde el navbar
      const loader = document.getElementById('appLoader');
      if (loader) {
        loader.classList.add('active');
        app.classList.remove('active');
      }

      setTimeout(() => {
        if (loader) loader.classList.remove('active');
        if (app) app.classList.add('active');
        this.applyOS(os);
      }, 800);
    }
  },

  applyOS(os) {
    this.currentOS = os;
    document.body.className = document.body.className.replace(/os-\w+/g, '');
    document.body.classList.add(`os-${os}`);

    // Actualizar badges
    const badgeText = document.getElementById('osBadgeText');
    const badgeIcon = document.getElementById('osBadgeIcon');

    if (os === 'windows') {
      if (badgeText) badgeText.textContent = "Windows Terminal";
      if (badgeIcon) badgeIcon.textContent = "desktop_windows";
    } else {
      if (badgeText) badgeText.textContent = "Linux Bash";
      if (badgeIcon) badgeIcon.textContent = "terminal";
    }

    // Re-iniciar todos los módulos asociados
    commandsRenderer.init();
    terminal.init();
    quiz.init();

    // Actualizar nombre de terminal en la barra de título
    const titleText = document.getElementById('terminalTitleText');
    if (titleText) {
      titleText.textContent = os === 'windows' ? "PowerShell" : "bash — 80x24";
    }

    // Actualizar vista previa
    utils.showToast(os === 'windows' ? "🪟 Windows Terminal Activada" : "🐧 Linux Bash Activada");
  },

  switchTab(tab) {
    if (this.currentTab === tab) return;

    // Remover clases activas de los enlaces anteriores
    const prevLink = document.querySelector(`.nav-tab-btn[data-tab="${this.currentTab}"]`);
    if (prevLink) prevLink.classList.remove('active');

    // Añadir clase activa al enlace nuevo
    const nextLink = document.querySelector(`.nav-tab-btn[data-tab="${tab}"]`);
    if (nextLink) nextLink.classList.add('active');

    // Ocultar sección anterior con animación slide + fade
    const prevSec = document.getElementById(`section-${this.currentTab}`);
    const nextSec = document.getElementById(`section-${tab}`);

    if (prevSec) {
      prevSec.classList.remove('active');
    }

    setTimeout(() => {
      if (prevSec) prevSec.style.display = "none";
      if (nextSec) {
        nextSec.style.display = "block";
        // Pequeño timeout para activar transición CSS
        setTimeout(() => {
          nextSec.classList.add('active');
        }, 50);
      }

      this.currentTab = tab;

      // Acciones secundarias en base a la pestaña cargada
      if (tab === 'terminal') {
        const input = document.getElementById('terminalInput');
        if (input) input.focus();
      }
    }, 200);

    // Cerrar menú móvil si está desplegado
    const navLinksContainer = document.getElementById('navLinksContainer');
    if (navLinksContainer) {
      navLinksContainer.classList.remove('active');
    }
  }
};

// Arrancar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', () => {
  main.init();
});
