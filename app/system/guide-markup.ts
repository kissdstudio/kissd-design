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
    <a class="copy-token" href="/logo/kissd-logo-red.png" download aria-label="Download the red logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
  </div>

  <h3 class="type-card-title sub">ON BLACK — ANY PALETTE COLOR</h3>
  <div class="logo-grid">
    <div class="logo-card on-black token-searchable" data-search="logo red primary wordmark">
      <img src="/logo/kissd-logo-red.png" alt="kissd wordmark in red" />
      <span class="logo-name">Red — Primary</span>
      <a class="copy-token" href="/logo/kissd-logo-red.png" download aria-label="Download the red logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo off white offwhite system chrome wordmark">
      <img src="/logo/kissd-logo-offwhite.png" alt="kissd wordmark in off-white" />
      <span class="logo-name">Off White — System</span>
      <a class="copy-token" href="/logo/kissd-logo-offwhite.png" download aria-label="Download the off-white logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo magenta pink wordmark">
      <img src="/logo/kissd-logo-magenta.png" alt="kissd wordmark in magenta" />
      <span class="logo-name">Magenta</span>
      <a class="copy-token" href="/logo/kissd-logo-magenta.png" download aria-label="Download the magenta logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo lime acid wordmark">
      <img src="/logo/kissd-logo-lime.png" alt="kissd wordmark in lime" />
      <span class="logo-name">Lime</span>
      <a class="copy-token" href="/logo/kissd-logo-lime.png" download aria-label="Download the lime logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-black token-searchable" data-search="logo grey gray wordmark">
      <img src="/logo/kissd-logo-grey.png" alt="kissd wordmark in grey" />
      <span class="logo-name">Grey</span>
      <a class="copy-token" href="/logo/kissd-logo-grey.png" download aria-label="Download the grey logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
  </div>
  <p class="type-caption note">Off-white on black is the system variant — quiet chrome like tool
  surfaces, headers, and footers. Magenta, lime, and grey are expressive: campaign, poster, social.</p>

  <h3 class="type-card-title sub">ON COLOR FIELDS — BLACK ONLY</h3>
  <div class="logo-grid">
    <div class="logo-card on-field token-searchable" data-search="logo black on red field poster" style="background:#FA4900">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on red field" />
      <span class="logo-name">On Red</span>
      <a class="copy-token dark" href="/logo/kissd-logo-black.png" download aria-label="Download the black logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on magenta field poster" style="background:#FB6DFD">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on magenta field" />
      <span class="logo-name">On Magenta</span>
      <a class="copy-token dark" href="/logo/kissd-logo-black.png" download aria-label="Download the black logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on lime field poster" style="background:#E1FF1C">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on lime field" />
      <span class="logo-name">On Lime</span>
      <a class="copy-token dark" href="/logo/kissd-logo-black.png" download aria-label="Download the black logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
    </div>
    <div class="logo-card on-field token-searchable" data-search="logo black on grey field poster" style="background:#B5ADA8">
      <img src="/logo/kissd-logo-black.png" alt="black kissd wordmark on grey field" />
      <span class="logo-name">On Grey</span>
      <a class="copy-token dark" href="/logo/kissd-logo-black.png" download aria-label="Download the black logo PNG"><svg class="ico-main" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.5v7.5M4.5 6.5 8 10l3.5-3.5M3 13.5h10" /></svg></a>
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
  <p class="type-intro" style="max-width:680px">
    Surface decides type. Brand/display surfaces can use uppercase Light (300) at scale.
    Tool surfaces, docs, dashboards, and agent-generated workspaces default to sentence case,
    clearer Regular (400) UI text, and the generated <code>.tool-*</code> classes.
    <strong>Body-size text on solid color backgrounds always uses Regular</strong> — Light strokes disappear
    against saturated color. The website type scale remains canon for brand/display web surfaces.
  </p>

  <!-- Each specimen renders with the real .type-* class from kissd.css,
       so this page can never drift from the tokens. -->
  <div class="specimen">
    <div class="spec-meta type-caption">type-hero · 48/120px · 300 · lh 0.85 · ls 0.01em</div>
    <div class="type-hero">DISPLAY HEADLINE</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-section-title · 30/60px · 300 · lh 1 · ls 0.015em</div>
    <div class="type-section-title">THE PROOF</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-card-title-lg · 30/48px · 300 · lh 0.95</div>
    <div class="type-card-title-lg">CIVIC HYBRID LAUNCH</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-card-title · 20/28px · 400 · lh 1.1</div>
    <div class="type-card-title">CREATOR MARKETING</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-stat-display · 48/72px · 300 · lh 1</div>
    <div class="type-stat-display">179M+</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-eyebrow · 12px · 400 · ls 0.115em · red default</div>
    <div class="type-eyebrow">Who We Are</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-lead · 18/23px · 300 · lh 1.55</div>
    <div class="type-lead" style="max-width:640px">kissd is a unique fusion of creativity and technology, combining creative brilliance with production expertise and the power of AI.</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-body · 16/17px · 300 · lh 1.6</div>
    <div class="type-body" style="max-width:640px">We’re not for every brand. We’re for the ones that are tired of safe, slow, and forgettable. If that sounds like you, we should probably talk.</div>
  </div>
  <div class="specimen">
    <div class="spec-meta type-caption">type-caption · 12/14px · 300 · ls 0.075em · grey</div>
    <div class="type-caption">Made with noise in Los Angeles.</div>
  </div>

  <h3 class="type-card-title sub">VARIANTS</h3>
  <p class="type-body-sm note">
    Hero steps down by surface: <code>-page</code> 96 · <code>-mid</code> 88 ·
    <code>-about</code> 80→104 · <code>-detail</code> 72 · <code>-404</code> 200.
    Eyebrows widen: <code>-loose</code> 0.2em · <code>-extra-loose</code> 0.28em.
    Full list in <code>tokens/core.json → type.variants</code>.
  </p>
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
    <tr><td><code>pagePadX</code></td><td>24px → 64px</td><td>horizontal padding on every section (px-6 md:px-16)</td></tr>
    <tr><td><code>sectionPadY</code></td><td>64px → 96px</td><td>standard section (py-16 md:py-24)</td></tr>
    <tr><td><code>sectionFeaturePadY</code></td><td>96px → 128px</td><td>feature sections — About, CTA (py-24 md:py-32)</td></tr>
    <tr><td><code>navOffsetTop</code></td><td>92px</td><td>every page root clears the fixed navbar (pt-[92px])</td></tr>
    <tr><td><code>cardPad</code></td><td>24px → 32px</td><td>card interior (p-6 md:p-8)</td></tr>
    <tr><td><code>gap.card</code></td><td>24px</td><td>card grids (gap-6); tight variant 16px</td></tr>
    <tr><td><code>gap.columns</code></td><td>40px</td><td>two-column editorial layouts (gap-10)</td></tr>
    <tr><td><code>stackGap</code></td><td>40px</td><td>minimum vertical gap between sibling content blocks in a section — text never touches the grid/media below it. Tighten to 12px only for heading → supporting-note pairs</td></tr>
    <tr><td><code>eyebrowMarginBottom</code></td><td>16px</td><td>eyebrow → headline (mb-4)</td></tr>
    <tr><td><code>radii.card</code></td><td>0.25rem</td><td>cards &amp; media (rounded-sm); pills are full</td></tr>
    <tr><td><code>border.hairline</code></td><td>grey / 15</td><td>resting borders &amp; dividers</td></tr>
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
  <p class="type-intro" style="max-width:680px">
    Everything eases with <code>cubic-bezier(0.22, 1, 0.36, 1)</code> — fast out,
    long settle. Marquees and spins are linear. Durations: micro 0.3s (hovers) ·
    base 0.5s (most transitions) · slow 0.7s (large media) · reveal 0.9s (headlines).
  </p>

  <div class="demo-grid">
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
  <p class="type-intro" style="max-width:680px">
    Eight custom marks: starburst, lips/fangs, robot, rock-hand, eye, eggs, lips, frog.
    Thicker stroke at small sizes, thinner at large (brand book rule).
    Inline with type, icons share the cap-height of adjacent all-caps text.
    The starburst spins (14s linear) when decorative.
  </p>
  <div class="icon-row">
    <!-- Starburst (lime) -->
    <svg viewBox="194 284 224 224" fill="none" class="guide-icon spin"><g stroke="#E1FF1C" stroke-width="4"><line x1="306" y1="507.88" x2="306" y2="418.38"/><line x1="250.06" y1="492.89" x2="294.81" y2="415.38"/><line x1="209.11" y1="451.94" x2="286.62" y2="407.19"/><line x1="194.12" y1="396" x2="283.63" y2="396"/><line x1="209.11" y1="340.06" x2="286.62" y2="384.81"/><line x1="250.06" y1="299.11" x2="294.81" y2="376.62"/><line x1="306" y1="284.12" x2="306" y2="373.62"/><line x1="361.94" y1="299.11" x2="317.19" y2="376.62"/><line x1="402.89" y1="340.06" x2="325.38" y2="384.81"/><line x1="417.88" y1="396" x2="328.37" y2="396"/><line x1="402.89" y1="451.94" x2="325.38" y2="407.19"/><line x1="361.94" y1="492.89" x2="317.19" y2="415.38"/></g></svg>
    <!-- Robot (magenta) -->
    <svg viewBox="190 278 232 236" fill="none" class="guide-icon"><g stroke="#FB6DFD" stroke-width="4"><rect x="196.06" y="350.19" width="219.87" height="157.69" rx="19.11"/><rect x="242.77" y="434.05" width="126.47" height="39.29" rx="19.65"/><rect x="265.85" y="284.12" width="80.29" height="39.29" rx="19.65"/><rect x="328.31" y="379.81" width="53.06" height="29.71" rx="14.86"/><rect x="230.62" y="379.81" width="53.06" height="29.71" rx="14.86"/><line x1="273.01" y1="435.09" x2="273.01" y2="473.35"/><line x1="308.59" y1="435.09" x2="308.59" y2="473.35"/><line x1="344.16" y1="435.09" x2="344.16" y2="472.11"/><line x1="306" y1="323.42" x2="306" y2="350.28"/></g></svg>
    <!-- Eye (red) -->
    <svg viewBox="168 310 276 172" fill="none" class="guide-icon"><g stroke="#FA4900" stroke-width="4"><path d="M306,475.11c65.12,0,119.46-33.94,132.22-79.11-12.75-45.17-67.1-79.11-132.22-79.11s-119.46,33.94-132.22,79.11c12.75,45.17,67.1,79.11,132.22,79.11Z"/><circle cx="306" cy="396" r="58.11"/><circle cx="306" cy="396" r="25.61"/></g></svg>
  </div>
  <p class="type-body-sm note">Full SVG set lives in <code>kissd-website src/components/ui/BrandIcon.tsx</code>. Sizes in the hero pair: starburst 80, robot 90.</p>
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
      <li>Forbidden pairings (see 01)</li>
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
  <span class="type-caption">Edit docs/index.html → push → auto-deploys</span>
</footer>


`
