class ByCardsCarousel extends HTMLElement {
  static get observedAttributes() {
    return ['eyebrow', 'heading', 'subtext', 'cta-label', 'cta-url', 'items'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get defaultItems() {
    return [
      {
        badge: 'Starter Pack',
        title: 'Wix Shadow DOM Custom Element Starter Pack',
        price: 'SGD $39',
        description:
          '5+ isolated, mobile-first .js custom elements (attachShadow) for edge-bleeding heroes, swipeable carousels, and clean headers.',
        linkLabel: 'View Product',
        linkUrl: '/store'
      },
      {
        badge: 'Migration Kit',
        title: 'Iframe-to-Wix-Velo Migration Kit',
        price: 'SGD $59',
        description:
          'Step-by-step playbook, folder structure, and terminal verification scripts for moving legacy Wix sites to GitHub-backed Velo.',
        linkLabel: 'View Product',
        linkUrl: '/store'
      },
      {
        badge: 'Local AI',
        title: 'Local CPU AI Starter Kit (WSL + Qwen)',
        price: 'SGD $29',
        description:
          'Plug-and-play Python scripts and WSL setup guide to run lightweight open-weight LLMs locally on CPU—no GPU or API bills.',
        linkLabel: 'View Product',
        linkUrl: '/store'
      }
    ];
  }

  parseItems() {
    const raw = this.getAttribute('items');
    if (!raw) return this.defaultItems;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : this.defaultItems;
    } catch (e) {
      return this.defaultItems;
    }
  }

  render() {
    const eyebrow = this.getAttribute('eyebrow') || 'DIGITAL PRODUCTS';
    const heading = this.getAttribute('heading') || 'Ready-to-Use Templates & Starter Kits';
    const subtext =
      this.getAttribute('subtext') ||
      'Fixed-price digital downloads built from real production work—skip the trial and error.';
    const ctaLabel = this.getAttribute('cta-label') || 'View All Products';
    const ctaUrl = this.getAttribute('cta-url') || '/store';
    const items = this.parseItems();

    const cardsHtml = items
      .map(
        (item) => `
          <article class="card">
            <div class="card-top">
              ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
              ${item.price ? `<span class="price">${item.price}</span>` : ''}
            </div>
            <h3>${item.title || ''}</h3>
            <p class="desc">${item.description || ''}</p>
            <a class="card-link" href="${item.linkUrl || ctaUrl}">
              ${item.linkLabel || 'Learn more'} <span aria-hidden="true">→</span>
            </a>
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
          margin: 0 0 8px;
          color: #0f172a;
        }

        .subtext {
          font-size: 14px;
          line-height: 1.5;
          color: #4b5563;
          margin: 0;
          max-width: 600px;
        }

        .header-cta {
          font-size: 13px;
          font-weight: 600;
          color: #111827;
          text-decoration: none;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          padding: 9px 14px;
          white-space: nowrap;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .header-cta:hover {
          border-color: #111827;
          background: #f9fafb;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .card {
          display: flex;
          flex-direction: column;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }

        .card:hover {
          border-color: #9ca3af;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .badge {
          font-size: 11px;
          font-weight: 600;
          color: #374151;
          background: #e5e7eb;
          border-radius: 999px;
          padding: 4px 10px;
          white-space: nowrap;
        }

        .price {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
        }

        h3 {
          font-size: 16px;
          line-height: 1.3;
          font-weight: 700;
          margin: 0 0 10px;
          color: #0f172a;
        }

        .desc {
          font-size: 13.5px;
          line-height: 1.5;
          color: #4b5563;
          margin: 0 0 18px;
          flex: 1 1 auto;
        }

        .card-link {
          font-size: 13px;
          font-weight: 600;
          color: #111827;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          margin-top: auto;
        }

        .card-link:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .section {
            padding: 26px 16px;
            border-left: none;
            border-right: none;
          }

          .header {
            margin-bottom: 16px;
            align-items: flex-start;
          }

          .header-cta {
            padding: 8px 12px;
          }

          .grid {
            display: flex;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            gap: 12px;
            margin: 0 -16px;
            padding: 2px 16px 6px;
          }

          .grid::-webkit-scrollbar {
            display: none;
          }

          .card {
            flex: 0 0 82%;
            max-width: 310px;
            scroll-snap-align: start;
            padding: 16px;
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
          <a class="header-cta" href="${ctaUrl}">${ctaLabel}</a>
        </div>

        <div class="grid">
          ${cardsHtml}
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-cards-carousel')) {
  customElements.define('by-cards-carousel', ByCardsCarousel);
}