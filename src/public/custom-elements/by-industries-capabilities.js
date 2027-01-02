class ByIndustriesCapabilities extends HTMLElement {
  static get observedAttributes() {
    return ['eyebrow', 'heading', 'subtext', 'industries', 'capabilities', 'cta-label', 'cta-url'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get defaultIndustries() {
    return [
      { name: 'Aviation', note: 'Operations, scheduling & low-latency tooling' },
      { name: 'eCommerce', note: 'Storefronts, B2B portals & conversion UX' },
      { name: 'Capital Markets', note: 'Time-series data & analytical workflows' },
      { name: 'Technology', note: 'Web architecture, APIs & local AI prototypes' }
    ];
  }

  get defaultCapabilities() {
    return [
      { name: 'Machine Learning', note: 'Applied models, forecasting & local CPU LLMs' },
      { name: 'Sustainability', note: 'Reporting interfaces & impact dashboards' },
      { name: 'Workplace Experience', note: 'Internal tools & frictionless workflows' },
      { name: 'Customer Experience', note: 'Fast, compact mobile-first web journeys' }
    ];
  }

  parseList(attr, fallback) {
    const raw = this.getAttribute(attr);
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  render() {
    const eyebrow = this.getAttribute('eyebrow') || 'DOMAIN FOCUS';
    const heading = this.getAttribute('heading') || 'Industries & Solution Areas';
    const subtext =
      this.getAttribute('subtext') ||
      'Applied engineering and advisory across select B2B verticals—scoped directly to the problem at hand.';
    const ctaLabel = this.getAttribute('cta-label') || 'See Case Studies →';
    const ctaUrl = this.getAttribute('cta-url') || '/portfolio';

    const industries = this.parseList('industries', this.defaultIndustries);
    const capabilities = this.parseList('capabilities', this.defaultCapabilities);

    const renderCards = (items) =>
      items
        .map(
          (item) => `
            <div class="chip-card">
              <div class="chip-title">${item.name || ''}</div>
              ${item.note ? `<div class="chip-note">${item.note}</div>` : ''}
            </div>
          `
        )
        .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          box-sizing: border-box;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
          color: #111827;
        }

        *, *::before, *::after {
          box-sizing: border-box;
        }

        .section {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 44px 24px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 8px;
        }

        h2 {
          font-size: clamp(20px, 2.6vw, 28px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0 0 6px;
          color: #0f172a;
        }

        .subtext {
          font-size: 14px;
          line-height: 1.5;
          color: #4b5563;
          margin: 0;
          max-width: 580px;
        }

        .cta-link {
          font-size: 13px;
          font-weight: 600;
          color: #111827;
          text-decoration: none;
          white-space: nowrap;
        }

        .cta-link:hover {
          text-decoration: underline;
        }

        .columns {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
        }

        .col-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 10px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .chip-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .chip-title {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
        }

        .chip-note {
          font-size: 12.5px;
          line-height: 1.4;
          color: #4b5563;
        }

        @media (max-width: 768px) {
          .section {
            padding: 28px 0;
            border-left: none;
            border-right: none;
          }

          .header {
            padding: 0 16px;
            margin-bottom: 18px;
            align-items: flex-start;
          }

          .columns {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .col-label {
            padding: 0 16px;
          }

          .grid {
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            gap: 10px;
            padding: 2px 16px 4px;
          }

          .grid::-webkit-scrollbar {
            display: none;
          }

          .chip-card {
            flex: 0 0 68%;
            max-width: 240px;
            scroll-snap-align: start;
            padding: 12px 14px;
          }
        }
      </style>

      <section class="section" aria-label="${heading}">
        <div class="header">
          <div>
            <p class="eyebrow">${eyebrow}</p>
            <h2>${heading}</h2>
            <p class="subtext">${subtext}</p>
          </div>
          <a class="cta-link" href="${ctaUrl}">${ctaLabel}</a>
        </div>

        <div class="columns">
          <div>
            <p class="col-label">Target Industries</p>
            <div class="grid">${renderCards(industries)}</div>
          </div>
          <div>
            <p class="col-label">Solution Areas</p>
            <div class="grid">${renderCards(capabilities)}</div>
          </div>
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-industries-capabilities')) {
  customElements.define('by-industries-capabilities', ByIndustriesCapabilities);
}