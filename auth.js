import { supabase, requireSupabaseConfig } from "./supabase-client.js";

const authStatus = document.getElementById("authStatus");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const googleButton = document.querySelector(".google-auth-button");

document.querySelectorAll("[data-auth-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-auth-tab]").forEach((tab) => tab.classList.remove("active"));
    document.querySelectorAll(".auth-form").forEach((form) => form.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(`${button.dataset.authTab}Form`).classList.add("active");
    authStatus.textContent = "";
  });
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!requireSupabaseConfig(authStatus)) return;

  const payload = Object.fromEntries(new FormData(loginForm).entries());
  authStatus.textContent = "Logging in...";
  const { error } = await supabase.auth.signInWithPassword({
    email: payload.email,
    password: payload.password
  });

  if (error) {
    authStatus.textContent = error.message;
    return;
  }

  window.location.href = "dashboard.html";
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!requireSupabaseConfig(authStatus)) return;

  const payload = Object.fromEntries(new FormData(signupForm).entries());
  authStatus.textContent = "Creating account...";
  const { error } = await supabase.auth.signUp({
    email: payload.email,
    password: payload.password,
    options: {
      data: { full_name: payload.name },
      emailRedirectTo: `${window.location.origin}/dashboard.html`
    }
  });

  if (error) {
    authStatus.textContent = error.message;
    return;
  }

  authStatus.textContent = "Account created. Check your email to verify it.";
});

googleButton.addEventListener("click", async (event) => {
  event.preventDefault();
  if (!requireSupabaseConfig(authStatus)) return;

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${window.location.origin}/dashboard.html` }
  });
  if (error) authStatus.textContent = error.message;
});

document.getElementById("forgotPasswordButton").addEventListener("click", async () => {
  if (!requireSupabaseConfig(authStatus)) return;

  const email = loginForm.elements.email.value.trim();
  if (!email) {
    authStatus.textContent = "Enter your email first.";
    return;
  }

  authStatus.textContent = "Sending reset link...";
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password.html`
  });
  authStatus.textContent = error ? error.message : "If this email exists, a reset link was sent.";
});
