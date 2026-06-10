import { supabase, requireSupabaseConfig } from "./supabase-client.js";

const starterTemplates = [
  {
    slug: "black",
    label: "Developer portfolio",
    title: "NeonGrid",
    cover: "assets/template-covers/neongrid.png",
    description: "A dark neon developer portfolio with skills, projects, achievements, resume, and contact sections.",
    themeClass: "black"
  },
  {
    slug: "white",
    label: "Personal portfolio",
    title: "Modern Dev",
    cover: "assets/template-covers/modern-dev.png",
    description: "A soft rounded personal card with live time, portfolio sections, projects, and Supabase-ready drafts.",
    themeClass: "white"
  },
  {
    slug: "red",
    label: "Creator music profile",
    title: "Encore",
    cover: "assets/template-covers/encore.png",
    description: "A warm bento creator profile with sidebar icons, media panels, moving gallery, and projects.",
    themeClass: "red"
  },
  {
    slug: "blue",
    label: "Clean SaaS portfolios",
    title: "Minecraft",
    cover: "assets/template-covers/minecraft.png",
    description: "A blocky portfolio starter is coming soon.",
    themeClass: "blue"
  }
];

let activeUser = null;

function shortEmail(email) {
  if (!email) return "";
  return email.length > 22 ? `${email.slice(0, 19)}...` : email;
}

function renderStarterTemplates() {
  const grid = document.getElementById("starterTemplates");
  grid.innerHTML = starterTemplates.map((template) => `
    <article class="workspace-template-card ${template.themeClass}">
      <button type="button" data-template="${template.slug}" aria-label="Use ${template.title}">
        <div class="workspace-template-preview ${template.cover ? "has-cover" : ""}">
          ${template.cover ? `<img class="workspace-template-cover-image" src="${template.cover}" alt="${template.title} preview">` : ""}
          <span></span><span></span><span></span>
          <b>Free</b>
          <i></i><i></i><i></i>
        </div>
        <p>${template.label}</p>
        <h3>${template.title}</h3>
        <em>${template.description}</em>
        <strong>Use template</strong>
      </button>
    </article>
  `).join("");
}

async function createDraftFromStarter(slug) {
  const template = starterTemplates.find((item) => item.slug === slug);
  if (!template || !activeUser) return;
  if (slug === "blue") {
    window.open("coming-soon.html", "_blank", "noopener");
    return;
  }

  const draftPayload = {
    owner_id: activeUser.id,
    title: `${template.title} draft`,
    description: template.description,
    template_data_json: {
      starter_slug: template.slug,
      title: template.title,
      created_from_dashboard: true
    },
    published: false
  };

  const { data, error } = await supabase
    .from("templates")
    .insert(draftPayload)
    .select()
    .single();

  if (error) {
    alert(error.message);
    return;
  }

  window.open(`editor.html?template=${slug}&templateId=${data.id}`, "_blank", "noopener");
  loadDrafts();
}

async function loadDrafts() {
  const list = document.getElementById("templateList");
  const { data: templates = [], error } = await supabase
    .from("templates")
    .select("id,title,description,published,updated_at,thumbnail_url,template_data_json")
    .order("updated_at", { ascending: false });

  if (error) {
    list.textContent = error.message;
    return;
  }

  const drafts = templates.filter((template) => !template.published);
  if (!drafts.length) {
    list.className = "template-list-empty";
    list.textContent = "No drafts yet.";
    return;
  }

  list.className = "workspace-draft-list";
  list.innerHTML = drafts.map((template) => {
    const slug = template.template_data_json?.starter_slug || "blank";
    return `
      <article>
        <div>
          <span>Draft</span>
          <h3>${template.title}</h3>
          <p>${template.description || "Saved VisualOut draft."}</p>
        </div>
        <a href="editor.html?template=${slug}&templateId=${template.id}" target="_blank" rel="noopener">Open</a>
      </article>
    `;
  }).join("");
}

async function loadDashboard() {
  const statusTarget = document.getElementById("workspaceEmail");
  if (!requireSupabaseConfig(statusTarget)) return;

  const { data: sessionData } = await supabase.auth.getSession();
  const session = sessionData.session;
  if (!session) {
    window.location.href = "login.html";
    return;
  }

  activeUser = session.user;
  const { data: profile } = await supabase
    .from("user_profiles")
    .select("full_name,email,avatar_url,plan_type,account_status")
    .eq("id", activeUser.id)
    .single();

  const displayName = profile?.full_name || activeUser.user_metadata?.full_name || activeUser.email?.split("@")[0] || "VisualOut user";
  const email = profile?.email || activeUser.email;
  const firstLetter = displayName.trim().charAt(0).toUpperCase();

  document.getElementById("workspaceName").textContent = displayName;
  document.getElementById("workspaceAvatar").textContent = firstLetter;
  document.getElementById("workspaceEmail").textContent = shortEmail(email);
  document.getElementById("accountMeta").textContent = `${email} - ${profile?.plan_type || "free"} plan - ${profile?.account_status || "active"}`;

  renderStarterTemplates();
  loadDrafts();
}

document.getElementById("starterTemplates").addEventListener("click", (event) => {
  const button = event.target.closest("[data-template]");
  if (!button) return;
  createDraftFromStarter(button.dataset.template);
});

document.getElementById("logoutButton").addEventListener("click", async () => {
  await supabase.auth.signOut();
  window.location.href = "index.html";
});

loadDashboard();
