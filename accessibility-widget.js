/*
 Accessibility Widget (vanilla JS)
 Implements WCAG 2.1 AAA features requested in user's spec.
 - Floating button with aria attributes and tooltip
 - Panel role=dialog with focus trap and aria-modal
 - Font-size control (80% - 150%) applied to document.documentElement
 - Line-height and paragraph spacing controls
 - Contrast modes: Normal, Alto contraste, Invertido, Escala de grises, Bajo brillo
 - OpenDyslexic font loading (CDN attempt) and letter spacing options
 - Reset all, localStorage persistence, aria-live announcements

 WCAG mapping comments are included inline where behaviors satisfy criteria.
*/
(function(){
  'use strict';

  // Configuration and defaults
  const STORAGE_KEY = 'accessibility_widget_v1';
  const defaults = {
    fontSize:100,
    lineHeight:1.5,
    paragraphSpacing:'1em',
    contrast:'normal',
    dyslexia:false,
    letterSpacing:'normal',
    align:'left'
  };

  // Utility: announce to aria-live region
  function announce(message){
    const live = document.getElementById('aw-live');
    if(live){
      live.textContent = '';
      // small timeout ensures screenreaders detect change
      setTimeout(()=>{ live.textContent = message; }, 50);
    }
  }

  // Create DOM for widget and inject
  function createWidget(){
    // container
    const container = document.createElement('div');
    container.id = 'accessibility-widget-root';

    // Floating button (meets size 56x56, aria attributes)
    const btn = document.createElement('button');
    btn.className = 'aw-floating-btn aw-focusable';
    btn.id = 'aw-toggle';
    btn.setAttribute('aria-label','Abrir opciones de accesibilidad');
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-controls','accessibility-panel');
    btn.innerHTML = `
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M12 2C13.1046 2 14 2.89543 14 4C14 5.10457 13.1046 6 12 6C10.8954 6 10 5.10457 10 4C10 2.89543 10.8954 2 12 2Z" fill="currentColor"/>
        <path d="M4 20C4 15.5817 7.58172 12 12 12C16.4183 12 20 15.5817 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="aw-tooltip" role="tooltip">Opciones de accesibilidad</span>
    `;

    // Panel (dialog)
    const panel = document.createElement('div');
    panel.className = 'aw-panel';
    panel.id = 'accessibility-panel';
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-modal','true');
    panel.setAttribute('aria-hidden','true');
    panel.setAttribute('aria-labelledby','panel-title');

    panel.innerHTML = `
      <header class="aw-panel-header">
        <h2 id="panel-title">Accesibilidad</h2>
        <button id="aw-close" class="aw-close-btn" aria-label="Cerrar opciones">✕</button>
      </header>
      <div id="aw-live" class="aw-live" aria-live="polite" aria-atomic="true" style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden"></div>

      <div class="aw-panel-body">
        <section class="aw-section" role="group" aria-labelledby="font-title">
          <h3 id="font-title" class="aw-section-title">Tamaño y Espaciado</h3>
          
          <div class="aw-sizer-group">
            <div class="aw-sizer-row">
              <button id="aw-decrease" class="aw-action-btn" aria-label="Disminuir tamaño de texto">−</button>
              <div id="aw-font-indicator" aria-live="polite" aria-atomic="true">Texto: 100%</div>
              <button id="aw-increase" class="aw-action-btn" aria-label="Aumentar tamaño de texto">+</button>
            </div>
            <button id="aw-reset-size" class="aw-reset-size-btn" aria-label="Restablecer tamaño de texto">Restablecer tamaño</button>
          </div>

          <div class="aw-options-grid">
            <div class="aw-grid-header">Interlineado</div>
            <div class="aw-grid-row">
              <button class="aw-option-pill" id="lh-15" data-lh="1.5">Interlineado 1.5</button>
              <button class="aw-option-pill" id="lh-20" data-lh="2.0">Interlineado 2.0</button>
              <button class="aw-option-pill" id="lh-25" data-lh="2.5">Interlineado 2.5</button>
            </div>
          </div>

          <div class="aw-options-grid">
            <div class="aw-grid-header">Espaciado entre Párrafos</div>
            <div class="aw-grid-row">
              <button class="aw-option-pill" id="ps-1" data-ps="1em">Párrafos 1em</button>
              <button class="aw-option-pill" id="ps-15" data-ps="1.5em">Párrafos 1.5em</button>
              <button class="aw-option-pill" id="ps-2" data-ps="2em">Párrafos 2em</button>
            </div>
          </div>
        </section>

        <section class="aw-section" role="group" aria-labelledby="contrast-title">
          <h3 id="contrast-title" class="aw-section-title">Contraste</h3>
          <div id="aw-contrast" class="aw-contrast-list" role="radiogroup" aria-labelledby="contrast-title">
            <div tabindex="0" role="radio" aria-checked="true" data-contrast="normal" class="aw-contrast-option">
              <span>Normal</span>
              <span class="aw-contrast-preview" style="background:#fff; color:#000">Aa</span>
            </div>
            <div tabindex="0" role="radio" aria-checked="false" data-contrast="high" class="aw-contrast-option">
              <span>Alto Contraste</span>
              <span class="aw-contrast-preview" style="background:#000; color:#fff; border:1px solid #fff">Aa</span>
            </div>
            <div tabindex="0" role="radio" aria-checked="false" data-contrast="invert" class="aw-contrast-option">
              <span>Contraste Invertido</span>
              <span class="aw-contrast-preview" style="background:#000; color:#fff; filter:invert(100%)">Aa</span>
            </div>
            <div tabindex="0" role="radio" aria-checked="false" data-contrast="grayscale" class="aw-contrast-option">
              <span>Escala de Grises</span>
              <span class="aw-contrast-preview" style="background:#888; color:#fff; filter:grayscale(100%)">Aa</span>
            </div>
            <div tabindex="0" role="radio" aria-checked="false" data-contrast="dim" class="aw-contrast-option">
              <span>Bajo Brillo</span>
              <span class="aw-contrast-preview" style="background:#444; color:#fff">Aa</span>
            </div>
          </div>
        </section>

        <section class="aw-section" role="group" aria-labelledby="typo-title">
          <h3 id="typo-title" class="aw-section-title">Tipografía</h3>
          
          <div class="aw-toggle-row">
            <label class="aw-checkbox-label">
              <input type="checkbox" id="aw-dyslexic"> Usar OpenDyslexic
            </label>
          </div>

          <div class="aw-options-grid">
            <div class="aw-grid-header">Espaciado de Letras</div>
            <div class="aw-grid-row">
              <button class="aw-option-pill" data-letter="normal">Normal</button>
              <button class="aw-option-pill" data-letter="0.06em">Amplio</button>
              <button class="aw-option-pill" data-letter="0.12em">Muy Amplio</button>
            </div>
          </div>

          <div class="aw-options-grid">
            <div class="aw-grid-header">Alineación</div>
            <div class="aw-grid-row-2">
              <button class="aw-option-pill" data-align="left">Izquierda</button>
              <button class="aw-option-pill" data-align="justify">Justificado</button>
            </div>
          </div>
        </section>

        <section class="aw-section">
          <button id="aw-reset" class="aw-reset-all-btn" aria-label="Restablecer todo">Restablecer Todo</button>
        </section>
      </div>
    `;

    document.body.appendChild(container);
    container.appendChild(btn);
    container.appendChild(panel);

    return {container, btn, panel};
  }

  // Apply settings to page
  function applySettings(settings){
    // font-size 80-150% mapped to root font-size
    const fs = Math.min(150, Math.max(80, settings.fontSize));
    document.documentElement.style.fontSize = fs + '%';
    const indicator = document.getElementById('aw-font-indicator');
    if(indicator) indicator.textContent = `Texto: ${fs}%`;

    // line-height
    document.documentElement.style.setProperty('--access-line-height', settings.lineHeight);
    document.body.style.lineHeight = settings.lineHeight; // direct apply for coverage

    // paragraph spacing
    document.querySelectorAll('p').forEach(p=>{ p.style.marginBottom = settings.paragraphSpacing; });

    // letter spacing
    const ls = settings.letterSpacing === 'normal' ? '' : settings.letterSpacing;
    document.body.style.letterSpacing = ls;

    // text align: avoid forced justify as AAA recommends left for readability; we allow user choice
    document.querySelectorAll('p, li, span, div').forEach(el=>{ el.style.textAlign = settings.align; });

    // dyslexic font toggle
    if(settings.dyslexia){
      // inject font-face via JS (CDN attempt). If fails, falls back to system sans.
      if(!document.getElementById('aw-opendyslexic')){
        const link = document.createElement('link');
        link.id = 'aw-opendyslexic';
        link.rel = 'stylesheet';
        // Attempt to load OpenDyslexic from jsDelivr repo
        link.href = 'https://cdn.jsdelivr.net/gh/antijingoist/open-dyslexic@latest/open-dyslexic.css';
        document.head.appendChild(link);
      }
      document.body.style.fontFamily = 'OpenDyslexic, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial';
    } else {
      document.body.style.fontFamily = '';
    }

    // contrast modes
    resetContrast();
    switch(settings.contrast){
      case 'high':
        applyHighContrast();
        break;
      case 'invert':
        document.documentElement.style.filter = 'invert(100%)';
        break;
      case 'grayscale':
        document.documentElement.style.filter = 'grayscale(100%)';
        break;
      case 'dim':
        document.documentElement.style.filter = 'brightness(70%)';
        break;
      default:
        // normal
        break;
    }

    // Dynamic UI styling update: add .aw-active to selected options
    const panel = document.getElementById('accessibility-panel');
    if(panel){
      // Line height
      panel.querySelectorAll('[data-lh]').forEach(el => {
        if(el.getAttribute('data-lh') === String(settings.lineHeight)){
          el.classList.add('aw-active');
        } else {
          el.classList.remove('aw-active');
        }
      });
      // Paragraph spacing
      panel.querySelectorAll('[data-ps]').forEach(el => {
        if(el.getAttribute('data-ps') === settings.paragraphSpacing){
          el.classList.add('aw-active');
        } else {
          el.classList.remove('aw-active');
        }
      });
      // Letter spacing
      panel.querySelectorAll('[data-letter]').forEach(el => {
        if(el.getAttribute('data-letter') === settings.letterSpacing){
          el.classList.add('aw-active');
        } else {
          el.classList.remove('aw-active');
        }
      });
      // Alignment
      panel.querySelectorAll('[data-align]').forEach(el => {
        if(el.getAttribute('data-align') === settings.align){
          el.classList.add('aw-active');
        } else {
          el.classList.remove('aw-active');
        }
      });
      // Contrast
      panel.querySelectorAll('.aw-contrast-option').forEach(r => {
        const active = r.getAttribute('data-contrast') === settings.contrast;
        r.setAttribute('aria-checked', active ? 'true' : 'false');
        if(active){
          r.classList.add('aw-active');
        } else {
          r.classList.remove('aw-active');
        }
      });
      // Dyslexic
      const dysCheckbox = panel.querySelector('#aw-dyslexic');
      if(dysCheckbox){
        dysCheckbox.checked = !!settings.dyslexia;
      }
    }

    announce('Preferencias de accesibilidad aplicadas');
  }

  function resetContrast(){
    document.documentElement.style.filter = '';
    // remove high contrast overrides if present
    const hc = document.getElementById('aw-hc-style');
    if(hc) hc.remove();
    document.documentElement.classList.remove('aw-override-active');
  }

  function applyHighContrast(){
    // high contrast 21:1 using black background and white text
    let style = document.getElementById('aw-hc-style');
    if(!style){
      style = document.createElement('style');
      style.id = 'aw-hc-style';
      style.textContent = 'body, body * { background-color: #000 !important; color: #fff !important; border-color: #fff !important; box-shadow: none !important; } img { opacity: 0.9 !important; }';
      document.head.appendChild(style);
    }
    document.documentElement.classList.add('aw-override-active');
  }

  // Save/load
  function save(settings){ localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); }
  function load(){
    try{ const s = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Object.assign({}, defaults, s || {}); }catch(e){ return Object.assign({}, defaults); }
  }

  // Focus trap utilities
  function getFocusable(container){
    return Array.from(container.querySelectorAll('a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])')).filter(el=>!el.disabled && el.offsetParent !== null);
  }

  // Initialize widget behaviors
  function init(){
    const {container, btn, panel} = createWidget();
    const closeBtn = panel.querySelector('#aw-close');

    let settings = load();
    applySettings(settings);

    // Open/close functions with focus management and aria updates
    function openPanel(){
      panel.setAttribute('aria-hidden','false');
      btn.setAttribute('aria-expanded','true');
      // move focus to first focusable element
      const focusables = getFocusable(panel);
      if(focusables.length) focusables[0].focus();
      document.addEventListener('focus', enforceFocus, true);
    }
    function closePanel(){
      panel.setAttribute('aria-hidden','true');
      btn.setAttribute('aria-expanded','false');
      btn.focus();
      document.removeEventListener('focus', enforceFocus, true);
    }

    // focus trap: ensure focus stays in panel while open
    function enforceFocus(e){
      if(panel.getAttribute('aria-hidden') === 'false' && !panel.contains(e.target) && e.target !== btn){
        e.stopPropagation();
        const focusables = getFocusable(panel);
        if(focusables.length) focusables[0].focus();
      }
    }

    // Toggle
    btn.addEventListener('click', ()=>{
      const open = btn.getAttribute('aria-expanded') === 'true';
      if(open) closePanel(); else openPanel();
    });

    // Close on outside click
    document.addEventListener('mousedown', (e)=>{
      if(panel.getAttribute('aria-hidden') === 'false'){
        if(!panel.contains(e.target) && e.target !== btn){ closePanel(); }
      }
    });

    // Escape closes panel
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape' && panel.getAttribute('aria-hidden') === 'false'){
        e.preventDefault(); closePanel();
      }
      // keyboard operability: allow toggle with Enter/Space
      if((e.key === 'Enter' || e.key === ' ') && document.activeElement===btn){ e.preventDefault(); btn.click(); }
    });

    // Close button
    closeBtn.addEventListener('click', closePanel);

    // Font size controls
    panel.querySelector('#aw-increase').addEventListener('click', ()=>{
      settings.fontSize = Math.min(150, settings.fontSize + 10);
      applySettings(settings); save(settings);
    });
    panel.querySelector('#aw-decrease').addEventListener('click', ()=>{
      settings.fontSize = Math.max(80, settings.fontSize - 10);
      applySettings(settings); save(settings);
    });
    panel.querySelector('#aw-reset-size').addEventListener('click', ()=>{
      settings.fontSize = 100; applySettings(settings); save(settings); announce('Tamaño de texto restablecido a 100%');
    });

    // Interlineado and paragraph spacing handlers
    panel.querySelectorAll('[data-lh]').forEach(el=>{
      el.addEventListener('click', ()=>{ settings.lineHeight = el.getAttribute('data-lh'); applySettings(settings); save(settings); announce('Interlineado ajustado'); });
      el.addEventListener('keydown',(e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); el.click(); } });
    });
    panel.querySelectorAll('[data-ps]').forEach(el=>{
      el.addEventListener('click', ()=>{ settings.paragraphSpacing = el.getAttribute('data-ps'); applySettings(settings); save(settings); announce('Espaciado entre párrafos ajustado'); });
      el.addEventListener('keydown',(e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); el.click(); } });
    });

    // Contrast radio group
    const contrastGroup = panel.querySelector('#aw-contrast');
    contrastGroup.addEventListener('click', (e)=>{
      const item = e.target.closest('.aw-contrast-option');
      if(!item) return;
      setContrast(item.getAttribute('data-contrast'));
    });
    contrastGroup.addEventListener('keydown',(e)=>{
      const item = e.target.closest('.aw-contrast-option');
      if(!item) return;
      if(e.key==='Enter' || e.key===' '){ e.preventDefault(); setContrast(item.getAttribute('data-contrast')); }
    });

    function setContrast(mode){
      settings.contrast = mode; applySettings(settings); save(settings);
      announce('Modo de contraste cambiado a ' + mode);
    }

    // Typography: dyslexic
    const dysCheckbox = panel.querySelector('#aw-dyslexic');
    dysCheckbox.addEventListener('change', ()=>{ settings.dyslexia = dysCheckbox.checked; applySettings(settings); save(settings); announce('Fuente OpenDyslexic ' + (settings.dyslexia ? 'activada' : 'desactivada')); });

    // letter spacing options
    panel.querySelectorAll('[data-letter]').forEach(el=>{
      el.addEventListener('click', ()=>{ settings.letterSpacing = el.getAttribute('data-letter'); applySettings(settings); save(settings); announce('Espaciado entre letras ajustado'); });
      el.addEventListener('keydown',(e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); el.click(); } });
    });

    // text align
    panel.querySelectorAll('[data-align]').forEach(el=>{
      el.addEventListener('click', ()=>{ settings.align = el.getAttribute('data-align'); applySettings(settings); save(settings); announce('Alineación de texto ajustada'); });
      el.addEventListener('keydown',(e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); el.click(); } });
    });

    // Reset all
    panel.querySelector('#aw-reset').addEventListener('click', ()=>{
      settings = Object.assign({}, defaults);
      save(settings); applySettings(settings);
      announce('Configuración restablecida correctamente');
    });

    // Apply saved settings on load
    applySettings(settings);

    // Ensure keyboard-only operability and trap Tab inside panel
    panel.addEventListener('keydown', (e)=>{
      if(e.key === 'Tab' && panel.getAttribute('aria-hidden')==='false'){
        const focusables = getFocusable(panel);
        if(focusables.length===0) { e.preventDefault(); return; }
        const first = focusables[0];
        const last = focusables[focusables.length-1];
        if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
        if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
      }
    });

  }

  // Kick off
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

})();
