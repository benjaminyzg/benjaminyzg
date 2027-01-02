class ByHeader extends HTMLElement {
  static get observedAttributes() {
    return ['brand', 'brand-url', 'cta-label', 'cta-url', 'links'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get defaultLinks() {
    return [
      { label: 'Products', url: '/store' },
      { label: 'Services', url: '/services' },
      { label: 'Work', url: '/portfolio' },
      { label: 'Notes', url: '/blog' },
      { label: 'About', url: '/about' }
    ];
  }

  parseLinks() {
    const raw = this.getAttribute('links');
    if (!raw) return this.defaultLinks;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : this.defaultLinks;
    } catch (e) {
      return this.defaultLinks;
    }
  }

  render() {
    const brand = this.getAttribute('brand') || 'Benjamin Yong';
    const brandUrl = this.getAttribute('brand-url') || '/';
    const ctaLabel = this.getAttribute('cta-label') || 'Book a Call';
    const ctaUrl = this.getAttribute('cta-url') || '/bookings';
    const links = this.parseLinks();

    const linksHtml = links
      .map((l) => `<a class="nav-link" href="${l.url || '/'}">${l.label || ''}</a>`)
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

        .header-wrap {
          width: 100%;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .header {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .brand {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0f172a;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .brand-dot {
          color: #6b7280;
        }

        .nav {
          display: flex;
          align-items: center;
          gap: 20px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }

        .nav::-webkit-scrollbar {
          display: none;
        }

        .nav-link {
          font-size: 13.5px;
          font-weight: 500;
          color: #4b5563;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.15s ease;
        }

        .nav-link:hover {
          color: #0f172a;
        }

        .cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 14px;
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          background: #111827;
          border: 1px solid #111827;
          border-radius: 6px;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.15s ease, border-color 0.15s ease;
        }

        .cta:hover {
          background: #1f2937;
          border-color: #1f2937;
        }

        @media (max-width: 640px) {
          .header {
            flex-wrap: wrap;
            padding: 12px 16px 10px;
            gap: 10px;
          }

          .brand {
            font-size: 15px;
          }

          .cta {
            padding: 7px 12px;
            font-size: 12.5px;
          }

          .nav {
            order: 3;
            width: calc(100% + 32px);
            margin: 0 -16px;
            padding: 8px 16px 2px;
            border-top: 1px solid #f3f4f6;
            gap: 16px;
          }

          .nav-link {
            font-size: 13px;
          }
        }
      </style>

      <header class="header-wrap" aria-label="Site navigation">
        <div class="header">
          <a class="brand" href="${brandUrl}">${brand}<span class="brand-dot">.</span></a>
          <nav class="nav" aria-label="Primary">
            ${linksHtml}
          </nav>
          <a class="cta" href="${ctaUrl}">${ctaLabel}</a>
        </div>
      </header>
    `;
  }
}

if (!customElements.get('by-header')) {
  customElements.define('by-header', ByHeader);
}