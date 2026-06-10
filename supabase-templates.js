import { supabase } from "./supabase-client.js";

export async function saveTemplate(template) {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const ownerId = sessionData.session?.user?.id;
  if (!ownerId) throw new Error("Login required before saving templates.");

  const payload = {
    owner_id: ownerId,
    title: template.title || "Untitled portfolio",
    description: template.description || null,
    template_data_json: template.template_data_json || {},
    thumbnail_url: template.thumbnail_url || null,
    published: Boolean(template.published)
  };

  const query = template.id
    ? supabase.from("templates").update(payload).eq("id", template.id).select().single()
    : supabase.from("templates").insert(payload).select().single();

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createTemplateVersion(templateId, templateData) {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const ownerId = sessionData.session?.user?.id;
  if (!ownerId) throw new Error("Login required before versioning templates.");

  const { count } = await supabase
    .from("template_versions")
    .select("id", { count: "exact", head: true })
    .eq("template_id", templateId);

  const { data, error } = await supabase
    .from("template_versions")
    .insert({
      template_id: templateId,
      owner_id: ownerId,
      version_number: (count || 0) + 1,
      template_data_json: templateData
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function publishTemplate(template) {
  const savedTemplate = await saveTemplate({ ...template, published: true });
  const { data, error } = await supabase
    .from("published_templates")
    .upsert({
      template_id: savedTemplate.id,
      owner_id: savedTemplate.owner_id,
      slug: template.slug,
      title: savedTemplate.title,
      template_data_json: savedTemplate.template_data_json,
      thumbnail_url: savedTemplate.thumbnail_url
    }, { onConflict: "slug" })
    .select()
    .single();

  if (error) throw error;
  return data;
}
