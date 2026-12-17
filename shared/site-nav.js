(() => {
  if (customElements.get('sg-nav')) return;

  // Supply only missing document defaults. CSS handles breakpoint changes.
  const phone = '(width < 48rem)';
  const root = getComputedStyle(document.documentElement);
  const edges = [
    ['--site-left', '12.64vw'],
    ['--site-right', '13.2vw'],
  ].filter(([name]) => !root.getPropertyValue(name).trim());
  const defaults = document.createElement('style');
  defaults.textContent = `
    :where(:root) {
      ${edges.map(([name, value]) => `${name}: ${value};`).join(' ')}
      --site-menu-height: 44px;
    }
    @media ${phone} {
      :where(:root) { ${edges.map(([name]) => `${name}: 27px;`).join(' ')} }
    }
  `;
  document.head.prepend(defaults);

  class SgNav extends HTMLElement {
    constructor() {
      super();
      const shadow = this.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          :host {
            all: initial;
            display: block;
            width: 100%;
            overflow: visible;
          }
          *, *::before, *::after { box-sizing: border-box; }
          .site-nav {
            position: relative; z-index: 4;
            display: flex; align-items: center; justify-content: space-between;
            padding-inline: var(--site-left) var(--site-right);
            background: #121212; color: #fff; font: 400 13px/1.4 'Inter', Arial, sans-serif;
          }
          .site-nav a { display: flex; align-items: center; color: inherit; text-decoration: none; }
          .site-nav a:hover { text-decoration: underline 1px; text-underline-offset: 4px; }
          .site-nav :focus-visible { outline: 2px solid white; outline-offset: 2px; }
          .site-brand { gap: 17px; min-height: 48px; font-size: 12px; }
          .site-toggle { display: none; }
          #site-links { display: flex; gap: 58px; color: #e9e9e9; letter-spacing: .65px; }
          #site-links a { min-height: 40px; }
          @media ${phone} {
            .site-brand { min-height: 72px; gap: 23px; }
            .site-toggle {
              display: grid; place-items: center; width: 27px; height: 27px; position: relative;
              border: 0; padding: 0; color: inherit; background: transparent; cursor: pointer;
            }
            .site-toggle::before { content: ""; position: absolute; inset: -9px; }
            .site-toggle[aria-expanded="false"] + #site-links { display: none; }
            #site-links {
              position: absolute; inset: 100% 0 auto; background: inherit;
              padding-inline: inherit; justify-content: space-between; gap: 1rem;
            }
            #site-links a { min-height: var(--site-menu-height); }
          }
        </style>
        <nav class="site-nav" aria-label="Site">
          <a class="site-brand" href="https://www.shreyasgharat.com" target="_top">
            <svg preserveAspectRatio="xMidYMid meet" data-bbox="8 8 330 330" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 346 346" height="27" width="27" data-type="ugc" role="presentation" aria-hidden="true" aria-label="">
                <g>
                    <path stroke-width="16" stroke="#ffffff" d="M8 8h330v330H8V8Z" fill="none"></path>
                    <path fill="#ffffff" d="M156.454 200.24c0-2.683-.418-5.068-1.253-7.155-.775-2.087-2.176-3.995-4.203-5.725-2.028-1.729-4.89-3.398-8.587-5.008-3.637-1.67-8.288-3.369-13.953-5.099-6.201-1.908-11.925-4.024-17.172-6.35-5.188-2.385-9.72-5.128-13.596-8.229-3.875-3.16-6.886-6.767-9.033-10.822-2.147-4.114-3.22-8.855-3.22-14.221 0-5.307 1.103-10.137 3.31-14.49 2.265-4.353 5.455-8.109 9.57-11.269 4.174-3.22 9.093-5.695 14.757-7.424 5.665-1.789 11.926-2.683 18.783-2.683 9.66 0 17.978 1.788 24.954 5.366 7.036 3.578 12.433 8.378 16.189 14.4 3.817 6.023 5.725 12.671 5.725 19.946h-22.271c0-4.293-.925-8.08-2.773-11.359-1.789-3.34-4.532-5.963-8.229-7.871-3.637-1.908-8.258-2.862-13.863-2.862-5.307 0-9.719.805-13.237 2.415-3.519 1.61-6.142 3.786-7.871 6.529-1.73 2.743-2.594 5.843-2.594 9.302 0 2.444.566 4.681 1.699 6.708 1.133 1.968 2.862 3.816 5.188 5.545 2.325 1.67 5.247 3.25 8.765 4.741 3.518 1.49 7.662 2.921 12.433 4.293 7.214 2.146 13.505 4.532 18.872 7.155 5.366 2.564 9.838 5.486 13.416 8.765 3.578 3.28 6.261 7.007 8.05 11.181 1.789 4.114 2.683 8.795 2.683 14.042 0 5.486-1.103 10.435-3.309 14.847-2.207 4.353-5.367 8.08-9.481 11.181-4.055 3.041-8.944 5.396-14.669 7.065-5.664 1.61-11.985 2.415-18.961 2.415a69.62 69.62 0 0 1-18.515-2.504c-6.022-1.67-11.508-4.204-16.457-7.603-4.95-3.458-8.885-7.751-11.806-12.879-2.922-5.188-4.383-11.24-4.383-18.157h22.45c0 4.234.715 7.841 2.147 10.823 1.49 2.981 3.547 5.426 6.171 7.334 2.624 1.848 5.665 3.22 9.123 4.114 3.518.895 7.275 1.342 11.27 1.342 5.247 0 9.63-.746 13.148-2.236 3.577-1.491 6.261-3.578 8.049-6.261 1.789-2.683 2.684-5.784 2.684-9.302Z"></path>
                    <path fill="#ffffff" d="M256.535 167.236v49.729c-1.848 2.445-4.74 5.128-8.676 8.05-3.875 2.862-9.033 5.337-15.473 7.424-6.44 2.087-14.46 3.13-24.06 3.13-8.169 0-15.652-1.371-22.45-4.114-6.797-2.802-12.671-6.887-17.62-12.253-4.889-5.367-8.675-11.896-11.359-19.588-2.683-7.752-4.025-16.577-4.025-26.475v-9.034c0-9.838 1.223-18.603 3.668-26.295 2.504-7.752 6.082-14.311 10.733-19.678 4.65-5.366 10.255-9.421 16.815-12.164 6.618-2.802 14.101-4.203 22.449-4.203 10.674 0 19.499 1.788 26.475 5.366 7.036 3.518 12.462 8.408 16.278 14.669 3.817 6.26 6.232 13.416 7.245 21.466h-22.002c-.716-4.532-2.117-8.587-4.204-12.164-2.027-3.578-4.949-6.381-8.765-8.408-3.757-2.087-8.646-3.13-14.669-3.13-5.187 0-9.749.983-13.684 2.951-3.936 1.968-7.215 4.86-9.839 8.676-2.564 3.816-4.502 8.467-5.814 13.953-1.312 5.486-1.967 11.747-1.967 18.783v9.212c0 7.155.745 13.506 2.236 19.051 1.55 5.546 3.756 10.226 6.618 14.042 2.922 3.817 6.47 6.709 10.644 8.676 4.174 1.908 8.884 2.862 14.132 2.862 5.128 0 9.331-.417 12.611-1.252 3.279-.894 5.873-1.938 7.781-3.13 1.968-1.252 3.489-2.445 4.562-3.578v-25.848h-27.101v-16.726h49.461Z"></path>
                </g>
            </svg>
            Shreyas Gharat
          </a>
          <button class="site-toggle" type="button" aria-label="Menu" aria-controls="site-links" aria-expanded="false">
            <svg width="27" height="27" viewBox="0 0 27 27" aria-hidden="true">
              <path d="M0 5.5H27 M0 13.5H27 M0 21.5H27" stroke="currentColor" stroke-width="1.4"/>
            </svg>
          </button>
          <div id="site-links">
            <a href="https://www.shreyasgharat.com" target="_top">Home</a>
            <a href="https://www.shreyasgharat.com/about" target="_top">Info</a>
            <a href="https://www.shreyasgharat.com/fun" target="_top">Fun</a>
          </div>
        </nav>
      `;

      const toggle = shadow.querySelector('.site-toggle');
      this.setOpen = open => {
        toggle.setAttribute('aria-expanded', String(open));
        this.toggleAttribute('menu-open', open);
        if (open) {
          this.ownerDocument.addEventListener('click', dismiss);
          this.ownerDocument.addEventListener('keyup', dismiss);
        } else {
          this.ownerDocument.removeEventListener('click', dismiss);
          this.ownerDocument.removeEventListener('keyup', dismiss);
        }
      };

      // Wait for the click before moving any controls below the menu.
      const dismiss = event => {
        if ((event.type === 'click' || event.key === 'Tab') && !event.composedPath().includes(this)) {
          this.setOpen(false);
        }
      };
      shadow.addEventListener('keydown', event => {
        if (event.key === 'Escape' && this.hasAttribute('menu-open')) {
          this.setOpen(false);
          toggle.focus();
        }
      });
      toggle.addEventListener('click', () => {
        toggle.focus({ preventScroll: true });
        this.setOpen(!this.hasAttribute('menu-open'));
      });
    }

    connectedCallback() {
      // Inside a frame (an old Wix page that embeds a GitHub page), the host page already
      // shows the site nav and footer, so this copy stays hidden to avoid a double bar.
      let framed = false;
      try { framed = window.self !== window.top; } catch (e) { framed = true; }
      if (framed && !this.hasAttribute('show-in-frame')) { this.hidden = true; this.style.display = 'none'; return; }
      const page = this.ownerDocument;
      if (page.getElementById('sg-nav-fonts-stylesheet')) return;
      const link = page.createElement('link');
      link.id = 'sg-nav-fonts-stylesheet';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap';
      page.head.append(link);
    }

    disconnectedCallback() {
      this.setOpen(false);
    }
  }

  customElements.define('sg-nav', SgNav);
})();
