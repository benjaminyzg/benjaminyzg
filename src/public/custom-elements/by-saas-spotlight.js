class BySaasSpotlight extends HTMLElement {
  static get observedAttributes() {
    return [
      'eyebrow',
      'title',
      'tagline',
      'price',
      'billing-note',
      'primary-label',
      'primary-url',
      'secondary-label',
      'secondary-url',
      'features'
    ];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get defaultFeatures() {
    return [
      'Unified Documents & Notes',
      'Spreadsheet & Data Workflows',
      'Instant Cloud Sync',
      'Role-Based Team Access',
      'Export Anytime'
    ];
  }

  parseFeatures() {
    const raw = this.getAttribute('features');
    if (!raw) return this.defaultFeatures;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : this.defaultFeatures;
    } catch (e) {
      return this.defaultFeatures;
    }
  }

  render() {
    const eyebrow = this.getAttribute('eyebrow') || 'SAAS · OFFICE SUITE';
    const title = this.getAttribute('title') || 'Your Office Suite Software';
    const tagline =
      this.getAttribute('tagline') ||
      'A lightweight, distraction-free office suite built for fast teams and solo builders. Subscribe directly on benjaminy.com and get instant access.';
    const price = this.getAttribute('price') || 'SGD $19';
    const billingNote = this.getAttribute('billing-note') || '/ month · cancel anytime';
    const primaryLabel = this.getAttribute('primary-label') || 'Subscribe via Wix';
    const primaryUrl = this.getAttribute('primary-url') || '/plans-pricing';
    const secondaryLabel = this.getAttribute('secondary-label') || 'Launch App';
    const secondaryUrl = this.getAttribute('secondary-url') || 'https://app.benjaminy.com';
    const features = this.parseFeatures();

    const featuresHtml = features
      .map((f) => `<span class="chip" role="listitem">${f}</span>`)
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
          padding: 40px 24px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .card {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          gap: 28px;
          align-items: center;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 28px;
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
          font-size: clamp(22px, 2.8vw, 30px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0 0 12px;
          color: #0f172a;
        }

        .tagline {
          font-size: 14.5px;
          line-height: 1.55;
          color: #4b5563;
          margin: 0 0 20px;
          max-width: 560px;
        }

        .strip {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .chip {
          font-size: 12px;
          font-weight: 500;
          color: #374151;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          padding: 6px 12px;
          white-space: nowrap;
        }

        .cta-box {
          display: flex;
          flex-direction: column;
          gap: 14px;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 22px;
        }

        .price-row {
          display: flex;
          align-items: baseline;
          gap: 6px;
          flex-wrap: wrap;
        }

        .price {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0f172a;
        }

        .billing {
          font-size: 13px;
          color: #6b7280;
        }

        .actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 16px;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.15s ease, border-color 0.15s ease;
          white-space: nowrap;
        }

        .btn-primary {
          background: #111827;
          color: #ffffff;
          border: 1px solid #111827;
        }

        .btn-primary:hover {
          background: #1f2937;
          border-color: #1f2937;
        }

        .btn-secondary {
          background: #ffffff;
          color: #111827;
          border: 1px solid #d1d5db;
        }

        .btn-secondary:hover {
          border-color: #111827;
          background: #f9fafb;
        }

        @media (max-width: 768px) {
          .section {
            padding: 26px 0;
            border-left: none;
            border-right: none;
          }

          .card {
            grid-template-columns: 1fr;
            gap: 18px;
            padding: 20px 16px;
            border-radius: 0;
            border-left: none;
            border-right: none;
          }

          .strip {
            flex-wrap: nowrap;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            margin: 0 -16px;
            padding: 2px 16px 4px;
          }

          .strip::-webkit-scrollbar {
            display: none;
          }

          .cta-box {
            padding: 16px;
          }
        }
      </style>

      <section class="section" aria-label="${title}">
        <div class="card">
          <div>
            <p class="eyebrow">${eyebrow}</p>
            <h2>${title}</h2>
            <p class="tagline">${tagline}</p>
            <div class="strip" role="list" aria-label="Included features">
              ${featuresHtml}
            </div>
          </div>

          <div class="cta-box">
            <div class="price-row">
              <span class="price">${price}</span>
              <span class="billing">${billingNote}</span>
            </div>
            <div class="actions">
              <a class="btn btn-primary" href="${primaryUrl}">${primaryLabel}</a>
              <a class="btn btn-secondary" href="${secondaryUrl}" target="_blank" rel="noopener noreferrer">${secondaryLabel}</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-saas-spotlight')) {
  customElements.define('by-saas-spotlight', BySaasSpotlight);
}