const templates = [
  {
    slug: "blank",
    theme: "blank",
    hidden: true,
    label: "Blank canvas",
    title: "Blank Template",
    description: "A clean empty starter page.",
    useCase: "Start from scratch",
    name: "Blank Template",
    headline: "",
    body: "",
    button: "",
    accent: "#167982",
    background: "warm-cream",
    projects: false,
    about: false,
    skills: false,
    achievements: false,
    lens: false,
    activities: false,
    resumeSection: false,
    contact: false,
    images: {}
  },
  {
    slug: "black",
    theme: "ayush",
    label: "Developer portfolio",
    title: "NeonGrid",
    cover: "assets/template-covers/neongrid.png",
    description: "A dark neon developer portfolio with custom cursor, hero image diamond, skills tabs, lens gallery, projects, code and chess stats, resume, and contact sections.",
    useCase: "Developer portfolio",
    name: "Aria Vega",
    headline: "Competitive programmer. Full stack developer. App developer.",
    body: "I'm a passionate Computer Science student driven by problem-solving, competitive programming, full-stack development, app development, and machine learning experiments.",
    button: "View Projects",
    accent: "#ff3045",
    background: "midnight-grid",
    projects: true,
    about: true,
    skills: true,
    achievements: true,
    lens: true,
    activities: true,
    resumeSection: true,
    contact: true,
    resume: null,
      resumeName: "",
    images: {
      logo: "",
      profile: "",
      lens1: "",
      lens2: "",
      lens3: "",
      lens4: "",
      project1: "",
      project2: "",
      project3: "",
      project4: ""
    }
  },
  {
    slug: "white",
    theme: "white",
    label: "Polished profile sites",
    title: "Modern Dev",
    cover: "assets/template-covers/modern-dev.png",
    description: "A rounded orange personal card with live local time, location, oversized type, and a rotating globe.",
    useCase: "Personal portfolio",
    name: "Mira Vale",
    headline: "I am an engineering undergrad specializing in iOS and Machine Learning.",
    body: "I am an engineering undergrad specializing in iOS and Machine Learning.",
    button: "Contact",
    accent: "#ff7d5f",
    background: "warm-cream",
    projects: true,
    about: true,
    skills: true,
    achievements: true,
    lens: true,
    activities: true,
    resumeSection: true,
    contact: true
  },
  {
    slug: "red",
    theme: "red",
    label: "Dreamy creator brands",
    title: "Encore",
    cover: "assets/template-covers/encore.png",
    description: "A warm music-inspired bento portfolio with sidebar icons, profile media, gallery, achievements, and a player card.",
    useCase: "Creator music profile",
    name: "Nova Lune",
    headline: "Singer, performer, and visual storyteller.",
    body: "A playful creator profile for music, media, gallery moments, projects, and career highlights.",
    button: "Open Gallery",
    accent: "#ffad00",
    shell: "#4b4851",
    background: "red-glow",
    projects: true,
    about: true,
    skills: true,
    achievements: true,
    lens: true,
    activities: true,
    resumeSection: true,
    contact: true,
    images: {
      profile: "",
      stage: "",
      music: "",
      lens1: "",
      lens2: "",
      lens3: ""
    }
  },
  {
    slug: "blue",
    theme: "blue",
    label: "Clean SaaS portfolios",
    title: "Minecraft",
    cover: "assets/template-covers/minecraft.png",
    description: "A crisp blue portfolio for product designers, founders, and teams who want a precise modern site.",
    useCase: "Clean SaaS portfolios",
    name: "Bluepoint Studio",
    headline: "Designing sharp product experiences for ambitious teams.",
    body: "A polished portfolio starter for case studies, services, credibility, and clear calls to action.",
    button: "Book A Call",
    accent: "#3e86ff",
    background: "blue-violet",
    projects: true,
    contact: true
  }
];

const state = { current: structuredClone(templates[0]) };
window.visualOutState = state;

const els = {
  templateGrid: document.querySelector("#templateGrid"),
  editor: document.querySelector("#editor"),
  editorTitle: document.querySelector("#editorTitle"),
  backToTemplates: document.querySelector("#backToTemplates"),
  downloadProject: document.querySelector("#downloadProject"),
  uploadProfile: document.querySelector("#uploadProfile"),
  imageUpload: document.querySelector("#imageUpload"),
  uploadResume: document.querySelector("#uploadResume"),
  resumeUpload: document.querySelector("#resumeUpload"),
  resumeStatus: document.querySelector("#resumeStatus"),
  preview: document.querySelector("#editorPreview"),
  name: document.querySelector("#editName"),
  headline: document.querySelector("#editHeadline"),
  description: document.querySelector("#editDescription"),
  button: document.querySelector("#editButton"),
  accent: document.querySelector("#editAccent"),
  shell: document.querySelector("#editShell"),
  background: document.querySelector("#editBackground"),
  projects: document.querySelector("#editProjects"),
  about: document.querySelector("#editAbout"),
  skills: document.querySelector("#editSkills"),
  achievements: document.querySelector("#editAchievements"),
  lens: document.querySelector("#editLens"),
  activities: document.querySelector("#editActivities"),
  resumeSection: document.querySelector("#editResume"),
  contact: document.querySelector("#editContact")
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function cleanMojibake(value) {
  return String(value)
    .replaceAll("\u00c3\u0097", "x")
    .replaceAll("\u00e2\u0086\u0097", "")
    .replaceAll("\u00e2\u0086\u0093", "Download")
    .replaceAll("\u00e2\u0080\u00a2", "-")
    .replaceAll("\u00c2", "")
    .replaceAll("\ufffd", "")
    .replaceAll("COCOMPETITIVE", "COMPETITIVE")
    .replaceAll("FUFULL", "FULL")
    .replaceAll("ANANDROID", "ANDROID")
    .replaceAll("MAMACHINE", "MACHINE")
    .replaceAll("OPOPEN", "OPEN")
    .replaceAll("PRPROMPT", "PROMPT")
    .replaceAll("ACTIVITITIES", "ACTIVITIES")
    .replaceAll("COCompetitive", "Competitive")
    .replaceAll("FUFull", "Full")
    .replaceAll("ANAndroid", "Android")
    .replaceAll("MAMachine", "Machine")
    .replaceAll("OPOpen", "Open")
    .replaceAll("PRPrompt", "Prompt");
}

function renderTemplates() {
  if (!els.templateGrid) return;
  els.templateGrid.innerHTML = templates.filter((template) => !template.hidden).map((template) => `
    <article class="template-card ${template.theme} ${template.cover ? "has-cover" : ""}">
      <div class="template-visual">
        <span class="tag">FREE</span>
        <div class="template-mock">${template.cover ? `<img class="template-cover-image" src="${escapeHtml(template.cover)}" alt="${escapeHtml(template.title)} preview">` : ""}</div>
      </div>
      <div class="template-card-content">
        <small>${escapeHtml(template.label)}</small>
        <h3>${escapeHtml(template.title)}</h3>
        <p>${escapeHtml(template.description)}</p>
        <p class="use-case">Use case<span>${escapeHtml(template.useCase)}</span></p>
        <a href="${template.slug === "blue" ? "coming-soon.html" : `editor.html?template=${escapeHtml(template.slug)}`}" target="_blank" rel="noopener" data-template="${escapeHtml(template.slug)}">Use Template</a>
      </div>
    </article>
  `).join("");
}

function openEditor(slug) {
  const template = templates.find((item) => item.slug === slug) || templates[0];
  state.current = structuredClone(template);
  if (!state.current.images) {
    state.current.images = {};
  }
  state.current.resume = state.current.resume || null;
  state.current.resumeName = state.current.resumeName || "";
  syncEditorFields();
  renderPreview();
  if (els.editor) els.editor.hidden = false;
}

function syncEditorFields() {
  const template = state.current;
  els.editorTitle.textContent = `Edit ${template.title} visually.`;
  document.body.classList.toggle("direct-edit-mode", ["ayush", "white", "red"].includes(template.theme));
  document.body.classList.toggle("red-editor-mode", template.theme === "red");
  document.body.classList.toggle("blank-builder-mode", template.theme === "blank");
  setSectionToggleLabels(template);
  els.name.value = template.name;
  els.headline.value = template.headline;
  els.description.value = template.body;
  els.button.value = template.button;
  els.accent.value = template.accent;
  if (els.shell) els.shell.value = template.shell || "#4b4851";
  if (els.background) els.background.value = template.background || "midnight-grid";
  syncBackgroundPicker();
  els.projects.checked = template.projects;
  if (els.about) els.about.checked = template.about !== false;
  if (els.skills) els.skills.checked = template.skills !== false;
  if (els.achievements) els.achievements.checked = template.achievements !== false;
  if (els.lens) els.lens.checked = template.lens !== false;
  if (els.activities) els.activities.checked = template.activities !== false;
  if (els.resumeSection) els.resumeSection.checked = template.resumeSection !== false;
  els.contact.checked = template.contact;
  if (els.resumeStatus) {
    els.resumeStatus.textContent = template.resumeName
      ? `Resume added: ${template.resumeName}`
      : "Add a PDF resume so visitors can download it from the portfolio.";
  }
}

function syncBackgroundPicker() {
  const value = els.background?.value || "midnight-grid";
  document.querySelectorAll("[data-background-choice]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.backgroundChoice === value);
  });
}

function setSectionToggleLabels(template) {
  const labels = template.theme === "red"
    ? {
        editProjects: "Show projects",
        editAbout: "Show about me",
        editSkills: "Show skills",
        editAchievements: "Show achievements",
        editLens: "Show photo gallery",
        editActivities: "Show music player",
        editResume: "Show media card",
        editContact: "Show contact"
      }
    : template.theme === "white"
    ? {
        editProjects: "Show project archive",
        editAbout: "Show about section",
        editSkills: "Show skill picker",
        editAchievements: "Show achievements",
        editLens: "Show lens carousel",
        editActivities: "Show extra activities",
        editResume: "Show resume card",
        editContact: "Show connect/contact"
      }
    : {
        editProjects: "Show projects",
        editAbout: "Show about",
        editSkills: "Show skills",
        editAchievements: "Show achievements",
        editLens: "Show lens gallery",
        editActivities: "Show extra activities",
        editResume: "Show resume",
        editContact: "Show contact"
      };

  Object.entries(labels).forEach(([id, text]) => {
    const input = document.querySelector("#" + id);
    const label = input?.closest("label");
    const span = label?.querySelector("span");
    if (span) span.textContent = text;
  });
}

function updateFromEditor() {
  const keepsLiveEdits = ["ayush", "white", "red"].includes(state.current.theme);
  if (keepsLiveEdits) {
    capturePreviewEdits();
  } else {
    delete state.current.editedBody;
  }
  state.current.name = els.name.value.trim() || "Untitled Portfolio";
  state.current.headline = els.headline.value.trim() || "Your portfolio headline goes here.";
  state.current.body = els.description.value.trim() || "Add a short description for your visitors.";
  state.current.button = els.button.value.trim() || "Get Started";
  state.current.accent = els.accent.value;
  if (els.shell) state.current.shell = els.shell.value;
  state.current.background = els.background ? els.background.value : state.current.background;
  syncBackgroundPicker();
  state.current.projects = els.projects.checked;
  state.current.about = els.about ? els.about.checked : state.current.about;
  state.current.skills = els.skills ? els.skills.checked : state.current.skills;
  state.current.achievements = els.achievements ? els.achievements.checked : state.current.achievements;
  state.current.lens = els.lens ? els.lens.checked : state.current.lens;
  state.current.activities = els.activities ? els.activities.checked : state.current.activities;
  state.current.resumeSection = els.resumeSection ? els.resumeSection.checked : state.current.resumeSection;
  state.current.contact = els.contact.checked;
  if (state.current.editedBody) {
    reconcileEditedBodySections();
  }
  renderPreview();
}

function defaultBodyForCurrentState() {
  const editedBody = state.current.editedBody;
  delete state.current.editedBody;
  const body = buildPortfolioBody();
  state.current.editedBody = editedBody;
  return body;
}

function sectionIsVisible(key) {
  if (key === "projects" || key === "contact") return Boolean(state.current[key]);
  return state.current[key] !== false;
}

function parentSelectorFor(node) {
  const parent = node.parentElement;
  if (!parent) return "body";
  if (parent.classList.contains("aditya-grid")) return ".aditya-grid";
  if (parent.tagName.toLowerCase() === "main") return "main";
  if (parent.id) return "#" + parent.id;
  if (parent.className && typeof parent.className === "string") {
    return "." + parent.className.trim().split(/\s+/).join(".");
  }
  return "body";
}

function insertSectionInDefaultOrder(doc, defaultDoc, defaultNode) {
  const parentSelector = parentSelectorFor(defaultNode);
  const parent = doc.querySelector(parentSelector) || doc.body;
  const defaultParent = defaultNode.parentElement;
  const clone = defaultNode.cloneNode(true);
  if (!defaultParent) {
    parent.appendChild(clone);
    return;
  }

  const defaultSiblings = Array.from(defaultParent.children);
  const defaultIndex = defaultSiblings.indexOf(defaultNode);
  const selectorForSibling = (node) => {
    if (node.id) return "#" + CSS.escape(node.id);
    const className = typeof node.className === "string" ? node.className.trim() : "";
    if (className) return node.tagName.toLowerCase() + "." + className.split(/\s+/).map((item) => CSS.escape(item)).join(".");
    return "";
  };

  for (let index = defaultIndex + 1; index < defaultSiblings.length; index += 1) {
    const selector = selectorForSibling(defaultSiblings[index]);
    const existingNext = selector ? parent.querySelector(selector) : null;
    if (existingNext) {
      parent.insertBefore(clone, existingNext);
      return;
    }
  }

  parent.appendChild(clone);
}

function reconcileEditedBodySections() {
  const configsByTheme = {
    white: {
      projects: [".aditya-grid .projects-lite", "#projects"],
      about: ["#about"],
      skills: ["#skills"],
      achievements: ["#achievements"],
      lens: ["#lens"],
      activities: ["#extra"],
      resumeSection: [".aditya-grid .resume-lite"],
      contact: [".aditya-grid .connect-card", "#contact-detail"]
    },
    ayush: {
      projects: ["#projects"],
      about: ["#about"],
      skills: ["#skills"],
      achievements: [".ay-achievements"],
      lens: [".ay-lens"],
      activities: [".ay-chess"],
      resumeSection: [".ay-resume"],
      contact: ["#contact"]
    },
    red: {
      projects: ["#projects"],
      about: ["#about"],
      skills: ["#skills"],
      achievements: ["#achievements", "#achievements-detail"],
      lens: ["#lens"],
      activities: ["#music"],
      resumeSection: ["#media"],
      contact: ["#contact"]
    }
  };
  const config = configsByTheme[state.current.theme];
  if (!config || !state.current.editedBody) return;

  const parser = new DOMParser();
  const doc = parser.parseFromString(state.current.editedBody, "text/html");
  const defaultDoc = parser.parseFromString(defaultBodyForCurrentState(), "text/html");

  Object.entries(config).forEach(([key, selectors]) => {
    if (!sectionIsVisible(key)) {
      selectors.forEach((selector) => {
        doc.querySelectorAll(selector).forEach((node) => node.remove());
      });
      return;
    }

    selectors.forEach((selector) => {
      if (doc.querySelector(selector)) return;
      const defaultNode = defaultDoc.querySelector(selector);
      if (!defaultNode) return;
      insertSectionInDefaultOrder(doc, defaultDoc, defaultNode);
    });
  });

  state.current.editedBody = cleanMojibake(doc.body.innerHTML);
}

function buildPortfolioHtml({ inlineStyles = false } = {}) {
  const stylesheet = inlineStyles ? `<style>${buildPortfolioCss()}</style>` : `<link rel="stylesheet" href="styles.css">`;
  const script = ["ayush", "white", "red", "blank"].includes(state.current.theme)
    ? inlineStyles ? `<script>${buildPortfolioJs()}</script>` : `<script src="script.js"></script>`
    : "";
  const editableClass = inlineStyles ? " live-editing" : "";
  const body = inlineStyles ? buildPortfolioBody() : sanitizeExportBody(buildPortfolioBody());
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(state.current.name)}</title>
    ${stylesheet}
  </head>
  <body class="${escapeHtml(state.current.theme)}${editableClass}">
    ${body}
    ${script}
  </body>
</html>
`;
}

function sanitizeExportBody(body) {
  return body
    .replaceAll(' contenteditable="true"', "")
    .replaceAll(/ data-edit-field="[^"]+"/g, "")
    .replaceAll(/ data-social-link="[^"]+"/g, "")
    .replaceAll(/<button class="edit-remove"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="section-remove"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="resume-upload-inline"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="project-add"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="project-link-add"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="lens-add"[^>]*>.*?<\/button>/g, "")
    .replaceAll(/<button class="image-slot lens-clone"[\s\S]*?<\/button>/g, "")
    .replaceAll(/<div class="[^"]*skill-adder[^"]*"[\s\S]*?<\/datalist>\s*<button[^>]*>Add<\/button>\s*<\/div>/g, "");
}

function buildPortfolioBody() {
  if (state.current.theme === "blank") {
    return buildBlankBody();
  }
  if (state.current.theme === "ayush") {
    return buildAyushBody();
  }
  if (state.current.theme === "white") {
    return buildWhiteBody();
  }
  if (state.current.theme === "red") {
    return buildRedBody();
  }

  const about = state.current.about !== false ? `
      <section class="section">
        <p class="eyebrow">About</p>
        <div class="split">
          <h2 contenteditable="true">A concise profile built for trust.</h2>
          <p contenteditable="true">Use this space for a polished biography, your working style, and the kind of collaborations you want to attract.</p>
        </div>
      </section>` : "";

  const skills = state.current.skills !== false ? `
      <section class="section">
        <p class="eyebrow">Services</p>
        <div class="cards">
          <article><h2 contenteditable="true">Strategy</h2><p contenteditable="true">Positioning, messaging, and launch planning for a clear public profile.</p></article>
          <article><h2 contenteditable="true">Design</h2><p contenteditable="true">Clean visual systems, portfolios, social graphics, and brand moments.</p></article>
          <article><h2 contenteditable="true">Build</h2><p contenteditable="true">Fast landing pages, profile sites, and lightweight product experiences.</p></article>
        </div>
      </section>` : "";

  const achievements = state.current.achievements !== false ? `
      <section class="section">
        <p class="eyebrow">Highlights</p>
        <div class="stats">
          <article><strong contenteditable="true">12+</strong><span contenteditable="true">Selected launches</span></article>
          <article><strong contenteditable="true">4 yrs</strong><span contenteditable="true">Creative practice</span></article>
          <article><strong contenteditable="true">98%</strong><span contenteditable="true">Client satisfaction</span></article>
        </div>
      </section>` : "";

  const projects = state.current.projects ? `
      <section class="section">
        <p class="eyebrow">Selected work</p>
        <div class="cards">
          <article><h2 contenteditable="true">Launch System</h2><p contenteditable="true">A sharp project story with the problem, process, and measurable outcome.</p></article>
          <article><h2 contenteditable="true">Brand Kit</h2><p contenteditable="true">A visual identity section for case studies, campaigns, and creative direction.</p></article>
          <article><h2 contenteditable="true">Product Build</h2><p contenteditable="true">A compact feature showcase for apps, tools, dashboards, or client work.</p></article>
        </div>
      </section>` : "";

  const lens = state.current.lens !== false ? `
      <section class="section">
        <p class="eyebrow">Gallery</p>
        <div class="gallery">
          ${imageSlot("lens1", "gallery image")}
          ${imageSlot("lens2", "gallery image")}
          ${imageSlot("lens3", "gallery image")}
        </div>
      </section>` : "";

  const activities = state.current.activities !== false ? `
      <section class="section">
        <p class="eyebrow">Notes</p>
        <div class="quote-card">
          <h2 contenteditable="true">Currently exploring thoughtful, low-friction digital experiences.</h2>
          <p contenteditable="true">Available for selected collaborations, portfolio audits, and small product builds.</p>
        </div>
      </section>` : "";

  const resume = state.current.resumeSection !== false ? `
      <section class="section">
        <p class="eyebrow">Resume</p>
        <div class="resume-strip">
          <p contenteditable="true">Add a short resume summary or upload a PDF for visitors to download.</p>
          <button class="resume-upload-inline" type="button" data-upload-resume>Upload resume PDF</button>
          <a class="button" href="${state.current.resume || "#resume"}" ${state.current.resume ? `download="${escapeHtml(state.current.resumeName || "resume.pdf")}"` : ""}>Download resume</a>
        </div>
      </section>` : "";

  const contact = state.current.contact ? `
      <section class="contact" id="contact">
        <p class="eyebrow">Contact</p>
        <h2 contenteditable="true">Ready to work together?</h2>
        <a href="mailto:hello@example.com" data-social-link="Email">hello@example.com</a>
      </section>` : "";

  return `<main>
      <nav>
        <strong contenteditable="true">${escapeHtml(state.current.name)}</strong>
        <a href="#contact">Contact</a>
      </nav>
      <section class="hero">
        <aside class="profile">
          <div class="avatar">${imageSlot("profile", "profile photo")}</div>
          <p class="eyebrow" contenteditable="true">White vCard</p>
          <h2 contenteditable="true">${escapeHtml(state.current.name)}</h2>
        </aside>
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(state.current.useCase)}</p>
          <h1 contenteditable="true">${escapeHtml(state.current.headline)}</h1>
          <p data-edit-field="body" contenteditable="true">${escapeHtml(state.current.body)}</p>
          <a class="button" href="#contact">${escapeHtml(state.current.button)}</a>
        </div>
      </section>
      ${about}
      ${skills}
      ${achievements}
      ${projects}
      ${lens}
      ${activities}
      ${resume}
      ${contact}
    </main>`;
}

function buildBlankBody() {
  return `<main class="blank-builder" data-blank-builder>
    <header class="blank-toolbar">
      <div>
        <strong>Blank Builder</strong>
        <span>Design freely on the canvas</span>
      </div>
      <div class="blank-toolbar-group">
        <button type="button" data-builder-action="undo">Undo</button>
        <button type="button" data-builder-action="redo">Redo</button>
        <button type="button" data-builder-action="zoom-out">-</button>
        <span data-zoom-label>100%</span>
        <button type="button" data-builder-action="zoom-in">+</button>
        <button type="button" data-builder-action="grid">Grid on</button>
        <button type="button" data-builder-action="theme">Dark</button>
        <button type="button" data-builder-action="save">Save</button>
        <button type="button" data-builder-action="export-json">Export JSON</button>
        <button type="button" data-builder-action="preview">Preview</button>
      </div>
    </header>

    <aside class="blank-elements">
      <p class="blank-panel-label">Elements</p>
      <button type="button" data-add-element="heading">Heading</button>
      <button type="button" data-add-element="paragraph">Paragraph</button>
      <button type="button" data-add-element="quote">Quote</button>
      <button type="button" data-add-element="label">Label</button>
      <button type="button" data-add-element="image">Image frame</button>
      <button type="button" data-add-element="button">Button</button>
      <button type="button" data-add-element="link">Link box</button>
      <button type="button" data-add-element="nav">Navigation</button>
      <button type="button" data-add-element="section">Section divider</button>
      <label class="blank-wide-prop blank-panel-spacer">Moving pictures
        <select data-moving-picture-select>
          <option value="carousel">Image carousel</option>
          <option value="archive">Archive fan</option>
          <option value="ticker">Sideways ticker</option>
        </select>
      </label>
      <button type="button" data-add-moving-picture>Add moving pictures</button>
      <label class="blank-wide-prop blank-panel-spacer">Shapes
        <select data-shape-select>
          <option value="rectangle">Rectangle</option>
          <option value="circle">Circle</option>
          <option value="triangle">Triangle</option>
          <option value="diamond">Diamond</option>
          <option value="star">Star</option>
        </select>
      </label>
      <button type="button" data-add-shape>Add shape</button>
      <p class="blank-panel-label blank-panel-spacer">Page</p>
      <label class="blank-wide-prop">Background type <select data-page-prop="backgroundType">
        <option value="solid">Solid color</option>
        <option value="gradient">Gradient</option>
        <option value="pattern">Pattern</option>
        <option value="image">Image</option>
        <option value="video">Video</option>
      </select></label>
      <label class="blank-wide-prop">Gradient / pattern CSS <input type="text" data-page-prop="backgroundValue" placeholder="linear-gradient(135deg, #fff, #dff)"></label>
      <button type="button" class="blank-upload-button" data-builder-action="upload-background">Add resizable image/video background</button>
      <div class="blank-media-status" data-bg-media-status>No background media added</div>
      <label class="blank-wide-prop">Background opacity <input type="range" min="0" max="1" step="0.05" data-page-prop="opacity"></label>
      <label class="blank-wide-prop">Background blur <input type="range" min="0" max="30" step="1" data-page-prop="blur"></label>
      <input type="file" data-builder-image-input accept="image/*" hidden>
      <input type="file" data-builder-bg-input accept="image/*,video/*" hidden>
    </aside>

    <section class="blank-workspace">
      <div class="blank-canvas-scroller">
        <div class="builder-canvas grid-on" data-builder-canvas>
          <div class="blank-empty-state" data-empty-state hidden></div>
        </div>
      </div>
    </section>

    <aside class="blank-properties">
      <p class="blank-panel-label">Properties</p>
      <div class="blank-selected" data-selected-label>No layer selected</div>
      <div class="blank-props-grid">
        <label>X <input type="number" data-prop="x"></label>
        <label>Y <input type="number" data-prop="y"></label>
        <label>W <input type="number" data-prop="w"></label>
        <label>H <input type="number" data-prop="h"></label>
        <label>Rotate <input type="number" data-prop="rotation"></label>
        <label>Radius <input type="number" data-prop="radius"></label>
      </div>
      <label class="blank-wide-prop">Text <textarea data-prop="text" rows="3"></textarea></label>
      <div class="blank-props-grid">
        <label>Font <select data-prop="fontFamily">
          <option value="Inter, sans-serif">Inter</option>
          <option value="'Poppins', sans-serif">Poppins</option>
          <option value="'Playfair Display', serif">Playfair</option>
          <option value="'Space Mono', monospace">Space Mono</option>
          <option value="Georgia, serif">Georgia</option>
          <option value="'Courier New', monospace">Mono</option>
          <option value="Arial, sans-serif">Arial</option>
        </select></label>
        <label>Size <input type="number" data-prop="fontSize"></label>
        <label>Weight <select data-prop="fontWeight">
          <option value="400">Regular</option>
          <option value="600">Semi bold</option>
          <option value="800">Bold</option>
        </select></label>
        <label>Style <select data-prop="fontStyle">
          <option value="normal">Normal</option>
          <option value="italic">Italic</option>
        </select></label>
        <label>Align <select data-prop="align">
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select></label>
        <label>Transform <select data-prop="textTransform">
          <option value="none">None</option>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="capitalize">Capitalize</option>
        </select></label>
        <label>Letter <input type="number" step="0.1" data-prop="letterSpacing"></label>
        <label>Line <input type="number" step="0.05" data-prop="lineHeight"></label>
        <label>Color <input type="color" data-prop="color"></label>
        <label>Highlight <input type="color" data-prop="highlight"></label>
        <label>Fill <input type="color" data-prop="background"></label>
        <label>Gradient <input type="text" data-prop="gradient" placeholder="linear-gradient(...)"></label>
        <label>Shape <select data-prop="shape">
          <option value="rectangle">Rectangle</option>
          <option value="square">Square</option>
          <option value="circle">Circle</option>
          <option value="rounded">Rounded</option>
          <option value="diamond">Diamond</option>
          <option value="triangle">Triangle</option>
          <option value="blob">Blob</option>
          <option value="star">Star</option>
        </select></label>
        <label>Border <input type="color" data-prop="borderColor"></label>
        <label>Border px <input type="number" data-prop="borderWidth"></label>
        <label>Border style <select data-prop="borderStyle">
          <option value="solid">Solid</option>
          <option value="dashed">Dashed</option>
          <option value="dotted">Dotted</option>
        </select></label>
        <label>Opacity <input type="range" min="0" max="1" step="0.05" data-prop="opacity"></label>
        <label>Blur <input type="range" min="0" max="30" step="1" data-prop="blur"></label>
        <label>Shadow <select data-prop="shadow">
          <option value="none">None</option>
          <option value="soft">Soft</option>
          <option value="deep">Deep</option>
          <option value="glow">Glow</option>
        </select></label>
        <label>Glow <input type="color" data-prop="glowColor"></label>
        <label>Scale <input type="number" min="0.2" max="3" step="0.05" data-prop="scale"></label>
        <label>Hover <input type="color" data-prop="hoverColor"></label>
        <label>Animation <select data-prop="animation">
          <option value="none">None</option>
          <option value="fade-up">Fade up</option>
          <option value="pop">Pop</option>
          <option value="float">Float</option>
          <option value="spin">Spin</option>
        </select></label>
        <label>Padding <input type="number" data-prop="padding"></label>
      </div>
      <label class="blank-wide-prop">Google font name <input type="text" data-prop="googleFont" placeholder="Montserrat"></label>
      <label class="blank-wide-prop">Link or section target <input type="text" data-prop="href" placeholder="https://, mailto:, tel:, #about"></label>
      <label class="blank-wide-prop">Image fit <select data-prop="fit">
        <option value="cover">Cover</option>
        <option value="contain">Contain</option>
        <option value="fill">Stretch</option>
      </select></label>
      <div class="blank-property-actions">
        <button type="button" data-builder-action="upload-image">Upload image</button>
        <button type="button" data-builder-action="duplicate">Duplicate</button>
        <button type="button" data-builder-action="lock">Lock</button>
        <button type="button" data-builder-action="hide">Hide</button>
        <button type="button" data-builder-action="copy-style">Copy style</button>
        <button type="button" data-builder-action="paste-style">Paste style</button>
        <button type="button" data-builder-action="save-style">Save style</button>
        <button type="button" data-builder-action="apply-style">Apply style</button>
        <button type="button" data-builder-action="delete">Delete</button>
      </div>
      <select class="blank-style-preset-select" data-style-preset-select></select>
      <p class="blank-panel-label">Layers</p>
      <div class="blank-layer-list" data-layer-list></div>
    </aside>
  </main>`;
}

function buildWhiteSkillsSection() {
  const languageOptions = [
    { name: "Swift", icon: logoUrl("swift/swift-original.svg") },
    { name: "Python", icon: logoUrl("python/python-original.svg") },
    { name: "JavaScript", icon: logoUrl("javascript/javascript-original.svg") },
    { name: "TypeScript", icon: logoUrl("typescript/typescript-original.svg") }
  ];
  const frameworkOptions = [
    { name: "React", icon: logoUrl("react/react-original.svg") },
    { name: "Next.js", icon: logoUrl("nextjs/nextjs-original.svg") },
    { name: "Firebase", icon: logoUrl("firebase/firebase-original.svg") },
    { name: "SwiftUI", icon: logoUrl("swift/swift-original.svg") }
  ];
  const toolOptions = [
    { name: "GitHub", icon: logoUrl("github/github-original.svg") },
    { name: "Figma", icon: logoUrl("figma/figma-original.svg") },
    { name: "VS Code", icon: logoUrl("vscode/vscode-original.svg") },
    { name: "Xcode", icon: logoUrl("apple/apple-original.svg") }
  ];
  const skillPicker = (id, label, options, hidden = false) => `<div class="white-skill-adder skill-adder" data-skill-adder="${id}"${hidden ? " hidden" : ""}>
          <input type="search" list="white-skill-list-${id}" placeholder="Search or type a ${label}">
          <datalist id="white-skill-list-${id}">${options.map((item) => `<option value="${escapeHtml(item.name)}"></option>`).join("")}</datalist>
          <button type="button" data-add-skill="${id}">Add</button>
        </div>`;

  return `<section class="white-long white-skills" id="skills">
        <p class="white-kicker" contenteditable="true">Skills & Tools</p>
        <h2 contenteditable="true">Languages, frameworks, and tools.</h2>
        <div class="white-skill-tabs skill-tabs">
          <button type="button" class="active" data-skill-tab="languages">Languages</button>
          <button type="button" data-skill-tab="frameworks">Frameworks</button>
          <button type="button" data-skill-tab="tools">Tools</button>
        </div>
        ${skillPicker("languages", "language", languageOptions)}
        ${skillPicker("frameworks", "framework", frameworkOptions, true)}
        ${skillPicker("tools", "tool", toolOptions, true)}
        <div class="white-skill-grid skill-grid" data-skill-panel="languages">${languageOptions.map(removableSkill).join("")}</div>
        <div class="white-skill-grid skill-grid" data-skill-panel="frameworks" hidden>${frameworkOptions.map(removableSkill).join("")}</div>
        <div class="white-skill-grid skill-grid" data-skill-panel="tools" hidden>${toolOptions.map(removableSkill).join("")}</div>
      </section>`;
}

function buildWhiteBody() {
  if (state.current.editedBody) {
    return cleanMojibake(state.current.editedBody);
  }

  const whiteSkills = buildWhiteSkillsSection();
  const resumeHref = state.current.resume || "#";
  const resumeAttr = state.current.resume ? `download="${escapeHtml(state.current.resumeName || "resume.pdf")}"` : `data-upload-resume`;
  const resumeCardAttr = state.current.resume ? "" : " data-upload-resume";
  return `<main class="aditya-site">
      <section class="aditya-grid" id="home">
        <article class="aditya-hero" data-scroll-target="#about">
          <div class="aditya-meta">
            <strong data-live-time data-time-zone="Asia/Kolkata">6:18 pm</strong>
            <span contenteditable="true">Jaipur, India</span>
          </div>
          <h1 contenteditable="true">${escapeHtml(state.current.name)}</h1>
          <p contenteditable="true">${escapeHtml(state.current.body)}</p>
          <span class="hover-cue" aria-hidden="true">about -></span>
          <div class="earth-wrap" aria-hidden="true"><canvas class="earth-canvas" width="560" height="560"></canvas></div>
        </article>

        <article class="bento-card experience-card" id="experience">
          <p class="white-kicker" contenteditable="true">Experience</p>
          <h2 contenteditable="true">Selected Work</h2>
          <div class="experience-list">
            <section>
              <span contenteditable="true">Aug 2025 - Nov 2025</span>
              <h3 contenteditable="true">Research Intern</h3>
              <p contenteditable="true">Lung Cancer Detection AI</p>
            </section>
            <section>
              <span contenteditable="true">Open Source</span>
              <h3 contenteditable="true">OneBusAway.org</h3>
              <p contenteditable="true">iOS Contributor</p>
            </section>
            <section>
              <span contenteditable="true">Mobile Engineering</span>
              <h3 contenteditable="true">iOS Development</h3>
              <p contenteditable="true">SwiftUI, maps, app polish, and production fixes.</p>
            </section>
          </div>
        </article>

        <aside class="portrait-card">
          ${imageSlot("profile", "portrait photo")}
        </aside>

        ${state.current.projects ? `<article class="bento-card projects-lite" data-scroll-target="#projects">
          <h2 contenteditable="true">Projects</h2>
          <p contenteditable="true">Tech Stack & Labs</p>
          <a href="#projects" contenteditable="true">View Archive</a>
          <div class="orbit-art" aria-hidden="true">
            ${[
              ["inner", "tensorflow/tensorflow-original.svg", 198, 0], ["inner", "swift/swift-original.svg", 270, 0], ["inner", "firebase/firebase-original.svg", 342, 0], ["inner", "react/react-original.svg", 54, 0], ["inner", "python/python-original.svg", 126, 0],
              ["middle", "figma/figma-original.svg", 198, 0], ["middle", "nodejs/nodejs-original.svg", 243, 0], ["middle", "typescript/typescript-original.svg", 288, 0], ["middle", "docker/docker-original.svg", 333, 0], ["middle", "nextjs/nextjs-original.svg", 18, 0], ["middle", "mongodb/mongodb-original.svg", 63, 0], ["middle", "vscode/vscode-original.svg", 108, 0], ["middle", "github/github-original.svg", 153, 0],
              ["outer", "googlecloud/googlecloud-original.svg", 198, 0], ["outer", "tailwindcss/tailwindcss-original.svg", 228, 0], ["outer", "postgresql/postgresql-original.svg", 258, 0], ["outer", "javascript/javascript-original.svg", 288, 0], ["outer", "html5/html5-original.svg", 318, 0], ["outer", "css3/css3-original.svg", 348, 0], ["outer", "kotlin/kotlin-original.svg", 18, 0], ["outer", "java/java-original.svg", 48, 0], ["outer", "go/go-original.svg", 78, 0], ["outer", "rust/rust-original.svg", 108, 0], ["outer", "npm/npm-original-wordmark.svg", 138, 0], ["outer", "vercel/vercel-original.svg", 168, 0]
            ].map(([ring, icon, angle, delay]) => `<span class="orbit-icon orbit-${ring}" style="--angle:${angle}deg;--delay:${delay}s"><img src="${logoUrl(icon)}" alt=""></span>`).join("")}
          </div>
        </article>` : ""}

        ${state.current.resumeSection !== false ? `<article class="bento-card resume-lite" id="resume"${resumeCardAttr}>
          <p class="white-kicker" contenteditable="true">Document</p>
          <h2 contenteditable="true">Resume</h2>
          <a class="resume-download" href="${resumeHref}" ${resumeAttr}>${state.current.resume ? "Download Resume" : "Upload Resume PDF"}</a>
          <div class="paper-art" aria-hidden="true"></div>
        </article>` : ""}

        ${state.current.contact ? `<article class="connect-card" id="contact">
          <a href="https://instagram.com" data-social-link="Instagram" aria-label="Instagram">${socialIcon("instagram")}</a>
          <a href="https://linkedin.com" data-social-link="LinkedIn" aria-label="LinkedIn">${socialIcon("linkedin")}</a>
          <a href="https://github.com" data-social-link="GitHub" aria-label="GitHub">${socialIcon("github")}</a>
          <a class="connect-label" href="mailto:hello@example.com" data-social-link="Email" aria-label="Email">${socialIcon("email")}</a>
          <a class="connect-arrow" href="mailto:hello@example.com" data-social-link="Email" aria-label="Email">-></a>
        </article>` : ""}
      </section>
      ${state.current.about !== false ? `<section class="white-long white-about" id="about">
        <p class="white-kicker" contenteditable="true">About</p>
        <h2 contenteditable="true">I build calm, useful interfaces and thoughtful technical experiments.</h2>
        <p contenteditable="true">I am an engineering undergrad specializing in iOS and Machine Learning, with a focus on clean product thinking, polished interaction, and practical systems that people can actually use.</p>
      </section>` : ""}

      ${state.current.projects ? `<section class="white-long white-project-section" id="projects">
        <p class="white-kicker" contenteditable="true">Projects</p>
        <h2 contenteditable="true">Featured work and experiments.</h2>
        <div class="white-project-list">
          <article>
            ${imageSlot("whiteProject1", "project image")}
            <button class="edit-remove" type="button" aria-label="Remove project">x</button>
            <div><h3 contenteditable="true">Signal Notes</h3><p contenteditable="true">A calm product concept for collecting and revisiting research notes across technical work.</p><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></div>
          </article>
          <article>
            <div><h3 contenteditable="true">Vision Lab</h3><p contenteditable="true">A machine-learning playground for image experiments, model comparisons, and visual workflows.</p><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></div>
            <button class="edit-remove" type="button" aria-label="Remove project">x</button>
            ${imageSlot("whiteProject2", "project image")}
          </article>
        </div>
        <button class="project-add" type="button" data-add-project>Add project block</button>
      </section>` : ""}

      ${state.current.skills !== false ? whiteSkills : ""}

      ${state.current.achievements !== false ? `<section class="white-long white-achievements" id="achievements">
        <p class="white-kicker" contenteditable="true">Achievements</p>
        <h2 contenteditable="true">Small wins, useful proof.</h2>
        <div class="white-achievement-grid">
          <article><strong contenteditable="true">AIR 4142</strong><p contenteditable="true">IISER Aptitude Test</p></article>
          <article><strong contenteditable="true">100 Percentile</strong><p contenteditable="true">Computational Thinking</p></article>
          <article><strong contenteditable="true">Hacktoberfest</strong><p contenteditable="true">Completed 2023 & 2024</p></article>
        </div>
      </section>` : ""}

      ${state.current.lens !== false ? `<section class="white-long white-lens" id="lens">
        <p class="white-kicker" contenteditable="true">Through My Lens</p>
        <h2 contenteditable="true">A moving gallery of moments.</h2>
        <div class="lens-track">
          ${imageSlot("whiteLens1", "photography")}
          ${imageSlot("whiteLens2", "photography")}
          ${imageSlot("whiteLens3", "photography")}
          ${imageSlot("whiteLens4", "photography")}
        </div>
        <button class="lens-add" type="button" data-add-lens>Add photo</button>
      </section>` : ""}

      ${state.current.activities !== false ? `<section class="white-long white-extra" id="extra">
        <p class="white-kicker" contenteditable="true">Extra Activities</p>
        <h2 contenteditable="true">Parallel interests.</h2>
        <div class="white-extra-grid">
          <article><strong contenteditable="true">1600</strong><p contenteditable="true">Rapid Rating</p></article>
          <article><strong contenteditable="true">1029</strong><p contenteditable="true">Competitive Programming</p></article>
        </div>
        <blockquote contenteditable="true">"In chess, as in programming, every move matters."</blockquote>
      </section>` : ""}

      ${state.current.contact ? `<section class="white-long white-contact-section" id="contact-detail">
        <p class="white-kicker" contenteditable="true">Get In Touch</p>
        <h2 contenteditable="true">Let us connect.</h2>
        <div class="white-contact-grid">
          <article><h3 contenteditable="true">Let's Connect</h3><p contenteditable="true">I am always open to discussing opportunities, collaborations, projects, or a good conversation about technology and creative work.</p></article>
          <article><p contenteditable="true">Email</p><a href="mailto:hello@example.com" data-social-link="Email">hello@example.com</a><p contenteditable="true">Location</p><strong contenteditable="true">Jaipur, India</strong></article>
        </div>
      </section>` : ""}
    </main>`;
}

function buildWhiteCss() {
  const whiteBackgrounds = {
    "warm-cream": { bg: "#f7f7f5", image: "none", dark: "#171717", card: "rgba(255, 255, 255, 0.86)" },
    "linen-card": { bg: "#fff9ef", image: "linear-gradient(rgba(209, 185, 154, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(209, 185, 154, 0.12) 1px, transparent 1px)", size: "30px 30px, 30px 30px", dark: "#171717", card: "rgba(255, 253, 247, 0.88)" },
    "arctic-blue": { bg: "#d9eef8", image: "radial-gradient(circle at 42% 6%, rgba(232, 255, 255, 0.95), transparent 32%), linear-gradient(180deg, #bdebf4 0%, #72a9d1 54%, #1f5b91 100%)", dark: "#102033", card: "rgba(255, 255, 255, 0.78)" },
    "peach-sparkle": { bg: "#f8a78a", image: "radial-gradient(circle at 18% 8%, rgba(255,255,255,0.92) 0 2px, transparent 3px), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.88) 0 2px, transparent 3px), linear-gradient(150deg, #ffd18b 0%, #f7a0a8 48%, #f8cf82 72%, #fb807d 100%)", dark: "#251713", card: "rgba(255, 255, 255, 0.72)" },
    "mint-depth": { bg: "#bfe6c6", image: "linear-gradient(180deg, #d8f4dd 0%, #8bd0ab 36%, #1d6960 78%, #06383d 100%)", dark: "#10251f", card: "rgba(255, 255, 255, 0.72)" },
    "rose-dusk": { bg: "#f7d8d0", image: "linear-gradient(180deg, #f7d8d0 0%, #ff7070 34%, #b6325c 70%, #22091d 100%)", dark: "#261018", card: "rgba(255, 255, 255, 0.74)" },
    "cosmic-night": { bg: "#071333", image: "radial-gradient(circle at 12% 70%, rgba(155, 124, 210, 0.58), transparent 32%), radial-gradient(circle at 84% 10%, rgba(30, 144, 178, 0.42), transparent 30%), #071333", dark: "#f8fafc", card: "rgba(255, 255, 255, 0.12)" },
    "red-abyss": { bg: "#050000", image: "radial-gradient(circle at 50% 34%, rgba(230, 0, 0, 0.95), rgba(94, 4, 4, 0.98) 54%, #050000 100%)", dark: "#fff7f7", card: "rgba(255, 255, 255, 0.11)" },
    "solid-black": { bg: "#030303", image: "none", dark: "#f8fafc", card: "rgba(255, 255, 255, 0.1)" },
    "midnight-grid": { bg: "#030303", image: "linear-gradient(rgba(255, 48, 69, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 48, 69, 0.06) 1px, transparent 1px)", size: "26px 26px, 26px 26px", dark: "#f8fafc", card: "rgba(255, 255, 255, 0.1)" }
  };
  const currentBg = whiteBackgrounds[state.current.background || "warm-cream"] || whiteBackgrounds["warm-cream"];
  const usesDarkCards = ["cosmic-night", "red-abyss", "solid-black", "midnight-grid"].includes(state.current.background || "warm-cream");
  return `:root {
  --accent: ${state.current.accent || "#ff7d5f"};
  --bg: ${currentBg.bg};
  --bg-image: ${currentBg.image};
  --bg-size: ${currentBg.size || "auto"};
  --ink: #ffffff;
  --dark: ${currentBg.dark};
  --muted: rgba(255, 255, 255, 0.82);
  --cream: #fffaf2;
  --line: rgba(23, 23, 23, 0.12);
  --card-bg: ${currentBg.card};
  --card-ink: ${usesDarkCards ? "#f8fafc" : "#0f1b2f"};
  --card-muted: ${usesDarkCards ? "#d8dee9" : "#58657a"};
  --soft-chip: ${usesDarkCards ? "rgba(255,255,255,0.1)" : "#f4f7fb"};
}

*,
*::before,
*::after { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background-color: var(--bg);
  background-image: var(--bg-image);
  background-size: var(--bg-size);
  color: var(--dark);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }

.aditya-site {
  --tile: clamp(40px, 3.25vw, 62px);
  --gap: calc(var(--tile) * 0.45);
  min-height: 100vh;
  width: min(100%, calc(var(--tile) * 28.75));
  margin: 0 auto;
  padding: calc(var(--tile) * 0.25);
}

.aditya-grid {
  display: grid;
  grid-template-columns: calc(var(--tile) * 11.3) calc(var(--tile) * 3.7) calc(var(--tile) * 4.6) calc(var(--tile) * 7.3);
  grid-template-rows: calc(var(--tile) * 8.7) calc(var(--tile) * 3.7);
  gap: var(--gap);
}

.aditya-hero {
  position: relative;
  overflow: hidden;
  grid-column: 1 / 3;
  grid-row: 1;
  height: calc(var(--tile) * 8.5);
  align-self: start;
  border-radius: calc(var(--tile) * 0.72);
  padding: calc(var(--tile) * 1.15) calc(var(--tile) * 1.45);
  background: linear-gradient(135deg, var(--accent) 0%, #ff956c 52%, #ffc39e 100%);
  color: var(--ink);
  display: grid;
  align-content: center;
  box-shadow: 0 22px 60px rgba(255, 125, 95, 0.22);
  cursor: pointer;
}

.aditya-meta {
  position: relative;
  z-index: 2;
  display: grid;
  gap: calc(var(--tile) * 0.14);
  margin-bottom: calc(var(--tile) * 0.85);
  font-size: calc(var(--tile) * 0.36);
}

.aditya-meta strong {
  font-weight: 800;
}

.aditya-hero h1 {
  position: relative;
  z-index: 2;
  margin: 0;
  max-width: calc(var(--tile) * 10.8);
  font-size: calc(var(--tile) * 1.45);
  line-height: 0.86;
  letter-spacing: -0.055em;
  font-weight: 900;
  white-space: nowrap;
}

.aditya-hero p {
  position: relative;
  z-index: 2;
  width: calc(var(--tile) * 9.1);
  margin: calc(var(--tile) * 0.52) 0 0;
  color: var(--muted);
  font-size: calc(var(--tile) * 0.46);
  line-height: 1.38;
  letter-spacing: -0.02em;
}

.hover-cue {
  position: absolute;
  left: var(--cue-x, 50%);
  top: var(--cue-y, 60%);
  z-index: 4;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 132px;
  min-height: 56px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  color: #56606f;
  font-size: 1.02rem;
  font-weight: 800;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, -50%) scale(0.92);
  transition: opacity 180ms ease, transform 180ms ease;
  box-shadow: 0 12px 28px rgba(34, 24, 18, 0.1);
}

.aditya-hero:hover .hover-cue {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}

.earth-wrap {
  position: absolute;
  right: calc(var(--tile) * -1.05);
  bottom: calc(var(--tile) * -1.2);
  width: calc(var(--tile) * 5.5);
  aspect-ratio: 1;
  border-radius: 50%;
  background: transparent;
  filter: drop-shadow(0 0 24px rgba(255,255,255,0.26));
  transform: rotate(-11deg);
}

.earth-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  opacity: 0.9;
}

.white-kicker {
  margin: 0 0 10px;
  color: #96a1b6;
  font-size: calc(var(--tile) * 0.22);
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.bento-card,
.portrait-card,
.connect-card {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.08);
  background: var(--card-bg);
  border-radius: 30px;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.055);
}

.bento-card {
  padding: calc(var(--tile) * 0.52);
}

.bento-card h2,
.projects-lite h2 {
  margin: 0;
  color: var(--card-ink);
  font-size: calc(var(--tile) * 0.42);
  line-height: 1.02;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.bento-card p {
  margin: 6px 0 0;
  color: var(--card-muted);
  font-size: calc(var(--tile) * 0.31);
  line-height: 1.45;
}

.experience-card {
  grid-column: 3;
  grid-row: 1 / 3;
  height: calc(var(--tile) * 13);
  display: flex;
  flex-direction: column;
}

.experience-card h2 {
  margin-bottom: 18px;
}

.experience-list {
  display: grid;
  gap: calc(var(--tile) * 0.22);
}

.experience-list section {
  padding: calc(var(--tile) * 0.34) 0 calc(var(--tile) * 0.36);
  border-top: 1px solid rgba(15, 23, 42, 0.1);
}

.experience-list span {
  display: block;
  margin-bottom: 8px;
  color: #96a1b6;
  font-size: calc(var(--tile) * 0.23);
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.experience-list h3 {
  margin: 0;
  color: var(--card-ink);
  font-size: calc(var(--tile) * 0.35);
  line-height: 1.1;
}

.experience-list p {
  margin-top: 6px;
  font-size: calc(var(--tile) * 0.29);
}

.paper-art,
.orbit-art {
  position: absolute;
  pointer-events: none;
}

.portrait-card {
  grid-column: 4;
  grid-row: 1;
  width: calc(var(--tile) * 7.3);
  height: calc(var(--tile) * 8.7);
  border-radius: calc(var(--tile) * 0.72);
}

.portrait-card .image-slot {
  width: 100%;
  height: 100%;
  min-height: inherit;
  border: 0;
  border-radius: 0;
  background: linear-gradient(145deg, #dfe5e9, #b9c4c9);
  color: #506070;
}

.portrait-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.projects-lite {
  grid-column: 1;
  grid-row: 2;
  width: calc(var(--tile) * 11.3);
  height: calc(var(--tile) * 3.7);
  display: grid;
  align-content: center;
  cursor: pointer;
}

.projects-lite h2 {
  font-size: calc(var(--tile) * 0.78);
  text-transform: uppercase;
}

.projects-lite a {
  width: fit-content;
  margin-top: calc(var(--tile) * 0.2);
  padding: calc(var(--tile) * 0.16) calc(var(--tile) * 0.45);
  border-radius: 999px;
  background: var(--soft-chip);
  color: var(--card-muted);
  font-weight: 900;
  letter-spacing: 0.12em;
  font-size: calc(var(--tile) * 0.26);
  text-transform: uppercase;
}

.orbit-art {
  right: 0;
  bottom: 0;
  top: auto;
  width: min(315px, 58%);
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(circle at calc(100% + 36px) calc(100% + 34px), transparent 0 126px, rgba(250, 253, 255, 0.9) 127px 128px, transparent 129px 198px, rgba(250, 253, 255, 0.82) 199px 200px, transparent 201px 270px, rgba(250, 253, 255, 0.74) 271px 272px, transparent 273px);
}

.orbit-art::before,
.orbit-art::after {
  display: none;
}

.orbit-art::before {
  right: -120px;
  bottom: -190px;
  top: auto;
  width: 430px;
  height: 430px;
  border: 1px solid rgba(210, 225, 243, 0.7);
  box-shadow:
    0 0 0 72px transparent,
    0 0 0 73px rgba(210, 225, 243, 0.5),
    0 0 0 144px transparent,
    0 0 0 145px rgba(210, 225, 243, 0.38);
}

.orbit-art::after {
  display: none;
}

.orbit-icon {
  position: absolute;
  z-index: 1;
  width: calc(var(--radius) * 2);
  height: calc(var(--radius) * 2);
  right: calc(-36px - var(--radius));
  bottom: calc(-34px - var(--radius));
  border-radius: 50%;
  background: transparent;
  box-shadow: none;
  transform: rotate(var(--angle));
  transform-origin: center;
  animation: white-orbit 15s linear infinite;
  animation-delay: var(--delay, 0s);
  opacity: 1;
  will-change: transform;
}

.orbit-icon img {
  position: absolute;
  left: 50%;
  top: 0;
  width: 25px;
  height: 25px;
  padding: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  filter: drop-shadow(0 10px 16px rgba(49, 75, 109, 0.16));
  object-fit: contain;
  transform: translate(-50%, -50%);
}

.orbit-inner {
  --radius: 128px;
  animation-duration: 24s;
}

.orbit-middle {
  --radius: 200px;
  animation-duration: 28s;
  animation-direction: reverse;
}

.orbit-outer {
  --radius: 272px;
  animation-duration: 32s;
}

@keyframes white-orbit {
  from { transform: rotate(var(--angle)); }
  to { transform: rotate(calc(var(--angle) + 360deg)); }
}

.resume-lite {
  grid-column: 2;
  grid-row: 2;
  width: calc(var(--tile) * 3.7);
  height: calc(var(--tile) * 3.7);
  cursor: pointer;
  overflow: hidden;
  padding: calc(var(--tile) * 0.48);
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.resume-lite:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.075);
}

.resume-download {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: block;
  margin: 0;
  opacity: 0;
  color: transparent;
  font-size: 0;
}

.live-editing .resume-download {
  pointer-events: none;
}

.resume-lite h2,
.resume-lite .white-kicker {
  position: relative;
  z-index: 2;
}

.resume-lite h2 {
  font-size: calc(var(--tile) * 0.43);
  transition: transform 180ms ease;
}

.resume-lite:hover h2 {
  transform: translateY(0.1cm);
}

.paper-art {
  left: 50%;
  bottom: -58px;
  width: 72px;
  height: 88px;
  border: 1px solid #dbe4ef;
  background: #fff;
  box-shadow:
    -0.18cm 0.16cm 0 rgba(232, 238, 246, 0.8),
    0.18cm 0.1cm 0 rgba(232, 238, 246, 0.95);
  transform: translateX(-50%) rotate(0deg);
  transition: bottom 180ms ease, transform 180ms ease, width 180ms ease, height 180ms ease;
}

.resume-lite:hover .paper-art {
  bottom: -22px;
  width: 86px;
  height: 104px;
  transform: translateX(-50%) rotate(-1deg);
}

.paper-art::before,
.paper-art::after {
  content: "";
  position: absolute;
  left: 18px;
  height: 3px;
  border-radius: 999px;
  background: #dce5ef;
}

.paper-art::before {
  top: 24px;
  width: 42px;
  background: #14223a;
}

.paper-art::after {
  top: 44px;
  width: 54px;
  box-shadow: 0 12px 0 #e5ecf4, 0 24px 0 #edf2f7;
}

.connect-card {
  grid-column: 4;
  grid-row: 2;
  width: calc(var(--tile) * 7.3);
  height: calc(var(--tile) * 3.7);
  align-self: end;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 22px;
  padding: 22px 30px;
  border: 0;
  border-radius: 48px;
  background: linear-gradient(135deg, #d98883, #c96f73);
  color: #fff;
}

.connect-card svg {
  width: 26px;
  height: 26px;
  fill: currentColor;
}

.connect-card a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 180ms ease, opacity 180ms ease;
}

.connect-card a:hover {
  transform: translateY(-4px) rotate(-4deg);
}

.connect-label {
  margin-left: 8px;
  font-size: 0.86rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.connect-arrow {
  width: 58px;
  height: 58px;
  border: 1px solid rgba(255,255,255,0.28);
  border-radius: 50%;
  font-size: 1.35rem;
  font-weight: 900;
}

.white-long {
  margin-top: 22px;
  padding: clamp(24px, 3.4vw, 44px);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 36px;
  background: var(--card-bg);
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.055);
}

.white-long h2 {
  max-width: 760px;
  margin: 0;
  color: var(--card-ink);
  font-size: clamp(1.7rem, 3.25vw, 3.4rem);
  line-height: 1;
  letter-spacing: -0.045em;
}

.white-about > p:not(.white-kicker) {
  max-width: 760px;
  color: var(--card-muted);
  font-size: clamp(0.98rem, 1.2vw, 1.12rem);
  line-height: 1.6;
}

.white-project-list {
  display: grid;
  gap: 24px;
  margin-top: 28px;
}

.white-project-list article {
  position: relative;
  display: grid;
  grid-template-columns: minmax(240px, 0.9fr) minmax(0, 1.1fr);
  gap: 28px;
  align-items: stretch;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 24px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.5);
}

.white-project-list article:nth-child(even) {
  grid-template-columns: minmax(0, 1.1fr) minmax(240px, 0.9fr);
}

.white-project-list .image-slot {
  min-height: 280px;
  border-radius: 22px;
}

.white-project-list h3 {
  margin: 0 0 12px;
  color: var(--card-ink);
  font-size: clamp(1.35rem, 2.2vw, 2.25rem);
  line-height: 1;
}

.white-project-list p {
  color: var(--card-muted);
  font-size: 0.98rem;
  line-height: 1.58;
}

.white-project-list a {
  display: inline-flex;
  margin: 14px 10px 0 0;
  padding: 10px 14px;
  border-radius: 999px;
  background: var(--soft-chip);
  color: var(--card-muted);
  font-weight: 900;
}

.project-add {
  display: none;
  width: fit-content;
  margin-top: 22px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 999px;
  background: var(--soft-chip);
  color: var(--card-ink);
  padding: 10px 16px;
  font: inherit;
  font-weight: 900;
}

.live-editing .project-add {
  display: inline-flex;
}

.edit-remove,
.section-remove {
  display: none;
}

.live-editing .edit-remove,
.live-editing .section-remove {
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--accent);
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
  font-weight: 900;
}

.live-editing .edit-remove {
  position: absolute;
  z-index: 6;
  top: 10px;
  right: 10px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
}

.live-editing .section-remove {
  margin-bottom: 16px;
  border-radius: 999px;
  padding: 8px 12px;
}

.white-skill-grid,
.white-achievement-grid,
.white-extra-grid,
.white-contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-top: 28px;
}

.white-skill-grid span,
.white-achievement-grid article,
.white-extra-grid article,
.white-contact-grid article {
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 22px;
  background: rgba(255,255,255,0.5);
  padding: 22px;
}

.white-skill-grid span {
  position: relative;
  display: grid;
  min-height: 92px;
  place-items: center;
  gap: 10px;
  color: var(--card-ink);
  font-weight: 900;
}

.white-skill-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 26px 0 18px;
}

.white-skill-tabs button,
.white-skill-adder input,
.white-skill-adder button {
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 999px;
  background: var(--soft-chip);
  color: var(--card-ink);
  padding: 12px 18px;
  font: inherit;
  font-weight: 900;
}

.white-skill-tabs button.active,
.white-skill-adder button {
  background: var(--accent);
  color: #fff;
}

.white-skill-adder {
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto;
  gap: 10px;
  max-width: 620px;
  margin: 0 0 22px;
}

.white-skill-adder[hidden],
.white-skill-grid[hidden] {
  display: none !important;
}

.white-skill-grid i {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--soft-chip);
  color: var(--accent);
  font-style: normal;
}

.white-skill-grid img {
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.white-skill-grid .edit-remove {
  position: absolute;
  top: 10px;
  right: 10px;
}

.white-achievement-grid {
  grid-template-columns: repeat(3, 1fr);
}

.white-achievement-grid strong,
.white-extra-grid strong {
  color: var(--accent);
  font-size: clamp(1.45rem, 2.7vw, 2.4rem);
}

.white-achievement-grid p,
.white-extra-grid p,
.white-contact-grid p {
  color: var(--card-muted);
  line-height: 1.6;
}

.white-lens {
  overflow: hidden;
}

.white-lens .lens-track {
  display: flex;
  gap: 18px;
  margin-top: 28px;
  width: max-content;
  animation: lens-scroll 28s linear infinite;
}

.white-lens:hover .lens-track {
  animation-play-state: paused;
}

.white-lens .image-slot {
  flex: 0 0 320px;
  width: 320px;
  height: 210px;
  min-height: 210px;
  max-height: 210px;
  padding: 0;
  border: 0;
  border-radius: 28px;
  overflow: hidden;
}

.white-lens .image-slot img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  border-radius: inherit;
  transform: scale(1.06);
}

.white-lens .lens-add {
  display: none;
  margin-top: 18px;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 999px;
  background: var(--soft-chip);
  color: var(--card-ink);
  padding: 10px 16px;
  font-weight: 900;
}

.live-editing .white-lens .lens-add {
  display: inline-flex;
}

@keyframes lens-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.white-extra-grid {
  grid-template-columns: repeat(2, 1fr);
}

.white-extra blockquote {
  margin: 26px 0 0;
  border-left: 4px solid var(--accent);
  padding-left: 18px;
  color: var(--card-ink);
  font-size: 1.05rem;
  line-height: 1.5;
}

.white-contact-grid {
  grid-template-columns: 1fr 1fr;
}

.white-contact-grid h3 {
  margin: 0;
  color: var(--card-ink);
}

.white-contact-grid a,
.white-contact-grid strong {
  display: inline-flex;
  margin: 0 0 16px;
  color: var(--card-ink);
  font-weight: 900;
}

.live-editing [contenteditable="true"]:hover,
.live-editing [contenteditable="true"]:focus {
  outline: 1px dashed rgba(15, 23, 42, 0.32);
  outline-offset: 6px;
}

.live-editing .aditya-hero [contenteditable="true"]:hover,
.live-editing .aditya-hero [contenteditable="true"]:focus {
  outline-color: rgba(255,255,255,0.8);
}

.live-editing .aditya-site {
  --tile: clamp(40px, 3.25vw, 62px);
  width: min(100%, calc(var(--tile) * 28.75));
  min-width: 0;
  margin: 0;
  padding: calc(var(--tile) * 0.25);
}

.live-editing .aditya-grid {
  grid-template-columns: calc(var(--tile) * 11.3) calc(var(--tile) * 3.7) calc(var(--tile) * 4.6) calc(var(--tile) * 7.3);
  grid-template-rows: calc(var(--tile) * 8.7) calc(var(--tile) * 3.7);
  gap: var(--gap);
}

.live-editing .aditya-hero {
  height: calc(var(--tile) * 8.5);
  min-height: 0;
  border-radius: calc(var(--tile) * 0.72);
  padding: calc(var(--tile) * 1.15) calc(var(--tile) * 1.45);
}

.live-editing .aditya-meta {
  gap: calc(var(--tile) * 0.14);
  margin-bottom: calc(var(--tile) * 0.85);
  font-size: calc(var(--tile) * 0.36);
}

.live-editing .aditya-hero h1 {
  max-width: calc(var(--tile) * 10.8);
  font-size: calc(var(--tile) * 1.45);
  letter-spacing: -0.055em;
}

.live-editing .aditya-hero p {
  width: calc(var(--tile) * 9.1);
  margin-top: calc(var(--tile) * 0.52);
  font-size: calc(var(--tile) * 0.46);
}

.live-editing .earth-wrap {
  right: calc(var(--tile) * -1.05);
  bottom: calc(var(--tile) * -1.2);
  width: calc(var(--tile) * 5.5);
}

.live-editing .bento-card {
  padding: calc(var(--tile) * 0.52);
}

.live-editing .bento-card h2,
.live-editing .projects-lite h2 {
  font-size: calc(var(--tile) * 0.42);
}

.live-editing .bento-card p {
  font-size: calc(var(--tile) * 0.31);
}

.live-editing .experience-card {
  height: calc(var(--tile) * 13);
}

.live-editing .experience-list {
  gap: calc(var(--tile) * 0.22);
}

.live-editing .experience-list section {
  padding: calc(var(--tile) * 0.34) 0 calc(var(--tile) * 0.36);
}

.live-editing .experience-list span {
  font-size: calc(var(--tile) * 0.23);
}

.live-editing .experience-list h3 {
  font-size: calc(var(--tile) * 0.35);
}

.live-editing .experience-list p {
  font-size: calc(var(--tile) * 0.29);
}

.live-editing .portrait-card {
  width: calc(var(--tile) * 7.3);
  height: calc(var(--tile) * 8.7);
  min-height: 0;
  border-radius: calc(var(--tile) * 0.72);
}

.live-editing .projects-lite,
.live-editing .resume-lite {
  min-height: 0;
}

.live-editing .projects-lite h2 {
  font-size: calc(var(--tile) * 0.78);
}

.live-editing .projects-lite a {
  margin-top: calc(var(--tile) * 0.2);
  padding: calc(var(--tile) * 0.16) calc(var(--tile) * 0.45);
  font-size: calc(var(--tile) * 0.26);
}

.live-editing .resume-lite {
  width: calc(var(--tile) * 3.7);
  height: calc(var(--tile) * 3.7);
  padding: calc(var(--tile) * 0.48);
}

.live-editing .resume-lite h2 {
  font-size: calc(var(--tile) * 0.43);
}

.live-editing .connect-card {
  width: calc(var(--tile) * 7.3);
  height: calc(var(--tile) * 3.7);
}

@media (max-width: 850px) {
  .aditya-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
  }

  .aditya-hero,
  .portrait-card,
  .projects-lite,
  .resume-lite,
  .connect-card,
  .experience-card {
    grid-column: auto;
    grid-row: auto;
    align-self: stretch;
  }

  .aditya-hero,
  .portrait-card {
    grid-column: 1 / -1;
  }
}

@media (max-width: 760px) {
  .aditya-site { padding: 16px; }
  .aditya-grid { grid-template-columns: 1fr; gap: 18px; }
  .aditya-hero { min-height: 560px; border-radius: 36px; padding: 38px 30px; }
  .aditya-hero h1 { white-space: normal; font-size: clamp(4rem, 20vw, 6rem); }
  .aditya-hero p { width: 100%; }
  .earth-wrap { right: -155px; bottom: -100px; width: 360px; }
  .bento-card,
  .portrait-card,
  .connect-card { border-radius: 30px; }
  .portrait-card { min-height: 480px; }
  .connect-card { min-height: 96px; gap: 14px; padding: 18px; }
  .connect-card svg { width: 22px; height: 22px; }
  .connect-arrow { width: 48px; height: 48px; }
  .white-project-list article,
  .white-project-list article:nth-child(even),
  .white-skill-grid,
  .white-achievement-grid,
  .white-extra-grid,
  .white-contact-grid { grid-template-columns: 1fr; }
}
`;
}

function buildBlankCss() {
  return `:root {
  --blank-bg: #f4efe6;
  --blank-panel: #fffdf8;
  --blank-canvas-bg: #ffffff;
  --blank-ink: #151515;
  --blank-muted: #6d665c;
  --blank-line: #d9c9b6;
  --blank-accent: ${state.current.accent || "#167982"};
  --blank-dark: #1f2429;
}

*, *::before, *::after { box-sizing: border-box; }

body.blank {
  margin: 0;
  min-height: 100vh;
  overflow: hidden;
  background: var(--blank-bg);
  color: var(--blank-ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.blank-builder {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr) 292px;
  grid-template-rows: 58px minmax(0, 1fr);
  grid-template-areas:
    "toolbar toolbar toolbar"
    "elements workspace props";
  height: 100vh;
  background: var(--blank-bg);
}

.blank-toolbar {
  grid-area: toolbar;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--blank-line);
  background: rgba(255, 253, 247, 0.92);
}

.blank-toolbar strong,
.blank-panel-label {
  display: block;
  color: var(--blank-accent);
  font-size: 0.72rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.blank-toolbar span {
  color: var(--blank-muted);
  font-size: 0.82rem;
}

.blank-toolbar-group {
  display: flex;
  align-items: center;
  gap: 7px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.blank-builder button {
  border: 1px solid var(--blank-line);
  border-radius: 999px;
  background: #fffdf8;
  color: var(--blank-ink);
  padding: 8px 12px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform 160ms ease, border-color 160ms ease, background 160ms ease;
}

.blank-builder button:hover {
  border-color: var(--blank-accent);
  transform: translateY(-1px) rotate(-1deg);
}

.blank-elements,
.blank-properties {
  min-height: 0;
  overflow: auto;
  padding: 14px;
  background: rgba(255, 253, 247, 0.8);
}

.blank-elements {
  grid-area: elements;
  border-right: 1px solid var(--blank-line);
}

.blank-properties {
  grid-area: props;
  border-left: 1px solid var(--blank-line);
}

.blank-elements button {
  width: 100%;
  margin-top: 9px;
  border-radius: 14px;
  text-align: left;
}

.blank-panel-spacer {
  margin-top: 18px;
}

.blank-theme-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 10px;
}

.blank-theme-grid label {
  display: grid;
  gap: 4px;
  color: var(--blank-muted);
  font-size: 0.72rem;
}

.blank-theme-grid input[type="color"] {
  width: 100%;
  height: 36px;
  padding: 3px;
  border: 1px solid var(--blank-line);
  border-radius: 9px;
  background: #fff;
}

.blank-preset-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin-top: 10px;
}

.blank-preset-row button {
  padding: 7px;
  font-size: 0.72rem;
  text-align: center;
}

.blank-upload-button {
  width: 100%;
  margin: 8px 0 6px;
  justify-content: center;
  text-align: center !important;
}

.blank-media-status {
  min-height: 22px;
  margin-bottom: 10px;
  color: var(--blank-muted);
  font-size: 0.74rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.blank-workspace {
  grid-area: workspace;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 12%, rgba(22, 121, 130, 0.08), transparent 28%),
    #ece5da;
}

.blank-canvas-scroller {
  width: 100%;
  height: 100%;
  overflow: auto;
  padding: 34px;
}

.builder-canvas {
  position: relative;
  width: 1600px;
  min-height: 2200px;
  transform: scale(var(--builder-zoom, 1));
  transform-origin: top left;
  border: 1px solid rgba(24, 24, 24, 0.1);
  border-radius: 4px;
  background: var(--blank-canvas-bg);
  box-shadow: 0 24px 70px rgba(39, 34, 28, 0.16);
}

.builder-canvas > video[data-page-video] {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  z-index: 0;
}

.builder-canvas.grid-on {
  background:
    linear-gradient(rgba(22, 121, 130, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(22, 121, 130, 0.08) 1px, transparent 1px),
    var(--blank-canvas-bg);
  background-size: 24px 24px;
}

.blank-empty-state {
  position: absolute;
  inset: 42px auto auto 42px;
  display: grid;
  gap: 6px;
  color: var(--blank-muted);
}

.blank-empty-state strong {
  color: var(--blank-ink);
  font-size: 1.6rem;
}

.builder-node {
  position: absolute;
  display: grid;
  place-items: center;
  min-width: 32px;
  min-height: 28px;
  outline: 1px solid transparent;
  transform-origin: center;
}

.builder-node-surface {
  transition: box-shadow 180ms ease, filter 180ms ease;
}

.builder-node.is-hidden {
  opacity: 0.28;
}

.builder-node.is-selected {
  outline: 2px solid var(--blank-accent);
  outline-offset: 4px;
}

.builder-node.is-locked {
  cursor: not-allowed;
}

.builder-node-text {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  white-space: pre-wrap;
}

.builder-node-image,
.builder-node-link,
.builder-node-section,
.builder-node-button,
.builder-node-nav {
  width: 100%;
  height: 100%;
}

.builder-node-image {
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #f0eee9;
  color: var(--blank-muted);
}

.builder-node-image img {
  width: 100%;
  height: 100%;
}

.builder-node-image video {
  display: block;
}

.builder-node-button {
  display: grid;
  place-items: center;
  color: #fff;
  font-weight: 800;
}

.builder-node-link {
  border: 1px dashed var(--blank-accent);
  background: rgba(22, 121, 130, 0.1);
  color: var(--blank-accent);
  font-size: 0.8rem;
}

.builder-node-section {
  display: grid;
  align-content: center;
  border-top: 1px solid rgba(0, 0, 0, 0.16);
  color: var(--blank-muted);
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-size: 0.72rem;
}

.builder-node-shape {
  width: 100%;
  height: 100%;
}

.builder-gallery {
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.builder-gallery-track {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: max-content;
  animation: builder-gallery-scroll 16s linear infinite;
}

.builder-gallery-card {
  width: 180px !important;
  height: 180px;
  margin: 0 !important;
  display: grid;
  place-items: center;
  border-radius: 22px !important;
  border: 1px dashed var(--blank-line) !important;
  background: rgba(255,255,255,0.76) !important;
  color: var(--blank-muted) !important;
  text-align: center !important;
  overflow: hidden;
}

.builder-gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.builder-gallery-archive .builder-gallery-track {
  justify-content: center;
  width: 100%;
  animation: builder-gallery-fan 5s ease-in-out infinite alternate;
}

.builder-gallery-archive .builder-gallery-card:nth-child(1) { rotate: -12deg; translate: 72px 18px; }
.builder-gallery-archive .builder-gallery-card:nth-child(2) { rotate: -6deg; translate: 34px 4px; }
.builder-gallery-archive .builder-gallery-card:nth-child(3) { z-index: 2; }
.builder-gallery-archive .builder-gallery-card:nth-child(4) { rotate: 6deg; translate: -34px 4px; }
.builder-gallery-archive .builder-gallery-card:nth-child(5) { rotate: 12deg; translate: -72px 18px; }

.builder-gallery-ticker .builder-gallery-card {
  width: 250px !important;
  height: 130px;
}

.builder-node-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 0 18px;
  backdrop-filter: blur(14px);
}

.builder-node-nav span {
  font-weight: 900;
}

.builder-node-nav a {
  color: inherit;
  text-decoration: none;
  margin-left: 14px;
}

.builder-node-nav a:hover {
  color: var(--node-hover);
  text-decoration: underline;
}

.resize-handle {
  position: absolute;
  right: -8px;
  bottom: -8px;
  width: 15px;
  height: 15px;
  border: 2px solid #fff;
  border-radius: 50%;
  background: var(--blank-accent);
  cursor: nwse-resize;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.blank-selected {
  margin: 8px 0 12px;
  padding: 10px;
  border-radius: 12px;
  background: rgba(22, 121, 130, 0.08);
  color: var(--blank-muted);
}

.blank-props-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.blank-wide-prop,
.blank-props-grid label {
  display: grid;
  gap: 5px;
  margin-bottom: 9px;
  color: var(--blank-muted);
  font-size: 0.8rem;
}

.blank-properties input,
.blank-properties textarea,
.blank-properties select,
.blank-elements input,
.blank-elements textarea,
.blank-elements select {
  width: 100%;
  border: 1px solid var(--blank-line);
  border-radius: 10px;
  background: #fff;
  color: var(--blank-ink);
  padding: 8px;
  font: inherit;
}

.blank-property-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 12px 0 18px;
}

.blank-style-preset-select {
  width: 100%;
  margin: -8px 0 18px;
  border: 1px solid var(--blank-line);
  border-radius: 10px;
  background: #fff;
  color: var(--blank-ink);
  padding: 9px;
  font: inherit;
}

.blank-layer-list {
  display: grid;
  gap: 7px;
}

.blank-layer-item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 6px;
  align-items: center;
  padding: 8px;
  border: 1px solid var(--blank-line);
  border-radius: 10px;
  background: #fff;
}

.blank-layer-item.is-active {
  border-color: var(--blank-accent);
}

.blank-layer-item button {
  padding: 5px 7px;
}

.anim-fade-up {
  animation: builder-fade-up 700ms ease both;
}

.anim-pop {
  animation: builder-pop 520ms ease both;
}

.anim-float {
  animation: builder-float 2.4s ease-in-out infinite;
}

.anim-spin {
  animation: builder-spin 5s linear infinite;
}

@keyframes builder-fade-up {
  from { opacity: 0; translate: 0 20px; }
  to { opacity: 1; translate: 0 0; }
}

@keyframes builder-pop {
  from { scale: 0.86; opacity: 0; }
  to { scale: 1; opacity: 1; }
}

@keyframes builder-float {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -12px; }
}

@keyframes builder-spin {
  to { rotate: 360deg; }
}

@keyframes builder-gallery-scroll {
  to { transform: translateX(-50%); }
}

@keyframes builder-gallery-fan {
  from { transform: translateX(-12px); }
  to { transform: translateX(12px); }
}

body.blank.dark-builder {
  --blank-bg: #111316;
  --blank-panel: #1d2127;
  --blank-canvas-bg: #191d23;
  --blank-ink: #f7f4ee;
  --blank-muted: #b9b3aa;
  --blank-line: #383d46;
}

body.blank.dark-builder .blank-toolbar,
body.blank.dark-builder .blank-elements,
body.blank.dark-builder .blank-properties {
  background: rgba(29, 33, 39, 0.94);
}

body.blank.dark-builder .blank-builder button,
body.blank.dark-builder .blank-properties input,
body.blank.dark-builder .blank-properties textarea,
body.blank.dark-builder .blank-properties select,
body.blank.dark-builder .blank-layer-item {
  background: #252a31;
  color: var(--blank-ink);
}

body.blank.builder-preview .blank-toolbar,
body.blank.builder-preview .blank-elements,
body.blank.builder-preview .blank-properties {
  display: none;
}

body.blank.builder-preview .blank-builder {
  display: block;
}

body.blank.builder-preview .blank-workspace,
body.blank.builder-preview .blank-canvas-scroller {
  height: 100vh;
  padding: 0;
  overflow: auto;
  background: var(--blank-canvas-bg);
}

body.blank.builder-preview .builder-canvas {
  transform: none !important;
  width: 100%;
  min-height: 100vh;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

body.blank.builder-preview .builder-node {
  outline: 0;
}

body.blank.builder-preview .resize-handle,
body.blank.builder-preview .blank-empty-state {
  display: none;
}

@media (max-width: 980px) {
  .blank-builder {
    grid-template-columns: 180px minmax(0, 1fr);
    grid-template-areas:
      "toolbar toolbar"
      "elements workspace";
  }

  .blank-properties {
    display: none;
  }
}
`;
}

function buildPortfolioCss() {
  if (state.current.theme === "blank") {
    return buildBlankCss();
  }
  if (state.current.theme === "ayush") {
    return buildAyushCss();
  }
  if (state.current.theme === "white") {
    return buildWhiteCss();
  }
  if (state.current.theme === "red") {
    return buildRedCss();
  }

  const genericBackgrounds = {
    "warm-cream": { bg: "#f7f2e8", image: "linear-gradient(180deg, #fbf8f0, #f1ebdf)", ink: "#171717", muted: "#69645c", card: "#fffdfa", line: "#ded1bd" },
    "linen-card": { bg: "#fffaf0", image: "linear-gradient(rgba(201, 174, 142, 0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(201, 174, 142, 0.13) 1px, transparent 1px)", size: "28px 28px, 28px 28px", ink: "#1d1a16", muted: "#6f665a", card: "rgba(255, 253, 247, 0.82)", line: "#decbb4" },
    "midnight-grid": { bg: "#030303", image: "linear-gradient(rgba(255, 48, 69, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 48, 69, 0.06) 1px, transparent 1px)", size: "26px 26px, 26px 26px", ink: "#f8fafc", muted: "#c4c8d2", card: "rgba(12, 12, 12, 0.84)", line: "rgba(255, 48, 69, 0.26)" },
    "solid-black": { bg: "#030303", image: "none", ink: "#f8fafc", muted: "#c4c8d2", card: "#0d0d0d", line: "#3a3a3a" },
    "arctic-blue": { bg: "#103866", image: "radial-gradient(circle at 42% 10%, rgba(212, 255, 255, 0.92), transparent 30%), linear-gradient(180deg, #9fd8e8 0%, #4f8fc1 46%, #184d82 78%, #0b3265 100%)", ink: "#102033", muted: "#31445d", card: "rgba(255, 255, 255, 0.52)", line: "rgba(16, 54, 92, 0.26)" },
    "peach-sparkle": { bg: "#f7a184", image: "radial-gradient(circle at 18% 8%, rgba(255,255,255,0.9) 0 2px, transparent 3px), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.85) 0 2px, transparent 3px), linear-gradient(150deg, #ffd18b 0%, #f7a0a8 48%, #f8cf82 72%, #fb807d 100%)", ink: "#251713", muted: "#68443e", card: "rgba(255, 255, 255, 0.5)", line: "rgba(126, 72, 58, 0.24)" },
    "mint-depth": { bg: "#06383d", image: "linear-gradient(180deg, #d8f4dd 0%, #8bd0ab 36%, #1d6960 70%, #06383d 100%)", ink: "#10251f", muted: "#31524b", card: "rgba(255, 255, 255, 0.52)", line: "rgba(8, 70, 62, 0.28)" },
    "rose-dusk": { bg: "#22091d", image: "linear-gradient(180deg, #f7d8d0 0%, #ff7070 34%, #b6325c 62%, #22091d 100%)", ink: "#261018", muted: "#603344", card: "rgba(255, 255, 255, 0.5)", line: "rgba(100, 28, 54, 0.28)" },
    "cosmic-night": { bg: "#071333", image: "radial-gradient(circle at 12% 70%, rgba(155, 124, 210, 0.58), transparent 32%), radial-gradient(circle at 84% 10%, rgba(30, 144, 178, 0.42), transparent 30%), #071333", ink: "#f8fafc", muted: "#c7d2fe", card: "rgba(9, 18, 45, 0.78)", line: "rgba(177, 195, 255, 0.22)" },
    "red-abyss": { bg: "#050000", image: "radial-gradient(circle at 50% 34%, rgba(230, 0, 0, 0.95), rgba(94, 4, 4, 0.98) 54%, #050000 100%)", ink: "#fff7f7", muted: "#ffd1d1", card: "rgba(10, 0, 0, 0.74)", line: "rgba(255, 100, 100, 0.26)" }
  };
  const currentBg = genericBackgrounds[state.current.background || "warm-cream"] || genericBackgrounds["warm-cream"];

  return `:root {
  --accent: ${state.current.accent};
  --bg: ${currentBg.bg};
  --bg-image: ${currentBg.image};
  --bg-size: ${currentBg.size || "auto"};
  --ink: ${currentBg.ink};
  --muted: ${currentBg.muted};
  --card: ${currentBg.card};
  --line: ${currentBg.line};
}


*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  background-color: var(--bg);
  background-image: var(--bg-image);
  background-size: var(--bg-size);
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

a { color: inherit; }

main {
  min-height: 100vh;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px clamp(16px, 4vw, 50px);
}

nav a,
.button {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 11px 16px;
  text-decoration: none;
}

.hero {
  display: grid;
  grid-template-columns: minmax(190px, 0.36fr) minmax(0, 1fr);
  gap: clamp(18px, 3.5vw, 42px);
  align-items: center;
  padding: 30px clamp(16px, 4vw, 50px) 44px;
}

.profile,
.cards article,
.contact {
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--card);
}

.profile {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 14px;
  padding: 18px;
}

.avatar {
  aspect-ratio: 1;
  border-radius: 18px;
  background: linear-gradient(135deg, var(--accent), transparent 78%), var(--line);
  overflow: hidden;
}

.avatar .image-slot {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 18px;
}

.eyebrow {
  margin: 0;
  color: var(--accent);
  font-family: monospace;
  font-size: 0.78rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 900px;
  margin: 14px 0 18px;
  font-size: clamp(2.4rem, 6vw, 5.2rem);
  line-height: 0.96;
  letter-spacing: -0.05em;
}

.hero-copy > p:not(.eyebrow),
.split p,
.quote-card p,
.resume-strip p,
.cards p,
.contact p {
  max-width: 660px;
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.7;
}

.button {
  display: inline-flex;
  margin-top: 16px;
  background: var(--accent);
  color: #fffaf0;
  border-color: transparent;
  font-weight: 800;
}

.section,
.contact {
  margin: 0 clamp(16px, 4vw, 50px) 44px;
}

.section {
  padding-top: 20px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 18px;
}

.split {
  display: grid;
  grid-template-columns: minmax(180px, 0.7fr) 1fr;
  gap: 24px;
  align-items: start;
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--card);
  padding: 22px;
  margin-top: 18px;
}

.split h2,
.quote-card h2 {
  margin: 0;
  font-size: clamp(1.6rem, 3vw, 3rem);
  line-height: 1.02;
}

.stats,
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 18px;
}

.stats article,
.quote-card,
.resume-strip {
  border: 1px solid var(--line);
  border-radius: 24px;
  background: var(--card);
  padding: 20px;
}

.stats strong {
  display: block;
  color: var(--accent);
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1;
}

.stats span {
  color: var(--muted);
}

.gallery .image-slot {
  min-height: 220px;
  border-radius: 24px;
}

.resume-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 18px;
}

.resume-upload-inline {
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  padding: 11px 16px;
  font: inherit;
}

.cards article,
.contact {
  padding: 18px;
}

.image-slot {
  display: grid;
  place-items: center;
  border: 1px dashed var(--line);
  background: linear-gradient(135deg, rgba(20, 111, 120, 0.18), rgba(255, 255, 255, 0.32));
  color: var(--muted);
  font: inherit;
  text-align: center;
  overflow: hidden;
}

.image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact h2 {
  margin: 12px 0;
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1;
  letter-spacing: -0.04em;
}

@media (max-width: 760px) {
  .hero,
  .cards,
  .split,
  .stats,
  .gallery {
    grid-template-columns: 1fr;
  }

  .profile {
    position: static;
  }
}
`;
}

function imageSlot(slot, label) {
  const value = state.current.images?.[slot];
  if (value) {
    return `<button class="image-slot has-image" type="button" data-upload-slot="${slot}" aria-label="Replace ${escapeHtml(label)}"><img src="${value}" alt="${escapeHtml(label)}"></button>`;
  }

  return `<button class="image-slot" type="button" data-upload-slot="${slot}" aria-label="Upload ${escapeHtml(label)}"><span>Click to add ${escapeHtml(label)}</span></button>`;
}

function idolIcon(name) {
  const icons = {
    home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.4 12 4l9 7.4-1.5 1.8-1.1-.9V20h-5v-5h-2.8v5h-5v-7.7l-1.1.9L3 11.4Z"/></svg>`,
    about: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>`,
    gallery: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h3l1.2-2h5.6L16 6h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm7 3.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"/></svg>`,
    projects: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5V3h6v2h4a2 2 0 0 1 2 2v4H3V7a2 2 0 0 1 2-2h4Zm12 8v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4h7v2h4v-2h7Z"/></svg>`,
    achievements: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-4 4.9V16h3v3H8v-3h3v-3.1A5 5 0 0 1 7 8V4Zm-2 1h2v3H5V5Zm12 0h2v3h-2V5Z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 3.8v11.8a3 3 0 1 1-2-2.8V8.1l-7 1.4v7.2a3 3 0 1 1-2-2.8V7.4l11-3.6Z"/></svg>`,
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7V5Z"/></svg>`,
    next: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 6 8 6-8 6V6Zm9 0 8 6-8 6V6Z"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20 6-8 6 8 6V6ZM11 6l-8 6 8 6V6Z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z"/></svg>`
  };
  return icons[name] || "";
}

function normalizeRedEditedBody(body) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = body;
  const section = wrapper.querySelector(".idol-project-section");
  const list = section?.querySelector(".idol-project-list");
  if (list) {
    list.querySelectorAll(".idol-project-card").forEach((card) => {
      if (!card.querySelector(":scope > .edit-remove")) {
        card.insertAdjacentHTML("afterbegin", '<button class="edit-remove" type="button" aria-label="Remove project">x</button>');
      }
    });
    if (section && !section.querySelector(".idol-project-add")) {
      section.insertAdjacentHTML("beforeend", '<button class="project-add idol-project-add" type="button" data-add-project>Add project block</button>');
    }
  }
  return wrapper.innerHTML;
}

function buildRedBody() {
  if (state.current.editedBody) return normalizeRedEditedBody(cleanMojibake(state.current.editedBody));

  return `<main class="idol-site">
    <section class="idol-bento" id="home">
      <aside class="idol-rail">
        <a href="#home" aria-label="Home">${idolIcon("home")}</a>
        <a href="#about" aria-label="About">${idolIcon("about")}</a>
        <a href="#lens" aria-label="Photo gallery">${idolIcon("gallery")}</a>
        <a href="#projects" aria-label="Projects">${idolIcon("projects")}</a>
        <button class="rail-avatar" type="button" data-upload-slot="profile" aria-label="Upload profile image">${state.current.images?.profile ? `<img src="${state.current.images.profile}" alt="Profile">` : `<span>Pic</span>`}</button>
        <a href="#achievements-detail" aria-label="Achievements">${idolIcon("achievements")}</a>
        <a href="#music" aria-label="Music">${idolIcon("music")}</a>
      </aside>
      <article class="idol-stage" aria-label="Editable main image panel">
        ${imageSlot("stage", "main image")}
        <div class="stage-corner-card" aria-hidden="true"></div>
        <div class="idol-stage-about">
          <p class="idol-kicker" contenteditable="true">About Me</p>
          <span contenteditable="true">Write a short intro about your work, story, creative style, and what people should know about you.</span>
        </div>
        <h1 class="idol-stage-name" contenteditable="true">${escapeHtml(state.current.name || "Nova Lune")}</h1>
        <span class="idol-island" aria-hidden="true"></span>
      </article>
      <aside class="idol-side">
        <section class="idol-hometown" id="about">
          <p class="idol-kicker" contenteditable="true">Hometown</p>
          <h2 contenteditable="true">Bandung, Indonesia</h2>
          <span>${idolIcon("pin")}</span>
          <div><b contenteditable="true">Singer</b><b contenteditable="true">Idol</b><b contenteditable="true">J-Pop</b></div>
        </section>
        <section class="idol-player" id="music">
          <div class="player-dots" aria-hidden="true"><i></i><i></i><i></i></div>
          ${imageSlot("music", "music cover")}
          <div class="player-line"><span></span></div>
          <nav>${idolIcon("prev")}${idolIcon("play")}${idolIcon("next")}</nav>
        </section>
        <section class="idol-media" id="media"><p contenteditable="true">Media</p>${imageSlot("lens1", "media image")}</section>
      </aside>
    </section>
    ${state.current.lens !== false ? `<section class="idol-section idol-lens-section" id="lens"><p class="idol-kicker">Photo Gallery</p><h2 contenteditable="true">Moments from the archive.</h2><div class="idol-coverflow" aria-label="Layered photo gallery">
      <article class="cover-card cover-card-back-left">${imageSlot("lens4", "gallery image")}<p contenteditable="true">Golden Hour</p></article>
      <article class="cover-card cover-card-left">${imageSlot("lens2", "gallery image")}<p contenteditable="true">Backstage</p></article>
      <article class="cover-card cover-card-center">${imageSlot("lens1", "gallery image")}<p contenteditable="true">Main Moment</p></article>
      <article class="cover-card cover-card-right">${imageSlot("lens3", "gallery image")}<p contenteditable="true">Spotlight</p></article>
      <article class="cover-card cover-card-back-right">${imageSlot("lens5", "gallery image")}<p contenteditable="true">Archive</p></article>
    </div></section>` : ""}
    ${state.current.projects ? `<section class="idol-section idol-project-section" id="projects"><p class="idol-kicker">Projects</p><h2 contenteditable="true">Featured stages and releases.</h2><div class="idol-project-list">
      <article class="idol-project-card">
        <button class="edit-remove" type="button" aria-label="Remove project">x</button>
        ${imageSlot("project1", "project image")}
        <span class="project-vinyl" aria-hidden="true"></span>
        <div>
          <h3 contenteditable="true">Debut Concept</h3>
          <p contenteditable="true">A visual direction and campaign moment for a creator launch, built around bold motion, strong identity, and a polished release story.</p>
          <nav><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></nav>
        </div>
      </article>
      <article class="idol-project-card">
        <button class="edit-remove" type="button" aria-label="Remove project">x</button>
        <div>
          <h3 contenteditable="true">Live Set</h3>
          <p contenteditable="true">A compact project card for performances, videos, brand work, or case studies with a clean split between visuals and details.</p>
          <nav><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></nav>
        </div>
        <span class="project-vinyl" aria-hidden="true"></span>
        ${imageSlot("project2", "project image")}
      </article>
    </div><button class="project-add idol-project-add" type="button" data-add-project>Add project block</button></section>` : ""}
    ${state.current.achievements !== false ? `<section class="idol-section" id="achievements-detail"><p class="idol-kicker">Achievements</p><h2 contenteditable="true">Milestones and fan-favorite moments.</h2><div><article><strong contenteditable="true">80K</strong><p contenteditable="true">Monthly listeners</p></article><article><strong contenteditable="true">12</strong><p contenteditable="true">Live stages</p></article><article><strong contenteditable="true">4</strong><p contenteditable="true">Major releases</p></article></div></section>` : ""}
    ${state.current.contact ? `<section class="idol-section" id="contact"><p class="idol-kicker">Contact</p><h2 contenteditable="true">Booking and collaborations.</h2><a href="mailto:hello@example.com" data-social-link="Email">hello@example.com</a></section>` : ""}
  </main>`;
}

function buildRedCss() {
  return `:root {
  --idol-bg: #f2a21b;
  --idol-shell: ${state.current.shell || "#4b4851"};
  --idol-panel: ${state.current.shell || "#4b4851"};
  --idol-rail: #8a672e;
  --idol-accent: ${state.current.accent || "#ffad00"};
  --idol-ink: #fff7df;
  --idol-muted: #f4dca8;
  --idol-dark: #34313a;
}

*, *::before, *::after { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  min-height: 100vh;
  background:
    radial-gradient(circle at 20% 0%, rgba(255, 214, 101, 0.5), transparent 30%),
    linear-gradient(135deg, #f1a219 0%, #f7bd41 45%, #d98b12 100%);
  color: var(--idol-ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

a { color: inherit; text-decoration: none; }
button { font: inherit; }
svg { width: 1em; height: 1em; fill: currentColor; }

.idol-site {
  min-height: 100vh;
  padding: clamp(14px, 2vw, 28px);
}

.idol-bento {
  max-width: 1180px;
  min-height: 500px;
  margin: 0 auto;
  padding: 14px;
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) 260px;
  gap: 14px;
  overflow: hidden;
  border: 4px solid rgba(126, 84, 37, 0.62);
  border-radius: 44px;
  background: var(--idol-shell);
  box-shadow: 0 26px 70px rgba(72, 48, 24, 0.28);
}

.idol-rail {
  grid-row: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 30px 12px 22px;
  border-radius: 34px;
  background: linear-gradient(180deg, #7d5c2d 0%, #987033 100%);
  box-shadow: inset -10px 0 22px rgba(35, 31, 40, 0.16), 0 14px 28px rgba(0,0,0,0.18);
}

.idol-rail a,
.rail-avatar {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 18px;
  background: transparent;
  color: var(--idol-accent);
  cursor: pointer;
  transition: transform 180ms ease, background 180ms ease, color 180ms ease;
}

.idol-rail a:hover,
.rail-avatar:hover {
  transform: translateY(-3px) rotate(-6deg);
  background: rgba(255, 173, 0, 0.16);
  color: #ffd15a;
}

.idol-rail svg {
  width: 25px;
  height: 25px;
}

.rail-avatar {
  margin: 24px 0;
  overflow: hidden;
  border-radius: 50%;
  background: #f7c66a;
  color: #5a3d1b;
  font-size: 0.72rem;
  font-weight: 900;
}

.rail-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.idol-stage {
  position: relative;
  min-height: 470px;
  padding: 0;
  overflow: hidden;
  border-radius: 78px;
  background: var(--idol-shell);
  box-shadow: inset 0 0 0 1px rgba(92, 66, 28, 0.14);
}

.idol-stage::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: 78px;
  background:
    radial-gradient(circle at 42% 24%, rgba(255, 245, 202, 0.62), transparent 18%),
    linear-gradient(145deg, #ffe08d 0%, #ffbf2d 52%, #f0a006 100%);
  clip-path: path("M78 0 H1400 V470 H464 C420 470 384 434 384 390 C384 368 346 342 300 342 H78 C35 342 0 307 0 264 V78 C0 35 35 0 78 0 Z");
}

.idol-stage::before {
  display: none;
}

.idol-stage > .image-slot {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  min-height: 100%;
  padding: 0;
  border: 0;
  border-radius: 78px;
  background: transparent;
  color: rgba(52, 49, 58, 0.82);
  cursor: pointer;
  clip-path: path("M78 0 H1400 V470 H464 C420 470 384 434 384 390 C384 368 346 342 300 342 H78 C35 342 0 307 0 264 V78 C0 35 35 0 78 0 Z");
}

.idol-stage > .image-slot:hover {
  transform: none;
  filter: none;
  box-shadow: none;
}

.idol-stage > .image-slot span {
  position: relative;
  z-index: 1;
  display: inline-flex;
  max-width: 190px;
  padding: 14px 20px;
  border-radius: 999px;
  background: rgba(52, 49, 58, 0.42);
  color: #fff8e7;
  font-weight: 900;
  line-height: 1.1;
}

.idol-stage > .image-slot.has-image {
  background: #ffb31b;
}

.idol-stage > .image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.idol-stage-about {
  position: absolute;
  z-index: 2;
  left: 24px;
  bottom: 24px;
  width: min(410px, 58%);
  min-height: 176px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 18px 10px 0;
  color: #fff8e7;
}

.idol-stage-about .idol-kicker {
  margin: 0 0 9px;
  color: var(--idol-accent);
}

.idol-stage-about span {
  display: block;
  color: rgba(255, 248, 231, 0.88);
  max-width: 360px;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.55;
}

.idol-stage-name {
  position: absolute;
  z-index: 2;
  right: 32px;
  bottom: 28px;
  width: min(330px, 42%);
  margin: 0;
  color: #fff;
  font-family: "Brush Script MT", "Segoe Script", cursive;
  font-size: clamp(2.5rem, 5vw, 4.8rem);
  line-height: 0.86;
  letter-spacing: -0.05em;
  text-align: right;
  text-shadow: 0 12px 28px rgba(0,0,0,0.28);
}

.idol-island {
  content: "";
  position: absolute;
  top: 18px;
  left: 50%;
  width: 118px;
  height: 34px;
  border-radius: 999px;
  background: linear-gradient(135deg, #34313a, #28252f);
  transform: translateX(-50%);
  z-index: 3;
  box-shadow:
    0 10px 0 rgba(52, 49, 58, 0.2),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  transition: width 260ms ease, height 260ms ease, top 260ms ease, box-shadow 260ms ease;
}

.idol-island:hover {
  top: 16px;
  width: 224px;
  height: 46px;
  box-shadow:
    0 14px 0 rgba(52, 49, 58, 0.22),
    0 18px 34px rgba(33, 27, 23, 0.18),
    inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}

.idol-photo-card {
  position: relative;
  min-height: 720px;
  overflow: hidden;
  border-radius: 0 42px 42px 0;
  background:
    radial-gradient(circle at 74% 28%, rgba(255, 255, 255, 0.34), transparent 26%),
    linear-gradient(145deg, #f7d488 0%, #f4a51d 58%, #cc7b11 100%);
  box-shadow: none;
}

.idol-photo-card::before {
  content: "";
  position: absolute;
  z-index: 1;
  inset: 0 auto 0 0;
  width: 176px;
  height: 100%;
  border-radius: 0 0 42px 0;
  background: var(--idol-dark);
  transform: none;
  box-shadow: 12px 0 0 rgba(52, 49, 58, 0.16);
}

.idol-photo-card .image-slot {
  position: absolute;
  top: 24px;
  right: 18px;
  bottom: auto;
  left: 116px;
  z-index: 2;
  width: auto;
  height: 505px;
  min-height: 505px;
  padding: 0;
  border: 0;
  border-radius: 42px 42px 42px 0;
  background:
    linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255, 173, 0, 0.28)),
    radial-gradient(circle at 50% 40%, rgba(255,255,255,0.28), transparent 36%);
  color: rgba(255,255,255,0.84);
}

.idol-photo-card .image-slot span {
  position: relative;
  z-index: 1;
  display: inline-flex;
  max-width: 210px;
  padding: 14px 18px;
  border-radius: 999px;
  background: rgba(52, 49, 58, 0.42);
  color: #fff8e7;
  font-weight: 800;
}

.idol-photo-card .image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.idol-photo-card .image-slot:not(.has-image)::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(70, 47, 39, 0.26) 0 24%, transparent 24% 100%),
    radial-gradient(circle at 30% 32%, rgba(255, 244, 201, 0.9) 0 8%, transparent 9%),
    radial-gradient(circle at 58% 30%, rgba(255, 243, 214, 0.72) 0 16%, transparent 17%),
    linear-gradient(135deg, rgba(255, 236, 177, 0.58), rgba(255, 173, 0, 0.16));
  opacity: 0.9;
}

.idol-player .image-slot:not(.has-image)::before,
.idol-media .image-slot:not(.has-image)::before,
.cover-card .image-slot:not(.has-image)::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 72% 18%, rgba(255,255,255,0.38) 0 9px, transparent 10px),
    linear-gradient(135deg, rgba(255, 222, 109, 0.96), rgba(255, 173, 0, 0.92));
}

.idol-photo-card::after {
  content: "";
  position: absolute;
  z-index: 2;
  left: 0;
  bottom: 0;
  width: 370px;
  height: 198px;
  border-radius: 0 88px 0 0;
  background: var(--idol-dark);
  clip-path: polygon(0 0, 42% 0, 48% 18%, 62% 18%, 100% 50%, 90% 100%, 0 100%);
  box-shadow: 0 -8px 0 rgba(52, 49, 58, 0.6);
}

.idol-photo-card .idol-top-cap {
  display: none;
}

.idol-top-pill {
  position: absolute;
  z-index: 5;
  top: 24px;
  left: 50%;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 32px;
  border-radius: 999px;
  background: rgba(139, 99, 47, 0.9);
  color: var(--idol-accent);
  font-size: 0.78rem;
  transform: translateX(-50%);
}

.idol-top-pill::before {
  content: "";
  position: absolute;
  z-index: -1;
  left: 50%;
  top: -82px;
  width: 315px;
  height: 132px;
  border-radius: 0 0 62px 62px;
  background: var(--idol-dark);
  transform: translateX(-50%);
  box-shadow: 0 10px 0 rgba(52, 49, 58, 0.28);
}

.idol-back-pill,
.idol-next-pill {
  position: absolute;
  z-index: 4;
  top: 26px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border-radius: 999px;
  background: rgba(52, 49, 58, 0.92);
  color: #fff9e8;
  font-size: 0.72rem;
  font-weight: 900;
  box-shadow: 0 8px 18px rgba(0,0,0,0.18);
  transition: transform 180ms ease, background 180ms ease;
}

.idol-back-pill:hover,
.idol-next-pill:hover {
  transform: translateY(-2px) rotate(-2deg);
  background: rgba(52, 49, 58, 1);
}

.idol-back-pill { left: 138px; }
.idol-next-pill { right: 46px; }

.idol-back-pill svg,
.idol-next-pill svg {
  width: 16px;
  height: 16px;
  color: var(--idol-accent);
}

.idol-bio-card {
  position: absolute;
  z-index: 4;
  left: 24px;
  bottom: 36px;
  width: 250px;
  color: #fff8e8;
}

.idol-bio-card p,
.idol-bio-card strong {
  display: block;
  width: fit-content;
  margin: 0 0 7px;
  padding: 4px 14px;
  border: 1px solid var(--idol-accent);
  border-radius: 999px;
  color: #fff8e8;
  font-size: 0.72rem;
  line-height: 1;
}

.idol-bio-card > span {
  display: block;
  margin-top: 34px;
  color: #fff;
  font-size: 0.88rem;
  font-weight: 900;
}

.idol-bio-card div {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-top: 6px;
}

.idol-bio-card b {
  font-size: 4rem;
  line-height: 0.82;
}

.idol-bio-card small {
  margin-bottom: 6px;
  color: #fff8e8;
  font-weight: 800;
  line-height: 1.05;
}

.idol-info-dot,
.idol-lock-dot {
  position: absolute;
  z-index: 4;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border: 0;
  border-radius: 50%;
  background: var(--idol-accent);
  color: #59400d;
  font-size: 1.65rem;
  font-weight: 1000;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.idol-info-dot {
  left: 292px;
  bottom: 170px;
}

.idol-lock-dot {
  left: 42%;
  bottom: 56px;
}

.idol-name-card {
  position: absolute;
  z-index: 3;
  right: 34px;
  bottom: 36px;
  width: min(348px, 47%);
  display: grid;
  gap: 10px;
  padding: 22px;
  border-radius: 36px;
  background: linear-gradient(135deg, rgba(97, 94, 95, 0.74), rgba(151, 119, 63, 0.62));
  backdrop-filter: blur(10px);
}

.idol-name-card p {
  width: fit-content;
  margin: 0;
  padding: 4px 14px;
  border: 1px solid var(--idol-accent);
  border-radius: 999px;
  color: var(--idol-ink);
  font-size: 0.72rem;
  font-weight: 900;
}

.idol-name-card > strong {
  width: fit-content;
  padding: 4px 12px;
  border: 1px solid var(--idol-accent);
  border-radius: 999px;
  color: var(--idol-ink);
  font-size: 0.78rem;
}

.idol-name-card h1 {
  margin: 0;
  color: #fff;
  font-size: clamp(2.6rem, 5.8vw, 5rem);
  line-height: 0.82;
  letter-spacing: -0.05em;
  text-shadow: 0 10px 26px rgba(0,0,0,0.26);
  font-family: "Brush Script MT", "Segoe Script", cursive;
}

.idol-score {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  border-radius: 22px;
  background: rgba(52, 49, 58, 0.9);
  color: var(--idol-accent);
}

.idol-score b {
  color: #f8e1a9;
  font-size: 0.72rem;
}

.idol-side {
  display: grid;
  grid-template-rows: auto auto 1fr;
  gap: 14px;
  padding: 14px 8px 8px;
  background: var(--idol-shell);
}

.idol-side section,
.idol-section {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 173, 0, 0.24);
  border-radius: 24px;
  background: color-mix(in srgb, var(--idol-panel) 92%, black 8%);
  color: var(--idol-ink);
}

.idol-side section {
  padding: 16px;
}

.idol-kicker,
.idol-side p {
  margin: 0 0 10px;
  color: var(--idol-muted);
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.04em;
}

.idol-hometown h2 {
  margin: 0;
  font-size: 1rem;
  line-height: 1.25;
}

.idol-hometown > span {
  position: absolute;
  top: 18px;
  right: 18px;
  color: var(--idol-accent);
  font-size: 1.45rem;
}

.idol-hometown div {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.idol-hometown b {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--idol-accent);
  color: #5a3900;
  font-size: 0.72rem;
}

.idol-player {
  display: grid;
  gap: 14px;
  padding: 14px;
  border: 10px solid #8b672f;
  border-radius: 16px;
  background: #3a3741;
}

.idol-player .image-slot {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 168px;
  min-height: 168px;
  border: 0;
  border-radius: 10px;
  background: #ffad00;
}

.idol-player .image-slot img,
.idol-media .image-slot img,
.cover-card .image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.player-line {
  height: 3px;
  border-radius: 99px;
  background: rgba(255, 173, 0, 0.28);
}

.player-line span {
  display: block;
  width: 58%;
  height: 100%;
  border-radius: inherit;
  background: var(--idol-accent);
}

.idol-player nav {
  display: flex;
  justify-content: center;
  gap: 28px;
  color: var(--idol-accent);
  font-size: 1.55rem;
}

.player-dots {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  height: 10px;
}

.player-dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--idol-accent);
}

.idol-media .image-slot {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 128px;
  min-height: 128px;
  border: 0;
  border-radius: 56px 56px 18px 18px;
  background: linear-gradient(135deg, #f3c979, #ffe4b2);
}

.idol-section {
  max-width: 1180px;
  margin: 18px auto 0;
  padding: clamp(22px, 3vw, 38px);
  border-radius: 34px;
}

.idol-section h2 {
  margin: 0 0 18px;
  font-size: clamp(2rem, 4vw, 4rem);
  line-height: 0.95;
}

.idol-section > div:not(.idol-coverflow):not(.idol-project-list) {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.idol-section article {
  min-height: 150px;
  padding: 20px;
  border: 1px solid rgba(255, 173, 0, 0.24);
  border-radius: 22px;
  background: rgba(255, 173, 0, 0.08);
}

.idol-section h3,
.idol-section strong {
  display: block;
  margin: 0 0 10px;
  color: #fff;
  font-size: 1.4rem;
}

.idol-section p {
  margin: 0;
  color: var(--idol-muted);
  line-height: 1.55;
}

.idol-project-list {
  display: grid;
  gap: 22px;
}

.idol-project-card {
  --project-media-size: clamp(230px, 27vw, 320px);
  position: relative;
  display: grid;
  grid-template-columns: var(--project-media-size) calc(var(--project-media-size) * 0.58) minmax(280px, 1fr);
  align-items: center;
  gap: 18px;
  min-height: 280px;
  padding: 22px;
  border-color: rgba(255, 222, 141, 0.34);
  background:
    linear-gradient(135deg, rgba(255, 173, 0, 0.18), rgba(75, 72, 81, 0.64));
  box-shadow: 0 24px 46px rgba(33, 27, 23, 0.2);
}

.idol-project-add,
.idol-project-card .edit-remove {
  display: none;
}

.live-editing .idol-project-add {
  display: inline-flex;
  width: fit-content;
  margin-top: 20px;
  padding: 12px 18px;
  border: 1px solid rgba(255, 222, 141, 0.44);
  border-radius: 999px;
  background: var(--idol-accent);
  color: var(--idol-dark);
  font-weight: 900;
  cursor: pointer;
}

.live-editing .idol-project-card .edit-remove {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 8;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--idol-accent);
  border-radius: 50%;
  background: color-mix(in srgb, var(--idol-accent) 18%, var(--idol-shell));
  color: var(--idol-accent);
  font-weight: 900;
  cursor: pointer;
}

.idol-project-card:nth-child(even) {
  grid-template-columns: minmax(280px, 1fr) calc(var(--project-media-size) * 0.58) var(--project-media-size);
}

.idol-project-card .image-slot {
  position: relative;
  z-index: 2;
  overflow: hidden;
  width: 100%;
  max-width: var(--project-media-size);
  aspect-ratio: 1;
  height: auto;
  min-height: 0;
  border: 1px dashed rgba(255, 220, 142, 0.54);
  border-radius: 20px;
  background:
    radial-gradient(circle at 70% 18%, rgba(255, 244, 201, 0.26), transparent 20%),
    linear-gradient(145deg, rgba(255, 173, 0, 0.24), rgba(52, 49, 58, 0.72));
}

.idol-project-card .image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-vinyl {
  position: relative;
  z-index: 1;
  display: block;
  width: var(--project-media-size);
  aspect-ratio: 1;
  margin-left: calc(var(--project-media-size) * -0.5);
  margin-right: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 50% 50%, transparent 0 25%, rgba(0, 0, 0, 0.2) 26% 29%, transparent 30%),
    radial-gradient(ellipse at 20% 40%, rgba(255, 255, 255, 0.18), transparent 12%),
    radial-gradient(ellipse at 82% 40%, rgba(255, 255, 255, 0.14), transparent 13%),
    repeating-radial-gradient(circle, #060606 0 8px, #111 9px 10px, #030303 11px 17px),
    #050505;
  box-shadow:
    0 18px 32px rgba(33, 27, 23, 0.32),
    inset 0 0 0 2px rgba(255, 255, 255, 0.08),
    inset 0 0 34px rgba(255, 255, 255, 0.08);
  animation: project-vinyl-spin 4.8s linear infinite;
}

.idol-project-card:nth-child(even) .project-vinyl {
  margin-left: 0;
  margin-right: calc(var(--project-media-size) * -0.5);
}

.project-vinyl::after {
  content: "";
  position: absolute;
  inset: 32%;
  border-radius: 50%;
  background:
    radial-gradient(circle, #fff 0 4px, transparent 5px),
    radial-gradient(circle, #ffad00 0 100%);
  box-shadow:
    inset 0 0 0 1px rgba(52, 49, 58, 0.12),
    0 0 18px rgba(255, 173, 0, 0.18);
}

@keyframes project-vinyl-spin {
  to { transform: rotate(360deg); }
}

.idol-project-card > div {
  position: relative;
  z-index: 2;
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}

.idol-project-card nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}

.idol-project-card a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--idol-accent);
  color: var(--idol-dark);
  font-weight: 900;
}

.idol-lens-section {
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 20%, rgba(255, 224, 141, 0.34), transparent 28%),
    radial-gradient(circle at 50% 100%, rgba(72, 38, 10, 0.42), transparent 52%),
    linear-gradient(135deg, rgba(255, 178, 31, 0.34), rgba(123, 70, 18, 0.42));
}

.idol-coverflow {
  position: relative;
  min-height: 360px;
  margin-top: 28px;
  perspective: 1100px;
}

.cover-card {
  position: absolute;
  top: 42px;
  left: 50%;
  width: min(250px, 36vw);
  height: 275px;
  padding: 10px 10px 22px;
  border: 1px solid rgba(255, 235, 183, 0.34);
  border-radius: 24px;
  background: linear-gradient(180deg, rgba(255, 221, 152, 0.56), rgba(80, 76, 84, 0.96) 70%);
  box-shadow: 0 26px 46px rgba(33, 27, 23, 0.34);
  transform-style: preserve-3d;
  transition: transform 220ms ease, filter 220ms ease;
  animation: idol-coverflow-cycle 15s ease-in-out infinite;
}

.cover-card:hover {
  filter: brightness(1.08);
}

.idol-coverflow:hover .cover-card {
  animation-play-state: paused;
}

.cover-card-center {
  z-index: 5;
  transform: translateX(-50%) translateZ(90px);
  animation-delay: -6s;
}

.cover-card-left {
  z-index: 4;
  transform: translateX(calc(-50% - 170px)) rotateY(24deg) rotateZ(-3deg) scale(0.9);
  animation-delay: -9s;
}

.cover-card-right {
  z-index: 4;
  transform: translateX(calc(-50% + 170px)) rotateY(-24deg) rotateZ(3deg) scale(0.9);
  animation-delay: -3s;
}

.cover-card-back-left {
  z-index: 3;
  transform: translateX(calc(-50% - 315px)) rotateY(36deg) rotateZ(-5deg) scale(0.78);
  filter: brightness(0.82);
  animation-delay: -12s;
}

.cover-card-back-right {
  z-index: 3;
  transform: translateX(calc(-50% + 315px)) rotateY(-36deg) rotateZ(5deg) scale(0.78);
  filter: brightness(0.82);
  animation-delay: 0s;
}

@keyframes idol-coverflow-cycle {
  0%, 100% {
    z-index: 5;
    transform: translateX(-50%) translateZ(90px);
    filter: brightness(1);
  }
  20% {
    z-index: 4;
    transform: translateX(calc(-50% + 170px)) rotateY(-24deg) rotateZ(3deg) scale(0.9);
    filter: brightness(0.94);
  }
  40% {
    z-index: 3;
    transform: translateX(calc(-50% + 315px)) rotateY(-36deg) rotateZ(5deg) scale(0.78);
    filter: brightness(0.82);
  }
  60% {
    z-index: 3;
    transform: translateX(calc(-50% - 315px)) rotateY(36deg) rotateZ(-5deg) scale(0.78);
    filter: brightness(0.82);
  }
  80% {
    z-index: 4;
    transform: translateX(calc(-50% - 170px)) rotateY(24deg) rotateZ(-3deg) scale(0.9);
    filter: brightness(0.94);
  }
}

.cover-card .image-slot {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 190px;
  min-height: 190px;
  border: 1px solid rgba(255, 235, 183, 0.32);
  border-radius: 18px;
  background:
    radial-gradient(circle at 66% 20%, rgba(255, 233, 181, 0.18), transparent 20%),
    linear-gradient(145deg, rgba(255, 173, 0, 0.22), rgba(55, 53, 61, 0.64));
}

.cover-card .image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-card p {
  margin-top: 10px;
  color: #fff;
  text-align: center;
  font-weight: 800;
  line-height: 1.1;
}

.idol-player .image-slot span,
.idol-media .image-slot span,
.cover-card .image-slot span {
  position: relative;
  z-index: 1;
}

.live-editing [contenteditable="true"]:hover,
.live-editing [contenteditable="true"]:focus {
  outline: 1px dashed rgba(255, 220, 142, 0.85);
  outline-offset: 5px;
}

.image-slot,
.rail-avatar,
.idol-rail a,
.idol-section a {
  transition: transform 180ms ease, filter 180ms ease, box-shadow 180ms ease;
}

.image-slot:hover,
.idol-section a:hover {
  transform: translateY(-3px) rotate(-1deg);
  filter: brightness(1.08);
}

@media (max-width: 900px) {
  .idol-bento {
    grid-template-columns: 82px 1fr;
  }
  .idol-side {
    grid-column: 1 / -1;
    grid-template-columns: repeat(2, 1fr);
  }
  .idol-photo-card {
    min-height: 540px;
  }
}

@media (max-width: 680px) {
  .idol-site { padding: 10px; }
  .idol-bento {
    grid-template-columns: 1fr;
    border-radius: 30px;
  }
  .idol-rail {
    flex-direction: row;
    justify-content: center;
    padding: 12px;
    border-radius: 24px;
  }
  .rail-avatar { margin: 0; }
  .idol-photo-card {
    min-height: 520px;
    border-radius: 30px;
  }
  .idol-photo-card .image-slot {
    top: 18px;
    left: 82px;
    right: 12px;
    height: 360px;
    min-height: 360px;
    border-radius: 30px;
  }
  .idol-coverflow {
    min-height: 320px;
  }
  .cover-card {
    width: 210px;
    height: 245px;
  }
  .cover-card .image-slot {
    height: 165px;
    min-height: 165px;
  }
  .cover-card-left {
    transform: translateX(calc(-50% - 105px)) rotateY(20deg) rotateZ(-3deg) scale(0.88);
    animation: none;
  }
  .cover-card-right {
    transform: translateX(calc(-50% + 105px)) rotateY(-20deg) rotateZ(3deg) scale(0.88);
    animation: none;
  }
  .cover-card-back-left,
  .cover-card-back-right {
    opacity: 0;
    animation: none;
  }
  .cover-card-center {
    animation: none;
  }
  .idol-back-pill,
  .idol-next-pill { display: none; }
  .idol-bio-card { width: 210px; }
  .idol-name-card {
    right: 18px;
    width: min(310px, 58%);
  }
  .idol-info-dot { left: 210px; }
  .idol-lock-dot { left: 45%; }
  .idol-side,
  .idol-section > div:not(.idol-coverflow):not(.idol-project-list) {
    grid-template-columns: 1fr;
  }
  .idol-project-card,
  .idol-project-card:nth-child(even) {
    grid-template-columns: 1fr;
  }
  .project-vinyl {
    width: 118px;
    margin: -54px auto;
  }
  .idol-name-card h1 { font-size: 3.7rem; }
  .idol-stage { padding: 0; }
}
`;
}

function socialIcon(name) {
  const icons = {
    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.2-3.5-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.3-2.3-.3-4.7-1.1-4.7-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.7s.9-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .6 1.5.2 2.5.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.7 5 .4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.1 8.7h3.2v10.2H5.1V8.7Zm1.6-5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Zm4.1 5h3.1v1.4h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5v5.5h-3.2V14c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7v5h-3.2V8.7Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.7 2.8h8.6a4.9 4.9 0 0 1 4.9 4.9v8.6a4.9 4.9 0 0 1-4.9 4.9H7.7a4.9 4.9 0 0 1-4.9-4.9V7.7a4.9 4.9 0 0 1 4.9-4.9Zm0 2A2.9 2.9 0 0 0 4.8 7.7v8.6a2.9 2.9 0 0 0 2.9 2.9h8.6a2.9 2.9 0 0 0 2.9-2.9V7.7a2.9 2.9 0 0 0-2.9-2.9H7.7Zm4.3 3.4a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Zm0 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm4-2.5a1.1 1.1 0 1 1 2.2 0 1.1 1.1 0 0 1-2.2 0Z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 3.6v12.1a3.1 3.1 0 1 1-2-2.9V7.1l-7 1.4v8.4a3.1 3.1 0 1 1-2-2.9V6.8L18 3.6Z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15A2.5 2.5 0 0 1 22 8v8a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16V8a2.5 2.5 0 0 1 2.5-2.5Zm0 2c-.1 0-.2 0-.3.1L12 12.7l7.8-5.1-.3-.1h-15Zm15.5 2.1-7.4 4.8a1.1 1.1 0 0 1-1.2 0L4 9.6V16c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V9.6Z"/></svg>`
  };
  return icons[name] || "";
}

function logoUrl(path) {
  return `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;
}

function removableSkill(skill) {
  const item = typeof skill === "string" ? { name: skill, icon: "" } : skill;
  const icon = item.icon
    ? `<i><img src="${item.icon}" alt="${escapeHtml(item.name)} logo" loading="lazy"></i>`
    : `<i>${escapeHtml(item.name.slice(0, 2))}</i>`;
  return `<span><button class="edit-remove" type="button">x</button>${icon}<b contenteditable="true">${escapeHtml(item.name)}</b></span>`;
}

function buildAyushAboutSection() {
  return `<section class="ay-section ay-about" id="about">
        <h2>About Me</h2>
        <div class="about-grid">
          <div>
            <p data-edit-field="body" contenteditable="true">${escapeHtml(state.current.body)}</p>
            <p contenteditable="true">With a strong foundation in algorithms and data structures, I channel competitive programming skills into real-world applications that make a difference.</p>
            <div class="ay-stats">
              <article><strong contenteditable="true">959</strong><span contenteditable="true">Codeforces Rating</span></article>
              <article><strong contenteditable="true">1600</strong><span contenteditable="true">Chess.com Rapid</span></article>
            </div>
          </div>
          <div class="about-roles">
            ${["Competitive Programmer", "Full Stack Web Developer", "Android App Developer", "Machine Learning Beginner", "Open Source Contributor", "Prompt Engineer"].map(removableSkill).join("")}
          </div>
        </div>
      </section>`;
}

function buildAyushSkillsSection() {
  const languageOptions = [
    { name: "C++", icon: logoUrl("cplusplus/cplusplus-original.svg") },
    { name: "Python", icon: logoUrl("python/python-original.svg") },
    { name: "JavaScript", icon: logoUrl("javascript/javascript-original.svg") },
    { name: "HTML", icon: logoUrl("html5/html5-original.svg") },
    { name: "CSS", icon: logoUrl("css3/css3-original.svg") },
    { name: "SQL", icon: logoUrl("azuresqldatabase/azuresqldatabase-original.svg") },
    { name: "C", icon: logoUrl("c/c-original.svg") },
    { name: "Kotlin", icon: logoUrl("kotlin/kotlin-original.svg") },
    { name: "TypeScript", icon: logoUrl("typescript/typescript-original.svg") },
    { name: "Java", icon: logoUrl("java/java-original.svg") },
    { name: "Go", icon: logoUrl("go/go-original.svg") },
    { name: "Rust", icon: logoUrl("rust/rust-original.svg") },
    { name: "PHP", icon: logoUrl("php/php-original.svg") },
    { name: "Dart", icon: logoUrl("dart/dart-original.svg") },
    { name: "Swift", icon: logoUrl("swift/swift-original.svg") },
    { name: "Bash", icon: logoUrl("bash/bash-original.svg") }
  ];
  const frameworkOptions = [
    { name: "React", icon: logoUrl("react/react-original.svg") },
    { name: "Next.js", icon: logoUrl("nextjs/nextjs-original.svg") },
    { name: "Node.js", icon: logoUrl("nodejs/nodejs-original.svg") },
    { name: "Express", icon: logoUrl("express/express-original.svg") },
    { name: "Tailwind", icon: logoUrl("tailwindcss/tailwindcss-original.svg") },
    { name: "Firebase", icon: logoUrl("firebase/firebase-original.svg") },
    { name: "MongoDB", icon: logoUrl("mongodb/mongodb-original.svg") },
    { name: "Redux", icon: logoUrl("redux/redux-original.svg") },
    { name: "Vite", icon: logoUrl("vitejs/vitejs-original.svg") },
    { name: "Django", icon: logoUrl("django/django-plain.svg") },
    { name: "Flask", icon: logoUrl("flask/flask-original.svg") },
    { name: "Spring", icon: logoUrl("spring/spring-original.svg") },
    { name: "Flutter", icon: logoUrl("flutter/flutter-original.svg") },
    { name: "Prisma", icon: logoUrl("prisma/prisma-original.svg") },
    { name: "Socket.IO", icon: logoUrl("socketio/socketio-original.svg") },
    { name: "Three.js", icon: logoUrl("threejs/threejs-original.svg") }
  ];
  const toolOptions = [
    { name: "GitHub", icon: logoUrl("github/github-original.svg") },
    { name: "Postman", icon: logoUrl("postman/postman-original.svg") },
    { name: "VS Code", icon: logoUrl("vscode/vscode-original.svg") },
    { name: "REST APIs", icon: logoUrl("fastapi/fastapi-original.svg") },
    { name: "Figma", icon: logoUrl("figma/figma-original.svg") },
    { name: "Vercel", icon: logoUrl("vercel/vercel-original.svg") },
    { name: "Docker", icon: logoUrl("docker/docker-original.svg") },
    { name: "Linux", icon: logoUrl("linux/linux-original.svg") },
    { name: "Chrome DevTools", icon: logoUrl("chrome/chrome-original.svg") },
    { name: "NPM", icon: logoUrl("npm/npm-original-wordmark.svg") },
    { name: "Webpack", icon: logoUrl("webpack/webpack-original.svg") },
    { name: "Netlify", icon: logoUrl("netlify/netlify-original.svg") },
    { name: "Supabase", icon: logoUrl("supabase/supabase-original.svg") },
    { name: "Notion", icon: logoUrl("notion/notion-original.svg") },
    { name: "Jira", icon: logoUrl("jira/jira-original.svg") },
    { name: "Git", icon: logoUrl("git/git-original.svg") }
  ];
  const skillPicker = (id, label, options, hidden = false) => `<div class="skill-adder" data-skill-adder="${id}"${hidden ? " hidden" : ""}>
          <input type="search" list="skill-list-${id}" placeholder="Search or type a ${label}">
          <datalist id="skill-list-${id}">${options.map((item) => `<option value="${escapeHtml(item.name)}"></option>`).join("")}</datalist>
          <button type="button" data-add-skill="${id}">Add</button>
        </div>`;
  return `<section class="ay-section" id="skills">
        <h2>Skills & Tools</h2>
        <div class="skill-tabs">
          <button type="button" class="active" data-skill-tab="languages">Languages</button>
          <button type="button" data-skill-tab="frameworks">Frameworks</button>
          <button type="button" data-skill-tab="tools">Tools</button>
        </div>
        ${skillPicker("languages", "language", languageOptions)}
        ${skillPicker("frameworks", "framework", frameworkOptions, true)}
        ${skillPicker("tools", "tool", toolOptions, true)}
        <div class="skill-grid" data-skill-panel="languages">${languageOptions.slice(0, 4).map(removableSkill).join("")}</div>
        <div class="skill-grid" data-skill-panel="frameworks" hidden>${frameworkOptions.slice(0, 4).map(removableSkill).join("")}</div>
        <div class="skill-grid" data-skill-panel="tools" hidden>${toolOptions.slice(0, 4).map(removableSkill).join("")}</div>
      </section>`;
}

function projectLink(label) {
  return `<span class="project-link-item"><button class="edit-remove" type="button" aria-label="Remove ${escapeHtml(label)}">x</button><a class="live-link" href="#" data-social-link="${escapeHtml(label)}">${escapeHtml(label)}</a></span>`;
}

function projectCard(slot, title, description, tags) {
  return `<article class="project-card">
            ${imageSlot(slot, "project image")}
            <button class="edit-remove" type="button" aria-label="Remove project">x</button>
            <div class="project-copy">
              <h3 contenteditable="true">${escapeHtml(title)}</h3>
              <span contenteditable="true">${escapeHtml(description)}</span>
              <div class="project-tags">${tags.map((tag) => `<b contenteditable="true">${escapeHtml(tag)}</b>`).join("")}</div>
              <div class="project-actions">
                ${projectLink("Live Link")}
                ${projectLink("GitHub Link")}
                <button class="project-link-add" type="button" data-add-project-link="Live Link">Add live link</button>
                <button class="project-link-add" type="button" data-add-project-link="GitHub Link">Add GitHub link</button>
              </div>
            </div>
          </article>`;
}

function buildAyushProjectsSection() {
  const items = [
    ["project1", "Rap Cased", "RAP CASED is a visually immersive, lo-fi themed e-commerce experience crafted with React and powered by Next.js for seamless routing and high-performance rendering.", ["React.js", "Next.js", "Tailwind CSS", "Responsive Design"]],
    ["project2", "Mess Slot Booking", "MessMate is a full-stack, campus-focused slot booking platform engineered with Next.js, MongoDB, clean mobile-first UI, and real-time interaction.", ["React.js", "Next.js", "Firebase", "MongoDB", "Authentication"]],
    ["project3", "Portfolio Builder", "A visual website builder with editable templates, image uploads, resume downloads, and export-ready code for fast personal site launches.", ["JavaScript", "HTML", "CSS", "Zip Export"]],
    ["project4", "Dev Dashboard", "A compact developer command center for tracking work, links, notes, project status, and quick actions in a focused dark interface.", ["React.js", "Dashboard", "UI Design", "Local Storage"]]
  ];
  return `<section class="ay-section" id="projects">
        <h2>Featured Projects</h2>
        <div class="ay-projects">${items.map((item) => projectCard(...item)).join("")}</div>
        <button class="project-add" type="button" data-add-project>Add project block</button>
      </section>`;
}

function buildAyushBody() {
  if (state.current.editedBody) {
    return cleanMojibake(state.current.editedBody);
  }

  const resumeHref = state.current.resume || "#resume";
  const resumeAttr = state.current.resume ? `download="${escapeHtml(state.current.resumeName || "resume.pdf")}"` : "";

  const projects = state.current.projects ? buildAyushProjectsSection() : "";
  /*
      <section class="ay-section" id="projects">
        <h2>Featured Projects</h2>
        <div class="ay-projects">
          <article>
            ${imageSlot("project1", "project image")}
            <button class="edit-remove" type="button" aria-label="Remove project">x</button>
            <h3 contenteditable="true">Rap Cased</h3>
            <span contenteditable="true">RAP CASED is a visually immersive, lo-fi themed e-commerce experience crafted with React and powered by Next.js for seamless routing and high-performance rendering.</span>
            <div><b contenteditable="true">React.js</b><b contenteditable="true">Next.js</b><b contenteditable="true">Tailwind CSS</b><b contenteditable="true">Responsive Design</b></div>
            <a class="live-link" href="#" data-social-link="Project link">Live Link</a>
          </article>
          <article>
            ${imageSlot("project2", "project image")}
            <button class="edit-remove" type="button" aria-label="Remove project">x</button>
            <h3 contenteditable="true">Mess Slot Booking</h3>
            <span contenteditable="true">MessMate is a full-stack, campus-focused slot booking platform engineered with Next.js, MongoDB, clean mobile-first UI, and real-time interaction.</span>
            <div><b contenteditable="true">React.js</b><b contenteditable="true">Next.js</b><b contenteditable="true">Firebase</b><b contenteditable="true">MongoDB</b><b contenteditable="true">Authentication</b></div>
            <a class="live-link" href="#" data-social-link="Project link">Live Link</a>
          </article>
        </div>
      </section>` : "";
  */

  const about = state.current.about !== false ? buildAyushAboutSection() : "";
  const skills = state.current.skills !== false ? buildAyushSkillsSection() : "";

  const contact = state.current.contact ? `
      <section class="ay-section ay-contact" id="contact">
        <button class="section-remove" type="button" aria-label="Remove contact section">Remove section</button>
        <h2 contenteditable="true">Get In Touch</h2>
        <div>
          <article>
            <h3 contenteditable="true">Let's connect</h3>
            <p contenteditable="true">I'm always open to discussing opportunities, collaborations, projects, or a good conversation about technology and creative work.</p>
          </article>
          <article>
            <p contenteditable="true">Email</p>
            <a href="mailto:aria.vega@example.com" data-social-link="Email">aria.vega@example.com</a>
            <p contenteditable="true">Location</p>
            <span contenteditable="true">San Francisco, United States</span>
          </article>
        </div>
      </section>` : "";

  return `<div class="cursor-dot"></div>
    <div class="cursor-ring"></div>
    <header class="ay-nav">
      <a class="nav-wordmark" href="#home">&lt;<span contenteditable="true">${escapeHtml(state.current.name.split(" ")[0].toUpperCase())}</span>/&gt;</a>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <button class="nav-logo-upload" type="button" data-upload-slot="logo" aria-label="Upload logo">
        ${state.current.images?.logo ? `<img src="${state.current.images.logo}" alt="Logo">` : `<span>Logo</span>`}
      </button>
    </header>
    <main>
      <section class="ay-hero" id="home">
        <div class="hero-photo-stage">
          <div class="hero-blocks" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="ay-photo-diamond">
            ${imageSlot("profile", "profile photo")}
          </div>
        </div>
        <h1 data-type-name><span data-edit-field="name" contenteditable="true">${escapeHtml(state.current.name)}</span><i>|</i></h1>
        <p class="ay-location" contenteditable="true">San Francisco, United States</p>
        <div class="ay-roles">
          <span contenteditable="true">Competitive Programmer</span>
          <span contenteditable="true">Full Stack Developer</span>
          <span contenteditable="true">Android App Developer</span>
          <span contenteditable="true">ML Enthusiast</span>
          <span contenteditable="true">Open Source Contributor</span>
          <span contenteditable="true">Windows App Developer</span>
        </div>
        <div class="ay-socials">
          <a href="#" data-social-link="GitHub" aria-label="GitHub">${socialIcon("github")}<span>GitHub</span></a>
          <a href="#" data-social-link="LinkedIn" aria-label="LinkedIn">${socialIcon("linkedin")}<span>LinkedIn</span></a>
          <a href="#" data-social-link="Instagram" aria-label="Instagram">${socialIcon("instagram")}<span>Instagram</span></a>
          <a href="#" data-social-link="Music" aria-label="Music">${socialIcon("music")}<span>Music</span></a>
          <a href="mailto:aria.vega@example.com" data-social-link="Email" aria-label="Email">${socialIcon("email")}<span>Email</span></a>
        </div>
      </section>

      ${about}
      ${skills}

      ${state.current.achievements !== false ? `<section class="ay-section ay-achievements">
        <button class="section-remove" type="button" aria-label="Remove achievements section">Remove section</button>
        <h2 contenteditable="true">Achievements</h2>
        <div>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">100 Percentile</h3><p contenteditable="true">Computational Thinking</p></article>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">AIR 4142</h3><p contenteditable="true">IISER Aptitude Test</p></article>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">Hacktoberfest</h3><p contenteditable="true">Completed 2023 & 2024</p></article>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">Top 8%</h3><p contenteditable="true">Codeforces Kotlin Round</p></article>
        </div>
      </section>` : ""}

      ${state.current.lens !== false ? `<section class="ay-section ay-lens">
        <h2>Through My Lens</h2>
        <div class="lens-carousel">
          <div class="lens-track">
            ${imageSlot("lens1", "photography")}
            ${imageSlot("lens2", "photography")}
            ${imageSlot("lens3", "photography")}
            ${imageSlot("lens4", "photography")}
          </div>
        </div>
        <button class="lens-add" type="button" data-add-lens>Add picture</button>
      </section>` : ""}

      ${projects}

      ${state.current.activities !== false ? `<section class="ay-section ay-chess">
        <button class="section-remove" type="button" aria-label="Remove extra activities section">Remove section</button>
        <h2 contenteditable="true">Extra Activities</h2>
        <p contenteditable="true">My parallel passions</p>
        <div>
          <article><strong contenteditable="true">1600</strong><span contenteditable="true">Rapid Rating</span></article>
          <article><strong contenteditable="true">1029</strong><span contenteditable="true">Competitive Programming</span></article>
        </div>
        <blockquote contenteditable="true">"In chess, as in programming, every move matters."</blockquote>
      </section>` : ""}

      ${state.current.resumeSection !== false ? `<section class="ay-section ay-resume">
        <h2 contenteditable="true">Resume</h2>
        <button class="resume-upload-inline" type="button" data-upload-resume>Upload Resume PDF</button>
        <a class="resume-download" href="${resumeHref}" ${resumeAttr}>Download Resume</a>
        <div>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">Bachelors in Computer Science</h3><p contenteditable="true">2024 - 2028 - Northbridge University</p></article>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">Design Systems Certificate</h3><p contenteditable="true">2023 - Online Cohort</p></article>
          <article><button class="edit-remove" type="button">x</button><h3 contenteditable="true">Frontend Engineering Track</h3><p contenteditable="true">2022 - Independent Study</p></article>
        </div>
      </section>` : ""}

      ${contact}

      <footer>
        <strong contenteditable="true">&lt;${escapeHtml(state.current.name.toUpperCase())}/&gt;</strong>
        <p contenteditable="true">Competitive programmer - Full stack developer</p>
        <small contenteditable="true">Code is poetry, algorithms are art</small>
        <div class="footer-blocks" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span><span></span>
        </div>
      </footer>
    </main>`;
}

function buildAyushCss() {
  const darkText = {
    ink: "#ffffff",
    muted: "#c4c8d2",
    navBg: "rgba(0, 0, 0, 0.82)",
    cardBg: "rgba(5, 5, 5, 0.7)",
    softBg: "rgba(255, 255, 255, 0.025)",
    shadow: "0 2px 18px rgba(0, 0, 0, 0.35)"
  };
  const lightText = {
    ink: "#111827",
    muted: "#374151",
    navBg: "rgba(255, 255, 255, 0.8)",
    cardBg: "rgba(255, 255, 255, 0.52)",
    softBg: "rgba(255, 255, 255, 0.38)",
    shadow: "0 1px 14px rgba(255, 255, 255, 0.65)"
  };
  const backgrounds = {
    "midnight-grid": {
      bg: "#030303",
      image: `linear-gradient(rgba(255, 48, 69, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 48, 69, 0.06) 1px, transparent 1px),
    radial-gradient(circle at 50% 0, rgba(255, 48, 69, 0.16), transparent 34%)`,
      size: "26px 26px, 26px 26px, auto"
    },
    "solid-black": { bg: "#030303", image: "none", size: "auto" },
    "deep-navy": { bg: "#07111f", image: "none", size: "auto" },
    "charcoal": { bg: "#111111", image: "none", size: "auto" },
    "red-glow": {
      bg: "#060204",
      image: "radial-gradient(circle at 18% 10%, rgba(255, 48, 69, 0.34), transparent 34%), linear-gradient(135deg, #070204, #19070c 52%, #050505)",
      size: "auto, auto"
    },
    "blue-violet": {
      bg: "#050712",
      image: "radial-gradient(circle at 82% 12%, rgba(79, 70, 229, 0.42), transparent 32%), linear-gradient(135deg, #030712, #111827 48%, #1e1b4b)",
      size: "auto, auto"
    },
    "emerald-night": {
      bg: "#02100b",
      image: "radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.3), transparent 30%), linear-gradient(135deg, #020807, #052e25 55%, #030303)",
      size: "auto, auto"
    },
    "sunset-code": {
      bg: "#10060a",
      image: "radial-gradient(circle at 80% 8%, rgba(249, 115, 22, 0.32), transparent 30%), linear-gradient(135deg, #140509, #41111d 48%, #111827)",
      size: "auto, auto"
    },
    "arctic-blue": {
      bg: "#103866",
      image: "radial-gradient(circle at 42% 10%, rgba(212, 255, 255, 0.92), transparent 30%), linear-gradient(180deg, #9fd8e8 0%, #4f8fc1 46%, #184d82 78%, #0b3265 100%)",
      size: "auto, auto"
    },
    "peach-sparkle": {
      bg: "#f7a184",
      image: "radial-gradient(circle at 18% 8%, rgba(255,255,255,0.9) 0 2px, transparent 3px), radial-gradient(circle at 78% 18%, rgba(255,255,255,0.85) 0 2px, transparent 3px), radial-gradient(circle at 22% 52%, rgba(255,255,255,0.72) 0 2px, transparent 3px), radial-gradient(circle at 78% 78%, rgba(255,255,255,0.75) 0 2px, transparent 3px), linear-gradient(150deg, #ffd18b 0%, #f7a0a8 48%, #f8cf82 72%, #fb807d 100%)",
      size: "auto, auto, auto, auto, auto"
    },
    "mint-depth": {
      bg: "#06383d",
      image: "linear-gradient(180deg, #d8f4dd 0%, #8bd0ab 36%, #1d6960 70%, #06383d 100%)",
      size: "auto"
    },
    "rose-dusk": {
      bg: "#22091d",
      image: "linear-gradient(180deg, #f7d8d0 0%, #ff7070 34%, #b6325c 62%, #22091d 100%)",
      size: "auto"
    },
    "cosmic-night": {
      bg: "#071333",
      image: "radial-gradient(circle at 12% 70%, rgba(155, 124, 210, 0.58), transparent 32%), radial-gradient(circle at 84% 10%, rgba(30, 144, 178, 0.42), transparent 30%), radial-gradient(circle, rgba(255,255,255,0.18) 0 1px, transparent 1.5px), linear-gradient(180deg, #050b20, #0a1b48 68%, #071333)",
      size: "auto, auto, 18px 18px, auto"
    },
    "red-abyss": {
      bg: "#050000",
      image: "radial-gradient(circle at 50% 34%, rgba(230, 0, 0, 0.95), rgba(94, 4, 4, 0.98) 54%, #050000 100%)",
      size: "auto"
    }
  };
  const backgroundName = state.current.background || "midnight-grid";
  const bg = backgrounds[backgroundName] || backgrounds["midnight-grid"];
  const text = new Set(["arctic-blue", "peach-sparkle", "mint-depth", "rose-dusk"]).has(backgroundName) ? lightText : darkText;
  return `:root {
  --bg: ${bg.bg};
  --bg-image: ${bg.image};
  --bg-size: ${bg.size};
  --panel: ${text.cardBg};
  --ink: ${text.ink};
  --muted: ${text.muted};
  --nav-bg: ${text.navBg};
  --card-bg: ${text.cardBg};
  --soft-bg: ${text.softBg};
  --text-shadow: ${text.shadow};
  --card-3d-shadow: 10px 12px 0 rgba(255, 48, 69, 0.14), 0 22px 50px rgba(0, 0, 0, 0.24);
  --card-3d-shadow-hover: 14px 16px 0 rgba(255, 48, 69, 0.2), 0 30px 70px rgba(0, 0, 0, 0.3);
  --accent: ${state.current.accent};
  --line: rgba(255, 48, 69, 0.26);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  cursor: none !important;
}

html {
  scroll-behavior: smooth;
  cursor: none;
}

body {
  margin: 0;
  background-color: var(--bg);
  background-image: var(--bg-image);
  background-size: var(--bg-size);
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  overflow-x: hidden;
}

body,
[contenteditable="true"] {
  text-shadow: var(--text-shadow);
}

a { color: inherit; text-decoration: none; }

a,
button,
.skill-grid span,
.about-roles span,
.ay-stats article,
.ay-achievements article,
.ay-chess article,
.project-card,
.ay-resume article,
.ay-contact article {
  transition: transform 180ms ease, border-color 180ms ease, background 180ms ease, box-shadow 180ms ease, color 180ms ease;
}

a:hover,
button:hover,
.skill-grid span:hover,
.about-roles span:hover,
.ay-achievements article:hover,
.project-card:hover,
.ay-resume article:hover,
.ay-contact article:hover {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px rgba(255, 48, 69, 0.25), 0 14px 34px rgba(255, 48, 69, 0.12);
}

button:hover,
.ay-socials a:hover,
.skill-tabs button:hover,
.project-actions .live-link:hover,
.project-link-add:hover,
.project-add:hover,
.lens-add:hover,
.resume-download:hover,
.resume-upload-inline:hover {
  transform: translateY(-3px) rotate(-1.5deg);
  background: rgba(255, 48, 69, 0.22);
}

.about-roles span,
.skill-grid span,
.ay-stats article,
.ay-achievements article,
.ay-chess article,
.ay-resume article,
.ay-contact article,
.project-card {
  transform-style: preserve-3d;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.075), transparent 34%),
    var(--soft-bg);
  box-shadow: var(--card-3d-shadow);
}

.about-roles span::after,
.skill-grid span::after,
.ay-stats article::after,
.ay-achievements article::after,
.ay-chess article::after,
.ay-resume article::after,
.ay-contact article::after,
.project-card::after {
  content: "";
  position: absolute;
  inset: auto 8px -9px auto;
  width: 42%;
  height: 9px;
  border: 1px solid var(--line);
  border-top: 0;
  background: rgba(255, 48, 69, 0.12);
  transform: skewX(-35deg);
  pointer-events: none;
}

.about-roles span:hover,
.skill-grid span:hover,
.ay-stats article:hover,
.ay-achievements article:hover,
.ay-chess article:hover,
.ay-resume article:hover,
.ay-contact article:hover,
.project-card:hover {
  transform: translate(-4px, -5px) rotateX(2deg) rotateY(-2deg);
  box-shadow: var(--card-3d-shadow-hover);
}

.cursor-dot,
.cursor-ring {
  position: fixed;
  left: 0;
  top: 0;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
}

.cursor-dot {
  width: 13px;
  height: 13px;
  border-radius: 0;
  background: var(--accent);
  box-shadow: 0 0 18px rgba(255, 48, 69, 0.42);
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.cursor-ring {
  display: none;
}

.cursor-dot.is-hovering {
  transform: translate(-50%, -50%) rotate(12deg) scale(1.28);
  box-shadow: 0 0 26px rgba(255, 48, 69, 0.72);
}

.ay-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 24px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--nav-bg);
  backdrop-filter: blur(16px);
}

.nav-wordmark {
  color: var(--accent);
  font-size: 1.35rem;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.nav-logo-upload {
  justify-self: end;
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border: 1px solid var(--accent);
  background: rgba(255, 48, 69, 0.12);
  color: var(--accent);
  font-size: 0.68rem;
  font-weight: 900;
  text-transform: uppercase;
  overflow: hidden;
}

.nav-logo-upload img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 6px;
}

.ay-nav nav {
  justify-self: center;
  display: flex;
  gap: clamp(18px, 4vw, 44px);
  text-transform: uppercase;
  font-weight: 800;
}

.ay-nav button {
  justify-self: end;
  width: 40px;
  height: 40px;
  border: 1px solid var(--accent);
  background: rgba(255, 48, 69, 0.12);
  color: var(--accent);
  font-size: 1.2rem;
}

.ay-nav .nav-logo-upload {
  justify-self: end;
}

.ay-hero {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 73px);
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 18px;
  padding: 44px 18px 70px;
  text-align: center;
}

.hero-photo-stage {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: min(100vw, 100%);
  min-height: 250px;
  overflow: hidden;
}

.hero-blocks {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.hero-blocks span {
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--accent);
  opacity: 0.78;
  box-shadow: 0 0 18px rgba(255, 48, 69, 0.45);
  animation: hero-block-float 2.4s ease-in-out infinite;
}

.hero-blocks span:nth-child(1) { left: 5%; top: 22%; animation-delay: -0.2s; --float-x: 18px; --float-y: -22px; --spin: 12deg; }
.hero-blocks span:nth-child(2) { left: 11%; top: 76%; animation-delay: -1.1s; --float-x: -14px; --float-y: -34px; --spin: -9deg; }
.hero-blocks span:nth-child(3) { left: 20%; top: 38%; animation-delay: -0.7s; --float-x: 22px; --float-y: -18px; --spin: 18deg; }
.hero-blocks span:nth-child(4) { left: 29%; top: 86%; animation-delay: -1.6s; --float-x: -20px; --float-y: -28px; --spin: -14deg; }
.hero-blocks span:nth-child(5) { left: 37%; top: 18%; animation-delay: -0.4s; --float-x: 15px; --float-y: -24px; --spin: 10deg; }
.hero-blocks span:nth-child(6) { left: 45%; top: 68%; animation-delay: -1.3s; --float-x: -18px; --float-y: -36px; --spin: -20deg; }
.hero-blocks span:nth-child(7) { left: 55%; top: 10%; animation-delay: -0.9s; --float-x: 20px; --float-y: -20px; --spin: 16deg; }
.hero-blocks span:nth-child(8) { left: 63%; top: 80%; animation-delay: -1.8s; --float-x: -16px; --float-y: -32px; --spin: -12deg; }
.hero-blocks span:nth-child(9) { left: 72%; top: 30%; animation-delay: -0.5s; --float-x: 25px; --float-y: -26px; --spin: 22deg; }
.hero-blocks span:nth-child(10) { left: 82%; top: 64%; animation-delay: -1.45s; --float-x: -24px; --float-y: -22px; --spin: -16deg; }
.hero-blocks span:nth-child(11) { left: 91%; top: 18%; animation-delay: -0.75s; --float-x: 14px; --float-y: -30px; --spin: 15deg; }
.hero-blocks span:nth-child(12) { left: 96%; top: 84%; animation-delay: -1.95s; --float-x: -18px; --float-y: -25px; --spin: -18deg; }
.hero-blocks span:nth-child(13) { left: 16%; top: 12%; animation-delay: -1.35s; --float-x: -12px; --float-y: -17px; --spin: -8deg; }
.hero-blocks span:nth-child(14) { left: 33%; top: 54%; animation-delay: -0.1s; --float-x: 18px; --float-y: -29px; --spin: 14deg; }
.hero-blocks span:nth-child(15) { left: 68%; top: 48%; animation-delay: -1.2s; --float-x: -22px; --float-y: -19px; --spin: -10deg; }
.hero-blocks span:nth-child(16) { left: 86%; top: 42%; animation-delay: -0.35s; --float-x: 16px; --float-y: -31px; --spin: 19deg; }
.hero-blocks span:nth-child(17) { left: 49%; top: 90%; animation-delay: -1.7s; --float-x: 21px; --float-y: -33px; --spin: 8deg; }
.hero-blocks span:nth-child(18) { left: 2%; top: 55%; animation-delay: -0.95s; --float-x: -10px; --float-y: -21px; --spin: -13deg; }

@keyframes hero-block-float {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.22; }
  45% { transform: translate(var(--float-x, 0), var(--float-y, -24px)) rotate(var(--spin, 12deg)); opacity: 0.9; }
}

.ay-photo-diamond {
  position: relative;
  z-index: 1;
  width: 184px;
  height: 184px;
  transform: rotate(45deg);
  border: 6px solid var(--accent);
  overflow: hidden;
  background: #151515;
}

.ay-photo-diamond .image-slot {
  width: 100%;
  height: 100%;
  transform: rotate(-45deg) scale(1.42);
}

.image-slot {
  display: grid;
  place-items: center;
  border: 1px dashed rgba(255, 48, 69, 0.5);
  background: linear-gradient(135deg, rgba(255, 48, 69, 0.16), rgba(255, 255, 255, 0.05));
  color: var(--muted);
  min-height: 140px;
  padding: 12px;
  font: inherit;
  text-align: center;
}

.image-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.live-editing [contenteditable="true"] {
  outline: 1px dashed transparent;
  outline-offset: 6px;
  transition: outline-color 160ms ease, background 160ms ease;
}

.live-editing [contenteditable="true"]:hover,
.live-editing [contenteditable="true"]:focus {
  outline-color: var(--accent);
  background: rgba(255, 48, 69, 0.08);
}

.ay-hero h1 {
  margin: 0;
  font-size: clamp(3.3rem, 9vw, 6.4rem);
  line-height: 0.94;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 0.08em;
  width: 100%;
}

.ay-hero h1 i {
  color: var(--accent);
  font-style: normal;
  text-shadow: 0 0 18px rgba(255, 48, 69, 0.7);
  animation: blink 0.9s steps(2, start) infinite, cursor-nudge 1.8s ease-in-out infinite;
}

.ay-hero h1 [contenteditable="true"] {
  color: var(--ink);
  opacity: 1;
  animation: none;
}

@keyframes blink {
  50% { opacity: 0; }
}

@keyframes cursor-nudge {
  50% { transform: translateX(4px); }
}

.ay-location {
  margin: 0;
  color: var(--muted);
  font-size: clamp(1rem, 2vw, 1.35rem);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ay-roles {
  width: min(900px, 100%);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 14px;
}

.ay-roles span {
  border: 1px solid var(--line);
  padding: 17px 12px;
  color: var(--ink);
  font-family: monospace;
  font-weight: 800;
  text-transform: uppercase;
}

.ay-socials {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 24px;
}

.ay-socials a {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border: 1px solid var(--line);
  padding: 0;
  background: rgba(255, 48, 69, 0.12);
  color: var(--accent);
}

.ay-socials svg {
  width: 30px;
  height: 30px;
  fill: currentColor;
}

.ay-socials span {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

.ay-section {
  width: min(1100px, calc(100% - 36px));
  margin: 0 auto;
  padding: 72px 0;
  scroll-margin-top: 86px;
}

.ay-section h2 {
  margin: 0 0 26px;
  color: var(--accent);
  font-size: clamp(2rem, 5vw, 4rem);
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.ay-section p,
.ay-section span {
  color: var(--muted);
  line-height: 1.75;
}

.ay-about > p {
  max-width: 900px;
  font-size: 1.06rem;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 0.95fr;
  gap: 34px;
  align-items: start;
}

.about-roles {
  display: grid;
  gap: 14px;
}

.about-roles span {
  position: relative;
  border: 1px solid rgba(145, 162, 185, 0.5);
  color: var(--ink);
  padding: 22px 30px;
  font-family: monospace;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.ay-stats,
.ay-achievements > div,
.ay-projects,
.ay-chess > div,
.ay-resume > div,
.ay-contact > div {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.ay-stats article,
.ay-achievements article,
.ay-projects article,
.ay-chess article,
.ay-resume article,
.ay-contact article {
  position: relative;
  border: 1px solid var(--line);
  background: var(--soft-bg);
  padding: 22px;
}

.ay-stats strong,
.ay-chess strong {
  display: block;
  color: var(--accent);
  font-size: 2.4rem;
}

.skill-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 22px;
}

.skill-tabs button {
  border: 0;
  background: var(--card-bg);
  color: var(--ink);
  padding: 16px 24px;
  text-transform: uppercase;
}

.skill-tabs button.active {
  background: var(--accent);
  color: #050505;
}

.skill-adder {
  display: grid;
  grid-template-columns: minmax(180px, 1fr) auto;
  gap: 10px;
  width: min(620px, 100%);
  margin: 0 auto 22px;
}

.skill-adder[hidden] {
  display: none !important;
}

.skill-adder input,
.skill-adder button {
  border: 1px solid var(--line);
  background: var(--card-bg);
  color: var(--ink);
  padding: 13px 14px;
  font: inherit;
}

.skill-adder input::placeholder {
  color: var(--muted);
}

.skill-adder button {
  background: var(--accent);
  color: #050505;
  font-weight: 900;
  text-transform: uppercase;
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.skill-grid[hidden] {
  display: none !important;
}

.skill-grid span {
  position: relative;
  display: grid;
  place-items: center;
  gap: 10px;
  border: 1px solid var(--line);
  padding: 28px 18px;
  color: var(--ink);
  text-align: center;
  font-family: monospace;
  font-weight: 800;
}

.skill-grid i {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border: 1px solid rgba(255, 48, 69, 0.45);
  background: rgba(255, 48, 69, 0.12);
  color: var(--accent);
  font-style: normal;
}

.skill-grid img {
  width: 34px;
  height: 34px;
  object-fit: contain;
  filter: drop-shadow(0 0 10px rgba(255, 48, 69, 0.12));
}

.ay-achievements > div {
  grid-template-columns: repeat(3, 1fr);
}

.ay-achievements article {
  position: relative;
  min-height: 190px;
  display: grid;
  place-items: center;
  text-align: center;
}

.edit-remove,
.section-remove {
  display: none;
}

.live-editing .edit-remove,
.live-editing .section-remove {
  display: inline-grid;
  place-items: center;
  border: 1px solid var(--accent);
  background: rgba(255, 48, 69, 0.16);
  color: var(--accent);
  font-weight: 900;
}

.live-editing .edit-remove {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
}

.live-editing .section-remove {
  margin-bottom: 16px;
  padding: 9px 12px;
  text-transform: uppercase;
}

.ay-achievements h3,
.ay-projects h3,
.ay-resume h3,
.ay-contact h3 {
  margin: 0 0 10px;
  text-transform: uppercase;
}

.lens-carousel {
  overflow: hidden;
  width: 100%;
  border-block: 1px solid rgba(255, 48, 69, 0.16);
  padding: 8px 0;
}

.lens-track {
  display: flex;
  width: max-content;
  gap: 16px;
  animation: lens-scroll 28s linear infinite;
}

.lens-carousel:hover .lens-track {
  animation-play-state: paused;
}

.lens-track .image-slot {
  flex: 0 0 clamp(260px, 34vw, 420px);
  min-height: 250px;
}

.lens-add {
  display: none;
  margin-top: 18px;
  border: 1px solid var(--line);
  background: rgba(255, 48, 69, 0.14);
  color: var(--accent);
  padding: 10px 12px;
  font-weight: 900;
  text-transform: uppercase;
}

.live-editing .lens-add {
  display: inline-flex;
}

@keyframes lens-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.ay-projects {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
}

.project-card {
  position: relative;
  display: grid;
  grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.1fr);
  gap: 28px;
  align-items: stretch;
  border: 1px solid var(--line);
  padding: 20px;
  background: var(--card-bg);
}

.project-card:nth-child(even) .image-slot {
  order: 2;
}

.project-card:nth-child(even) .project-copy {
  order: 1;
}

.project-card .image-slot {
  min-height: 300px;
  height: 100%;
}

.ay-projects p {
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.project-copy {
  display: grid;
  align-content: center;
  gap: 14px;
}

.project-tags,
.project-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ay-projects b {
  border: 1px solid var(--line);
  padding: 6px 9px;
  color: var(--accent);
}

.project-link-item {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.project-actions .live-link,
.project-link-add,
.project-add {
  border: 1px solid var(--line);
  background: rgba(255, 48, 69, 0.14);
  color: var(--accent);
  padding: 10px 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.project-link-add,
.project-add {
  display: none;
}

.live-editing .project-link-add,
.live-editing .project-add {
  display: inline-flex;
}

.project-add {
  margin-top: 18px;
}

.ay-chess blockquote {
  margin: 26px 0 0;
  border-left: 4px solid var(--accent);
  padding-left: 18px;
  color: var(--ink);
  font-size: 1.25rem;
}

.resume-download {
  display: inline-flex;
  margin: 0 0 32px;
  padding: 14px 24px;
  background: var(--accent);
  color: #fff;
  font-family: monospace;
  font-weight: 900;
  text-transform: uppercase;
}

.resume-upload-inline {
  display: inline-flex;
  margin: 0 12px 32px 0;
  padding: 14px 24px;
  border: 1px solid var(--accent);
  background: transparent;
  color: var(--accent);
  font-family: monospace;
  font-weight: 900;
  text-transform: uppercase;
}

.ay-resume > div {
  max-width: 880px;
  margin: 0 auto;
}

.ay-resume article {
  display: grid;
  grid-template-columns: 1fr auto;
  text-align: left;
}

.ay-contact > div {
  grid-template-columns: 1fr 1fr;
}

.about-roles span,
.skill-grid span,
.ay-stats article,
.ay-achievements article,
.ay-chess article,
.ay-resume article,
.ay-contact article,
.project-card {
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.08), transparent 34%),
    var(--soft-bg);
  box-shadow: var(--card-3d-shadow);
}

.ay-resume article {
  grid-template-columns: 1fr;
  gap: 14px;
  align-content: start;
  min-height: 190px;
}

.ay-resume article h3,
.ay-resume article p {
  margin: 0;
}

footer {
  position: relative;
  overflow: hidden;
  padding: 42px 18px;
  border-top: 1px solid var(--line);
  text-align: center;
}

footer > strong,
footer > p,
footer > small {
  position: relative;
  z-index: 1;
}

footer strong {
  display: inline-block;
  color: var(--accent);
}

.footer-blocks {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.footer-blocks span {
  position: absolute;
  width: 11px;
  height: 11px;
  background: var(--accent);
  box-shadow: 0 0 18px rgba(255, 48, 69, 0.5);
  animation: footer-block-jump 1.6s ease-in-out infinite;
}

.footer-blocks span:nth-child(1) { left: 8%; top: 24%; animation-delay: -0.1s; --jump: -18px; }
.footer-blocks span:nth-child(2) { left: 17%; top: 72%; animation-delay: -0.8s; --jump: -26px; }
.footer-blocks span:nth-child(3) { left: 27%; top: 42%; animation-delay: -0.3s; --jump: -14px; }
.footer-blocks span:nth-child(4) { left: 36%; top: 78%; animation-delay: -1.1s; --jump: -30px; }
.footer-blocks span:nth-child(5) { left: 44%; top: 28%; animation-delay: -0.6s; --jump: -20px; }
.footer-blocks span:nth-child(6) { left: 52%; top: 64%; animation-delay: -1.4s; --jump: -24px; }
.footer-blocks span:nth-child(7) { left: 61%; top: 18%; animation-delay: -0.2s; --jump: -16px; }
.footer-blocks span:nth-child(8) { left: 69%; top: 74%; animation-delay: -1s; --jump: -28px; }
.footer-blocks span:nth-child(9) { left: 78%; top: 35%; animation-delay: -0.5s; --jump: -19px; }
.footer-blocks span:nth-child(10) { left: 88%; top: 68%; animation-delay: -1.25s; --jump: -25px; }
.footer-blocks span:nth-child(11) { left: 13%; top: 48%; animation-delay: -1.5s; --jump: -21px; }
.footer-blocks span:nth-child(12) { left: 32%; top: 16%; animation-delay: -0.95s; --jump: -17px; }
.footer-blocks span:nth-child(13) { left: 57%; top: 82%; animation-delay: -0.45s; --jump: -31px; }
.footer-blocks span:nth-child(14) { left: 74%; top: 12%; animation-delay: -1.65s; --jump: -15px; }
.footer-blocks span:nth-child(15) { left: 92%; top: 30%; animation-delay: -0.7s; --jump: -23px; }
.footer-blocks span:nth-child(16) { left: 4%; top: 82%; animation-delay: -1.85s; --jump: -27px; }

@keyframes footer-block-jump {
  0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.2; }
  45% { transform: translateY(var(--jump, -20px)) rotate(12deg); opacity: 0.95; }
}

@media (max-width: 820px) {
  html, body, a, button { cursor: auto; }
  .cursor-dot, .cursor-ring { display: none; }
  .ay-nav {
    grid-template-columns: 1fr;
  }
  .ay-nav nav,
  .ay-socials {
    justify-content: start;
  }
  .ay-nav button,
  .ay-nav .nav-logo-upload {
    justify-self: start;
  }
  .ay-roles,
  .about-grid,
  .ay-stats,
  .ay-achievements > div,
  .skill-grid,
  .ay-projects,
  .ay-chess > div,
  .ay-resume > div,
  .ay-contact > div {
    grid-template-columns: 1fr;
  }
  .project-card {
    grid-template-columns: 1fr;
  }
  .project-card:nth-child(even) .image-slot,
  .project-card:nth-child(even) .project-copy {
    order: initial;
  }
  .ay-hero h1 {
    letter-spacing: 0.02em;
  }
}
`;
}

function buildPortfolioJs() {
  return `function initBlankBuilder() {
  const root = document.querySelector("[data-blank-builder]");
  if (!root) return;
  const canvas = root.querySelector("[data-builder-canvas]");
  const emptyState = root.querySelector("[data-empty-state]");
  const imageInput = root.querySelector("[data-builder-image-input]");
  const bgInput = root.querySelector("[data-builder-bg-input]");
  const bgMediaStatus = root.querySelector("[data-bg-media-status]");
  const layerList = root.querySelector("[data-layer-list]");
  const selectedLabel = root.querySelector("[data-selected-label]");
  const zoomLabel = root.querySelector("[data-zoom-label]");
  const props = Array.from(root.querySelectorAll("[data-prop]"));
  const movingPictureSelect = root.querySelector("[data-moving-picture-select]");
  const shapeSelect = root.querySelector("[data-shape-select]");
  const themeInputs = Array.from(root.querySelectorAll("[data-theme-prop]"));
  const pageInputs = Array.from(root.querySelectorAll("[data-page-prop]"));
  const presetSelect = root.querySelector("[data-style-preset-select]");
  const snap = 12;
  let zoom = 1;
  let selectedId = null;
  let dragState = null;
  let resizeState = null;
  let pendingGalleryIndex = null;
  let copiedStyle = null;
  let history = [];
  let future = [];
  let elements = [];
  let theme = {
    primary: "#167982",
    secondary: "#6cc5bd",
    accent: "#ff7a5c",
    background: "#ffffff",
    surface: "#fffdf8",
    border: "#d9c9b6",
    text: "#171717",
    muted: "#6d665c",
    link: "#167982",
    hover: "#ff7a5c"
  };
  let pageStyle = {
    backgroundType: "solid",
    backgroundValue: "",
    mediaUrl: "",
    mediaName: "",
    opacity: 1,
    blur: 0
  };
  let savedStyles = [];

  const draftKey = "visualout-blank-builder-draft";
  const saved = localStorage.getItem(draftKey);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      elements = Array.isArray(parsed.elements) ? parsed.elements : [];
      zoom = Number(parsed.zoom) || 1;
      theme = Object.assign(theme, parsed.theme || {});
      pageStyle = Object.assign(pageStyle, parsed.pageStyle || {});
      savedStyles = Array.isArray(parsed.savedStyles) ? parsed.savedStyles : [];
    } catch (error) {
      elements = [];
    }
  }

  function uid() {
    return "node-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function pushHistory() {
    history.push(clone(elements));
    if (history.length > 80) history.shift();
    future = [];
  }

  function current() {
    return elements.find((item) => item.id === selectedId) || null;
  }

  function snapValue(value) {
    return canvas.classList.contains("grid-on") ? Math.round(value / snap) * snap : value;
  }

  function sectionItems() {
    return elements.filter((item) => item.type === "section" && !item.hidden).map((item) => {
      item.sectionId = sectionIdFromName(item.text);
      return item;
    });
  }

  function sectionIdFromName(name) {
    return String(name || "section").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
  }

  function defaultElement(type) {
    const base = {
      id: uid(),
      type,
      x: 120 + elements.length * 24,
      y: 120 + elements.length * 24,
      w: 320,
      h: 90,
      rotation: 0,
      radius: 0,
      text: "New layer",
      color: theme.text,
      background: theme.surface,
      borderColor: theme.border,
      borderWidth: 0,
      fontFamily: "Inter, sans-serif",
      fontSize: 28,
      fontWeight: "800",
      align: "left",
      href: "",
      fit: "cover",
      src: "",
      opacity: 1,
      blur: 0,
      shadow: "none",
      glowColor: "#ff7a5c",
      scale: 1,
      hoverColor: "#ff7a5c",
      animation: "none",
      padding: 8,
      letterSpacing: 0,
      lineHeight: 1.2,
      fontStyle: "normal",
      textTransform: "none",
      highlight: "#fff4a3",
      borderStyle: "solid",
      gradient: "",
      googleFont: "",
      shape: "rectangle",
      galleryMode: "carousel",
      galleryItems: [],
      locked: false,
      hidden: false
    };
    if (type === "heading") return Object.assign(base, { text: "Your headline", w: 640, h: 120, fontSize: 72, fontWeight: "800" });
    if (type === "paragraph") return Object.assign(base, { text: "Write a short paragraph here.", w: 480, h: 130, fontSize: 22, fontWeight: "400", color: theme.muted });
    if (type === "quote") return Object.assign(base, { text: "A quote or personal note.", w: 460, h: 120, fontSize: 30, fontWeight: "600", color: theme.text, background: theme.surface, radius: 22 });
    if (type === "label") return Object.assign(base, { text: "Label", w: 190, h: 46, fontSize: 14, fontWeight: "800", color: theme.accent });
    if (type === "image") return Object.assign(base, { text: "Click to upload image", w: 320, h: 240, radius: 18, borderWidth: 1, background: "#f1eee7" });
    if (type === "button") return Object.assign(base, { text: "Button", w: 180, h: 58, radius: 999, background: theme.primary, color: "#ffffff", fontSize: 18, align: "center", hoverColor: theme.hover, href: "https://example.com" });
    if (type === "link") return Object.assign(base, { text: "Link box", w: 220, h: 80, background: "#e8f4f5", borderWidth: 1, href: "https://example.com", color: theme.link });
    if (type === "nav") return Object.assign(base, { text: "LOGO", x: 80, y: 40, w: 980, h: 72, radius: 18, background: "rgba(255,255,255,0.86)", borderWidth: 1, fontSize: 18 });
    if (type === "section") return Object.assign(base, { text: "About", x: 0, y: 520 + elements.length * 80, w: 1600, h: 8, sectionId: "about", fontSize: 14, color: "transparent", background: "transparent", borderWidth: 0 });
    if (type === "gallery") return Object.assign(base, { text: "Moving pictures", w: 620, h: 260, radius: 24, background: "transparent", galleryMode: movingPictureSelect?.value || "carousel" });
    if (type === "shape") {
      const chosen = shapeSelect?.value || "rectangle";
      return Object.assign(base, { text: chosen, w: 220, h: 160, background: theme.accent, borderWidth: 0, shape: chosen, radius: chosen === "circle" ? 999 : 24 });
    }
    return base;
  }

  function clipForShape(shape) {
    if (shape === "circle") return "circle(50% at 50% 50%)";
    if (shape === "diamond") return "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)";
    if (shape === "triangle") return "polygon(50% 0, 100% 100%, 0 100%)";
    if (shape === "blob") return "polygon(22% 4%, 74% 0, 100% 34%, 86% 87%, 38% 100%, 0 72%, 7% 24%)";
    if (shape === "star") return "polygon(50% 0%, 61% 34%, 98% 35%, 68% 56%, 79% 91%, 50% 70%, 21% 91%, 32% 56%, 2% 35%, 39% 34%)";
    return "";
  }

  function renderNode(item) {
    const node = document.createElement("div");
    node.className = "builder-node" + (item.id === selectedId ? " is-selected" : "") + (item.locked ? " is-locked" : "") + (item.hidden ? " is-hidden" : "");
    node.dataset.id = item.id;
    node.style.left = item.x + "px";
    node.style.top = item.y + "px";
    node.style.width = item.w + "px";
    node.style.height = item.h + "px";
    node.style.transform = "rotate(" + (item.rotation || 0) + "deg) scale(" + (item.scale || 1) + ")";
    node.style.zIndex = String(elements.indexOf(item) + 1);
    if (item.animation && item.animation !== "none") node.classList.add("anim-" + item.animation);
    if (item.hidden) node.style.display = "none";

    if (item.googleFont) loadGoogleFont(item.googleFont);
    const shadowValue = item.shadow === "soft" ? "0 16px 40px rgba(28,25,20,0.16)" : item.shadow === "deep" ? "0 28px 70px rgba(28,25,20,0.28)" : item.shadow === "glow" ? "0 0 32px " + item.glowColor : "none";
    const fill = item.gradient || item.background;
    const clip = clipForShape(item.shape);
    const common = "border-radius:" + (item.radius || 0) + "px;border:" + (item.borderWidth || 0) + "px " + (item.borderStyle || "solid") + " " + item.borderColor + ";background:" + fill + ";color:" + item.color + ";font-family:" + (item.googleFont ? "'" + item.googleFont + "', " + item.fontFamily : item.fontFamily) + ";font-size:" + item.fontSize + "px;font-weight:" + item.fontWeight + ";font-style:" + (item.fontStyle || "normal") + ";text-align:" + item.align + ";letter-spacing:" + (item.letterSpacing || 0) + "px;line-height:" + (item.lineHeight || 1.2) + ";text-transform:" + (item.textTransform || "none") + ";opacity:" + (item.opacity ?? 1) + ";filter:blur(" + (item.blur || 0) + "px);box-shadow:" + shadowValue + ";clip-path:" + clip + ";--node-hover:" + (item.hoverColor || theme.hover) + ";";
    if (["heading", "paragraph", "quote", "label"].includes(item.type)) {
      node.innerHTML = '<div class="builder-node-text builder-node-surface" style="' + common + 'justify-content:' + (item.align === "center" ? "center" : item.align === "right" ? "flex-end" : "flex-start") + ';padding:' + (item.padding ?? 8) + 'px;">' + escapeText(item.text) + '</div>';
    } else if (item.type === "image") {
      const media = item.src
        ? item.mediaKind === "video"
          ? '<video src="' + item.src + '" autoplay muted loop playsinline style="width:100%;height:100%;object-fit:' + item.fit + ';"></video>'
          : '<img alt="" src="' + item.src + '" style="object-fit:' + item.fit + ';">'
        : '<span>' + escapeText(item.text) + '</span>';
      node.innerHTML = '<button type="button" class="builder-node-image builder-node-surface" style="' + common + '">' + media + '</button>';
    } else if (item.type === "button") {
      node.innerHTML = '<a class="builder-node-button builder-node-surface" href="' + escapeAttr(item.href || "#") + '" style="' + common + 'text-decoration:none;">' + escapeText(item.text) + '</a>';
    } else if (item.type === "link") {
      node.innerHTML = '<a class="builder-node-link builder-node-surface" href="' + escapeAttr(item.href || "#") + '" style="' + common + 'display:grid;place-items:center;text-decoration:none;">' + escapeText(item.text) + '</a>';
    } else if (item.type === "nav") {
      const links = sectionItems().map((section) => '<a href="#' + escapeAttr(section.sectionId || section.text.toLowerCase().replace(/\\s+/g, "-")) + '">' + escapeText(section.text) + '</a>').join("");
      node.innerHTML = '<nav class="builder-node-nav builder-node-surface" style="' + common + '"><span>' + escapeText(item.text) + '</span><div>' + links + '</div></nav>';
    } else if (item.type === "section") {
      item.sectionId = sectionIdFromName(item.text);
      node.id = item.sectionId;
      node.innerHTML = '<div class="builder-node-section builder-node-surface" title="' + escapeAttr(item.text) + '" style="' + common + '"></div>';
    } else if (item.type === "gallery") {
      node.innerHTML = renderGallery(item, common);
    } else if (item.type === "shape") {
      node.innerHTML = '<div class="builder-node-shape builder-node-surface" style="' + common + '"></div>';
    }
    if (!item.locked && item.id === selectedId) {
      node.innerHTML += '<span class="resize-handle" data-resize-handle></span>';
    }
    canvas.appendChild(node);
  }

  function renderGallery(item, common) {
    const items = item.galleryItems?.length ? item.galleryItems : ["", "", "", "", ""];
    const cards = items.map((src, index) => '<button type="button" class="builder-gallery-card" data-gallery-index="' + index + '">' + (src ? '<img alt="" src="' + src + '">' : 'Add picture') + '</button>').join("");
    return '<div class="builder-gallery builder-gallery-' + (item.galleryMode || "carousel") + '" style="' + common + '">' +
      '<div class="builder-gallery-track">' + cards + cards + '</div>' +
      '</div>';
  }

  function render() {
    applyTheme();
    applyPageStyle();
    Array.from(canvas.querySelectorAll(".builder-node")).forEach((node) => node.remove());
    elements.forEach(renderNode);
    emptyState.hidden = elements.length > 0;
    canvas.style.setProperty("--builder-zoom", zoom);
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    renderLayers();
    renderStylePresets();
    syncProps();
  }

  function applyTheme() {
    document.body.style.setProperty("--blank-accent", theme.primary);
    document.body.style.setProperty("--blank-canvas-bg", theme.background);
    document.body.style.setProperty("--blank-panel", theme.surface);
    document.body.style.setProperty("--blank-line", theme.border);
    document.body.style.setProperty("--blank-ink", theme.text);
    document.body.style.setProperty("--blank-muted", theme.muted);
    canvas.style.setProperty("--site-primary", theme.primary);
    canvas.style.setProperty("--site-secondary", theme.secondary);
    canvas.style.setProperty("--site-accent", theme.accent);
    canvas.style.setProperty("--site-bg", theme.background);
    canvas.style.setProperty("--site-surface", theme.surface);
    canvas.style.setProperty("--site-border", theme.border);
    canvas.style.setProperty("--site-text", theme.text);
    canvas.style.setProperty("--site-muted", theme.muted);
    canvas.style.setProperty("--site-link", theme.link);
    canvas.style.setProperty("--site-hover", theme.hover);
    themeInputs.forEach((input) => input.value = theme[input.dataset.themeProp] || "#000000");
  }

  function applyPageStyle() {
    let video = canvas.querySelector("[data-page-video]");
    if (video) video.remove();
    let background = theme.background;
    if (pageStyle.backgroundType === "gradient" && pageStyle.backgroundValue) background = pageStyle.backgroundValue;
    if (pageStyle.backgroundType === "pattern") background = (pageStyle.backgroundValue || "radial-gradient(circle, rgba(0,0,0,0.08) 1px, transparent 1px)") + ", " + theme.background;
    if (pageStyle.backgroundType === "image" && pageStyle.mediaUrl) background = "linear-gradient(rgba(255,255,255," + (1 - Number(pageStyle.opacity || 1)) + "), rgba(255,255,255," + (1 - Number(pageStyle.opacity || 1)) + ")), url('" + pageStyle.mediaUrl + "')";
    if (pageStyle.backgroundType === "video" && pageStyle.mediaUrl) {
      video = document.createElement("video");
      video.dataset.pageVideo = "true";
      video.src = pageStyle.mediaUrl;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.style.opacity = String(pageStyle.opacity ?? 1);
      canvas.prepend(video);
      background = theme.background;
    }
    const gridPrefix = canvas.classList.contains("grid-on")
      ? "linear-gradient(rgba(22, 121, 130, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 121, 130, 0.08) 1px, transparent 1px), "
      : "";
    canvas.style.background = gridPrefix + background;
    canvas.style.backgroundSize = canvas.classList.contains("grid-on")
      ? "24px 24px, 24px 24px, " + (pageStyle.backgroundType === "pattern" ? "24px 24px, auto" : pageStyle.backgroundType === "image" ? "cover" : "auto")
      : pageStyle.backgroundType === "pattern" ? "24px 24px, auto" : pageStyle.backgroundType === "image" ? "cover" : "auto";
    canvas.style.backdropFilter = "blur(" + (pageStyle.blur || 0) + "px)";
    pageInputs.forEach((input) => input.value = pageStyle[input.dataset.pageProp] ?? "");
    if (bgMediaStatus) {
      bgMediaStatus.textContent = pageStyle.mediaName ? "Uploaded: " + pageStyle.mediaName : "No background media uploaded";
    }
  }

  function renderStylePresets() {
    if (!presetSelect) return;
    presetSelect.innerHTML = '<option value="">Saved styles</option>' + savedStyles.map((style, index) => '<option value="' + index + '">' + escapeText(style.name) + '</option>').join("");
  }

  function renderLayers() {
    layerList.innerHTML = "";
    elements.slice().reverse().forEach((item) => {
      const row = document.createElement("div");
      row.className = "blank-layer-item" + (item.id === selectedId ? " is-active" : "");
      row.innerHTML = '<span>' + escapeText(item.text || item.type) + '</span><button type="button" data-layer-up="' + item.id + '">Up</button><button type="button" data-layer-down="' + item.id + '">Down</button>';
      row.addEventListener("click", () => select(item.id));
      layerList.appendChild(row);
    });
  }

  function syncProps() {
    const item = current();
    selectedLabel.textContent = item ? item.type + ": " + (item.text || item.id) : "No layer selected";
    props.forEach((input) => {
      input.disabled = !item;
      if (!item) {
        input.value = "";
        return;
      }
      input.value = item[input.dataset.prop] ?? "";
    });
  }

  function select(id) {
    selectedId = id;
    render();
  }

  function updateSelected(patch, record = true) {
    const item = current();
    if (!item || item.locked) return;
    if (record) pushHistory();
    Object.assign(item, patch);
    render();
  }

  function add(type) {
    pushHistory();
    const item = defaultElement(type);
    elements.push(item);
    selectedId = item.id;
    render();
  }

  function escapeText(value) {
    return String(value ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]));
  }

  function escapeAttr(value) {
    return escapeText(value).replace(/"/g, "&quot;");
  }

  function loadGoogleFont(name) {
    const clean = String(name || "").trim();
    if (!clean) return;
    const id = "font-" + clean.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (document.getElementById(id)) return;
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(clean).replace(/%20/g, "+") + ":wght@400;600;800&display=swap";
    document.head.appendChild(link);
  }

  root.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-element]");
    if (addButton) {
      add(addButton.dataset.addElement);
      return;
    }
    const movingButton = event.target.closest("[data-add-moving-picture]");
    if (movingButton) {
      add("gallery");
      return;
    }
    const shapeButton = event.target.closest("[data-add-shape]");
    if (shapeButton) {
      add("shape");
      return;
    }
    const action = event.target.closest("[data-builder-action]");
    if (action) {
      runAction(action.dataset.builderAction);
      return;
    }
    const layerUp = event.target.closest("[data-layer-up]");
    const layerDown = event.target.closest("[data-layer-down]");
    if (layerUp || layerDown) {
      event.stopPropagation();
      const id = (layerUp || layerDown).dataset.layerUp || (layerUp || layerDown).dataset.layerDown;
      moveLayer(id, Boolean(layerUp));
      return;
    }
    const node = event.target.closest(".builder-node");
    if (node && !document.body.classList.contains("builder-preview")) {
      event.preventDefault();
      select(node.dataset.id);
      const galleryCard = event.target.closest("[data-gallery-index]");
      if (current()?.type === "gallery" && galleryCard) {
        pendingGalleryIndex = Number(galleryCard.dataset.galleryIndex);
        imageInput.click();
        return;
      }
      if (current()?.type === "image" && event.target.closest(".builder-node-image")) {
        imageInput.click();
      }
    }
  });

  canvas.addEventListener("pointerdown", (event) => {
    const node = event.target.closest(".builder-node");
    if (!node || document.body.classList.contains("builder-preview")) return;
    const item = elements.find((entry) => entry.id === node.dataset.id);
    if (!item || item.locked) return;
    select(item.id);
    pushHistory();
    if (event.target.matches("[data-resize-handle]")) {
      resizeState = { id: item.id, startX: event.clientX, startY: event.clientY, w: item.w, h: item.h };
    } else {
      dragState = { id: item.id, startX: event.clientX, startY: event.clientY, x: item.x, y: item.y };
    }
    event.preventDefault();
    node.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!dragState && !resizeState) return;
    const state = dragState || resizeState;
    const item = elements.find((entry) => entry.id === state.id);
    if (!item) return;
    const dx = (event.clientX - state.startX) / zoom;
    const dy = (event.clientY - state.startY) / zoom;
    if (dragState) {
      item.x = snapValue(state.x + dx);
      item.y = snapValue(state.y + dy);
    } else {
      item.w = Math.max(28, snapValue(state.w + dx));
      item.h = Math.max(24, snapValue(state.h + dy));
    }
    render();
  });

  canvas.addEventListener("pointerup", () => {
    if (dragState || resizeState) {
      dragState = null;
      resizeState = null;
    }
  });

  props.forEach((input) => {
    input.addEventListener("input", () => {
      const key = input.dataset.prop;
      const numeric = ["x", "y", "w", "h", "rotation", "radius", "fontSize", "borderWidth", "opacity", "blur", "scale", "letterSpacing", "lineHeight", "padding"].includes(key);
      updateSelected({ [key]: numeric ? Number(input.value) : input.value }, true);
    });
  });

  themeInputs.forEach((input) => {
    input.addEventListener("input", () => {
      theme[input.dataset.themeProp] = input.value;
      applyThemeToElements();
      applyTheme();
      render();
    });
  });

  pageInputs.forEach((input) => {
    input.addEventListener("input", () => {
      const key = input.dataset.pageProp;
      pageStyle[key] = ["opacity", "blur"].includes(key) ? Number(input.value) : input.value;
      applyPageStyle();
    });
  });

  imageInput.addEventListener("change", () => {
    const file = imageInput.files && imageInput.files[0];
    const item = current();
    if (!file || !item) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (item.type === "gallery" && pendingGalleryIndex !== null) {
        const galleryItems = item.galleryItems?.slice() || ["", "", "", "", ""];
        galleryItems[pendingGalleryIndex] = reader.result;
        pendingGalleryIndex = null;
        updateSelected({ galleryItems }, true);
      } else {
        updateSelected({ src: reader.result, text: file.name, mediaKind: file.type.startsWith("video/") ? "video" : "image" }, true);
      }
    };
    reader.readAsDataURL(file);
    imageInput.value = "";
  });

  bgInput?.addEventListener("change", () => {
    const file = bgInput.files && bgInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pushHistory();
      const item = Object.assign(defaultElement("image"), {
        text: file.name,
        src: reader.result,
        mediaKind: file.type.startsWith("video/") ? "video" : "image",
        x: 0,
        y: 0,
        w: 900,
        h: 520,
        radius: 0,
        borderWidth: 0,
        background: "transparent",
        fit: "cover"
      });
      elements.unshift(item);
      selectedId = item.id;
      pageStyle.mediaName = file.name;
      if (bgMediaStatus) bgMediaStatus.textContent = "Added as resizable layer: " + file.name;
      render();
    };
    reader.readAsDataURL(file);
    bgInput.value = "";
  });

  function moveLayer(id, up) {
    const index = elements.findIndex((item) => item.id === id);
    if (index < 0) return;
    const next = up ? index + 1 : index - 1;
    if (next < 0 || next >= elements.length) return;
    pushHistory();
    const item = elements.splice(index, 1)[0];
    elements.splice(next, 0, item);
    render();
  }

  function runAction(name) {
    const item = current();
    if (name === "undo" && history.length) {
      future.push(clone(elements));
      elements = history.pop();
      selectedId = elements.some((entry) => entry.id === selectedId) ? selectedId : null;
      render();
    } else if (name === "redo" && future.length) {
      history.push(clone(elements));
      elements = future.pop();
      render();
    } else if (name === "zoom-in") {
      zoom = Math.min(2, zoom + 0.1);
      render();
    } else if (name === "zoom-out") {
      zoom = Math.max(0.35, zoom - 0.1);
      render();
    } else if (name === "grid") {
      canvas.classList.toggle("grid-on");
      applyPageStyle();
    } else if (name === "theme") {
      document.body.classList.toggle("dark-builder");
    } else if (name === "save") {
      localStorage.setItem(draftKey, JSON.stringify({ elements, zoom, theme, pageStyle, savedStyles }));
      selectedLabel.textContent = "Draft saved";
    } else if (name === "export-json") {
      const blob = new Blob([JSON.stringify({ elements, zoom, theme, pageStyle, savedStyles }, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "blank-template.json";
      link.click();
      URL.revokeObjectURL(link.href);
    } else if (name === "preview") {
      document.body.classList.toggle("builder-preview");
    } else if (name === "upload-image" && item && item.type === "image") {
      imageInput.click();
    } else if (name === "upload-background") {
      bgInput?.click();
    } else if (name === "duplicate" && item) {
      pushHistory();
      const copy = Object.assign(clone(item), { id: uid(), x: item.x + 28, y: item.y + 28 });
      elements.push(copy);
      selectedId = copy.id;
      render();
    } else if (name === "lock" && item) {
      updateSelected({ locked: !item.locked }, true);
    } else if (name === "hide" && item) {
      updateSelected({ hidden: !item.hidden }, true);
    } else if (name === "copy-style" && item) {
      copiedStyle = pickStyle(item);
      selectedLabel.textContent = "Style copied";
    } else if (name === "paste-style" && item && copiedStyle) {
      updateSelected(clone(copiedStyle), true);
    } else if (name === "save-style" && item) {
      const nameValue = "Style " + (savedStyles.length + 1);
      savedStyles.push({ name: nameValue, style: pickStyle(item) });
      renderStylePresets();
      selectedLabel.textContent = "Style saved";
    } else if (name === "apply-style" && item && presetSelect && presetSelect.value !== "") {
      const saved = savedStyles[Number(presetSelect.value)];
      if (saved) updateSelected(clone(saved.style), true);
    } else if (name === "delete" && item) {
      pushHistory();
      elements = elements.filter((entry) => entry.id !== item.id);
      selectedId = null;
      render();
    }
  }

  function pickStyle(item) {
    const keys = ["radius", "color", "background", "borderColor", "borderWidth", "borderStyle", "fontFamily", "fontSize", "fontWeight", "fontStyle", "align", "opacity", "blur", "shadow", "glowColor", "scale", "hoverColor", "animation", "padding", "letterSpacing", "lineHeight", "textTransform", "highlight", "gradient", "fit"];
    return keys.reduce((style, key) => {
      style[key] = item[key];
      return style;
    }, {});
  }

  root.querySelectorAll("[data-theme-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const presets = {
        clean: { primary: "#167982", secondary: "#6cc5bd", accent: "#ff7a5c", background: "#ffffff", surface: "#fffdf8", border: "#d9c9b6", text: "#171717", muted: "#6d665c", link: "#167982", hover: "#ff7a5c" },
        dark: { primary: "#7dd3fc", secondary: "#a78bfa", accent: "#fb7185", background: "#0f172a", surface: "#172033", border: "#334155", text: "#f8fafc", muted: "#cbd5e1", link: "#7dd3fc", hover: "#fb7185" },
        warm: { primary: "#b45309", secondary: "#f59e0b", accent: "#ef4444", background: "#fff7ed", surface: "#fffbeb", border: "#fed7aa", text: "#2f1b0c", muted: "#7c5e45", link: "#b45309", hover: "#ef4444" }
      };
      theme = Object.assign(theme, presets[button.dataset.themePreset] || presets.clean);
      applyThemeToElements();
      render();
    });
  });

  function applyThemeToElements() {
    elements.forEach((item) => {
      if (["heading", "quote", "label", "section", "nav"].includes(item.type)) item.color = theme.text;
      if (item.type === "paragraph") item.color = theme.muted;
      if (item.type === "button") {
        item.background = theme.primary;
        item.color = "#ffffff";
        item.hoverColor = theme.hover;
      }
      if (item.type === "link") item.color = theme.link;
      if (["quote", "nav"].includes(item.type)) item.background = theme.surface;
      item.borderColor = theme.border;
    });
  }

  render();
}

if (document.body.classList.contains("blank")) {
  initBlankBuilder();
}

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
function repairSavedText(value) {
  return String(value)
    .replaceAll("COCOMPETITIVE", "COMPETITIVE")
    .replaceAll("FUFULL", "FULL")
    .replaceAll("ANANDROID", "ANDROID")
    .replaceAll("MAMACHINE", "MACHINE")
    .replaceAll("OPOPEN", "OPEN")
    .replaceAll("PRPROMPT", "PROMPT")
    .replaceAll("ACTIVITITIES", "ACTIVITIES")
    .replaceAll("COCompetitive", "Competitive")
    .replaceAll("FUFull", "Full")
    .replaceAll("ANAndroid", "Android")
    .replaceAll("MAMachine", "Machine")
    .replaceAll("OPOpen", "Open")
    .replaceAll("PRPrompt", "Prompt");
}

function repairVisibleText() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const fixed = repairSavedText(node.nodeValue);
    if (fixed !== node.nodeValue) node.nodeValue = fixed;
  });
}

repairVisibleText();

function updateLiveTimes() {
  document.querySelectorAll("[data-live-time]").forEach((node) => {
    const timeZone = node.dataset.timeZone || "Asia/Kolkata";
    node.textContent = new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone
    }).format(new Date()).toLowerCase();
  });
}

updateLiveTimes();
window.setInterval(updateLiveTimes, 30000);

function initAdityaGlobes() {
  const canvases = document.querySelectorAll(".earth-canvas");
  if (!canvases.length) return;

  canvases.forEach((canvas) => {
    const context = canvas.getContext("2d");
    if (!context) return;

    let seed = 42;
    function random() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    const points = [];
    function lonDistance(a, b) {
      return Math.abs((((a - b + 540) % 360) - 180));
    }

    function inEllipse(lonDeg, latDeg, lon, lat, rx, ry, ragged = 0) {
      const edge = 1 + Math.sin((lonDeg + latDeg) * 0.22) * ragged + Math.cos(latDeg * 0.31) * ragged;
      return Math.pow(lonDistance(lonDeg, lon) / rx, 2) + Math.pow((latDeg - lat) / ry, 2) < edge;
    }

    function inTaper(lonDeg, latDeg, shape) {
      const progress = (shape.top - latDeg) / shape.height;
      if (progress < 0 || progress > 1) return false;
      const width = shape.topWidth + (shape.bottomWidth - shape.topWidth) * progress;
      const centerLon = shape.lon + shape.lean * progress;
      const raggedEdge = Math.sin(progress * Math.PI * 7 + shape.lon) * 2.8;
      return lonDistance(lonDeg, centerLon) < width * 0.5 + raggedEdge;
    }

    function isLand(lonDeg, latDeg) {
      return (
        inEllipse(lonDeg, latDeg, -108, 48, 46, 22, 0.12) ||
        inEllipse(lonDeg, latDeg, -95, 22, 24, 14, 0.16) ||
        inTaper(lonDeg, latDeg, { lon: -66, top: 12, height: 64, topWidth: 30, bottomWidth: 9, lean: 12 }) ||
        inEllipse(lonDeg, latDeg, 13, 50, 36, 14, 0.14) ||
        inEllipse(lonDeg, latDeg, 22, 6, 30, 44, 0.18) ||
        inEllipse(lonDeg, latDeg, 78, 38, 72, 25, 0.16) ||
        inEllipse(lonDeg, latDeg, 92, 11, 36, 20, 0.2) ||
        inTaper(lonDeg, latDeg, { lon: 78, top: 30, height: 46, topWidth: 20, bottomWidth: 6, lean: 8 }) ||
        inEllipse(lonDeg, latDeg, 136, -25, 24, 12, 0.16) ||
        inEllipse(lonDeg, latDeg, 150, 56, 28, 12, 0.14) ||
        inEllipse(lonDeg, latDeg, -42, 72, 34, 8, 0.1)
      );
    }

    for (let latDeg = -74; latDeg <= 76; latDeg += 3.75) {
      for (let lonDeg = -180; lonDeg < 180; lonDeg += 3.75) {
        if (!isLand(lonDeg, latDeg) || random() < 0.08) continue;
        points.push({
          lon: lonDeg * Math.PI / 180,
          lat: latDeg * Math.PI / 180
        });
      }
    }

    function draw(time) {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(240, Math.floor(rect.width * dpr));
      const height = Math.max(240, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.49;
      const rotation = time * 0.00026;

      context.clearRect(0, 0, width, height);

      const sphere = context.createRadialGradient(cx - radius * 0.38, cy - radius * 0.34, radius * 0.08, cx, cy, radius);
      sphere.addColorStop(0, "rgba(255, 255, 255, 0.74)");
      sphere.addColorStop(0.34, "rgba(255, 232, 210, 0.82)");
      sphere.addColorStop(0.74, "rgba(255, 214, 184, 0.74)");
      sphere.addColorStop(1, "rgba(255, 246, 238, 0.44)");
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.fillStyle = sphere;
      context.fill();

      context.save();
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.clip();

      function projectPoint(point, spin) {
        const lon = point.lon + spin;
        const cosLat = Math.cos(point.lat);
        const rawX = Math.cos(lon) * cosLat;
        const rawY = Math.sin(point.lat);
        const rawZ = Math.sin(lon) * cosLat;
        const tilt = -0.34;
        const y3 = rawY * Math.cos(tilt) - rawZ * Math.sin(tilt);
        const z3 = rawY * Math.sin(tilt) + rawZ * Math.cos(tilt);
        if (z3 < -0.035) return null;

        const dotRadius = radius * 1.005;
        const x = cx + rawX * dotRadius;
        const y = cy - y3 * dotRadius;
        const radialDistance = Math.hypot(rawX, y3);
        const limbFade = Math.max(0, Math.min(1, (1 - radialDistance) / 0.28));
        return { x, y, z3, limbFade };
      }

      points.forEach((point) => {
        const projected = projectPoint(point, rotation);
        if (!projected) return;
        const alpha = Math.max(0.48, Math.min(0.82, 0.58 + projected.limbFade * 0.18 + projected.z3 * 0.08));

        context.beginPath();
        context.arc(projected.x, projected.y, 0.58 * dpr, 0, Math.PI * 2);
        context.fillStyle = "rgba(28, 23, 21, " + alpha + ")";
        context.fill();
      });

      context.restore();

      const glow = context.createRadialGradient(cx - radius * 0.32, cy - radius * 0.32, radius * 0.14, cx, cy, radius);
      glow.addColorStop(0, "rgba(255,255,255,0.24)");
      glow.addColorStop(0.72, "rgba(255,255,255,0.03)");
      glow.addColorStop(0.9, "rgba(255,255,255,0.2)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.fillStyle = glow;
      context.fill();

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  });
}

initAdityaGlobes();

window.addEventListener("mousemove", (event) => {
  if (!dot || !ring) return;
  dot.style.left = event.clientX + "px";
  dot.style.top = event.clientY + "px";
  ring.style.left = event.clientX + "px";
  ring.style.top = event.clientY + "px";
});

document.querySelectorAll("a, button").forEach((item) => {
  item.addEventListener("mouseenter", () => dot?.classList.add("is-hovering"));
  item.addEventListener("mouseleave", () => dot?.classList.remove("is-hovering"));
});

document.querySelectorAll("[data-type-name]").forEach((heading) => {
  const name = heading.querySelector("[data-edit-field='name']");
  if (!name) return;
  let typingTimer = null;
  let fullName = name.textContent.trim() || "ARIA VEGA";
  let isTyping = false;
  const typeName = () => {
    if (document.activeElement === name) return;
    clearInterval(typingTimer);
    isTyping = true;
    name.textContent = "";
    let index = 0;
    typingTimer = setInterval(() => {
      name.textContent = fullName.slice(0, index + 1);
      index += 1;
      if (index >= fullName.length) {
        clearInterval(typingTimer);
        isTyping = false;
      }
    }, 58);
  };
  heading.addEventListener("mouseenter", typeName);
  name.addEventListener("input", () => {
    if (isTyping) return;
    fullName = name.textContent.trim() || fullName;
  });
  name.addEventListener("focus", () => {
    clearInterval(typingTimer);
    isTyping = false;
    name.textContent = fullName;
  });
});

document.querySelectorAll('.ay-nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const skillCatalog = {
  languages: {
    "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "SQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg",
    "C": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
    "Kotlin": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    "Go": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
    "Rust": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
    "PHP": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    "Dart": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
    "Swift": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
    "Bash": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg"
  },
  frameworks: {
    "React": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "Express": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    "Tailwind": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    "Firebase": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg",
    "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    "Redux": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
    "Vite": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    "Django": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
    "Flask": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
    "Spring": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    "Flutter": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    "Prisma": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
    "Socket.IO": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
    "Three.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg"
  },
  tools: {
    "GitHub": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    "Postman": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
    "REST APIs": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    "Figma": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
    "Vercel": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
    "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    "Linux": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    "Chrome DevTools": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg",
    "NPM": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
    "Webpack": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/webpack/webpack-original.svg",
    "Netlify": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/netlify/netlify-original.svg",
    "Supabase": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    "Notion": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg",
    "Jira": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
    "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
  }
};

function initialsForSkill(name) {
  return name.split(/\\s+/).map((word) => word[0] || "").join("").slice(0, 3).toUpperCase();
}

function addSkill(category, rawName) {
  const name = rawName.trim();
  if (!name) return;
  const panel = document.querySelector('[data-skill-panel="' + category + '"]');
  if (!panel) return;
  const box = document.createElement("span");
  const remove = document.createElement("button");
  remove.className = "edit-remove";
  remove.type = "button";
  remove.textContent = "x";
  const iconWrap = document.createElement("i");
  const icon = skillCatalog[category]?.[name];
  if (icon) {
    const img = document.createElement("img");
    img.src = icon;
    img.alt = name + " logo";
    img.loading = "lazy";
    iconWrap.appendChild(img);
  } else {
    iconWrap.textContent = initialsForSkill(name);
  }
  const label = document.createElement("b");
  label.contentEditable = "true";
  label.textContent = name;
  label.addEventListener("input", sendEditedBody);
  box.append(remove, iconWrap, label);
  panel.appendChild(box);
  sendEditedBody();
}

function showSkillPanel(name) {
  document.querySelectorAll("[data-skill-tab]").forEach((item) => {
    item.classList.toggle("active", item.dataset.skillTab === name);
  });
  document.querySelectorAll("[data-skill-adder]").forEach((adder) => {
    adder.hidden = adder.dataset.skillAdder !== name;
  });
  document.querySelectorAll("[data-skill-panel]").forEach((panel) => {
    const isActive = panel.dataset.skillPanel === name;
    panel.hidden = !isActive;
    panel.style.display = isActive ? "grid" : "none";
  });
}

document.querySelectorAll("[data-skill-tab]").forEach((button) => {
  button.addEventListener("click", () => showSkillPanel(button.dataset.skillTab));
});

const activeSkillTab = document.querySelector("[data-skill-tab].active") || document.querySelector("[data-skill-tab]");
if (activeSkillTab) showSkillPanel(activeSkillTab.dataset.skillTab);

function rebuildLensCarousel() {
  const track = document.querySelector(".lens-track");
  if (!track) return;
  track.querySelectorAll(".lens-clone").forEach((clone) => clone.remove());
  const originals = Array.from(track.children).filter((item) => !item.classList.contains("lens-clone"));
  originals.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.classList.add("lens-clone");
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });
}

rebuildLensCarousel();

document.querySelectorAll("[data-add-skill]").forEach((button) => {
  button.addEventListener("click", () => {
    const adder = button.closest("[data-skill-adder]");
    const input = adder?.querySelector("input");
    addSkill(button.dataset.addSkill, input?.value || "");
    if (input) input.value = "";
  });
});

document.querySelectorAll("[data-skill-adder] input").forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const adder = input.closest("[data-skill-adder]");
    addSkill(adder?.dataset.skillAdder || "languages", input.value);
    input.value = "";
  });
});

document.querySelectorAll("[data-upload-slot]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (button.classList.contains("lens-clone")) return;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "upload-image", slot: button.dataset.uploadSlot }, "*");
    }
  });
});

document.querySelectorAll("[data-upload-resume]").forEach((button) => {
  button.addEventListener("click", (event) => {
    if (event.target.closest('[contenteditable="true"]')) return;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "upload-resume" }, "*");
    }
  });
});

document.querySelectorAll("[data-scroll-target]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const cue = card.querySelector(".hover-cue");
    if (!cue) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--cue-x", event.clientX - rect.left + "px");
    card.style.setProperty("--cue-y", event.clientY - rect.top + "px");
  });

  card.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    const target = document.querySelector(card.dataset.scrollTarget);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll("[data-social-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!document.body.classList.contains("live-editing")) return;
    event.stopPropagation();
    event.preventDefault();
    const label = link.dataset.socialLink || link.textContent.trim() || "link";
    const next = window.prompt("Add " + label + " link", link.getAttribute("href") || "");
    if (next === null) return;
    link.setAttribute("href", label.toLowerCase().includes("email") && !next.startsWith("mailto:") ? "mailto:" + next : next);
    sendEditedBody();
  });
});

document.addEventListener("click", (event) => {
  const socialLink = event.target.closest("[data-social-link]");
  if (socialLink && document.body.classList.contains("live-editing")) {
    event.preventDefault();
    const label = socialLink.dataset.socialLink || socialLink.textContent.trim() || "link";
    const next = window.prompt("Add " + label + " link", socialLink.getAttribute("href") || "");
    if (next === null) return;
    socialLink.setAttribute("href", label.toLowerCase().includes("email") && !next.startsWith("mailto:") ? "mailto:" + next : next);
    sendEditedBody();
    return;
  }

  const uploadSlot = event.target.closest("[data-upload-slot]");
  if (uploadSlot) {
    event.preventDefault();
    if (uploadSlot.classList.contains("lens-clone")) return;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "upload-image", slot: uploadSlot.dataset.uploadSlot }, "*");
    }
    return;
  }

  const addLensButton = event.target.closest("[data-add-lens]");
  if (addLensButton) {
    event.preventDefault();
    const track = document.querySelector(".lens-track");
    if (!track) return;
    track.querySelectorAll(".lens-clone").forEach((clone) => clone.remove());
    const slot = "lens" + Date.now();
    const button = document.createElement("button");
    button.className = "image-slot";
    button.type = "button";
    button.dataset.uploadSlot = slot;
    button.setAttribute("aria-label", "Upload photography");
    button.innerHTML = "<span>Click to add photography</span>";
    track.appendChild(button);
    rebuildLensCarousel();
    sendEditedBody();
    return;
  }

  const addProjectButton = event.target.closest("[data-add-project]");
  if (addProjectButton) {
    event.preventDefault();
    const list = document.querySelector(".ay-projects, .white-project-list, .idol-project-list");
    if (!list) return;
    const slot = "project" + Date.now();
    const article = document.createElement("article");
    if (list.classList.contains("idol-project-list")) {
      article.className = "idol-project-card";
      const image = '<button class="image-slot" type="button" data-upload-slot="' + slot + '" aria-label="Upload project image"><span>Click to add project image</span></button>';
      const remove = '<button class="edit-remove" type="button" aria-label="Remove project">x</button>';
      const vinyl = '<span class="project-vinyl" aria-hidden="true"></span>';
      const copy = '<div><h3 contenteditable="true">New Project</h3><p contenteditable="true">Describe the release, visual concept, campaign, or project result here.</p><nav><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></nav></div>';
      const nextIndex = list.querySelectorAll("article").length + 1;
      article.innerHTML = nextIndex % 2 === 0 ? remove + copy + vinyl + image : remove + image + vinyl + copy;
    } else if (list.classList.contains("white-project-list")) {
      const image = '<button class="image-slot" type="button" data-upload-slot="' + slot + '" aria-label="Upload project image"><span>Click to add project image</span></button>';
      const remove = '<button class="edit-remove" type="button" aria-label="Remove project">x</button>';
      const copy = '<div><h3 contenteditable="true">New Project</h3><p contenteditable="true">Describe the project, what you built, and the result.</p><a href="https://example.com" data-social-link="Project live link">Live Link</a><a href="https://github.com" data-social-link="Project GitHub link">GitHub</a></div>';
      const nextIndex = list.querySelectorAll("article").length + 1;
      article.innerHTML = nextIndex % 2 === 0 ? copy + remove + image : image + remove + copy;
    } else {
      article.className = "project-card";
      article.innerHTML = '<button class="image-slot" type="button" data-upload-slot="' + slot + '" aria-label="Upload project image"><span>Click to add project image</span></button>' +
        '<button class="edit-remove" type="button" aria-label="Remove project">x</button>' +
        '<div class="project-copy">' +
          '<h3 contenteditable="true">New Project</h3>' +
          '<span contenteditable="true">Describe what this project does, the problem it solves, and the stack you used.</span>' +
          '<div class="project-tags"><b contenteditable="true">React.js</b><b contenteditable="true">Next.js</b><b contenteditable="true">CSS</b></div>' +
          '<div class="project-actions">' +
            '<span class="project-link-item"><button class="edit-remove" type="button" aria-label="Remove live link">x</button><a class="live-link" href="#" data-social-link="Live project link">Live Link</a></span>' +
            '<span class="project-link-item"><button class="edit-remove" type="button" aria-label="Remove GitHub link">x</button><a class="live-link" href="#" data-social-link="GitHub project link">GitHub Link</a></span>' +
            '<button class="project-link-add" type="button" data-add-project-link="Live Link">Add live link</button>' +
            '<button class="project-link-add" type="button" data-add-project-link="GitHub Link">Add GitHub link</button>' +
          '</div>' +
        '</div>';
    }
    list.appendChild(article);
    article.querySelectorAll('[contenteditable="true"]').forEach((item) => item.addEventListener("input", sendEditedBody));
    sendEditedBody();
    return;
  }

  const addProjectLinkButton = event.target.closest("[data-add-project-link]");
  if (addProjectLinkButton) {
    event.preventDefault();
    const actions = addProjectLinkButton.closest(".project-actions");
    if (!actions) return;
    const label = addProjectLinkButton.dataset.addProjectLink || "Project Link";
    const link = document.createElement("span");
    link.className = "project-link-item";
    link.innerHTML = '<button class="edit-remove" type="button" aria-label="Remove ' + label + '">x</button><a class="live-link" href="#" data-social-link="' + label + '">' + label + '</a>';
    actions.insertBefore(link, addProjectLinkButton);
    sendEditedBody();
    return;
  }

  const removeButton = event.target.closest(".edit-remove, .section-remove");
  if (!removeButton) return;
  event.preventDefault();
  const target = removeButton.classList.contains("section-remove")
    ? removeButton.closest(".ay-section")
    : removeButton.closest(".project-link-item, article, .about-roles span, .skill-grid span");
  if (target) {
    target.remove();
    sendEditedBody();
  }
});

function sendEditedBody() {
  if (!window.parent || window.parent === window) return;
  repairVisibleText();
  const clone = document.body.cloneNode(true);
  clone.querySelectorAll("script").forEach((script) => script.remove());
  clone.querySelectorAll(".lens-clone").forEach((node) => node.remove());
  clone.querySelectorAll(".editor, .site-header, .editor-preview-wrap, #editorPreview").forEach((node) => node.remove());
  window.parent.postMessage({ type: "inline-edit", body: clone.innerHTML }, "*");
}

document.querySelectorAll('[contenteditable="true"]').forEach((item) => {
  item.addEventListener("input", sendEditedBody);
  item.addEventListener("blur", sendEditedBody);
});
`;
}

function renderPreview() {
  if (!els.preview) return;
  els.preview.srcdoc = buildPortfolioHtml({ inlineStyles: true });
}
window.visualOutRenderPreview = renderPreview;

function starterProject() {
  const files = {
    "index.html": buildPortfolioHtml(),
    "styles.css": buildPortfolioCss(),
    "README.md": `# ${state.current.name}

Exported from the VisualOut visual editor.

Open index.html in your browser, or run it from VS Code with any static server.
`
  };

  if (["ayush", "white", "red", "blank"].includes(state.current.theme)) {
    files["script.js"] = buildPortfolioJs();
  }

  return files;
}

function crc32(input) {
  const table = crc32.table || (crc32.table = Array.from({ length: 256 }, (_, index) => {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    return value >>> 0;
  }));

  let crc = -1;
  for (const byte of input) {
    crc = (crc >>> 8) ^ table[(crc ^ byte) & 0xff];
  }
  return (crc ^ -1) >>> 0;
}

function writeUint32(bytes, value) {
  bytes.push(value & 255, (value >>> 8) & 255, (value >>> 16) & 255, (value >>> 24) & 255);
}

function writeUint16(bytes, value) {
  bytes.push(value & 255, (value >>> 8) & 255);
}

function createZip(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;

  Object.entries(files).forEach(([name, content]) => {
    const nameBytes = encoder.encode(name);
    const data = encoder.encode(content);
    const checksum = crc32(data);
    const local = [];

    writeUint32(local, 0x04034b50);
    writeUint16(local, 20);
    writeUint16(local, 0);
    writeUint16(local, 0);
    writeUint16(local, 0);
    writeUint16(local, 0);
    writeUint32(local, checksum);
    writeUint32(local, data.length);
    writeUint32(local, data.length);
    writeUint16(local, nameBytes.length);
    writeUint16(local, 0);
    const localBytes = new Uint8Array(local.length + nameBytes.length + data.length);
    localBytes.set(local, 0);
    localBytes.set(nameBytes, local.length);
    localBytes.set(data, local.length + nameBytes.length);
    chunks.push(localBytes);

    const header = [];
    writeUint32(header, 0x02014b50);
    writeUint16(header, 20);
    writeUint16(header, 20);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint32(header, checksum);
    writeUint32(header, data.length);
    writeUint32(header, data.length);
    writeUint16(header, nameBytes.length);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint16(header, 0);
    writeUint32(header, 0);
    writeUint32(header, offset);
    header.push(...nameBytes);
    central.push(...header);
    offset += localBytes.length;
  });

  const end = [];
  writeUint32(end, 0x06054b50);
  writeUint16(end, 0);
  writeUint16(end, 0);
  writeUint16(end, Object.keys(files).length);
  writeUint16(end, Object.keys(files).length);
  writeUint32(end, central.length);
  writeUint32(end, offset);
  writeUint16(end, 0);

  return new Blob([...chunks, new Uint8Array(central), new Uint8Array(end)], { type: "application/zip" });
}

function downloadZip() {
  try {
    const zip = createZip(starterProject());
    const url = URL.createObjectURL(zip);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${state.current.slug}-portfolio.zip`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  } catch (error) {
    console.error(error);
    window.alert("Could not create the ZIP. Try using smaller images, then download again.");
  }
}

let pendingImageSlot = "profile";

function capturePreviewEdits() {
  const doc = els.preview?.contentDocument;
  if (!doc?.body || !["ayush", "white", "red"].includes(state.current.theme)) return;
  const clone = doc.body.cloneNode(true);
  clone.querySelectorAll("script").forEach((script) => script.remove());
  clone.querySelectorAll(".lens-clone").forEach((node) => node.remove());
  clone.querySelectorAll(".editor, .site-header, .editor-preview-wrap, #editorPreview").forEach((node) => node.remove());
  state.current.editedBody = cleanMojibake(clone.innerHTML);
}

function requestImageUpload(slot = "profile") {
  if (!els.imageUpload) return;
  capturePreviewEdits();
  pendingImageSlot = slot;
  els.imageUpload.click();
}

function saveImageFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  capturePreviewEdits();
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    if (!state.current.images) state.current.images = {};
    state.current.images[pendingImageSlot] = reader.result;
    if (state.current.editedBody) {
      const doc = new DOMParser().parseFromString(state.current.editedBody, "text/html");
      doc.querySelectorAll("[data-upload-slot]").forEach((slot) => {
        if (slot.dataset.uploadSlot !== pendingImageSlot) return;
        slot.classList.add("has-image");
        slot.setAttribute("aria-label", "Replace image");
        slot.innerHTML = `<img src="${reader.result}" alt="uploaded image">`;
      });
      state.current.editedBody = doc.body.innerHTML;
    }
    renderPreview();
  });
  reader.readAsDataURL(file);
}

function saveResumeFile(file) {
  if (!file || file.type !== "application/pdf") return;
  capturePreviewEdits();
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    state.current.resume = reader.result;
    state.current.resumeName = file.name || "resume.pdf";
    if (state.current.editedBody) {
      const doc = new DOMParser().parseFromString(state.current.editedBody, "text/html");
      doc.querySelectorAll("[data-upload-resume], .resume-download").forEach((link) => {
        if (link.tagName.toLowerCase() !== "a") return;
        link.setAttribute("href", reader.result);
        link.setAttribute("download", state.current.resumeName);
        link.removeAttribute("data-upload-resume");
        link.textContent = "Download Resume";
      });
      doc.querySelectorAll(".resume-lite[data-upload-resume]").forEach((card) => card.removeAttribute("data-upload-resume"));
      state.current.editedBody = doc.body.innerHTML;
    }
    syncEditorFields();
    renderPreview();
  });
  reader.readAsDataURL(file);
}

renderTemplates();

if (els.preview) {
  const params = new URLSearchParams(window.location.search);
  openEditor(params.get("template") || "black");
}

if (els.downloadProject) {
  els.downloadProject.addEventListener("click", downloadZip);
}

if (els.uploadProfile) {
  els.uploadProfile.addEventListener("click", () => requestImageUpload("profile"));
}

if (els.imageUpload) {
  els.imageUpload.addEventListener("change", () => {
    saveImageFile(els.imageUpload.files?.[0]);
    els.imageUpload.value = "";
  });
}

if (els.uploadResume) {
  els.uploadResume.addEventListener("click", () => els.resumeUpload?.click());
}

if (els.resumeUpload) {
  els.resumeUpload.addEventListener("change", () => {
    saveResumeFile(els.resumeUpload.files?.[0]);
    els.resumeUpload.value = "";
  });
}

window.addEventListener("message", (event) => {
  if (event.data?.type === "upload-image") {
    requestImageUpload(event.data.slot);
  }

  if (event.data?.type === "upload-resume") {
    els.resumeUpload?.click();
  }

  if (event.data?.type === "inline-edit") {
    state.current.editedBody = cleanMojibake(event.data.body);
  }
});

document.querySelectorAll("[data-background-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!els.background) return;
    els.background.value = button.dataset.backgroundChoice;
    updateFromEditor();
  });
});

[els.name, els.headline, els.description, els.button, els.accent, els.shell, els.background, els.projects, els.about, els.skills, els.achievements, els.lens, els.activities, els.resumeSection, els.contact]
  .filter(Boolean)
  .forEach((field) => field.addEventListener("input", updateFromEditor));


