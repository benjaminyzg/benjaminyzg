$w.onReady(function () {
  const cases = $w('#byCaseStudies1');

  cases.setAttribute('eyebrow', 'PORTFOLIO · CASE STUDIES');
  cases.setAttribute('heading', 'Selected Engineering Work');
  cases.setAttribute(
    'subtext',
    'A closer look at how I replace fragile workarounds with clean, maintainable architectures.'
  );
  cases.setAttribute('cta-label', 'Discuss a Project');
  cases.setAttribute('cta-url', '/bookings');

  cases.setAttribute(
    'items',
    JSON.stringify([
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
    ])
  );
});