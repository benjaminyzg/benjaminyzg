class ByServicesGrid extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._services = [
      {
        tag: 'Wix Velo & Web',
        title: 'Custom Web Architecture',
        desc: 'Shadow DOM custom elements, GitHub-backed Velo workflows, and fast mobile-first storefronts built for scale.',
        meta: 'Project / Retainer',
        cta: 'View Scope',
        href: '/portfolio'
      },
      {
        tag: 'Local AI & Automation',
        title: 'AI Workflow Integration',
        desc: 'Private local LLM pipelines, backend API integrations, and automated document or data workflows.',
        meta: 'Custom Build',
        cta: 'Book Discovery',
        href: '/about'
      },
      {
        tag: 'Advisory & Audits',
        title: 'Technical Consulting',
        desc: 'Hands-on architecture reviews, migration planning, DNS/domain setups, and performance optimization.',
        meta: 'Hourly / Sprint',
        cta: 'Get Started',
        href: '/services'
      }
    ];
  }

  static get observedAttributes() {
    return ['heading', 'subheading', 'services-data'];
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal === newVal) return;
    if (name === 'services-data' && newVal) {
      try {
        const parsed = JSON.parse(newVal);
        if (Array.isArray(parsed)) this._services = parsed;
      } catch (e) {
        console.warn('by-services-grid: invalid services-data JSON', e);
      }
    }
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const heading = this.getAttribute('heading') || 'Services';
    const subheading =
      this.getAttribute('subheading') ||
      'Focused engineering, web architecture, and practical AI systems.';

    const cardsHtml = this._services
      .map(
        (s) => `
        <article class="card">
          <div class="card-top">
            <span class="tag">${s.tag || ''}</span>
            <h3 class="card-title">${s.title || ''}</h3>
            <p class="card-desc">${s.desc || ''}</p>
          </div>
          <div class="card-bottom">
            <span class="meta">${s.meta || ''}</span>
            <a class="cta" href="${s.href || '#'}">${s.cta || 'Learn More'} →</a>
          </div>
        </article>
      `
      )
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: #111827;
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        .section {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 24px;
        }

        .header {
          margin-bottom: 24px;
        }

        .heading {
          margin: 0 0 8px 0;
          font-size: clamp(1.5rem, 2.5vw, 2.25rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0f172a;
        }

        .subheading {
          margin: 0;
          font-size: 0.95rem;
          color: #475569;
          line-height: 1.5;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .card:hover {
          transform: translateY(-2px);
          border-color: #94a3b8;
        }

        .tag {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #0f172a;
          background: #f1f5f9;
          padding: 4px 8px;
          border-radius: 6px;
          margin-bottom: 12px;
        }

        .card-title {
          margin: 0 0 8px 0;
          font-size: 1.125rem;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.3;
        }

        .card-desc {
          margin: 0 0 18px 0;
          font-size: 0.9rem;
          color: #475569;
          line-height: 1.55;
        }

        .card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid #f1f5f9;
          font-size: 0.82rem;
        }

        .meta {
          color: #64748b;
          font-weight: 500;
        }

        .cta {
          color: #0f172a;
          font-weight: 600;
          text-decoration: none;
        }

        .cta:hover {
          text-decoration: underline;
        }

        /* Compact Mobile: Edge-bleed & Horizontal Swipe */
        @media (max-width: 768px) {
          .section {
            padding: 20px 0;
          }

          .header {
            padding: 0 16px;
            margin-bottom: 14px;
          }

          .grid {
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
            gap: 12px;
            padding: 4px 16px 12px 16px;
            scrollbar-width: none;
          }

          .grid::-webkit-scrollbar {
            display: none;
          }

          .card {
            flex: 0 0 82%;
            scroll-snap-align: start;
            padding: 16px;
            border-radius: 10px;
          }
        }
      </style>

      <section class="section">
        <div class="header">
          <h2 class="heading">${heading}</h2>
          <p class="subheading">${subheading}</p>
        </div>
        <div class="grid">
          ${cardsHtml}
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-services-grid')) {
  customElements.define('by-services-grid', ByServicesGrid);
}