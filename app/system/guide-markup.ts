export const GUIDE_HTML = String.raw`
<header class="masthead">
  <div class="eyebrow-row">
    <span class="type-eyebrow">KISSD Design</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">Source of Truth · v1.0</span>
  </div>
  <h1 class="type-hero masthead-title">
    HOW KISSD<br />
    <span class="magenta">LOOKS &amp; MOVES</span>
  </h1>
  <p class="type-lead masthead-deck">
    Six colors, one typeface, one easing curve, two temperatures.
    Everything here is generated from <code>tokens/</code> in the
    <strong>kissd-design</strong> repo — the website is the reference
    implementation, this page is the human projection.
  </p>
  <div class="guide-tools">
    <label class="token-search-label" for="token-search">
      <span class="type-caption">Search tokens and patterns</span>
      <input id="token-search" class="token-search" type="search" placeholder="Try color, tool, motion, button..." autocomplete="off" />
    </label>
    <p class="type-body-sm note">Use this like a working reference: search, copy tokens, then build from generated CSS instead of memory.</p>
  </div>
</header>

<nav class="toc sticky-toc type-nav-link" aria-label="Design guide sections">
  <a href="#logo">01 Logo</a>
  <a href="#color">02 Color</a>
  <a href="#type">03 Typography</a>
  <a href="#spacing">04 Spacing</a>
  <a href="#motion">05 Motion</a>
  <a href="#icons">06 Icons</a>
  <a href="#patterns">07 Patterns</a>
  <a href="#rules">08 Rules</a>
</nav>

<!-- ============================================================
     01 COLOR
     ============================================================ -->
<section id="logo">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Logo</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">01</span>
  </div>
  <h2 class="type-section-title">THE WORDMARK<br />SPEAKS IN RED</h2>
  <p class="type-body-sm note">
    One drawn wordmark: lowercase <strong>kissd</strong>, hairline strokes, never title case.
    It follows the same pairing law as everything else — <strong>any palette color on black,
    black on color fields, never color-on-color</strong>. Vector master: kissd_logo.ai;
    the canon rasters below are 1000×538 with transparency.
  </p>

  <div class="logo-hero token-searchable" data-search="logo wordmark primary red on black default">
    <img src="/logo/kissd-logo-red.png" alt="kissd wordmark in red on black — the primary colorway" />
    <span class="logo-hero-label"><strong>Primary — red on black.</strong> Red is the wordmark
    color: when KISSD itself is speaking, it speaks in red. The default when nothing else decides.</span>
  </div>

  <h3 class="type-card-title sub">ON BLACK — ANY PALETTE COLOR</h3>
  <div class="logo-grid">
    <div class="logo-card on-black token-searchable" data-search="logo red primary wordmark">
      <img src="/logo/kissd-logo-red.png" alt="kissd wordmark in red" />
      <span class="logo-name">Red — Primary</span>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo off white offwhite system chrome wordmark">
      <img src="/logo/kissd-logo-offwhite.png" alt="kissd wordmark in off-white" />
      <span class="logo-name">Off White — System</span>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo magenta pink wordmark">
      <img src="/logo/kissd-logo-magenta.png" alt="kissd wordmark in magenta" />
      <span class="logo-name">Magenta</span>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo lime acid wordmark">
      <img src="/logo/kissd-logo-lime.png" alt="kissd wordmark in lime" />
      <span class="logo-name">Lime</span>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo grey gray wordmark">
      <img src="/logo/kissd-logo-grey.png" alt="kissd wordmark in grey" />
      <span class="logo-name">Grey</span>
    </div>
  </div>
  <p class="type-caption note">Off-white on black is the system variant — quiet chrome like tool
  surfaces, headers, and footers. Magenta, lime, and grey are expressive: campaign, poster, social.</p>

  <h3 class="type-card-title sub">ON COLOR FIELDS — BLACK ONLY</h3>
  <div class="logo-grid">
    <div class="logo-card on-field token-searchable" data-search="logo black on red field poster" style="background:#FA4900">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on red field" />
      <span class="logo-name">On Red</span>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on magenta field poster" style="background:#FB6DFD">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on magenta field" />
      <span class="logo-name">On Magenta</span>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on lime field poster" style="background:#E1FF1C">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on lime field" />
      <span class="logo-name">On Lime</span>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on grey field poster" style="background:#B5ADA8">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on grey field" />
      <span class="logo-name">On Grey</span>
    </div>
  </div>

  <a class="logo-pack-btn" href="/logo/kissd-logo-pack.zip" download aria-label="Download the logo pack zip with all six colorways">
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg>
    Download the logo pack — six colorways (.zip)
  </a>

  <h3 class="type-card-title sub">MINIMUM SIZE</h3>
  <div class="logo-min token-searchable" data-search="logo minimum size 160px 20mm hairline text wordmark fallback">
    <div class="logo-min-demo">
      <img src="/logo/kissd-logo-offwhite.png" alt="kissd wordmark rendered at the 160px digital minimum" />
      <span class="type-caption" style="color:#B5ADA8">160px — the digital floor</span>
    </div>
    <div class="logo-min-copy">
      <p class="type-body-sm">
        The hairline stroke is 0.66% of the logo’s width. Below ~155px it renders under one
        screen pixel and the mark breaks apart, so the floor is <strong>160px wide on
        screen</strong> and <strong>20mm in print</strong> (hairline ≈ 0.38pt).
      </p>
      <p class="type-body-sm">
        Smaller than that — favicons, badges, dense chrome — switch to the text wordmark:
        <span class="logo-text-fallback">kissd</span>
      </p>
    </div>
  </div>

  <h3 class="type-card-title sub">USE / AVOID</h3>
  <div class="rules-grid">
    <ul class="type-body rules-list">
      <li>Red on black when nothing else decides</li>
      <li>Off-white on black for quiet chrome</li>
      <li>Black wordmark on red, magenta, lime, or grey fields</li>
      <li>Lowercase kissd, always — the mark and the text fallback</li>
      <li>Below 160px / 20mm: switch to the text wordmark</li>
    </ul>
    <ul class="type-body rules-list never">
      <li>Color-on-color — no lime logo on magenta, ever</li>
      <li>Redrawing, stretching, or restyling the mark</li>
      <li>Recoloring outside the six-color palette</li>
      <li>The drawn mark below minimum size</li>
    </ul>
  </div>
</section>

<section id="color">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Color</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">02</span>
  </div>
  <h2 class="type-section-title">SIX COLORS.<br />THAT’S THE WHOLE PALETTE.</h2>

  <div class="swatch-grid">
    <div class="swatch token-searchable" data-search="black #191919" style="background:#191919; border:1px solid rgba(181,173,168,.25)">
      <span class="swatch-name" style="color:#F7F4EB">Black</span>
      <span class="swatch-hex" style="color:#B5ADA8">#191919</span>
      <button class="copy-token" type="button" data-copy="#191919" aria-label="Copy black hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="swatch token-searchable" data-search="red orange kissd #FA4900" style="background:#FA4900">
      <span class="swatch-name" style="color:#191919">Red KISSD <em>orange</em></span>
      <span class="swatch-hex" style="color:#191919">#FA4900</span>
      <button class="copy-token dark" type="button" data-copy="#FA4900" aria-label="Copy red KISSD hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="swatch token-searchable" data-search="magenta pink #FB6DFD" style="background:#FB6DFD">
      <span class="swatch-name" style="color:#191919">Magenta <em>pink</em></span>
      <span class="swatch-hex" style="color:#191919">#FB6DFD</span>
      <button class="copy-token dark" type="button" data-copy="#FB6DFD" aria-label="Copy magenta hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="swatch token-searchable" data-search="lime acid #E1FF1C" style="background:#E1FF1C">
      <span class="swatch-name" style="color:#191919">Lime <em>acid</em></span>
      <span class="swatch-hex" style="color:#191919">#E1FF1C</span>
      <button class="copy-token dark" type="button" data-copy="#E1FF1C" aria-label="Copy lime hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="swatch token-searchable" data-search="off white offwhite #F7F4EB" style="background:#F7F4EB">
      <span class="swatch-name" style="color:#191919">Off White</span>
      <span class="swatch-hex" style="color:#191919">#F7F4EB</span>
      <button class="copy-token dark" type="button" data-copy="#F7F4EB" aria-label="Copy off white hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="swatch token-searchable" data-search="grey gray #B5ADA8" style="background:#B5ADA8">
      <span class="swatch-name" style="color:#191919">Grey</span>
      <span class="swatch-hex" style="color:#191919">#B5ADA8</span>
      <button class="copy-token dark" type="button" data-copy="#B5ADA8" aria-label="Copy grey hex"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
  </div>

  <h3 class="type-card-title sub">ACCENT LOGIC — WHEN TO USE WHICH</h3>
  <p class="type-body-sm note">
    The three accents have <strong>meanings, not vibes</strong>. Pick by asking,
    in order: <strong>1.</strong> Interactive or live? → lime.
    <strong>2.</strong> About people, creators, or a creative-manifesto moment? → magenta.
    <strong>3.</strong> Everything else → red. When in doubt, red.
  </p>
  <div class="accent-grid">
    <div class="accent-card" style="border-top: 3px solid #FA4900">
      <span class="type-card-title" style="color:#FA4900">RED</span>
      <span class="type-eyebrow" style="color:#B5ADA8">The Brand’s Voice</span>
      <p class="type-body-sm">It’s the wordmark color — when KISSD itself speaks, it speaks in red. Identity, structure, wayfinding.</p>
      <ul class="type-body-sm accent-list">
        <li>Eyebrows &amp; labels (sitewide default)</li>
        <li>Index numbers &amp; accent rules</li>
        <li>Text selection, the wordmark</li>
        <li>Work / tech / AI section accent</li>
      </ul>
      <ul class="type-body-sm accent-list never">
        <li>Interactive or "go" states</li>
        <li>People/creator surfaces</li>
      </ul>
    </div>
    <div class="accent-card" style="border-top: 3px solid #E1FF1C">
      <span class="type-card-title" style="color:#E1FF1C">LIME</span>
      <span class="type-eyebrow" style="color:#B5ADA8">The Signal</span>
      <p class="type-body-sm">Highest voltage in the palette. Means "this is on / this responds / go". <strong>Earned by interactivity</strong> — passive lime devalues the signal.</p>
      <ul class="type-body-sm accent-list">
        <li>Button fills &amp; hover reveals</li>
        <li>Active states &amp; live indicators</li>
        <li>CTA emphasis words</li>
        <li>The one stat that must pop</li>
      </ul>
      <ul class="type-body-sm accent-list never">
        <li>Long text or passive decoration</li>
        <li>Backgrounds under off-white type</li>
      </ul>
      <p class="type-caption">Exception: lime may appear in any section — but only in its action role.</p>
    </div>
    <div class="accent-card" style="border-top: 3px solid #FB6DFD">
      <span class="type-card-title" style="color:#FB6DFD">MAGENTA</span>
      <span class="type-eyebrow" style="color:#B5ADA8">The Human Spark</span>
      <p class="type-body-sm">The expressive, playful color — reserved for humans and acts of creation. Keeps creator surfaces distinct from corporate ones.</p>
      <ul class="type-body-sm accent-list">
        <li>Creator &amp; roster surfaces</li>
        <li>Creative-manifesto emphasis<br /><span class="type-caption">(*ADVERTISING GOODBYE*)</span></li>
        <li>Culture &amp; social stats (TikTok)</li>
      </ul>
      <ul class="type-body-sm accent-list never">
        <li>Interactive states (lime’s job)</li>
        <li>Structural labels off people surfaces</li>
        <li>Errors/alerts — KISSD has no error color</li>
      </ul>
    </div>
  </div>
  <p class="type-body-sm note">
    <strong>Composition:</strong> one dominant accent per section (red keeps its
    structural role and lime its action role anywhere). Never more than two accents
    in one composition. On the web, neutrals carry ~90% of the screen — accents are
    punctuation, not paint. Poster mode inverts this with full-bleed color fields.
  </p>

  <h3 class="type-card-title sub">APPROVED BODY / UI PAIRINGS</h3>
  <p class="type-body-sm note">
    Accessibility is part of the system. If the label says <strong>body</strong>, every bit of text in the card uses the actual body-safe foreground. No decorative pale labels. On color fields, body/UI text is <strong>black</strong>. On black, body/UI text is <strong>off-white or grey</strong>.
  </p>
  <div class="pair-grid token-searchable" data-search="approved pairings contrast body ui">
    <div class="pair" style="background:#FA4900;color:#191919"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#FB6DFD;color:#191919"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#E1FF1C;color:#191919"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#B5ADA8;color:#191919"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#F7F4EB;color:#191919"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#191919;color:#F7F4EB; border:1px solid rgba(181,173,168,.25)"><span>Aa</span><small>body</small></div>
    <div class="pair" style="background:#191919;color:#B5ADA8; border:1px solid rgba(181,173,168,.25)"><span>Aa</span><small>muted body</small></div>
  </div>

  <h3 class="type-card-title sub">ACCENT TYPE ON DARK</h3>
  <p class="type-body-sm note">
    Red, magenta, and lime may sit on black for labels, emphasis, and display moments. They are <strong>not</strong> approved long body-copy colors.
  </p>
  <div class="pair-grid compact token-searchable" data-search="approved accent on dark label emphasis display">
    <div class="pair accent-only" style="background:#191919;color:#FA4900; border:1px solid rgba(181,173,168,.25)"><span>Aa</span><small>accent</small></div>
    <div class="pair accent-only" style="background:#191919;color:#FB6DFD; border:1px solid rgba(181,173,168,.25)"><span>Aa</span><small>accent</small></div>
    <div class="pair accent-only" style="background:#191919;color:#E1FF1C; border:1px solid rgba(181,173,168,.25)"><span>Aa</span><small>accent</small></div>
    <div class="pair display-only" style="background:#FA4900;color:#F7F4EB"><span>Aa</span><small>display only</small></div>
  </div>
  <p class="type-caption contrast-note">Contrast guardrail: <code>approvedBody</code> passes 4.5:1 and only contains true body/UI pairs. <code>approvedAccentOnDark</code> is for emphasis on black. <code>approvedDisplay</code> passes 3:1. Off-white on magenta/grey is poster-only/non-UI and intentionally excluded from these approved grids.</p>

  <h3 class="type-card-title sub red">FORBIDDEN PAIRINGS</h3>
  <p class="type-body-sm note">All color-on-color type is out — including pairs the 2025 brand book allowed (magenta-on-red, grey-on-lime, etc.). <code>tokens/semantic.json</code> encodes the full list; agents and /brand-check reject these mechanically.</p>
  <div class="pair-grid">
    <div class="pair banned" style="background:#FA4900"><span style="color:#FB6DFD">Aa</span></div>
    <div class="pair banned" style="background:#FB6DFD"><span style="color:#FA4900">Aa</span></div>
    <div class="pair banned" style="background:#E1FF1C"><span style="color:#B5ADA8">Aa</span></div>
    <div class="pair banned" style="background:#B5ADA8"><span style="color:#E1FF1C">Aa</span></div>
    <div class="pair banned" style="background:#E1FF1C"><span style="color:#FB6DFD">Aa</span></div>
    <div class="pair banned" style="background:#FA4900"><span style="color:#E1FF1C">Aa</span></div>
    <div class="pair banned" style="background:#E1FF1C"><span style="color:#F7F4EB">Aa</span></div>
    <div class="pair banned" style="background:#FB6DFD"><span style="color:#B5ADA8">Aa</span></div>
  </div>

  <h3 class="type-card-title sub">ALPHA SCALE</h3>
  <p class="type-caption section-context">Web only</p>
  <p class="type-body-sm note">Brand colors may be tinted on the web at these steps only: 10 · 15 · 20 · 40 · 60 · 80 · 90. Hairlines are grey/15. Poster mode uses solid color, no tints.</p>
  <div class="alpha-row">
    <div class="alpha" style="background:rgba(250,73,0,.10)">10</div>
    <div class="alpha" style="background:rgba(250,73,0,.15)">15</div>
    <div class="alpha" style="background:rgba(250,73,0,.20)">20</div>
    <div class="alpha" style="background:rgba(250,73,0,.40)">40</div>
    <div class="alpha" style="background:rgba(250,73,0,.60)">60</div>
    <div class="alpha" style="background:rgba(250,73,0,.80)">80</div>
    <div class="alpha" style="background:rgba(250,73,0,.90)">90</div>
  </div>
</section>

<!-- ============================================================
     02 TYPOGRAPHY
     ============================================================ -->
<section id="type">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Typography</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">03</span>
  </div>
  <h2 class="type-section-title">HELVETICA NEUE.<br />LIGHT DISPLAY. CLEAR HIERARCHY.</h2>
  <p class="type-intro" style="max-width:var(--kissd-measure-intro)">
    Surface decides type. Brand/display surfaces can use uppercase Light (300) at scale.
    Tool surfaces, docs, dashboards, and agent-generated workspaces default to sentence case,
    clearer Regular (400) UI text, and the generated <code>.tool-*</code> classes.
    <strong>Body-size text on solid color backgrounds always uses Regular</strong> — Light strokes disappear
    against saturated color. The website type scale remains canon for brand/display web surfaces.
  </p>

  <!-- Each specimen renders with the real .type-* class from kissd.css,
       so this page can never drift from the tokens. -->
  <div class="specimen token-searchable" data-search="helvetica neue light 300 display uppercase">
    <div class="spec-meta type-caption">type-hero · 48/120px · 300 · lh 0.85 · ls 0.01em</div><button class="copy-token" type="button" data-copy="type-hero" aria-label="Copy type-hero class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-hero">DISPLAY HEADLINE</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-section-title · 30/60px · 300 · lh 1 · ls 0.015em</div><button class="copy-token" type="button" data-copy="type-section-title" aria-label="Copy type-section-title class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-section-title">THE PROOF</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-card-title-lg · 30/48px · 300 · lh 0.95</div><button class="copy-token" type="button" data-copy="type-card-title-lg" aria-label="Copy type-card-title-lg class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-card-title-lg">CIVIC HYBRID LAUNCH</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-card-title · 20/28px · 400 · lh 1.1</div><button class="copy-token" type="button" data-copy="type-card-title" aria-label="Copy type-card-title class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-card-title">CREATOR MARKETING</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-stat-display · 48/72px · 300 · lh 1</div><button class="copy-token" type="button" data-copy="type-stat-display" aria-label="Copy type-stat-display class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-stat-display">179M+</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-eyebrow · 12px · 400 · ls 0.115em · red default</div><button class="copy-token" type="button" data-copy="type-eyebrow" aria-label="Copy type-eyebrow class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-eyebrow">Who We Are</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-lead · 18/23px · 300 · lh 1.55</div><button class="copy-token" type="button" data-copy="type-lead" aria-label="Copy type-lead class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-lead" style="max-width:640px">kissd is a unique fusion of creativity and technology, combining creative brilliance with production expertise and the power of AI.</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-body · 16/17px · 300 · lh 1.6</div><button class="copy-token" type="button" data-copy="type-body" aria-label="Copy type-body class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-body" style="max-width:640px">We’re not for every brand. We’re for the ones that are tired of safe, slow, and forgettable. If that sounds like you, we should probably talk.</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-caption · 12/14px · 300 · ls 0.075em · grey</div><button class="copy-token" type="button" data-copy="type-caption" aria-label="Copy type-caption class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-caption">Made with noise in Los Angeles.</div>
  </div>

  <h3 class="type-card-title sub">VARIANTS — RENDERED, NOT LISTED</h3>
  <p class="type-body-sm note">
    Variants override the parent’s variables — use both classes together
    (<code>class="type-hero type-hero-page"</code>). A few at true size; the full list
    lives in <code>tokens/core.json → type.variants</code>.
  </p>

  <div class="specimen token-searchable" data-search="variant hero page 96">
    <div class="spec-meta type-caption">type-hero-page · of hero · md 96px</div><button class="copy-token" type="button" data-copy="type-hero-page" aria-label="Copy type-hero-page class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-hero type-hero-page">PAGE TITLE</div>
  </div>
  <div class="specimen token-searchable" data-search="variant hero detail 72">
    <div class="spec-meta type-caption">type-hero-detail · of hero · md 72px</div><button class="copy-token" type="button" data-copy="type-hero-detail" aria-label="Copy type-hero-detail class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-hero type-hero-detail">DETAIL HERO</div>
  </div>
  <div class="specimen token-searchable" data-search="variant hero 404 200">
    <div class="spec-meta type-caption">type-hero-404 · of hero · 120/200px · leading 1</div><button class="copy-token" type="button" data-copy="type-hero-404" aria-label="Copy type-hero-404 class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-hero type-hero-404">404</div>
  </div>
  <div class="specimen token-searchable" data-search="variant card title xl 60">
    <div class="spec-meta type-caption">type-card-title-lg-xl · of card-title-lg · 36/60px</div><button class="copy-token" type="button" data-copy="type-card-title-lg-xl" aria-label="Copy type-card-title-lg-xl class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-card-title-lg type-card-title-lg-xl">FEATURED WORK</div>
  </div>
  <div class="specimen token-searchable" data-search="variant eyebrow extra loose tracking 0.28em">
    <div class="spec-meta type-caption">type-eyebrow-extra-loose · of eyebrow · 11px · ls 0.28em</div><button class="copy-token" type="button" data-copy="type-eyebrow-extra-loose" aria-label="Copy type-eyebrow-extra-loose class name"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    <div class="type-eyebrow type-eyebrow-extra-loose">Section Marker</div>
  </div>
</section>

<!-- ============================================================
     03 SPACING
     ============================================================ -->
<section id="spacing">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Spacing &amp; Layout</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">04</span>
  </div>
  <h2 class="type-section-title">ONE RHYTHM</h2>
  <table class="token-table type-body-sm">
    <tr><td><code>pagePadX</code></td><td>24px → 64px</td><td>horizontal padding on every section (px-6 md:px-16)</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.pagePadX" aria-label="Copy spacing.pagePadX token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>sectionPadY</code></td><td>64px → 96px</td><td>standard section (py-16 md:py-24)</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.sectionPadY" aria-label="Copy spacing.sectionPadY token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>sectionFeaturePadY</code></td><td>96px → 128px</td><td>feature sections — About, CTA (py-24 md:py-32)</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.sectionFeaturePadY" aria-label="Copy spacing.sectionFeaturePadY token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>navOffsetTop</code></td><td>92px</td><td>every page root clears the fixed navbar (pt-[92px])</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.navOffsetTop" aria-label="Copy spacing.navOffsetTop token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>cardPad</code></td><td>24px → 32px</td><td>card interior (p-6 md:p-8)</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.cardPad" aria-label="Copy spacing.cardPad token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>gap.card</code></td><td>24px</td><td>card grids (gap-6); tight variant 16px</td><td class="row-action"><button class="copy-token" type="button" data-copy="gap.card" aria-label="Copy gap.card token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>gap.columns</code></td><td>40px</td><td>two-column editorial layouts (gap-10)</td><td class="row-action"><button class="copy-token" type="button" data-copy="gap.columns" aria-label="Copy gap.columns token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>stackGap</code></td><td>40px</td><td>minimum vertical gap between sibling content blocks in a section — text never touches the grid/media below it. Tighten to 12px only for heading → supporting-note pairs</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.stackGap" aria-label="Copy spacing.stackGap token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>eyebrowMarginBottom</code></td><td>16px</td><td>eyebrow → headline (mb-4)</td><td class="row-action"><button class="copy-token" type="button" data-copy="spacing.eyebrowMarginBottom" aria-label="Copy spacing.eyebrowMarginBottom token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>radii.card</code></td><td>0.25rem</td><td>cards &amp; media (rounded-sm); pills are full</td><td class="row-action"><button class="copy-token" type="button" data-copy="radii.card" aria-label="Copy radii.card token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
    <tr><td><code>border.hairline</code></td><td>grey / 15</td><td>resting borders &amp; dividers</td><td class="row-action"><button class="copy-token" type="button" data-copy="border.hairline" aria-label="Copy border.hairline token"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button></td></tr>
  </table>
</section>

<!-- ============================================================
     04 MOTION
     ============================================================ -->
<section id="motion">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Motion</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">05</span>
  </div>
  <h2 class="type-section-title">ONE CURVE,<br />FOUR SPEEDS</h2>
  <p class="type-intro" style="max-width:var(--kissd-measure-intro)">
    Everything eases with <code>cubic-bezier(0.22, 1, 0.36, 1)</code> — fast out,
    long settle. Marquees and spins are linear. Durations: micro 0.3s (hovers) ·
    base 0.5s (most transitions) · slow 0.7s (large media) · reveal 0.9s (headlines).
  </p>

  <div class="demo-grid">
    <div class="demo-card token-searchable" data-search="easing curve cubic-bezier 0.22 1 0.36 1 fast out long settle">
      <span class="demo-label type-caption">The curve · cubic-bezier(0.22, 1, 0.36, 1)</span>
      <svg class="easing-plot" viewBox="0 0 120 88" aria-label="Easing curve plot" role="img">
        <line x1="0" y1="84" x2="120" y2="84" stroke="rgba(181,173,168,0.25)" stroke-width="1" />
        <line x1="0" y1="4" x2="120" y2="4" stroke="rgba(181,173,168,0.25)" stroke-width="1" stroke-dasharray="3 3" />
        <path d="M0,84 C26.4,4 43.2,4 120,4" fill="none" stroke="#FA4900" stroke-width="2" />
      </svg>
      <button class="copy-token" type="button" data-copy="cubic-bezier(0.22, 1, 0.36, 1)" aria-label="Copy the easing curve value"><svg class="ico-main" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5h-6a1 1 0 0 0-1 1v6" /></svg><svg class="ico-check" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg></button>
    </div>
    <div class="demo-card token-searchable" data-search="marquee linear 38s ticker">
      <span class="demo-label type-caption">Marquee · linear · 38s loop</span>
      <div class="marquee-demo" aria-hidden="true">
        <div class="marquee-track type-eyebrow">ADVERTISING GOODBYE · TOP OF MIND, BY INSTINCT · ADVERTISING GOODBYE · TOP OF MIND, BY INSTINCT ·&nbsp;</div>
      </div>
    </div>

    <!-- Live demos: hover each card -->
    <div class="demo-card">
      <span class="demo-label type-caption">Underline hover</span>
      <a class="demo-underline type-body" href="#motion">hello@kissd.com</a>
    </div>
    <div class="demo-card demo-fill-host">
      <span class="demo-label type-caption">Button fill sweep</span>
      <button class="demo-fill type-button"><span>START A PROJECT</span></button>
    </div>
    <div class="demo-card demo-border-host">
      <span class="demo-label type-caption">Card hover · border → accent/40 + lift</span>
      <div class="demo-mini-card">
        <span class="type-card-title-sm">AI INNOVATION</span>
      </div>
    </div>
    <div class="demo-card">
      <span class="demo-label type-caption">Scroll reveal · y:24 · stagger 0.07 · viewport 0.25</span>
      <span class="type-body-sm">FadeUp / StaggerGroup in <code>FadeUp.tsx</code></span>
    </div>
  </div>
</section>

<!-- ============================================================
     05 ICONS
     ============================================================ -->
<section id="icons">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Icons</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">06</span>
  </div>
  <h2 class="type-section-title">LINE-ART FAMILY</h2>
  <p class="type-intro" style="max-width:var(--kissd-measure-intro)">
    Eight custom marks: starburst, lips/fangs, robot, rock-hand, eye, eggs, lips, frog.
    Thicker stroke at small sizes, thinner at large (brand book rule).
    Inline with type, icons share the cap-height of adjacent all-caps text.
    The starburst spins (14s linear) when decorative.
  </p>
  <div class="icon-grid">
    <div class="icon-cell token-searchable" data-search="icon starburst" style="color:#E1FF1C">
      <svg class="guide-icon spin" viewBox="186 276 240 240" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="starburst icon" role="img"><g> <line x1="306" y1="507.88" x2="306" y2="418.38"/> </g> <g> <line x1="250.06" y1="492.89" x2="294.81" y2="415.38"/> </g> <g> <line x1="209.11" y1="451.94" x2="286.62" y2="407.19"/> </g> <g> <line x1="194.12" y1="396" x2="283.63" y2="396"/> </g> <g> <line x1="209.11" y1="340.06" x2="286.62" y2="384.81"/> </g> <g> <line x1="250.06" y1="299.11" x2="294.81" y2="376.62"/> </g> <g> <line x1="306" y1="284.12" x2="306" y2="373.62"/> </g> <g> <line x1="361.94" y1="299.11" x2="317.19" y2="376.62"/> </g> <g> <line x1="402.89" y1="340.06" x2="325.38" y2="384.81"/> </g> <g> <line x1="417.88" y1="396" x2="328.37" y2="396"/> </g> <g> <line x1="402.89" y1="451.94" x2="325.38" y2="407.19"/> </g> <g> <line x1="361.94" y1="492.89" x2="317.19" y2="415.38"/> </g></svg>
      <span class="icon-name type-caption">starburst</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon lips-fangs" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="175 318 261 172" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="lips-fangs icon" role="img"><path d="M306.35,424.13c-9.16.24-18.33-.09-27.44-1-21.13-2.11-41.97-7.32-61.52-15.63,21.12-20.81,51.12-33.91,80.85-36.53,4.5-.4,9.02-.4,13.52,0,29.73,2.62,59.73,15.72,80.85,36.53-19.55,8.32-40.39,13.53-61.52,15.63-9.11.91-18.28,1.24-27.44,1"/> <path d="M306,481.41c59.24.07,111.13-18.94,122.04-79.98,1.96-10.99-18.53-47.86-50.81-66.08-45.64-25.76-71.23,10.97-71.23,10.97,0,0-25.59-36.73-71.23-10.97-32.28,18.22-52.78,55.09-50.81,66.08,10.91,61.04,62.81,80.05,122.04,79.98"/> <polyline points="244.04 389.23 271.08 409.64 280.24 374.81"/> <polyline points="365.96 389.23 338.92 409.64 329.76 374.81"/></svg>
      <span class="icon-name type-caption">lips-fangs</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon robot" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="188 276 236 240" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="robot icon" role="img"><rect x="196.06" y="350.19" width="219.87" height="157.69" rx="19.11" ry="19.11"/> <rect x="242.77" y="434.05" width="126.47" height="39.29" rx="19.65" ry="19.65"/> <rect x="265.85" y="284.12" width="80.29" height="39.29" rx="19.65" ry="19.65"/> <rect x="328.31" y="379.81" width="53.06" height="29.71" rx="14.86" ry="14.86"/> <rect x="230.62" y="379.81" width="53.06" height="29.71" rx="14.86" ry="14.86"/> <line x1="273.01" y1="435.09" x2="273.01" y2="473.35"/> <line x1="308.59" y1="435.09" x2="308.59" y2="473.35"/> <line x1="344.16" y1="435.09" x2="344.16" y2="472.11"/> <line x1="306" y1="323.42" x2="306" y2="350.28"/></svg>
      <span class="icon-name type-caption">robot</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon rock-hand" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="182 276 246 240" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="rock-hand icon" role="img"><path d="M358.71,369.45v119.16c0,10.64-8.63,19.26-19.26,19.26h-129.63c-10.64,0-19.26-8.63-19.26-19.26v-119.16"/> <path d="M190.54,383.42v-78.28c0-11.61,9.41-21.02,21.02-21.02h0c11.61,0,21.02,9.41,21.02,21.02v78.28"/> <path d="M316.67,383.42v-78.28c0-11.61,9.41-21.02,21.02-21.02h0c11.61,0,21.02,9.41,21.02,21.02v78.28"/> <path d="M224.98,379.67h78.28v42.04h-78.28c-11.6,0-21.02-9.42-21.02-21.02h0c0-11.6,9.42-21.02,21.02-21.02Z" transform="translate(-147.09 654.3) rotate(-90)"/> <path d="M267.02,379.67h78.28v42.04h-78.28c-11.6,0-21.02-9.42-21.02-21.02h0c0-11.6,9.42-21.02,21.02-21.02Z" transform="translate(-105.05 696.34) rotate(-90)"/> <path d="M358.71,407.65l25.81-25.81c8.21-8.21,21.52-8.21,29.73,0h0c8.21,8.21,8.21,21.52,0,29.73l-55.35,55.35-.19-59.27Z"/></svg>
      <span class="icon-name type-caption">rock-hand</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon eye" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="165 308 281 175" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="eye icon" role="img"><path d="M306,475.11c65.12,0,119.46-33.94,132.22-79.11-12.75-45.17-67.1-79.11-132.22-79.11s-119.46,33.94-132.22,79.11c12.75,45.17,67.1,79.11,132.22,79.11Z"/> <circle cx="306" cy="396" r="58.11"/> <circle cx="306" cy="396" r="25.61"/></svg>
      <span class="icon-name type-caption">eye</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon eggs" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="196 308 219 176" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="eggs icon" role="img"><g> <ellipse cx="255.03" cy="396" rx="50.27" ry="79.84"/> <ellipse cx="281.5" cy="396" rx="23.8" ry="37.79"/> </g> <g> <ellipse cx="356.97" cy="396" rx="50.27" ry="79.84"/> <ellipse cx="383.45" cy="396" rx="23.8" ry="37.79"/> </g></svg>
      <span class="icon-name type-caption">eggs</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon lips" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="175 318 261 172" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="lips icon" role="img"><path d="M306,481.41c59.24.07,111.13-18.94,122.04-79.98,1.96-10.99-18.53-47.86-50.81-66.08-45.64-25.76-71.23,10.97-71.23,10.97,0,0-25.59-36.73-71.23-10.97-32.28,18.22-52.78,55.09-50.81,66.08,10.91,61.04,62.81,80.05,122.04,79.98"/> <g> <g> <path d="M283.67,389.84c6.28-3.05,13.96-4.98,22.33-5.35"/> <path d="M209.31,404.75h30.25c9.19,0,18.25-2.12,26.48-6.19l17.63-8.72"/> </g> <g> <path d="M328.33,389.84c-6.28-3.05-13.96-4.98-22.33-5.35"/> <path d="M402.69,404.75h-30.25c-9.19,0-18.25-2.12-26.48-6.19l-17.63-8.72"/> </g> </g> <g> <g> <path d="M328.33,419.67c-6.28,3.05-13.96,4.98-22.33,5.35"/> <path d="M402.69,404.75h-30.25c-9.19,0-18.25,2.12-26.48,6.19l-17.63,8.72"/> </g> <g> <path d="M283.67,419.67c6.28,3.05,13.96,4.98,22.33,5.35"/> <path d="M209.31,404.75h30.25c9.19,0,18.25,2.12,26.48,6.19l17.63,8.72"/> </g> </g></svg>
      <span class="icon-name type-caption">lips</span>
    </div>
    <div class="icon-cell token-searchable" data-search="icon frog" style="color:#F7F4EB">
      <svg class="guide-icon" viewBox="209 304 191 183" fill="none" stroke="currentColor" stroke-width="2" stroke-miterlimit="10" aria-label="frog icon" role="img"><path d="M270.67,402.97c26.87,1.88,51.02,27.88,54.66,58.83h11.33c6.88,0,12.46,6.47,12.46,14.46h0v3.09"/> <circle cx="316.3" cy="336.54" r="10.32"/> <path d="M217.27,413.23c0-41.61,33.73-75.35,75.35-75.35h0c0-13.97,10.67-25.29,23.82-25.29s23.82,11.32,23.82,25.29c0,.03,0,.07,0,.1l36.05,6.99c14.43,2.8,19.74,20.68,9.18,30.9l-38.23,36.98,23.07,50.5h14.09c4.16,0,7.54,3.58,7.54,8.01v8.01h-59.86l18.96.05c-35.13-.01-80.88-.02-107.59-.03-15.39,0-27.53-14.04-26.08-30.31l-.12-35.83Z"/></svg>
      <span class="icon-name type-caption">frog</span>
    </div>
  </div>
  <a class="logo-pack-btn" href="/icons/kissd-icon-pack.zip" download aria-label="Download the icon pack zip with all eight marks">
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg>
    Download the icon pack — eight marks (.zip)
  </a>
  <p class="type-body-sm note">Canon SVGs live in <code>public/icons/</code> (paths in <code>tokens → icons.assets</code>):
  tight viewBoxes, <code>stroke: currentColor</code> at width 2 — the thin cut for large sizes; use a heavier stroke below ~48px.</p>
</section>

<!-- ============================================================
     06 PATTERNS
     ============================================================ -->
<section id="patterns">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Patterns</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">07</span>
  </div>
  <h2 class="type-section-title">USE THESE<br />PATTERNS FIRST</h2>
  <div class="pattern-grid">
    <div class="pattern-card"><span class="type-card-title-sm">EYEBROW ROW</span><p class="type-body-sm">LABEL — rule — 01. Accent color, hairline rule at /40, numbered index.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">EDITORIAL SPINE</span><p class="type-body-sm">One left edge anchors eyebrow → headline → rule → deck → divider. No floating columns.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">ACCENT-LINE SYNTAX</span><p class="type-body-sm">CMS headlines: a line wrapped in *asterisks* renders in the section accent color.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">MASKED-RISE REVEAL</span><p class="type-body-sm">Headlines rise from y:110% inside overflow-hidden wrappers, stagger 0.12.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">LOGO MARQUEE</span><p class="type-body-sm">Duplicated list, 38s linear loop, edge fades, equal slots + per-logo optical scale.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">DITHERING BG</span><p class="type-body-sm">Animated Bayer-dither canvas behind feature sections. Poster energy only.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">STAT CARD</span><p class="type-body-sm">Spring count-up 1.4s, underline draws at 1.2s, grey eyebrow label.</p></div>
    <div class="pattern-card"><span class="type-card-title-sm">SMART QUOTES</span><p class="type-body-sm">All CMS copy auto-converts straight quotes to typographer’s marks at render.</p></div>
  </div>
  <p class="type-body-sm note">Canonical implementations linked in <code>patterns/README.md</code>.</p>
</section>

<!-- ============================================================
     07 RULES & MODES
     ============================================================ -->
<section id="rules">
  <div class="eyebrow-row">
    <span class="type-eyebrow">Rules &amp; Modes</span>
    <span class="rule"></span>
    <span class="type-eyebrow dim">08</span>
  </div>
  <h2 class="type-section-title">TWO TEMPERATURES</h2>
  <div class="mode-grid">
    <div class="mode-card poster-card">
      <span class="type-eyebrow" style="color:#191919">Poster Mode</span>
      <p class="type-body" style="color:#191919">Campaigns, decks, social. Full volume: solid color fields, giant type (leading may tighten to 0.7), icons as heroes. No alpha tints.</p>
    </div>
    <div class="mode-card tool-mode-card">
      <span class="type-eyebrow" style="color:#B5ADA8">Tool Mode</span>
      <p class="type-body">Dashboards &amp; internal apps. Calm: grey/offwhite carry the UI, one accent max, micro-motion only. KISSD without the megaphone.</p>
    </div>
  </div>

  <div class="tool-surface tool-preview token-searchable" data-search="tool mode tool-card tool-input tool-button sentence case">
    <div class="tool-card">
      <span class="tool-eyebrow">Tool mode preview</span>
      <h3 class="tool-heading">Generate campaign copy, then compare it clearly</h3>
      <p class="tool-body tool-muted">This uses generated <code>.tool-*</code> classes: sentence case, warm panels, one orange accent, readable form controls.</p>
      <label class="tool-label" for="tool-preview-input">Brief</label>
      <input id="tool-preview-input" class="tool-input" value="Launch copy for a social-first creative system" />
      <div class="tool-preview-actions">
        <button class="tool-button-primary" type="button">Generate</button>
        <button class="tool-button-secondary" type="button">Save preset</button>
      </div>
    </div>
  </div>

  <h3 class="type-card-title sub">USE / AVOID</h3>
  <div class="rules-grid">
    <ul class="type-body rules-list">
      <li>Dark backgrounds by default</li>
      <li>Surface decides type: uppercase for display, sentence case for tools</li>
      <li>One accent color per section</li>
      <li>If a card says body, every visible text element must be body-safe</li>
      <li>Pill controls live in open space — action rows, side rails — never inline, never inside small tiles (use a compact icon there)</li>
      <li>"KISSD" in prose, "kissd" for wordmark/domain contexts</li>
      <li>Curly apostrophes: use THAT’S / U+2019, not ASCII or prime marks</li>
    </ul>
    <ul class="type-body rules-list never">
      <li>New colors or gradients</li>
      <li>Forbidden pairings (see 02 Color)</li>
      <li>Pale decorative labels inside body-safe cards</li>
      <li>Inline pill buttons or tags in heading/prose text</li>
      <li>AI-SaaS gradient sludge</li>
      <li>Brutalist crowding / tight tracking</li>
      <li>Line-height 0.7 on the web</li>
      <li>Freestyling KISSD from memory</li>
    </ul>
  </div>
</section>

<footer class="guide-footer">
  <span class="type-caption">KISSD Design · generated from <a href="https://github.com/kissdstudio/kissd-design">kissdstudio/kissd-design</a></span>
  <span class="type-caption">Guide source: <code>app/system/guide-markup.ts</code> · tokens: <code>tokens/*.json</code> → npm run build</span>
</footer>


`
