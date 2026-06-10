import { supabase } from "./supabase-client.js";

function safeFileName(name) {
  return name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
}

export async function uploadUserAsset(file, folder = "uploads") {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const userId = sessionData.session?.user?.id;
  if (!userId) throw new Error("Login required before uploading files.");

  const path = `${userId}/${folder}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
  const { data, error } = await supabase.storage
    .from("visualout-assets")
    .upload(path, file, { cacheControl: "3600", upsert: false });

  if (error) throw error;
  return data.path;
}

export async function getPrivateAssetUrl(path, expiresIn = 3600) {
  const { data, error } = await supabase.storage
    .from("visualout-assets")
    .createSignedUrl(path, expiresIn);

  if (error) throw error;
  return data.signedUrl;
}

export async function uploadPublicAsset(file, folder = "published") {
  const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
  if (sessionError) throw sessionError;
  const userId = sessionData.session?.user?.id;
  if (!userId) throw new Error("Login required before uploading files.");

  const path = `${userId}/${folder}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
  const { data, error } = await supabase.storage
    .from("visualout-public")
    .upload(path, file, { cacheControl: "31536000", upsert: false });

  if (error) throw error;
  return supabase.storage.from("visualout-public").getPublicUrl(data.path).data.publicUrl;
}
