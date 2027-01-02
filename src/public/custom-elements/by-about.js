class ByAbout extends HTMLElement {
  static get observedAttributes() {
    return ['eyebrow', 'headline', 'cta-label', 'cta-url'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const eyebrow = this.getAttribute('eyebrow') || 'ABOUT';
    const headline =
      this.getAttribute('headline') ||
      'I build simple, durable software that lets the work speak for itself.';
    const ctaLabel = this.getAttribute('cta-label') || 'Book a Discovery Call';
    const ctaUrl = this.getAttribute('cta-url') || '/bookings';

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
          padding: 48px 24px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 10px;
        }

        h1 {
          font-size: clamp(24px, 3.2vw, 36px);
          line-height: 1.18;
          font-weight: 700;
          letter-spacing: -0.025em;
          margin: 0 0 24px;
          color: #0f172a;
          max-width: 760px;
        }

        .layout {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }

        .bio p {
          font-size: 15px;
          line-height: 1.65;
          color: #374151;
          margin: 0 0 16px;
        }

        .bio p:last-child {
          margin-bottom: 0;
        }

        .side-stack {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 20px;
        }

        .card-title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 12px;
        }

        .list {
          margin: 0;
          padding-left: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13.5px;
          line-height: 1.5;
          color: #374151;
        }

        .links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .link-item {
          font-size: 13.5px;
          font-weight: 500;
          color: #111827;
          text-decoration: none;
        }

        .link-item:hover {
          text-decoration: underline;
        }

        .cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin-top: 20px;
          padding: 10px 18px;
          font-size: 13.5px;
          font-weight: 600;
          color: #ffffff;
          background: #111827;
          border: 1px solid #111827;
          border-radius: 6px;
          text-decoration: none;
          transition: background 0.15s ease;
        }

        .cta:hover {
          background: #1f2937;
        }

        @media (max-width: 768px) {
          .section {
            padding: 28px 16px;
          }

          .layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .card {
            border-radius: 8px;
            padding: 16px;
          }
        }
      </style>

      <section class="section" aria-label="About Benjamin Yong">
        <p class="eyebrow">${eyebrow}</p>
        <h1>${headline}</h1>

        <div class="layout">
          <div class="bio">
            <p>
              I'm <strong>Benjamin Yong</strong>, a computer and software engineer based in Singapore.
              My work sits at the intersection of <strong>minimalist web architecture</strong>
              (Wix Velo, GitHub-backed CI/CD, isolated Shadow DOM components) and
              <strong>applied machine learning</strong>—with a focus on low-latency systems,
              time-series modeling, and practical local AI workflows.
            </p>
            <p>
              Across my engineering and commercial work, I've learned that complexity is easy to add
              and expensive to maintain. Whether I'm migrating a legacy B2B website off clunky iframes
              or prototyping a domain-specific ML tool, I aim for the same standard:
              <strong>clean code, honest scope, compact mobile UX, and zero unnecessary bloat.</strong>
            </p>
            <p>
              When I'm away from the terminal, I'm usually running, cycling, hiking, scuba diving
              (Advanced Open Water), or hunting down good cafes while traveling.
            </p>
            <a class="cta" href="${ctaUrl}">${ctaLabel}</a>
          </div>

          <div class="side-stack">
            <div class="card">
              <p class="card-title">Focus Domains</p>
              <ul class="list">
                <li><strong>Web Architecture:</strong> Full-stack dev, Wix Velo, single-file Shadow DOM Web Components (<code>.js</code>), GitHub workflows.</li>
                <li><strong>Applied AI & ML:</strong> Domain-specific models, time-series analysis, local CPU LLM deployment (WSL + open-weight models).</li>
                <li><strong>Sectors:</strong> Healthcare, Medicine, Capital Markets, Government, and Sustainability.</li>
              </ul>
            </div>

            <div class="card">
              <p class="card-title">Direct Contact</p>
              <div class="links">
                <a class="link-item" href="mailto:hello@benjaminy.com">hello@benjaminy.com</a>
                <a class="link-item" href="https://www.linkedin.com/in/yongbenjamin" target="_blank" rel="noopener noreferrer">linkedin.com/in/yongbenjamin</a>
                <a class="link-item" href="https://github.com/benjaminyzg" target="_blank" rel="noopener noreferrer">github.com/benjaminyzg</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-about')) {
  customElements.define('by-about', ByAbout);
}