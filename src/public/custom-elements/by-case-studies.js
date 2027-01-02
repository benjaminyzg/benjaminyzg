class ByCaseStudies extends HTMLElement {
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
        tag: 'Wix Velo · Architecture',
        title: 'Replacing Legacy Wix Iframes with GitHub-Backed Shadow DOM Components',
        context:
          'Industrial B2B storefront on Wix Classic Editor relying on dozens of standalone HTML/CSS iframe embeds across product, service, and sustainability pages.',
        problem:
          'Iframes introduced inconsistent styling, awkward mobile heights, excessive vertical scrolling, and error-prone manual edits directly inside the Wix Editor.',
        approach: [
          'Connected the Wix site to a GitHub repository (src/public/custom-elements/) for version-controlled terminal workflows.',
          'Refactored legacy sections into isolated, single-file Shadow DOM Web Components (attachShadow({ mode: "open" })).',
          'Standardized compact mobile UX using edge-bleeding section borders and horizontal snap-scroll carousels/strips.'
        ],
        outcome:
          'Faster, cleaner mobile rendering, full CSS isolation across every section, and a repeatable Git-based deployment pipeline.'
      },
      {
        tag: 'Local AI · Python / WSL',
        title: 'Local CPU LLM Workflow & File Summarizer (WSL + Open-Weight Models)',
        context:
          'Need for a private, zero-API-bill workflow to chat with and summarize local text files directly from a Windows development machine.',
        problem:
          'Cloud LLM APIs add recurring cost, latency, and privacy friction for quick local developer tasks—especially without a dedicated GPU.',
        approach: [
          'Configured a lightweight Python environment inside WSL (Linux on Windows).',
          'Deployed Qwen/Qwen2.5-1.5B-Instruct locally on CPU with no external API dependencies.',
          'Built a clean terminal script supporting both interactive chat and local text file summarization.'
        ],
        outcome:
          'A reproducible, offline-capable AI assistant running directly in the terminal for rapid prototyping and private draft summarization.'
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
    const eyebrow = this.getAttribute('eyebrow') || 'PORTFOLIO · CASE STUDIES';
    const heading = this.getAttribute('heading') || 'Selected Engineering Work';
    const subtext =
      this.getAttribute('subtext') ||
      'A closer look at how I replace fragile workarounds with clean, maintainable architectures.';
    const ctaLabel = this.getAttribute('cta-label') || 'Discuss a Project';
    const ctaUrl = this.getAttribute('cta-url') || '/bookings';
    const items = this.parseItems();

    const cardsHtml = items
      .map((item) => {
        const approachList = Array.isArray(item.approach)
          ? `<ul class="approach-list">${item.approach.map((step) => `<li>${step}</li>`).join('')}</ul>`
          : `<p class="value">${item.approach || ''}</p>`;

        return `
          <article class="case-card">
            <div class="case-header">
              ${item.tag ? `<span class="tag">${item.tag}</span>` : ''}
              <h3>${item.title || ''}</h3>
            </div>

            <div class="grid-details">
              <div class="detail-block">
                <span class="label">Context</span>
                <p class="value">${item.context || ''}</p>
              </div>
              <div class="detail-block">
                <span class="label">Problem</span>
                <p class="value">${item.problem || ''}</p>
              </div>
            </div>

            <div class="detail-block">
              <span class="label">Approach</span>
              ${approachList}
            </div>

            <div class="outcome-box">
              <span class="label">Outcome</span>
              <p class="outcome-text">${item.outcome || ''}</p>
            </div>
          </article>
        `;
      })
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
          padding: 48px 24px;
          background: #ffffff;
          border-bottom: 1px solid #e5e7eb;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          margin-bottom: 28px;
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
          font-size: clamp(22px, 3vw, 32px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0 0 8px;
          color: #0f172a;
        }

        .subtext {
          font-size: 14.5px;
          line-height: 1.5;
          color: #4b5563;
          margin: 0;
          max-width: 600px;
        }

        .header-cta {
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          background: #111827;
          border: 1px solid #111827;
          text-decoration: none;
          border-radius: 6px;
          padding: 9px 16px;
          white-space: nowrap;
          transition: background 0.15s ease;
        }

        .header-cta:hover {
          background: #1f2937;
        }

        .cases-stack {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .case-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .tag {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          color: #374151;
          background: #e5e7eb;
          border-radius: 999px;
          padding: 4px 10px;
          margin-bottom: 10px;
        }

        h3 {
          font-size: clamp(18px, 2.2vw, 22px);
          line-height: 1.25;
          font-weight: 700;
          letter-spacing: -0.015em;
          margin: 0;
          color: #0f172a;
        }

        .grid-details {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .detail-block {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b7280;
        }

        .value {
          font-size: 13.5px;
          line-height: 1.55;
          color: #374151;
          margin: 0;
        }

        .approach-list {
          margin: 0;
          padding-left: 18px;
          font-size: 13.5px;
          line-height: 1.55;
          color: #374151;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .outcome-box {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-left: 3px solid #111827;
          border-radius: 6px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .outcome-text {
          font-size: 13.5px;
          line-height: 1.5;
          font-weight: 500;
          color: #0f172a;
          margin: 0;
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

          .cases-stack {
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x mandatory;
            scrollbar-width: none;
            gap: 12px;
            padding: 2px 16px 6px;
          }

          .cases-stack::-webkit-scrollbar {
            display: none;
          }

          .case-card {
            flex: 0 0 88%;
            max-width: 360px;
            scroll-snap-align: start;
            padding: 18px 16px;
          }

          .grid-details {
            grid-template-columns: 1fr;
            gap: 12px;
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

        <div class="cases-stack">
          ${cardsHtml}
        </div>
      </section>
    `;
  }
}

if (!customElements.get('by-case-studies')) {
  customElements.define('by-case-studies', ByCaseStudies);
}