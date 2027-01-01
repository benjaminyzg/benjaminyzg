class ByHero extends HTMLElement {
  static get observedAttributes() {
    return [
      'eyebrow',
      'headline',
      'subheadline',
      'primary-label',
      'primary-url',
      'secondary-label',
      'secondary-url'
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

  get attr() {
    return {
      eyebrow: this.getAttribute('eyebrow') || 'BENJAMIN YONG · SINGAPORE',
      headline:
        this.getAttribute('headline') ||
        'I build minimal, mission-critical web systems, Wix Velo components, and applied ML workflows.',
      subheadline:
        this.getAttribute('subheadline') ||
        'Computer & software engineer specializing in low-latency, full-stack development and domain-specific machine learning across healthcare, capital markets, and sustainability.',
      primaryLabel: this.getAttribute('primary-label') || 'Browse Digital Products',
      primaryUrl: this.getAttribute('primary-url') || '/store',
      secondaryLabel: this.getAttribute('secondary-label') || 'Work With Me',
      secondaryUrl: this.getAttribute('secondary-url') || '/services'
    };
  }

  render() {
    const a = this.attr;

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

        .hero {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 56px 24px 36px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .eyebrow {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 14px;
        }

        h1 {
          font-size: clamp(26px, 4vw, 44px);
          line-height: 1.15;
          font-weight: 700;
          letter-spacing: -0.025em;
          margin: 0 0 16px;
          max-width: 820px;
          color: #0f172a;
        }

        .subheadline {
          font-size: clamp(15px, 1.8vw, 18px);
          line-height: 1.55;
          color: #4b5563;
          margin: 0 0 28px;
          max-width: 680px;
        }

        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 32px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 22px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          border-radius: 6px;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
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

        .strip {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding: 2px 0 4px;
        }

        .strip::-webkit-scrollbar {
          display: none;
        }

        .chip {
          flex: 0 0 auto;
          font-size: 12px;
          font-weight: 500;
          color: #374151;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          padding: 6px 12px;
          white-space: nowrap;
        }

        @media (max-width: 640px) {
          .hero {
            padding: 28px 16px 22px;
            border-left: none;
            border-right: none;
          }

          .eyebrow {
            font-size: 11px;
            margin-bottom: 10px;
          }

          .subheadline {
            margin-bottom: 20px;
          }

          .actions {
            gap: 10px;
            margin-bottom: 22px;
          }

          .btn {
            flex: 1 1 auto;
            padding: 11px 16px;
          }

          .strip {
            margin: 0 -16px;
            padding: 2px 16px 4px;
          }
        }
      </style>

      <section class="hero" aria-label="Introduction">
        <p class="eyebrow">${a.eyebrow}</p>
        <h1>${a.headline}</h1>
        <p class="subheadline">${a.subheadline}</p>

        <div class="actions">
          <a class="btn btn-primary" href="${a.primaryUrl}">${a.primaryLabel}</a>
          <a class="btn btn-secondary" href="${a.secondaryUrl}">${a.secondaryLabel}</a>
        </div>

        <div class="strip" role="list" aria-label="Core focus areas">
          <span class="chip" role="listitem">Wix Velo &amp; Shadow DOM</span>
          <span class="chip" role="listitem">Full-Stack Web</span>
          <span class="chip" role="listitem">Time-Series &amp; Local ML</span>
          <span class="chip" role="listitem">Healthcare &amp; Capital Markets</span>
          <span class="chip" role="listitem">Sustainability &amp; Advisory</span>
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-hero')) {
  customElements.define('by-hero', ByHero);
}