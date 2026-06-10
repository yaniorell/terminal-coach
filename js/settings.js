// Módulo de Configuración y Ajustes (Persistencia y Modal)
const settings = {
  theme: 'dark',
  animations: true,
  sounds: false,

  init() {
    // Cargar desde localStorage o valores por defecto
    this.theme = localStorage.getItem('tc-theme') || 'dark';
    this.animations = localStorage.getItem('tc-animations') !== 'false';
    this.sounds = localStorage.getItem('tc-sounds') === 'true';

    // Inicializar inputs del DOM si existen
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = this.theme;

    const animToggle = document.getElementById('animationsToggle');
    if (animToggle) animToggle.checked = this.animations;

    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) soundToggle.checked = this.sounds;

    // Aplicar configuración inicial de tema y animaciones
    this.applyTheme();
    this.applyAnimations();

    // Listener para cambio de tema del sistema (Auto)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (this.theme === 'auto') {
        this.applyTheme();
      }
    });
  },

  openModal() {
    const modal = document.getElementById('settingsModal');
    if (!modal) return;

    modal.classList.add('active');
    
    // Re-sincronizar valores actuales con los inputs del modal
    document.getElementById('themeSelect').value = this.theme;
    document.getElementById('animationsToggle').checked = this.animations;
    document.getElementById('soundToggle').checked = this.sounds;
  },

  closeModal() {
    const modal = document.getElementById('settingsModal');
    if (!modal) return;
    modal.classList.remove('active');
  },

  saveSettings() {
    const selectedTheme = document.getElementById('themeSelect').value;
    const animationsEnabled = document.getElementById('animationsToggle').checked;
    const soundsEnabled = document.getElementById('soundToggle').checked;

    this.theme = selectedTheme;
    this.animations = animationsEnabled;
    this.sounds = soundsEnabled;

    localStorage.setItem('tc-theme', selectedTheme);
    localStorage.setItem('tc-animations', animationsEnabled);
    localStorage.setItem('tc-sounds', soundsEnabled);

    this.applyTheme();
    this.applyAnimations();

    utils.playBeep('success');
    utils.showToast(selectedTheme === 'dark' ? "🌙 Modo oscuro activado" : (selectedTheme === 'light' ? "☀️ Modo claro activado" : "⚙️ Ajuste de tema automático aplicado"));
    this.closeModal();
  },

  applyTheme() {
    const body = document.body;
    let actualTheme = this.theme;

    if (this.theme === 'auto') {
      const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      actualTheme = systemIsDark ? 'dark' : 'light';
    }

    if (actualTheme === 'dark') {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
    }
  },

  applyAnimations() {
    const body = document.body;
    if (this.animations) {
      body.classList.remove('reduce-animations');
    } else {
      body.classList.add('reduce-animations');
    }
  },

  resetProgress() {
    if (confirm("⚠️ ¿Estás seguro de que quieres reiniciar todo tu progreso? Se borrarán tus estadísticas, racha, logros y volverás a la pantalla de bienvenida.")) {
      localStorage.clear();
      utils.playBeep('error');
      utils.showToast("🔄 Progreso reseteado!");
      
      // Esperar a que se limpie y recargar
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  }
};
