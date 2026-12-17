(() => {
  if (customElements.get('sg-footer')) return;

  class SgFooter extends HTMLElement {
    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          :host {
            all: initial;
            display: block;
            width: 100%;
            background: #000;
            font: 16px/normal 'Barlow', sans-serif;
            --accent:  #E8341A;
            --sans:    'Barlow', sans-serif;
            --mono:    'DM Mono', monospace;
            --footer-left: var(--site-left, 12.64vw);
            --footer-right: var(--site-right, 13.2vw);
          }
          @media (width < 48rem) {
            :host {
              --footer-left: var(--site-left, 27px);
              --footer-right: var(--site-right, 27px);
            }
          }

          /* ── FOOTER ─────────────────────────────────────────────── */
          footer {
            display: block; width: 100%;
            padding-block: 74px 37px;
            background: #000;
            color: #ECEAE5;
            position: relative;
          }
          @media (width < 48rem) {
            footer { padding-block: 40px 16px; }
          }

          .footer-strip-inner, .footer-email-inner, .footer-grid-inner, .footer-copy-wrap {
            padding-inline: var(--footer-left) var(--footer-right);
          }

          /* Top strip */
          .footer-strip { border-bottom: 1px solid #191919; }
          .footer-strip-inner {
            padding-block: 26px;
            display: flex;
            align-items: center;
            gap: 18px;
          }
          .footer-touch {
            font-family: var(--mono);
            font-size: 11.5px;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: rgba(255,255,255,0.3);
          }
          .footer-badge {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            font-family: var(--mono);
            font-size: 11px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: rgba(255,255,255,0.42);
          }
          .footer-badge .dot {
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: var(--accent);
            box-shadow: 0 0 7px var(--accent);
            animation: ring 2.2s ease-in-out infinite;
          }
          @keyframes ring {
            0%   { box-shadow: 0 0 0 0 rgba(232,52,26,0.55); }
            60%  { box-shadow: 0 0 0 6px rgba(232,52,26,0); }
            100% { box-shadow: 0 0 0 0 rgba(232,52,26,0); }
          }

          /* Email */
          .footer-email-wrap { border-bottom: 1px solid #191919; }
          .footer-email-inner {
            padding-block: 36px;
          }
          .footer-email {
            font-family: var(--sans);
            font-size: clamp(16px, 4.5vw, 40px);
            font-weight: 300;
            letter-spacing: -0.02em;
            color: #fff;
            text-decoration: none;
            display: inline-flex;
            align-items: baseline;
            gap: 0.2em;
            transition: color 0.2s;
          }
          .footer-email:hover { color: rgba(255,255,255,0.65); }
          .footer-email .email-arr {
            font-size: 1em;
            opacity: 0.5;
            transition: opacity 0.2s, transform 0.2s;
            line-height: 1;
          }
          .footer-email:hover .email-arr { opacity: 0.85; transform: translate(3px, -3px); }

          /* 4-col info grid */
          .footer-grid { border-bottom: 1px solid #191919; }
          .footer-grid-inner {
            padding-block: 26px;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
          }
          .footer-col {
            border-right: 1px solid #191919;
            padding-right: 24px;
          }
          .footer-col:not(:first-child) { padding-left: 24px; }
          .footer-col:last-child { border-right: none; }

          .footer-col-label {
            font-family: var(--mono);
            font-size: 8px;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: rgba(255,255,255,0.22);
            margin-bottom: 8px;
          }
          .footer-col-val {
            font-family: var(--sans);
            font-size: 13px;
            font-weight: 300;
            color: rgba(255,255,255,0.55);
            line-height: 1.65;
          }
          .footer-col-val a {
            color: inherit;
            text-decoration: none;
            transition: color 0.18s;
          }
          .footer-col-val a:hover { color: rgba(255,255,255,0.9); }
          .footer-col:first-child .footer-col-val { white-space: nowrap; }

          /* Copyright */
          .footer-copy-wrap {
            padding-block: 18px;
            display: flex;
            justify-content: center;
          }
          .footer-copy {
            font-family: var(--mono);
            font-size: 11px;
            letter-spacing: 0.14em;
            text-transform: uppercase;
            color: rgba(255,255,255,0.30);
          }

          @media (max-width: 600px) {
            .footer-grid-inner { grid-template-columns: 1fr 1fr; }
            .footer-col:nth-child(2) { border-right: none; }
            .footer-col:nth-child(3) { padding-left: 0; border-right: 1px solid #191919; }
          }

          @media (max-width: 400px) {
            .footer-grid-inner { grid-template-columns: 1fr; }
            .footer-col {
              border-right: none;
              border-bottom: 1px solid #191919;
              padding: 16px 0;
            }
            .footer-col:not(:first-child) { padding-left: 0; }
            .footer-col:last-child { border-bottom: none; }
            .footer-col:nth-child(3) { border-right: none; }
          }
        </style>

        <footer>
          <div class="footer-strip">
            <div class="footer-strip-inner">
              <span class="footer-touch">/ Get in touch</span>
              <span class="footer-badge">
                <span class="dot"></span>Open to work
              </span>
            </div>
          </div>

          <div class="footer-email-wrap">
            <div class="footer-email-inner">
              <a class="footer-email" href="mailto:shreyasgharat14@gmail.com">
                shreyasgharat14@gmail.com<span class="email-arr">↗</span>
              </a>
            </div>
          </div>

          <div class="footer-grid">
            <div class="footer-grid-inner">
              <div class="footer-col">
                <div class="footer-col-label">Phone / 01</div>
                <div class="footer-col-val">+1(---)--------</div>
              </div>
              <div class="footer-col">
                <div class="footer-col-label">Based / 02</div>
                <div class="footer-col-val">Savannah, GA, USA</div>
              </div>
              <div class="footer-col">
                <div class="footer-col-label">Social / 03</div>
                <div class="footer-col-val"><a href="https://www.linkedin.com/in/shreyas-gharat/" target="_blank" rel="noopener">LinkedIn ↗</a></div>
              </div>
              <div class="footer-col">
                <div class="footer-col-label">Documents / 04</div>
                <div class="footer-col-val">
                  <a href="https://www.shreyasgharat.com/about" target="_top">About</a>&nbsp;&nbsp;&nbsp;·&nbsp;&nbsp;&nbsp;<a href="https://greyt451.github.io/website-design-portfolio/resume/ShreyasGharat_Resume.pdf" target="_blank" rel="noopener" style="text-decoration: underline; white-space: nowrap;">Résumé (PDF)</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-copy-wrap">
            <p class="footer-copy">
              <span style="color: var(--accent);">©</span> 2026 — Shreyas Gharat. All Rights Reserved.
            </p>
          </div>
        </footer>
      `;
    }

    connectedCallback() {
      // Inside a frame (an old Wix page that embeds a GitHub page), the host page already
      // shows the site nav and footer, so this copy stays hidden to avoid a double bar.
      let framed = false;
      try { framed = window.self !== window.top; } catch (e) { framed = true; }
      if (framed && !this.hasAttribute('show-in-frame')) { this.hidden = true; this.style.display = 'none'; return; }
      const page = this.ownerDocument;
      const fonts = page.createElement('template');
      fonts.innerHTML = `
        <link id="sg-footer-fonts-preconnect" rel="preconnect" href="https://fonts.googleapis.com">
        <link id="sg-footer-fonts-static-preconnect" rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link id="sg-footer-fonts-stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@200;300;400;500&family=DM+Mono:wght@300;400&display=swap" rel="stylesheet">
      `;

      for (const link of fonts.content.querySelectorAll('link')) {
        if (!page.getElementById(link.id)) {
          page.head.append(link);
        }
      }
    }
  }

  customElements.define('sg-footer', SgFooter);
})();
