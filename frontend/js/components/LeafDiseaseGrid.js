/* frontend/js/components/LeafDiseaseGrid.js */
// Premium disease‑card grid component
// Exposes a custom element <leaf-disease-grid>
// Accepts data via a `setData` method or `data` attribute (JSON string).
// Each entry: { label, confidence, treatment, imageUrl }
// Uses ARIA roles, lazy‑loading, fade‑in animation, and i18n for text.

class LeafDiseaseGrid extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._data = [];
  }

  // Called when element is inserted into the DOM
  connectedCallback() {
    // If data attribute present, parse it
    if (this.hasAttribute('data')) {
      try {
        this._data = JSON.parse(this.getAttribute('data'));
      } catch (e) {
        console.error('LeafDiseaseGrid: invalid JSON data attribute', e);
      }
    }
    this.render();
    this.observeImages();
  }

  // Public method to set data programmatically
  setData(dataArray) {
    if (Array.isArray(dataArray)) {
      this._data = dataArray;
      this.render();
      this.observeImages();
    }
  }

  // Render the grid using the current data
  render() {
    const style = `
      :host { display: block; }
      .grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
      .card { background: var(--bg-card); backdrop-filter: blur(8px); border: 1px solid var(--glass-border); border-radius: 16px; padding: 1rem; text-align: center; transition: var(--transition); opacity: 0; transform: translateY(10px); }
      .card.fade-in { opacity: 1; transform: translateY(0); }
      .card:hover { transform: translateY(-4px); box-shadow: 0 8px 30px rgba(0,0,0,0.4); }
      img { max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 0.5rem; }
      .label { font-weight: 600; margin-top: 0.5rem; }
      .confidence { font-size: 0.9rem; color: var(--text-muted); }
      .treatment { font-size: 0.85rem; color: var(--text-main); margin-top: 0.5rem; line-height: 1.4; }
    `;
    const container = document.createElement('div');
    container.className = 'grid';
    container.setAttribute('role', 'list');
    
    this._data.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card fade-in';
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0'); // focusable
      
      const diag = window.i18n ? (window.i18n.t(`diagnostics.${item.label}`) || window.i18n.t(`diagnostics.${item.label.replace(/\s+/g, '')}`)) : null;
      const localizedLabel = (diag && typeof diag === 'object' && diag.name) ? diag.name : item.label;
      const localizedDesc = (diag && typeof diag === 'object' && diag.description) ? diag.description : (item.treatment?.description || '');

      // Image (lazy loaded)
      const img = document.createElement('img');
      img.src = item.imageUrl || '';
      img.alt = window.i18n ? window.i18n.t('image_alt', { disease: localizedLabel }) : localizedLabel;
      img.loading = 'lazy';
      card.appendChild(img);
      
      // Disease label (localized)
      const label = document.createElement('div');
      label.className = 'label';
      label.textContent = localizedLabel;
      card.appendChild(label);
      
      // Confidence
      const conf = document.createElement('div');
      conf.className = 'confidence';
      conf.textContent = `${(item.confidence * 100).toFixed(1)}%`;
      card.appendChild(conf);
      
      // Treatment description
      if (localizedDesc) {
        const treat = document.createElement('div');
        treat.className = 'treatment';
        treat.textContent = localizedDesc;
        card.appendChild(treat);
      }
      
      // Click event – emit custom event for future detail view
      card.addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('cardclick', { detail: item }));
      });
      container.appendChild(card);
    });
    
    // Shadow DOM content
    this.shadowRoot.innerHTML = `<style>${style}</style>`;
    this.shadowRoot.appendChild(container);
  }

  // Observe images for lazy fade‑in using IntersectionObserver
  observeImages() {
    if (!('IntersectionObserver' in window)) return;
    const cards = this.shadowRoot.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach(card => observer.observe(card));
  }
}

customElements.define('leaf-disease-grid', LeafDiseaseGrid);
