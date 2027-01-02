class ByAboutFooter extends HTMLElement {
  static get observedAttributes() {
    return ['eyebrow', 'heading', 'bio', 'email', 'linkedin-url', 'github-url', 'copyright'];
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
      eyebrow: this.getAttribute('eyebrow') || 'ABOUT & CONTACT',
      heading: this.getAttribute('heading') || 'Benjamin Yong',
      bio:
        this.getAttribute('bio') ||
        'I appreciate simple, clean, aesthetic design that lets the work speak for itself. Outside of code and data, I am an Advanced Open Water scuba diver, runner, cyclist, and coffee enthusiast exploring new cafes while traveling.',
      email: this.getAttribute('email') || 'hello@benjaminy.com',
      linkedinUrl: this.getAttribute('linkedin-url') || 'https://linkedin.com/in/yongbenjamin',
      githubUrl: this.getAttribute('github-url') || 'https://github.com/benjaminyzg',
      copyright: this.getAttribute('copyright') || `© ${new Date().getFullYear()} Benjamin Yong · Singapore`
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

        .footer {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 40px 24px 32px;
          background: #ffffff;
        }

        .layout {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          gap: 32px;
          align-items: start;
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
          font-size: clamp(20px, 2.4vw, 24px);
          line-height: 1.2;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0 0 12px;
          color: #0f172a;
        }

        .bio {
          font-size: 14px;
          line-height: 1.6;
          color: #4b5563;
          margin: 0;
          max-width: 540px;
        }

        .links-wrap {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .links-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #6b7280;
          margin: 0 0 2px;
        }

        .link-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .link-item {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 14px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          font-size: 13.5px;
          font-weight: 600;
          color: #111827;
          text-decoration: none;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .link-item:hover {
          border-color: #111827;
          background: #f3f4f6;
        }

        .link-meta {
          font-size: 12px;
          font-weight: 500;
          color: #6b7280;
        }

        .bottom {
          margin-top: 32px;
          padding-top: 18px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 12px;
          color: #6b7280;
        }

        @media (max-width: 640px) {
          .footer {
            padding: 28px 16px 24px;
          }

          .layout {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .link-list {
            display: flex;
            flex-direction: row;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            margin: 0 -16px;
            padding: 2px 16px 4px;
            gap: 10px;
          }

          .link-list::-webkit-scrollbar {
            display: none;
          }

          .link-item {
            flex: 0 0 auto;
            white-space: nowrap;
            padding: 9px 14px;
          }

          .link-meta {
            display: none;
          }

          .bottom {
            margin-top: 22px;
            padding-top: 14px;
          }
        }
      </style>

      <footer class="footer" aria-label="About and Contact">
        <div class="layout">
          <div>
            <p class="eyebrow">${a.eyebrow}</p>
            <h2>${a.heading}</h2>
            <p class="bio">${a.bio}</p>
          </div>

          <div class="links-wrap">
            <p class="links-label">Direct Links</p>
            <div class="link-list">
              <a class="link-item" href="mailto:${a.email}">
                <span>Email</span>
                <span class="link-meta">${a.email}</span>
              </a>
              <a class="link-item" href="${a.linkedinUrl}" target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                <span class="link-meta">in/yongbenjamin</span>
              </a>
              <a class="link-item" href="${a.githubUrl}" target="_blank" rel="noopener noreferrer">
                <span>GitHub</span>
                <span class="link-meta">@benjaminyzg</span>
              </a>
            </div>
          </div>
        </div>

        <div class="bottom">
          <span>${a.copyright}</span>
          <span>Wix Velo · Shadow DOM · Applied ML</span>
        </div>
      </footer>
    `;
  }
}

if (!customElements.get('by-about-footer')) {
  customElements.define('by-about-footer', ByAboutFooter);
}