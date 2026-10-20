const CATEGORIES = ['Foundations', 'Actions', 'Inputs', 'Navigation', 'Feedback', 'Data display', 'Overlays', 'Patterns'];

const icon = (path) => `<svg viewBox="0 0 20 20" aria-hidden="true">${path}</svg>`;
const btn = (label, cls = 'sg-btn-primary', attrs = '') => `<button class="sg-btn ${cls}" type="button" ${attrs}>${label}</button>`;
const field = (label, placeholder, value = '') => `<label class="sg-field"><span>${label}</span><input class="sg-input" placeholder="${placeholder}" value="${value}"></label>`;

const components = [
  {
    name: 'Colour tokens',
    cat: 'Foundations',
    desc: 'Six core colours with light and dark counterparts, exposed as CSS custom properties.',
    preview: `<div class="sg-swatches">
      <span><i style="background:#0e0e0c"></i>Ink</span>
      <span><i style="background:#f3f2ec"></i>Paper</span>
      <span><i style="background:#ff3b30"></i>Signal</span>
      <span><i style="background:#2545ff"></i>Focus</span>
      <span><i style="background:#1f7a4d"></i>Success</span>
      <span><i style="background:#d8d5c9"></i>Line</span>
    </div>`,
    code: ':root { --ink: #0e0e0c; --signal: #ff3b30; --focus: #2545ff; }'
  },
  {
    name: 'Type scale',
    cat: 'Foundations',
    desc: 'Four roles with fixed line heights and a display face that tightens as it grows.',
    preview: `<div class="sg-type">
      <div><b style="font-size:27px">Display</b><small>64 / 0.84</small></div>
      <div><b style="font-size:20px">Heading</b><small>32 / 1.10</small></div>
      <div><b style="font-family:var(--body);font-size:14px;font-weight:600">Body</b><small>16 / 1.50</small></div>
      <div><b style="font-family:var(--mono);font-size:10px;letter-spacing:.12em">MONO</b><small>12 / 1.60</small></div>
    </div>`,
    code: 'font-family: "Bricolage Grotesque", sans-serif;\nfont-size: clamp(3.3rem, 8.6vw, 8.2rem);\nletter-spacing: -0.075em;'
  },
  {
    name: 'Spacing scale',
    cat: 'Foundations',
    desc: 'A four point base scale for gaps, padding and rhythm across every component.',
    preview: `<div class="sg-space">
      <div><i style="width:4px"></i>4</div>
      <div><i style="width:8px"></i>8</div>
      <div><i style="width:16px"></i>16</div>
      <div><i style="width:24px"></i>24</div>
      <div><i style="width:40px"></i>40</div>
      <div><i style="width:64px"></i>64</div>
    </div>`,
    code: '--space-1: 4px; --space-2: 8px; --space-4: 16px;\n--space-6: 24px; --space-10: 40px; --space-16: 64px;'
  },
  {
    name: 'Radius scale',
    cat: 'Foundations',
    desc: 'Square by default, with a small set of intentional exceptions for pills and avatars.',
    preview: `<div class="sg-radius">
      <span style="border-radius:0">0</span>
      <span style="border-radius:4px">4</span>
      <span style="border-radius:8px">8</span>
      <span style="border-radius:16px">16</span>
      <span style="border-radius:999px">full</span>
    </div>`,
    code: '--radius-none: 0; --radius-sm: 4px; --radius-md: 8px;\n--radius-lg: 16px; --radius-full: 999px;'
  },
  {
    name: 'Elevation',
    cat: 'Foundations',
    desc: 'Three shadow levels for menus, cards and true overlays. Borders do most of the work.',
    preview: `<div class="sg-shadows"><span>1</span><span>2</span><span>3</span></div>`,
    code: '--shadow-1: 0 1px 2px rgb(14 14 12 / 0.10);\n--shadow-2: 0 5px 14px rgb(14 14 12 / 0.15);\n--shadow-3: 0 14px 30px rgb(14 14 12 / 0.22);'
  },
  {
    name: 'Grid',
    cat: 'Foundations',
    desc: 'A twelve column fluid grid capped at 1440px with 24px gutters on desktop.',
    preview: `<div class="sg-gridmock">${'<i></i>'.repeat(12)}</div>`,
    code: '.grid { display: grid; grid-template-columns: repeat(12, 1fr);\ngap: 24px; max-width: 1440px; }'
  },
  {
    name: 'Iconography',
    cat: 'Foundations',
    desc: 'Twenty pixel line icons with a 1.7px stroke, rounded caps and no fills.',
    preview: `<div class="sg-icons">
      ${icon('<path d="M3 9.5 10 4l7 5.5V17H3V9.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>')}
      ${icon('<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m13 13 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>')}
      ${icon('<path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>')}
      ${icon('<path d="m4 10 4 4 8-8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>')}
      ${icon('<path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>')}
      ${icon('<path d="M10 3 2.8 16h14.4L10 3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 8v3.5M10 14v.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>')}
    </div>`,
    code: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor"\n  stroke-width="1.7" stroke-linecap="round">…</svg>'
  },
  {
    name: 'Motion',
    cat: 'Foundations',
    desc: 'Short, purposeful transitions. Feedback lands at 120ms; layout settles by 240ms.',
    preview: `<div class="sg-motion"><span><i></i>120</span><span><i></i>240</span><span><i></i>400</span></div>`,
    code: '--ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n--duration-fast: 120ms; --duration-base: 240ms;'
  },
  {
    name: 'Focus ring',
    cat: 'Foundations',
    desc: 'A two pixel blue ring with a two pixel offset, never removed and never animated.',
    preview: `<div class="sg-focus-demo"><button type="button">Focus me</button><small>2px ring / 2px offset</small></div>`,
    code: ':focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }'
  },
  {
    name: 'Dark theme',
    cat: 'Foundations',
    desc: 'The same tokens, inverted. Colours are re-mapped rather than filtered or dimmed.',
    preview: `<div class="sg-theme-split"><div class="light"><b>Light</b>Ink on paper</div><div class="dark"><b>Dark</b>Paper on ink</div></div>`,
    code: '[data-theme="dark"] {\n  --paper: #101010; --ink: #efeee7;\n  --surface: #181816; --line: #2d2d28;\n}'
  },
  {
    name: 'Primary button',
    cat: 'Actions',
    desc: 'The highest emphasis action on a view. One per screen is usually enough.',
    preview: btn('Save changes'),
    code: '<button class="sg-btn sg-btn-primary">Save changes</button>'
  },
  {
    name: 'Secondary button',
    cat: 'Actions',
    desc: 'The safe alternative beside a primary action. Border only, no fill.',
    preview: btn('Cancel', 'sg-btn-secondary'),
    code: '<button class="sg-btn sg-btn-secondary">Cancel</button>'
  },
  {
    name: 'Ghost button',
    cat: 'Actions',
    desc: 'Low emphasis actions in toolbars, cards and table rows.',
    preview: btn('Learn more', 'sg-btn-ghost'),
    code: '<button class="sg-btn sg-btn-ghost">Learn more</button>'
  },
  {
    name: 'Danger button',
    cat: 'Actions',
    desc: 'Destructive actions that cannot be undone, used with a confirmation step.',
    preview: btn('Delete project', 'sg-btn-danger'),
    code: '<button class="sg-btn sg-btn-danger">Delete project</button>'
  },
  {
    name: 'Icon button',
    cat: 'Actions',
    desc: 'A square target for a familiar icon. Always requires an accessible name.',
    preview: `<div class="sg-row">
      <button class="sg-icon-btn" type="button" aria-label="Add">${icon('<path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}</button>
      <button class="sg-icon-btn" type="button" aria-label="More options">${icon('<circle cx="4" cy="10" r="1.3" fill="currentColor"/><circle cx="10" cy="10" r="1.3" fill="currentColor"/><circle cx="16" cy="10" r="1.3" fill="currentColor"/>')}</button>
      <button class="sg-icon-btn" type="button" aria-label="Close">${icon('<path d="m5 5 10 10M15 5 5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}</button>
    </div>`,
    code: '<button class="sg-icon-btn" aria-label="Close">\n  <svg aria-hidden="true">…</svg>\n</button>'
  },
  {
    name: 'Split button',
    cat: 'Actions',
    desc: 'A primary action paired with a menu for related variants.',
    preview: `<div class="sg-row"><span style="display:inline-flex"><button class="sg-btn sg-btn-primary" style="border-radius:2px 0 0 2px" type="button">Deploy</button><button class="sg-btn sg-btn-primary" style="border-left-color:#4a4a42;border-radius:0 2px 2px 0;padding:0 7px" type="button" aria-label="More deploy options">▾</button></span></div>`,
    code: '<div class="split">\n  <button>Deploy</button>\n  <button aria-label="More deploy options">▾</button>\n</div>'
  },
  {
    name: 'Button group',
    cat: 'Actions',
    desc: 'A set of related choices where exactly one is active at a time.',
    preview: `<div class="sg-seg"><button class="is-active" type="button">Day</button><button type="button">Week</button><button type="button">Month</button></div>`,
    code: '<div class="sg-seg" role="group">\n  <button aria-pressed="true">Day</button>\n  <button aria-pressed="false">Week</button>\n</div>'
  },
  {
    name: 'Text link',
    cat: 'Actions',
    desc: 'Inline navigation with an underline offset and an arrow for forward motion.',
    preview: `<a class="sg-link" href="#" style="font-size:.76rem;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-offset:4px">View documentation <span aria-hidden="true">→</span></a>`,
    code: '<a class="sg-link" href="/docs">View documentation <span>→</span></a>'
  },
  {
    name: 'Floating action',
    cat: 'Actions',
    desc: 'A single persistent create action, positioned away from navigation and content.',
    preview: `<button class="sg-fab" type="button" aria-label="Create note">+</button>`,
    code: '<button class="sg-fab" aria-label="Create note">+</button>'
  },
  {
    name: 'Loading button',
    cat: 'Actions',
    desc: 'A disabled button that reports progress without changing its width.',
    preview: `<button class="sg-btn sg-btn-primary" type="button" disabled><span class="sg-spinner" style="width:12px;height:12px;border-width:2px;border-top-color:#fff"></span>Saving</button>`,
    code: '<button class="sg-btn sg-btn-primary" disabled>\n  <span class="spinner" aria-hidden="true"></span>Saving\n</button>'
  },
  {
    name: 'Copy field',
    cat: 'Actions',
    desc: 'A read-only value with a copy action and a short success state.',
    preview: `<div class="sg-search" style="max-width:250px"><input value="signal_v4.2.0" readonly aria-label="Version"><button class="sg-btn sg-btn-sm" type="button" data-copy-text="signal_v4.2.0">Copy</button></div>`,
    code: '<div class="copy-field">\n  <input value="signal_v4.2.0" readonly>\n  <button data-copy>Copy</button>\n</div>'
  },
  {
    name: 'Theme switch',
    cat: 'Actions',
    desc: 'A binary switch that previews both states in the label, not with an icon alone.',
    preview: `<div class="sg-row"><span style="font-size:.66rem">Light</span><button class="sg-switch" type="button" role="switch" aria-checked="true" aria-label="Dark theme" data-switch></button><span style="font-size:.66rem">Dark</span></div>`,
    code: '<button class="sg-switch" role="switch" aria-checked="false">\n  Dark theme\n</button>'
  },
  {
    name: 'Text field',
    cat: 'Inputs',
    desc: 'A single line input with a persistent label above and no placeholder-only labels.',
    preview: field('Email address', 'you@studio.com'),
    code: '<label class="sg-field">\n  <span>Email address</span>\n  <input class="sg-input" type="email" placeholder="you@studio.com">\n</label>'
  },
  {
    name: 'Textarea',
    cat: 'Inputs',
    desc: 'A resizable multi-line field for notes, descriptions and messages.',
    preview: `<label class="sg-field"><span>Release notes</span><textarea class="sg-textarea" placeholder="What changed in this version?"></textarea></label>`,
    code: '<label class="sg-field">\n  <span>Release notes</span>\n  <textarea class="sg-textarea"></textarea>\n</label>'
  },
  {
    name: 'Select',
    cat: 'Inputs',
    desc: 'A native select for short, stable option lists. No custom menu required.',
    preview: `<label class="sg-field"><span>Environment</span><select class="sg-select"><option>Production</option><option>Staging</option><option>Preview</option></select></label>`,
    code: '<label class="sg-field">\n  <span>Environment</span>\n  <select class="sg-select">…</select>\n</label>'
  },
  {
    name: 'Checkbox',
    cat: 'Inputs',
    desc: 'A multi-select control with a 15px box and a label that is part of the target.',
    preview: `<div class="sg-stack"><label class="sg-check"><input type="checkbox" checked>Email me on release</label><label class="sg-check"><input type="checkbox">Include beta builds</label></div>`,
    code: '<label class="sg-check">\n  <input type="checkbox" checked>Email me on release\n</label>'
  },
  {
    name: 'Radio group',
    cat: 'Inputs',
    desc: 'A single choice from a short, visible set. Never hide options behind a select.',
    preview: `<div class="sg-radio"><label><input type="radio" name="signal-plan" checked>Starter</label><label><input type="radio" name="signal-plan">Studio</label><label><input type="radio" name="signal-plan">Enterprise</label></div>`,
    code: '<fieldset class="sg-radio">\n  <legend>Plan</legend>\n  <label><input type="radio" name="plan">Starter</label>\n</fieldset>'
  },
  {
    name: 'Switch',
    cat: 'Inputs',
    desc: 'An immediate on or off setting. The change applies without a save action.',
    preview: `<div class="sg-row"><button class="sg-switch" type="button" role="switch" aria-checked="true" aria-label="Enable alerts" data-switch></button><span style="font-size:.68rem">Alerts on</span></div>`,
    code: '<button class="sg-switch" role="switch" aria-checked="true">\n  Alerts on\n</button>'
  },
  {
    name: 'Slider',
    cat: 'Inputs',
    desc: 'A bounded numeric choice where approximate value is enough.',
    preview: `<div class="sg-stack"><div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:.52rem;color:var(--muted)"><span>0</span><span>64</span></div><input class="sg-slider" type="range" min="0" max="64" value="42" aria-label="Volume"></div>`,
    code: '<input class="sg-slider" type="range" min="0" max="64" value="42">'
  },
  {
    name: 'Stepper',
    cat: 'Inputs',
    desc: 'A numeric field for small, precise adjustments with visible increment controls.',
    preview: `<div class="sg-stepper" data-stepper><button type="button" data-step="-1" aria-label="Decrease">−</button><output>3</output><button type="button" data-step="1" aria-label="Increase">+</button></div>`,
    code: '<div class="sg-stepper">\n  <button data-step="-1" aria-label="Decrease">−</button>\n  <output>3</output>\n  <button data-step="1" aria-label="Increase">+</button>\n</div>'
  },
  {
    name: 'Search input',
    cat: 'Inputs',
    desc: 'A search field with a leading icon and a clear affordance from the browser.',
    preview: `<label class="sg-search">${icon('<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13 13 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}<input type="search" placeholder="Search components"></label>`,
    code: '<label class="sg-search">\n  <svg aria-hidden="true">…</svg>\n  <input type="search" placeholder="Search components">\n</label>'
  },
  {
    name: 'Date field',
    cat: 'Inputs',
    desc: 'A native date input that keeps the platform picker, keyboard support and locale.',
    preview: `<label class="sg-field"><span>Release date</span><input class="sg-input" type="date" value="2026-10-20"></label>`,
    code: '<label class="sg-field">\n  <span>Release date</span>\n  <input class="sg-input" type="date">\n</label>'
  },
  {
    name: 'File upload',
    cat: 'Inputs',
    desc: 'A drop zone that is also a large click target, with type and size guidance.',
    preview: `<label class="sg-upload"><b>Drop a file here</b>SVG, PNG or JPG up to 5MB<input type="file" hidden></label>`,
    code: '<label class="sg-upload">\n  <b>Drop a file here</b>\n  SVG, PNG or JPG up to 5MB\n  <input type="file" hidden>\n</label>'
  },
  {
    name: 'Combobox',
    cat: 'Inputs',
    desc: 'A text field with a filtered list for option sets that are too long to scan.',
    preview: `<div class="sg-combo"><input class="sg-input" value="Design" aria-label="Team"><div class="sg-combo-list"><span>Design <small>12</small></span><span>Engineering <small>24</small></span><span>Research <small>6</small></span></div></div>`,
    code: '<div class="sg-combo" role="combobox" aria-expanded="true">\n  <input class="sg-input" value="Design">\n  <div role="listbox">…</div>\n</div>'
  },
  {
    name: 'OTP input',
    cat: 'Inputs',
    desc: 'Four to six single character boxes with paste support and automatic advance.',
    preview: `<div class="sg-otp"><input maxlength="1" value="4" aria-label="Digit 1"><input maxlength="1" value="8" aria-label="Digit 2"><input maxlength="1" value="2" aria-label="Digit 3"><input maxlength="1" aria-label="Digit 4"></div>`,
    code: '<div class="sg-otp" inputmode="numeric">\n  <input maxlength="1" aria-label="Digit 1">\n  <input maxlength="1" aria-label="Digit 2">\n</div>'
  },
  {
    name: 'Field error',
    cat: 'Inputs',
    desc: 'An inline error tied to the input with aria-describedby and a clear recovery path.',
    preview: `<label class="sg-field is-error"><span>Workspace URL</span><input class="sg-input" value="signal studio" aria-invalid="true" aria-describedby="slug-error"><small class="sg-help err" id="slug-error">Use lowercase letters, numbers and dashes only.</small></label>`,
    code: '<label class="sg-field is-error">\n  <span>Workspace URL</span>\n  <input class="sg-input" aria-invalid="true" aria-describedby="slug-error">\n  <small id="slug-error">Use lowercase letters only.</small>\n</label>'
  },
  {
    name: 'Header',
    cat: 'Navigation',
    desc: 'A compact product header with a wordmark, four destinations and an account avatar.',
    preview: `<div class="sg-header-mock"><span class="mark">S</span><nav><span>Work</span><span>Docs</span><span>Pricing</span></nav><span class="sg-avatar sm alt">AA</span></div>`,
    code: '<header class="app-header">\n  <a class="brand" href="/">Signal</a>\n  <nav aria-label="Main">…</nav>\n  <button class="avatar">AA</button>\n</header>'
  },
  {
    name: 'Sidebar nav',
    cat: 'Navigation',
    desc: 'A vertical list with a red active marker and no nested hover menus.',
    preview: `<div class="sg-side-mock"><span class="active">Overview</span><span>Components</span><span>Tokens</span><span>Changelog</span></div>`,
    code: '<nav class="sidebar" aria-label="Project">\n  <a href="/" aria-current="page">Overview</a>\n  <a href="/components">Components</a>\n</nav>'
  },
  {
    name: 'Breadcrumbs',
    cat: 'Navigation',
    desc: 'A short path back up the hierarchy, ending in plain text for the current page.',
    preview: `<nav class="sg-breadcrumb" aria-label="Breadcrumb"><span>Home</span><i>/</i><span>Projects</span><i>/</i><b>Signal</b></nav>`,
    code: '<nav aria-label="Breadcrumb">\n  <a href="/">Home</a> / <a href="/projects">Projects</a> / <b>Signal</b>\n</nav>'
  },
  {
    name: 'Tabs',
    cat: 'Navigation',
    desc: 'Sibling views at the same level. The active tab is marked by a red underline.',
    preview: `<div class="sg-tabs" data-tabs><div class="sg-tablist"><button class="is-active" type="button" data-tab="0">Overview</button><button type="button" data-tab="1">Activity</button><button type="button" data-tab="2">Settings</button></div><div class="sg-tabpanel" data-panel="0">Twelve components changed this week.</div><div class="sg-tabpanel" data-panel="1" hidden>Ada merged the input branch.</div><div class="sg-tabpanel" data-panel="2" hidden>Notifications are on for releases.</div></div>`,
    code: '<div class="tabs">\n  <div role="tablist">\n    <button role="tab" aria-selected="true">Overview</button>\n  </div>\n  <div role="tabpanel">…</div>\n</div>'
  },
  {
    name: 'Pagination',
    cat: 'Navigation',
    desc: 'Numbered pages with a clear current state and generous 28px targets.',
    preview: `<div class="sg-pagination" data-pagination><button type="button" aria-label="Previous">←</button><button class="is-active" type="button" data-page>1</button><button type="button" data-page>2</button><button type="button" data-page>3</button><button type="button" disabled>…</button><button type="button" data-page>8</button><button type="button" aria-label="Next">→</button></div>`,
    code: '<nav class="pagination" aria-label="Pagination">\n  <button aria-label="Previous">←</button>\n  <button aria-current="page">1</button>\n  <button>2</button>\n</nav>'
  },
  {
    name: 'Menu',
    cat: 'Navigation',
    desc: 'A small list of actions attached to a trigger, dismissed by Escape or a click.',
    preview: `<div class="sg-menu" data-menu><button class="sg-btn sg-btn-secondary" type="button" data-menu-toggle>Options</button><div class="sg-menu-list"><button type="button">Edit <small>E</small></button><button type="button">Duplicate <small>D</small></button><button type="button">Archive <small>A</small></button></div></div>`,
    code: '<div class="menu">\n  <button aria-expanded="false" aria-haspopup="menu">Options</button>\n  <div role="menu" hidden>…</div>\n</div>'
  },
  {
    name: 'Dropdown',
    cat: 'Navigation',
    desc: 'A menu of options with a checked current value and a divider before destructive items.',
    preview: `<div class="sg-context"><button type="button">Design ✓</button><button type="button">Engineering</button><button type="button">Research</button><button type="button" class="danger">Delete team</button></div>`,
    code: '<div class="dropdown" role="menu">\n  <button role="menuitemradio" aria-checked="true">Design</button>\n  <button role="menuitem">Engineering</button>\n</div>'
  },
  {
    name: 'Command palette',
    cat: 'Navigation',
    desc: 'A searchable action launcher for power users, opened with a single key.',
    preview: `<div class="sg-command"><div class="sg-command-head">${icon('<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13 13 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}Type a command<kbd>ESC</kbd></div><div class="sg-command-list"><span class="active">Create component <small>↵</small></span><span>Search tokens <small>⌘K</small></span><span>Open changelog <small>G C</small></span></div></div>`,
    code: '<dialog class="command-palette">\n  <input type="search" placeholder="Type a command">\n  <ul role="listbox">…</ul>\n</dialog>'
  },
  {
    name: 'Footer',
    cat: 'Navigation',
    desc: 'Three quiet columns with product, resources and legal links.',
    preview: `<div class="sg-footer-mock"><div><b>Product</b><span>Components</span><span>Tokens</span></div><div><b>Resources</b><span>Docs</span><span>Changelog</span></div><div><b>Legal</b><span>Privacy</span><span>Terms</span></div></div>`,
    code: '<footer class="site-footer">\n  <div><b>Product</b><a href="/components">Components</a></div>\n  <div><b>Legal</b><a href="/privacy">Privacy</a></div>\n</footer>'
  },
  {
    name: 'Skip link',
    cat: 'Navigation',
    desc: 'The first focusable element on the page, visible only when focused by keyboard.',
    preview: `<a class="sg-skip" href="#main">Skip to main content</a>`,
    code: '<a class="skip-link" href="#main">Skip to main content</a>'
  },
  {
    name: 'Anchor list',
    cat: 'Navigation',
    desc: 'A sticky in-page table of contents that marks the section currently in view.',
    preview: `<ul class="sg-anchor"><li class="active"><a href="#"><small>01</small>Installation</a></li><li><a href="#"><small>02</small>Tokens</a></li><li><a href="#"><small>03</small>Components</a></li><li><a href="#"><small>04</small>Changelog</a></li></ul>`,
    code: '<nav aria-label="On this page">\n  <a href="#install" aria-current="location">Installation</a>\n  <a href="#tokens">Tokens</a>\n</nav>'
  },
  {
    name: 'Segmented control',
    cat: 'Navigation',
    desc: 'Two to four mutually exclusive views, visually joined and always visible.',
    preview: `<div class="sg-seg" data-seg><button class="is-active" type="button">Grid</button><button type="button">List</button><button type="button">Table</button></div>`,
    code: '<div class="sg-seg" role="group">\n  <button aria-pressed="true">Grid</button>\n  <button aria-pressed="false">List</button>\n</div>'
  },
  {
    name: 'Alert',
    cat: 'Feedback',
    desc: 'A persistent inline message for information that should not disappear on its own.',
    preview: `<div class="sg-alert"><div><b>New version available</b><p>Reload to pick up the latest components.</p></div><button class="dismiss" type="button" data-dismiss aria-label="Dismiss">×</button></div>`,
    code: '<div class="sg-alert" role="status">\n  <b>New version available</b>\n  <p>Reload to pick up the latest components.</p>\n</div>'
  },
  {
    name: 'Toast',
    cat: 'Feedback',
    desc: 'A short confirmation that auto-dismisses after four seconds.',
    preview: `<div class="sg-stack"><div class="sg-toast-mock"><i></i>Changes saved<button type="button">Undo</button></div><button class="sg-btn sg-btn-sm sg-btn-secondary" type="button" data-toast-demo>Trigger toast</button></div>`,
    code: 'toast.show("Changes saved", {\n  action: { label: "Undo", onClick: undo },\n  duration: 4000\n});'
  },
  {
    name: 'Inline message',
    cat: 'Feedback',
    desc: 'A quiet success or status line placed directly beside the thing it describes.',
    preview: `<span class="sg-inline">Saved just now</span>`,
    code: '<span class="sg-inline" role="status">Saved just now</span>'
  },
  {
    name: 'Progress bar',
    cat: 'Feedback',
    desc: 'A determinate bar with a percentage label for work that has a known end.',
    preview: `<div class="sg-progress"><div class="sg-progress-head"><span>Uploading assets</span><span>64%</span></div><div class="sg-track"><div class="sg-fill" style="width:64%"></div></div></div>`,
    code: '<div class="sg-progress">\n  <div class="sg-track"><div class="sg-fill" style="width:64%"></div></div>\n</div>'
  },
  {
    name: 'Spinner',
    cat: 'Feedback',
    desc: 'An indeterminate indicator for short waits under two seconds.',
    preview: `<div class="sg-loading-row"><span class="sg-spinner"></span>Loading components</div>`,
    code: '<div class="sg-loading-row">\n  <span class="sg-spinner" aria-hidden="true"></span>Loading components\n</div>'
  },
  {
    name: 'Skeleton',
    cat: 'Feedback',
    desc: 'Placeholder bars that match the final layout and prevent a content jump.',
    preview: `<div class="sg-skeleton"><i></i><i></i><i></i></div>`,
    code: '<div class="sg-skeleton" aria-hidden="true">\n  <i></i><i></i><i></i>\n</div>'
  },
  {
    name: 'Empty state',
    cat: 'Feedback',
    desc: 'A short explanation and one next action when a collection has no items.',
    preview: `<div class="sg-empty"><div class="glyph">0</div><b>No components yet</b><p>Create the first part of this system.</p>${btn('New component', 'sg-btn-sm sg-btn-primary')}</div>`,
    code: '<div class="sg-empty">\n  <b>No components yet</b>\n  <p>Create the first part of this system.</p>\n  <button>New component</button>\n</div>'
  },
  {
    name: 'Error state',
    cat: 'Feedback',
    desc: 'What failed, why, and the one action that can recover it.',
    preview: `<div class="sg-state error"><span class="badge-icon">!</span><b>Payment failed</b><p>The card was declined by the issuer.</p>${btn('Try another card', 'sg-btn-sm sg-btn-secondary')}</div>`,
    code: '<div class="sg-state error" role="alert">\n  <b>Payment failed</b>\n  <p>The card was declined by the issuer.</p>\n  <button>Try another card</button>\n</div>'
  },
  {
    name: 'Success state',
    cat: 'Feedback',
    desc: 'A clear confirmation with the next step, not just a green checkmark.',
    preview: `<div class="sg-state success"><span class="badge-icon">✓</span><b>Order confirmed</b><p>A receipt is on its way to your inbox.</p>${btn('View order', 'sg-btn-sm sg-btn-secondary')}</div>`,
    code: '<div class="sg-state success" role="status">\n  <b>Order confirmed</b>\n  <p>A receipt is on its way to your inbox.</p>\n</div>'
  },
  {
    name: 'Banner',
    cat: 'Feedback',
    desc: 'A single line announcement at the top of a page or product area.',
    preview: `<div class="sg-banner"><b>NEW</b>Component API v4 is now stable<span style="margin-left:auto">→</span></div>`,
    code: '<div class="sg-banner">\n  <b>NEW</b> Component API v4 is now stable\n</div>'
  },
  {
    name: 'Loading overlay',
    cat: 'Feedback',
    desc: 'A local overlay that blocks one panel while keeping the rest of the page usable.',
    preview: `<div class="sg-loading-panel"><div style="height:56px;border:1px solid var(--line);background:var(--wash)"></div><p>Panel content</p><div class="overlay-mini"><span class="sg-spinner"></span></div></div>`,
    code: '<div class="panel is-loading">\n  <div class="loading-overlay"><span class="spinner"></span></div>\n</div>'
  },
  {
    name: 'Status dot',
    cat: 'Feedback',
    desc: 'A three state presence indicator that always pairs colour with a text label.',
    preview: `<div class="sg-dots"><span><i></i>Live</span><span><i class="away"></i>Away</span><span><i class="off"></i>Offline</span></div>`,
    code: '<span class="status-dot live">Live</span>\n<span class="status-dot away">Away</span>\n<span class="status-dot offline">Offline</span>'
  },
  {
    name: 'Avatar',
    cat: 'Data display',
    desc: 'Initials in a circle for people without a photo, in three sizes.',
    preview: `<div class="sg-row"><span class="sg-avatar sm">AA</span><span class="sg-avatar">AA</span><span class="sg-avatar lg alt">MK</span><span class="sg-avatar lg alt2">JT</span></div>`,
    code: '<span class="sg-avatar">AA</span>\n<span class="sg-avatar lg">MK</span>'
  },
  {
    name: 'Avatar group',
    cat: 'Data display',
    desc: 'Overlapping avatars with a count for the rest of the group.',
    preview: `<div class="sg-avatar-group"><span class="sg-avatar">AA</span><span class="sg-avatar alt">MK</span><span class="sg-avatar alt2">JT</span><span class="sg-avatar more">+2</span></div>`,
    code: '<div class="sg-avatar-group">\n  <span class="sg-avatar">AA</span>\n  <span class="sg-avatar alt">MK</span>\n  <span class="sg-avatar more">+2</span>\n</div>'
  },
  {
    name: 'Badge',
    cat: 'Data display',
    desc: 'A tiny status label for counts, states and categories.',
    preview: `<div class="sg-row"><span class="sg-badge">Draft</span><span class="sg-badge red">Blocked</span><span class="sg-badge green">Live</span><span class="sg-badge blue">Beta</span><span class="sg-badge">12</span></div>`,
    code: '<span class="sg-badge green">Live</span>\n<span class="sg-badge red">Blocked</span>'
  },
  {
    name: 'Tag',
    cat: 'Data display',
    desc: 'A removable label for user generated classification.',
    preview: `<div class="sg-row"><span class="sg-tag">Accessibility<button type="button" data-tag-remove aria-label="Remove accessibility">×</button></span><span class="sg-tag">Design<button type="button" data-tag-remove aria-label="Remove design">×</button></span><span class="sg-tag">Motion<button type="button" data-tag-remove aria-label="Remove motion">×</button></span></div>`,
    code: '<span class="sg-tag">\n  Accessibility\n  <button aria-label="Remove accessibility">×</button>\n</span>'
  },
  {
    name: 'Card',
    cat: 'Data display',
    desc: 'A bounded surface for one object, with a title, description and one action.',
    preview: `<div class="sg-card-mock"><h4>Input foundations</h4><p>Labels, errors, hints and focus states for every field type.</p><div class="card-foot"><span class="sg-avatar sm">AA</span>Updated 2 days ago</div></div>`,
    code: '<article class="sg-card">\n  <h3>Input foundations</h3>\n  <p>Labels, errors, hints and focus states.</p>\n</article>'
  },
  {
    name: 'Stat card',
    cat: 'Data display',
    desc: 'A single metric with its label and directional change, not a chart in disguise.',
    preview: `<div class="sg-stat"><small>Revenue this month</small><b>$42.8k</b><span class="delta">+18% vs last month</span></div>`,
    code: '<div class="sg-stat">\n  <small>Revenue this month</small>\n  <b>$42.8k</b>\n  <span class="delta">+18%</span>\n</div>'
  },
  {
    name: 'Table',
    cat: 'Data display',
    desc: 'Dense tabular data with a clear header, row borders and status text.',
    preview: `<table class="sg-table"><thead><tr><th>Name</th><th>Owner</th><th>Status</th></tr></thead><tbody><tr><td>Tokens</td><td>AA</td><td class="ok">Live</td></tr><tr><td>Inputs</td><td>MK</td><td class="wait">Review</td></tr><tr><td>Overlays</td><td>JT</td><td class="ok">Live</td></tr></tbody></table>`,
    code: '<table class="sg-table">\n  <thead><tr><th>Name</th><th>Status</th></tr></thead>\n  <tbody><tr><td>Tokens</td><td>Live</td></tr></tbody>\n</table>'
  },
  {
    name: 'Definition list',
    cat: 'Data display',
    desc: 'Label and value pairs for metadata that does not need a table.',
    preview: `<dl class="sg-dl"><dt>Version</dt><dd>4.2.0</dd><dt>Released</dt><dd>20 Oct 2026</dd><dt>Maintainer</dt><dd>Abdullah</dd><dt>Licence</dt><dd>MIT</dd></dl>`,
    code: '<dl class="sg-dl">\n  <dt>Version</dt><dd>4.2.0</dd>\n  <dt>Released</dt><dd>20 Oct 2026</dd>\n</dl>'
  },
  {
    name: 'Timeline',
    cat: 'Data display',
    desc: 'A chronological list with the newest event marked in signal red.',
    preview: `<ul class="sg-timeline"><li class="now"><b>v4.2.0 released</b><span>Today, 09:12</span></li><li><b>Input branch merged</b><span>Yesterday, 16:40</span></li><li><b>Tokens audited</b><span>18 Oct, 11:05</span></li></ul>`,
    code: '<ol class="sg-timeline">\n  <li class="now"><b>v4.2.0 released</b><time>Today</time></li>\n  <li><b>Input branch merged</b><time>Yesterday</time></li>\n</ol>'
  },
  {
    name: 'Accordion',
    cat: 'Data display',
    desc: 'Progressive disclosure for long reference content, built on details and summary.',
    preview: `<div class="sg-accordion"><details open><summary>How do tokens work?</summary><p>Tokens are CSS custom properties that change with the theme.</p></details><details><summary>Can I use this in React?</summary><p>Yes. The markup is plain HTML and the styles are portable.</p></details></div>`,
    code: '<details class="sg-accordion">\n  <summary>How do tokens work?</summary>\n  <p>Tokens are CSS custom properties.</p>\n</details>'
  },
  {
    name: 'Tree view',
    cat: 'Data display',
    desc: 'Nested disclosure for file systems and hierarchical data.',
    preview: `<div class="sg-tree"><details open><summary>src</summary><span>tokens.css</span><span>base.css</span><details><summary>components</summary><span>button.css</span><span>input.css</span></details></details></div>`,
    code: '<details class="sg-tree">\n  <summary>src</summary>\n  <span>tokens.css</span>\n  <details><summary>components</summary>…</details>\n</details>'
  },
  {
    name: 'Code block',
    cat: 'Data display',
    desc: 'A dark code surface with a copy action that stays out of the way.',
    preview: `<div class="sg-codeblock"><button type="button" data-copy-text="const signal = createSystem({ parts: 92 });">Copy</button><code>const signal = createSystem({\n  parts: 92\n});</code></div>`,
    code: '<pre class="sg-codeblock"><code>const signal = createSystem({ parts: 92 });</code></pre>'
  },
  {
    name: 'Keyboard keys',
    cat: 'Data display',
    desc: 'Physical key hints with a raised bottom border, sized to the text.',
    preview: `<div class="sg-kbd"><kbd>Ctrl</kbd><span>+</span><kbd>K</kbd><span>to search</span></div>`,
    code: '<div class="sg-kbd">\n  <kbd>Ctrl</kbd><span>+</span><kbd>K</kbd>\n</div>'
  },
  {
    name: 'Meter',
    cat: 'Data display',
    desc: 'Segmented capacity with a warning band, readable without colour alone.',
    preview: `<div class="sg-meter"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="mid"></i><i class="mid"></i><i></i><i></i><i></i></div>`,
    code: '<div class="sg-meter" role="meter" aria-valuenow="7" aria-valuemax="10">\n  <i class="on"></i><i class="on"></i><i class="mid"></i><i></i>\n</div>'
  },
  {
    name: 'Sparkline',
    cat: 'Data display',
    desc: 'A compact trend line with no axes, paired with a plain text summary.',
    preview: `<div class="sg-spark"><svg viewBox="0 0 200 56" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,44 22,40 44,43 66,31 88,35 110,24 132,28 154,16 176,19 200,8" fill="none" stroke="var(--red)" stroke-width="2"/><polyline points="0,44 22,40 44,43 66,31 88,35 110,24 132,28 154,16 176,19 200,8 200,56 0,56" fill="rgba(255,59,48,.08)" stroke="none"/></svg><p><span>30 days</span><b>+18.4%</b></p></div>`,
    code: '<svg class="sparkline" viewBox="0 0 200 56" role="img" aria-label="Up 18 percent">\n  <polyline points="0,44 22,40 44,43 66,31" />\n</svg>'
  },
  {
    name: 'Data toolbar',
    cat: 'Data display',
    desc: 'Search, filter and export actions above a collection, all in one row.',
    preview: `<div class="sg-toolbar"><label class="grow">${icon('<circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m13 13 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>')}<input placeholder="Search items"></label>${btn('Filter', 'sg-btn-sm sg-btn-secondary')}${btn('Export', 'sg-btn-sm')}</div>`,
    code: '<div class="sg-toolbar">\n  <input type="search" placeholder="Search items">\n  <button>Filter</button>\n  <button>Export</button>\n</div>'
  },
  {
    name: 'Modal',
    cat: 'Overlays',
    desc: 'A focused task that blocks the page until it is completed or dismissed.',
    preview: `<div class="sg-stack"><div class="sg-modal-mock"><h4>Publish this release?</h4><p>The changes will go live for every workspace.</p><div class="sg-row" style="justify-content:flex-end">${btn('Cancel', 'sg-btn-sm sg-btn-secondary')}${btn('Publish', 'sg-btn-sm sg-btn-primary', 'data-open-overlay="modal"')}</div></div></div>`,
    code: '<dialog class="modal" aria-labelledby="modal-title">\n  <h2 id="modal-title">Publish this release?</h2>\n  <button>Cancel</button>\n  <button>Publish</button>\n</dialog>'
  },
  {
    name: 'Drawer',
    cat: 'Overlays',
    desc: 'A side panel for detail that should not lose the surrounding context.',
    preview: `<div class="sg-stack"><div class="sg-drawer-mock"><aside><b>Release notes</b><p>12 components updated. No breaking changes.</p></aside></div>${btn('Open drawer', 'sg-btn-sm sg-btn-secondary', 'data-open-overlay="drawer"')}</div>`,
    code: '<aside class="drawer" role="dialog" aria-modal="true">\n  <h2>Release notes</h2>\n  <p>12 components updated.</p>\n</aside>'
  },
  {
    name: 'Popover',
    cat: 'Overlays',
    desc: 'A small floating surface anchored to a trigger, dismissed on outside click.',
    preview: `<div class="sg-popover-wrap"><div class="sg-popover"><b>Workspace plan</b><span>Studio · renews 1 Nov</span></div>${btn('Plan details', 'sg-btn-sm sg-btn-secondary')}</div>`,
    code: '<div class="popover">\n  <b>Workspace plan</b>\n  <span>Studio · renews 1 Nov</span>\n</div>'
  },
  {
    name: 'Tooltip',
    cat: 'Overlays',
    desc: 'A short label for an unfamiliar control, shown on hover and keyboard focus.',
    preview: `<div class="sg-tooltip-wrap"><div class="sg-tooltip">Copy link</div><span class="sg-tooltip-target" tabindex="0">Share this page</span></div>`,
    code: '<span class="tooltip-target" aria-describedby="tip">\n  Share this page\n</span>\n<span role="tooltip" id="tip">Copy link</span>'
  },
  {
    name: 'Context menu',
    cat: 'Overlays',
    desc: 'A right click menu with shortcuts and a separated destructive action.',
    preview: `<div class="sg-context"><button type="button">Open <small>↵</small></button><button type="button">Rename <small>R</small></button><button type="button">Duplicate <small>⌘D</small></button><button type="button" class="danger">Delete</button></div>`,
    code: '<div class="context-menu" role="menu">\n  <button role="menuitem">Open</button>\n  <button role="menuitem">Rename</button>\n</div>'
  },
  {
    name: 'Confirm dialog',
    cat: 'Overlays',
    desc: 'A destructive decision with the consequence stated in the body copy.',
    preview: `<div class="sg-stack"><div class="sg-modal-mock"><h4>Delete this project?</h4><p>All 92 components and their history will be removed. This cannot be undone.</p><div class="sg-row" style="justify-content:flex-end">${btn('Cancel', 'sg-btn-sm sg-btn-secondary')}${btn('Delete project', 'sg-btn-sm sg-btn-danger', 'data-open-overlay="confirm"')}</div></div></div>`,
    code: '<dialog class="confirm">\n  <h2>Delete this project?</h2>\n  <p>All 92 components will be removed. This cannot be undone.</p>\n  <button>Cancel</button>\n  <button class="danger">Delete project</button>\n</dialog>'
  },
  {
    name: 'Bottom sheet',
    cat: 'Overlays',
    desc: 'A mobile-first panel for actions and short detail, dismissed by a downward gesture.',
    preview: `<div class="sg-sheet"><div><b>Share component</b><p>Copy link or send to a teammate.</p></div></div>`,
    code: '<div class="sheet" role="dialog" aria-modal="true">\n  <h2>Share component</h2>\n  <p>Copy link or send to a teammate.</p>\n</div>'
  },
  {
    name: 'Hover card',
    cat: 'Overlays',
    desc: 'A richer preview of a person or object without leaving the current page.',
    preview: `<div class="sg-hovercard"><span class="sg-avatar alt">MK</span><div><b>Maya Khan</b><p>Design engineer · inputs and motion</p></div></div>`,
    code: '<div class="hover-card">\n  <span class="avatar">MK</span>\n  <b>Maya Khan</b>\n  <p>Design engineer</p>\n</div>'
  },
  {
    name: 'Lightbox',
    cat: 'Overlays',
    desc: 'A full bleed media viewer with a single, obvious close control.',
    preview: `<div class="sg-lightbox"><span>Image preview</span><button type="button" aria-label="Close image">×</button></div>`,
    code: '<dialog class="lightbox">\n  <img src="preview.png" alt="Component preview">\n  <button aria-label="Close image">×</button>\n</dialog>'
  },
  {
    name: 'Notification stack',
    cat: 'Overlays',
    desc: 'A short queue of non-critical messages, newest first and capped at three.',
    preview: `<div class="sg-notify"><div><i></i><span><b>Deploy finished</b>Production is on v4.2.0.</span></div><div><i></i><span><b>3 comments</b>On the input branch.</span></div><div><i></i><span><b>Token audit due</b>Friday at 16:00.</span></div></div>`,
    code: '<div class="notification-stack" role="region" aria-label="Notifications">\n  <div role="status">Deploy finished</div>\n  <div role="status">3 comments</div>\n</div>'
  },
  {
    name: 'Login form',
    cat: 'Patterns',
    desc: 'A two field sign in with a visible label, one primary action and a recovery link.',
    preview: `<div class="sg-login"><b>Welcome back</b><p>Sign in to the Signal workspace.</p><label class="sg-field"><span>Email</span><input class="sg-input" value="you@studio.com"></label><label class="sg-field"><span>Password</span><input class="sg-input" type="password" value="............"></label>${btn('Sign in')}</div>`,
    code: '<form class="login">\n  <h1>Welcome back</h1>\n  <label>Email <input type="email"></label>\n  <label>Password <input type="password"></label>\n  <button>Sign in</button>\n</form>'
  },
  {
    name: 'Profile header',
    cat: 'Patterns',
    desc: 'Identity, role and actions in one row, with the avatar aligned to the name.',
    preview: `<div class="sg-profile"><span class="sg-avatar lg alt">AA</span><div><b>Abdullah Abdulwahab</b><span>Design engineer · Lagos</span></div>${btn('Follow', 'sg-btn-sm sg-btn-secondary')}</div>`,
    code: '<header class="profile">\n  <img class="avatar" src="avatar.jpg" alt="">\n  <div><h1>Abdullah Abdulwahab</h1><p>Design engineer</p></div>\n  <button>Follow</button>\n</header>'
  },
  {
    name: 'Filter bar',
    cat: 'Patterns',
    desc: 'Active filters, a sort control and a clear way back to the full collection.',
    preview: `<div class="sg-filter"><span class="on">Live</span><span>Draft</span><span>Review</span><span>Archived</span><span class="sort">SORT / NEWEST</span></div>`,
    code: '<div class="filter-bar">\n  <button aria-pressed="true">Live</button>\n  <button aria-pressed="false">Draft</button>\n  <button>Sort: newest</button>\n</div>'
  },
  {
    name: 'Pricing card',
    cat: 'Patterns',
    desc: 'One plan with the price, three concrete inclusions and a single call to action.',
    preview: `<div class="sg-price"><small>Studio</small><b>$24<span> / month</span></b><ul><li>92 components</li><li>Light and dark themes</li><li>Figma source file</li></ul>${btn('Choose Studio')}</div>`,
    code: '<article class="pricing-card">\n  <small>Studio</small>\n  <b>$24<span> / month</span></b>\n  <ul><li>92 components</li><li>Figma source</li></ul>\n  <button>Choose Studio</button>\n</article>'
  },
  {
    name: 'Onboarding checklist',
    cat: 'Patterns',
    desc: 'A short setup sequence with completed tasks visibly struck through.',
    preview: `<div class="sg-checklist"><div class="done"><i>✓</i><span>Install the package</span></div><div class="done"><i>✓</i><span>Import the tokens</span></div><div><i></i><span>Build your first page</span></div></div>`,
    code: '<ul class="checklist">\n  <li class="done">Install the package</li>\n  <li class="done">Import the tokens</li>\n  <li>Build your first page</li>\n</ul>'
  },
  {
    name: 'Activity feed',
    cat: 'Patterns',
    desc: 'A reverse chronological record of who changed what, with the object named.',
    preview: `<ul class="sg-feed"><li><i></i><div><span><b>Maya</b> merged the input branch</span><small>12 minutes ago</small></div></li><li><i style="background:var(--red)"></i><div><span><b>Abdullah</b> published v4.2.0</span><small>Today, 09:12</small></div></li><li><i style="background:var(--green)"></i><div><span><b>Jules</b> audited the colour tokens</span><small>Yesterday</small></div></li></ul>`,
    code: '<ol class="activity-feed">\n  <li><b>Maya</b> merged the input branch <time>12m</time></li>\n  <li><b>Abdullah</b> published v4.2.0 <time>09:12</time></li>\n</ol>'
  }
];

const grid = document.getElementById('grid');
const catNav = document.getElementById('catNav');
const mobileCats = document.getElementById('mobileCats');
const mobileCatsBtn = document.getElementById('mobileCatsBtn');
const searchInput = document.getElementById('search');
const resultCount = document.getElementById('resultCount');
const libraryTitle = document.getElementById('libraryTitle');
const librarySub = document.getElementById('librarySub');
const noResults = document.getElementById('noResults');
const resetFilters = document.getElementById('resetFilters');
const themeBtn = document.getElementById('themeBtn');
const themeLabel = document.getElementById('themeLabel');
const densityBtn = document.getElementById('densityBtn');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
const toastClose = document.getElementById('toastClose');
const overlay = document.getElementById('overlay');
const overlayPanel = document.getElementById('overlayPanel');
const overlayKicker = document.getElementById('overlayKicker');
const overlayTitle = document.getElementById('overlayTitle');
const overlayText = document.getElementById('overlayText');
const overlayActions = document.getElementById('overlayActions');

let activeCat = 'all';
let query = '';
let toastTimer = null;
let lastFocused = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[character];
  });
}

function counts() {
  const result = { all: components.length };
  CATEGORIES.forEach((category) => {
    result[category] = components.filter((component) => component.cat === category).length;
  });
  return result;
}

function buildNavigation() {
  const numbers = counts();
  catNav.innerHTML = [
    `<button class="rail-link is-active" type="button" data-cat="all"><span>All components</span><b>${numbers.all}</b></button>`,
    ...CATEGORIES.map((category) => `<button class="rail-link" type="button" data-cat="${category}"><span>${category}</span><b>${numbers[category]}</b></button>`)
  ].join('');
  mobileCats.innerHTML = [
    `<button class="chip is-active" type="button" data-cat="all">All <b>${numbers.all}</b></button>`,
    ...CATEGORIES.map((category) => `<button class="chip" type="button" data-cat="${category}">${category} <b>${numbers[category]}</b></button>`),
    '<button class="chip theme-chip" type="button" data-theme-toggle>Dark mode</button>'
  ].join('');
}

function cardTemplate(component, index) {
  return `<article class="sg-card" data-index="${index}">
    <div class="sg-card-top"><span class="sg-card-num">${String(index + 1).padStart(3, '0')}</span><span>${component.cat}</span></div>
    <div class="sg-preview">${component.preview}</div>
    <div class="sg-body"><h3>${component.name}</h3><p>${component.desc}</p></div>
    <div class="sg-foot">
      <button type="button" data-copy-index="${index}">Copy code</button>
      <button type="button" data-code-index="${index}" aria-expanded="false">View code</button>
    </div>
    <pre class="sg-code" hidden><code>${escapeHtml(component.code)}</code></pre>
  </article>`;
}

function render() {
  const filtered = components.filter((component) => {
    const categoryMatch = activeCat === 'all' || component.cat === activeCat;
    const haystack = `${component.name} ${component.cat} ${component.desc}`.toLowerCase();
    return categoryMatch && (!query || haystack.includes(query));
  });

  grid.innerHTML = filtered.map((component) => cardTemplate(component, components.indexOf(component))).join('');
  noResults.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'component' : 'components'}`;
  libraryTitle.textContent = activeCat === 'all' ? 'All components' : activeCat;
  librarySub.textContent = query
    ? `${filtered.length} results for “${searchInput.value.trim()}”.`
    : activeCat === 'all'
      ? 'Foundations, actions, inputs, navigation, feedback, data, overlays and patterns.'
      : `${filtered.length} components in ${activeCat.toLowerCase()}.`;

  document.querySelectorAll('[data-cat]').forEach((button) => {
    button.classList.toggle('is-active', button.dataset.cat === activeCat);
    button.setAttribute('aria-pressed', String(button.dataset.cat === activeCat));
  });
}

function showToast(message) {
  toastText.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard');
    if (button) {
      const original = button.textContent;
      button.textContent = 'Copied';
      button.classList.add('copy-ok');
      window.setTimeout(() => {
        button.textContent = original;
        button.classList.remove('copy-ok');
      }, 1600);
    }
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast('Copied to clipboard');
    } catch (fallbackError) {
      showToast('Copy is unavailable in this browser');
    }
    area.remove();
  }
}

function applyTheme(theme, announce) {
  document.documentElement.dataset.theme = theme;
  themeLabel.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  });
  try {
    localStorage.setItem('signal:theme', theme);
  } catch (error) {
    return;
  }
  if (announce) showToast(`${theme === 'dark' ? 'Dark' : 'Light'} theme enabled`);
}

function openOverlay(kind) {
  const configs = {
    modal: {
      kicker: 'Modal / publish',
      title: 'Publish this release?',
      text: 'The changes will go live for every workspace on the Studio plan. You can roll back within 24 hours.',
      actions: `<button class="sg-btn sg-btn-secondary" type="button" data-close-overlay>Cancel</button><button class="sg-btn sg-btn-primary" type="button" data-close-overlay>Publish release</button>`
    },
    drawer: {
      kicker: 'Drawer / release notes',
      title: 'Release notes',
      text: 'Twelve components were updated in this release. The input, feedback and overlay groups gained keyboard and screen reader fixes. There are no breaking changes.',
      actions: `<button class="sg-btn sg-btn-secondary" type="button" data-close-overlay>Close</button><button class="sg-btn sg-btn-primary" type="button" data-close-overlay>Copy notes</button>`
    },
    confirm: {
      kicker: 'Confirm / destructive',
      title: 'Delete this project?',
      text: 'All 92 components, their code and their history will be removed. This action cannot be undone.',
      actions: `<button class="sg-btn sg-btn-secondary" type="button" data-close-overlay>Cancel</button><button class="sg-btn sg-btn-danger" type="button" data-close-overlay>Delete project</button>`
    }
  };
  const config = configs[kind] || configs.modal;
  lastFocused = document.activeElement;
  overlayKicker.textContent = config.kicker;
  overlayTitle.textContent = config.title;
  overlayText.textContent = config.text;
  overlayActions.innerHTML = config.actions;
  overlay.className = `overlay${kind === 'drawer' ? ' is-drawer' : ''}${kind === 'confirm' ? ' is-confirm' : ''}`;
  overlay.hidden = false;
  overlayPanel.focus();
}

function closeOverlay() {
  overlay.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
}

function resetAll() {
  activeCat = 'all';
  query = '';
  searchInput.value = '';
  render();
}

buildNavigation();
render();

const savedTheme = localStorage.getItem('signal:theme') || 'light';
applyTheme(savedTheme, false);

const savedDensity = localStorage.getItem('signal:density') === 'compact';
grid.classList.toggle('is-compact', savedDensity);
densityBtn.setAttribute('aria-pressed', String(savedDensity));
densityBtn.textContent = savedDensity ? 'Comfortable view' : 'Compact view';

document.getElementById('statComponents').textContent = String(components.length);
document.getElementById('statCategories').textContent = String(CATEGORIES.length);

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next, true);
});

densityBtn.addEventListener('click', () => {
  const compact = !grid.classList.contains('is-compact');
  grid.classList.toggle('is-compact', compact);
  densityBtn.setAttribute('aria-pressed', String(compact));
  densityBtn.textContent = compact ? 'Comfortable view' : 'Compact view';
  try {
    localStorage.setItem('signal:density', compact ? 'compact' : 'comfortable');
  } catch (error) {
    return;
  }
});

searchInput.addEventListener('input', () => {
  query = searchInput.value.trim().toLowerCase();
  render();
});

catNav.addEventListener('click', (event) => {
  const button = event.target.closest('[data-cat]');
  if (!button) return;
  activeCat = button.dataset.cat;
  render();
});

mobileCats.addEventListener('click', (event) => {
  const themeToggle = event.target.closest('[data-theme-toggle]');
  if (themeToggle) {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
    return;
  }
  const button = event.target.closest('[data-cat]');
  if (!button) return;
  activeCat = button.dataset.cat;
  mobileCats.hidden = true;
  mobileCatsBtn.setAttribute('aria-expanded', 'false');
  render();
});

mobileCatsBtn.addEventListener('click', () => {
  const open = mobileCats.hidden;
  mobileCats.hidden = !open;
  mobileCatsBtn.setAttribute('aria-expanded', String(open));
});

resetFilters.addEventListener('click', resetAll);
toastClose.addEventListener('click', () => {
  toast.hidden = true;
});

grid.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy-index]');
  if (copyButton) {
    const component = components[Number(copyButton.dataset.copyIndex)];
    if (component) copyText(component.code, copyButton);
    return;
  }

  const codeButton = event.target.closest('[data-code-index]');
  if (codeButton) {
    const card = codeButton.closest('.sg-card');
    const pre = card.querySelector('.sg-code');
    const open = pre.hidden;
    pre.hidden = !open;
    codeButton.textContent = open ? 'Hide code' : 'View code';
    codeButton.setAttribute('aria-expanded', String(open));
    return;
  }

  const switchButton = event.target.closest('[data-switch]');
  if (switchButton) {
    switchButton.setAttribute('aria-checked', String(switchButton.getAttribute('aria-checked') !== 'true'));
    return;
  }

  const tabButton = event.target.closest('[data-tabs] [data-tab]');
  if (tabButton) {
    const tabs = tabButton.closest('[data-tabs]');
    tabs.querySelectorAll('[data-tab]').forEach((button) => button.classList.toggle('is-active', button === tabButton));
    tabs.querySelectorAll('[data-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== tabButton.dataset.tab;
    });
    return;
  }

  const segmentButton = event.target.closest('[data-seg] button');
  if (segmentButton) {
    segmentButton.closest('[data-seg]').querySelectorAll('button').forEach((button) => button.classList.toggle('is-active', button === segmentButton));
    return;
  }

  const pageButton = event.target.closest('[data-pagination] [data-page]');
  if (pageButton) {
    pageButton.closest('[data-pagination]').querySelectorAll('[data-page]').forEach((button) => button.classList.toggle('is-active', button === pageButton));
    return;
  }

  const stepButton = event.target.closest('[data-step]');
  if (stepButton) {
    const stepper = stepButton.closest('[data-stepper]');
    const output = stepper.querySelector('output');
    const next = Math.max(0, Number(output.textContent) + Number(stepButton.dataset.step));
    output.textContent = String(next);
    return;
  }

  const menuToggle = event.target.closest('[data-menu-toggle]');
  if (menuToggle) {
    const menu = menuToggle.closest('[data-menu]');
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    return;
  }

  const tagRemove = event.target.closest('[data-tag-remove]');
  if (tagRemove) {
    tagRemove.closest('.sg-tag').remove();
    return;
  }

  const dismiss = event.target.closest('[data-dismiss]');
  if (dismiss) {
    dismiss.closest('.sg-alert').hidden = true;
    return;
  }

  const copyTextButton = event.target.closest('[data-copy-text]');
  if (copyTextButton) {
    copyText(copyTextButton.dataset.copyText, copyTextButton);
    return;
  }

  const toastButton = event.target.closest('[data-toast-demo]');
  if (toastButton) {
    showToast('Changes saved');
    return;
  }

  const overlayButton = event.target.closest('[data-open-overlay]');
  if (overlayButton) {
    openOverlay(overlayButton.dataset.openOverlay);
  }
});

grid.addEventListener('input', (event) => {
  if (!event.target.matches('.sg-otp input')) return;
  const inputs = [...event.target.closest('.sg-otp').querySelectorAll('input')];
  const index = inputs.indexOf(event.target);
  if (event.target.value && index < inputs.length - 1) inputs[index + 1].focus();
});

overlay.addEventListener('click', (event) => {
  if (event.target.closest('[data-close-overlay]')) closeOverlay();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!overlay.hidden) {
      closeOverlay();
      return;
    }
    if (document.activeElement === searchInput && searchInput.value) {
      searchInput.value = '';
      query = '';
      render();
      return;
    }
    if (!mobileCats.hidden) {
      mobileCats.hidden = true;
      mobileCatsBtn.setAttribute('aria-expanded', 'false');
    }
  }
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
    const tag = document.activeElement.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    event.preventDefault();
    searchInput.focus();
  }
});
