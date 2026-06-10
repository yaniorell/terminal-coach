// Módulo para renderizar la biblioteca de comandos en acordeones
const commandsRenderer = {
  activeCategories: new Set(), // Guardar cuáles acordeones están abiertos

  init() {
    this.render();

    // Registrar buscador
    const searchInput = document.getElementById('commandSearch');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.render(e.target.value.trim());
      });
    }
  },

  render(filterText = "") {
    const container = document.getElementById('commandsAccordionContainer');
    if (!container) return;

    container.innerHTML = "";

    // Obtener los comandos del sistema operativo seleccionado (main.currentOS)
    const os = main.currentOS || 'windows';
    const commands = commandsData[os] || [];

    // Agrupar por categoría
    const categoriesMap = {};
    commands.forEach(cmd => {
      if (!categoriesMap[cmd.cat]) {
        categoriesMap[cmd.cat] = [];
      }
      categoriesMap[cmd.cat].push(cmd);
    });

    const categories = Object.keys(categoriesMap);

    if (categories.length === 0) {
      container.innerHTML = `<p class="no-commands">No hay comandos disponibles.</p>`;
      return;
    }

    // Filtrar comandos en base al texto de búsqueda
    let matchCountTotal = 0;

    categories.forEach((catName, idx) => {
      const allCategoryCmds = categoriesMap[catName];
      
      // Filtrar comandos en esta categoría
      const filteredCmds = allCategoryCmds.filter(cmd => {
        if (!filterText) return true;
        const query = filterText.toLowerCase();
        return cmd.cmd.toLowerCase().includes(query) || 
               cmd.desc.toLowerCase().includes(query) || 
               cmd.syntax.toLowerCase().includes(query);
      });

      if (filteredCmds.length === 0) return; // Ocultar categoría si no hay coincidencias
      matchCountTotal += filteredCmds.length;

      // Crear contenedor de categoría
      const catDiv = document.createElement('div');
      catDiv.className = 'accordion-category';
      catDiv.style.borderLeft = `4px solid ${this.getCategoryBorderColor(catName)}`;

      // Si hay filtro activo, por defecto mostramos abierto
      const isExpanded = filterText ? true : this.activeCategories.has(catName);

      // Cabecera del acordeón
      const header = document.createElement('div');
      header.className = `accordion-header ${isExpanded ? 'open' : ''}`;
      header.innerHTML = `
        <div class="accordion-title">
          <span class="category-name">${catName}</span>
          <span class="category-count font-code-md">[${filteredCmds.length}]</span>
        </div>
        <span class="material-symbols-outlined accordion-icon">${isExpanded ? 'expand_less' : 'expand_more'}</span>
      `;

      // Cuerpo del acordeón (tarjetas de comandos)
      const body = document.createElement('div');
      body.className = `accordion-body ${isExpanded ? 'open' : ''}`;
      
      // Añadir tarjetas de comandos
      filteredCmds.forEach(cmd => {
        const card = document.createElement('div');
        card.className = 'command-card glass';
        
        let diffBadgeClass = 'diff-easy';
        if (cmd.diff === 'Medio') diffBadgeClass = 'diff-medium';
        if (cmd.diff === 'Avanzado') diffBadgeClass = 'diff-hard';

        card.innerHTML = `
          <div class="card-header">
            <h4 class="command-name font-code-md">📌 ${cmd.cmd}</h4>
            <div class="card-badges">
              <span class="diff-badge ${diffBadgeClass}">${this.getDifficultyIcon(cmd.diff)} ${cmd.diff}</span>
              <button class="copy-btn font-code-md" data-copy="${cmd.ex}">
                <span class="material-symbols-outlined font-icon-sm">content_copy</span> Copiar
              </button>
            </div>
          </div>
          <div class="card-content">
            <p class="syntax-label font-code-md">Sintaxis: <code>${cmd.syntax}</code></p>
            <p class="desc-text">${cmd.desc}</p>
            <p class="example-label font-code-md">Ejemplo: <code>${cmd.ex}</code></p>
          </div>
        `;

        // Asignar evento de copiar
        const copyBtn = card.querySelector('.copy-btn');
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.copyCommand(cmd.ex);
        });

        body.appendChild(card);
      });

      // Evento expandir/colapsar
      header.addEventListener('click', () => {
        utils.playBeep('keypress');
        const isOpen = body.classList.toggle('open');
        header.classList.toggle('open', isOpen);
        
        const icon = header.querySelector('.accordion-icon');
        icon.textContent = isOpen ? 'expand_less' : 'expand_more';

        if (isOpen) {
          this.activeCategories.add(catName);
        } else {
          this.activeCategories.delete(catName);
        }
      });

      catDiv.appendChild(header);
      catDiv.appendChild(body);
      container.appendChild(catDiv);
    });

    if (matchCountTotal === 0 && filterText) {
      container.innerHTML = `<p class="no-commands">No se encontraron comandos para "${filterText}".</p>`;
    }
  },

  getCategoryBorderColor(cat) {
    if (cat.includes('Archivos')) return '#10B981'; // Verde
    if (cat.includes('Discos')) return '#F59E0B'; // Amarillo
    if (cat.includes('Red')) return '#3B82F6'; // Azul
    if (cat.includes('Procesos')) return '#EF4444'; // Naranja (Rojo)
    if (cat.includes('Permisos')) return '#DC2626'; // Rojo oscuro
    return '#8B5CF6'; // Morado
  },

  getDifficultyIcon(diff) {
    if (diff === 'Fácil') return '🟢';
    if (diff === 'Medio') return '🟡';
    return '🔴';
  },

  copyCommand(text) {
    navigator.clipboard.writeText(text).then(() => {
      utils.playBeep('keypress');
      utils.showToast("✅ Comando copiado!");
    }).catch(err => {
      console.error('Error al copiar comando: ', err);
    });
  }
};
