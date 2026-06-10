import { supabase, requireSupabaseConfig } from "./supabase-client.js";

async function loadStats() {
  const list = document.getElementById("adminUserList");
  if (!requireSupabaseConfig(list)) return;

  const { data, error } = await supabase.rpc("admin_platform_stats");
  if (error) {
    list.textContent = error.message;
    return;
  }

  document.getElementById("adminUsers").textContent = data.users;
  document.getElementById("adminTemplates").textContent = data.templates;
  document.getElementById("adminPublished").textContent = data.published_templates;
}

async function loadUsers(search = "") {
  const list = document.getElementById("adminUserList");
  const { data, error } = await supabase.rpc("admin_search_users", { search_text: search });
  if (error) {
    list.textContent = error.message;
    return;
  }

  list.className = "template-list";
  list.innerHTML = data.map((user) => `
    <article>
      <span>${user.account_status} - ${user.plan_type}</span>
      <strong>${user.full_name || "Unnamed user"}</strong>
      <p>${user.email}</p>
      <button data-user-id="${user.id}" data-status="${user.account_status === "suspended" ? "active" : "suspended"}">
        ${user.account_status === "suspended" ? "Unsuspend" : "Suspend"}
      </button>
    </article>
  `).join("");
}

document.getElementById("adminSearch").addEventListener("input", (event) => {
  loadUsers(event.target.value);
});

document.getElementById("adminUserList").addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-user-id]");
  if (!button) return;

  const { error } = await supabase.rpc("admin_update_user_status", {
    target_user_id: button.dataset.userId,
    next_status: button.dataset.status
  });
  if (error) {
    document.getElementById("adminUserList").textContent = error.message;
    return;
  }
  loadUsers(document.getElementById("adminSearch").value);
});

loadStats();
loadUsers();
