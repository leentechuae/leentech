import { supabase } from "@/lib/supabase";

export async function fetchActiveJobs() {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchAllJobs() {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function fetchJob(id) {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .single();
  if (error) throw error;
  return data;
}

export async function createJob(job) {
  const { error } = await supabase.from("jobs").insert(job);
  if (error) throw error;
}

export async function updateJob(id, job) {
  const { error } = await supabase.from("jobs").update(job).eq("id", id);
  if (error) throw error;
}

export async function deleteJob(id) {
  const { error } = await supabase.from("jobs").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchApplications() {
  const { data, error } = await supabase
    .from("applications")
    .select("*, jobs(title)")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export async function deleteApplication(id) {
  const { error } = await supabase.from("applications").delete().eq("id", id);
  if (error) throw error;
}

export async function getResumeUrl(resumePath) {
  const { data, error } = await supabase.storage
    .from("resumes")
    .createSignedUrl(resumePath, 60);
  if (error) throw error;
  return data.signedUrl;
}

export async function submitApplication({
  jobId,
  fullName,
  email,
  phone,
  coverMessage,
  resumeFile,
}) {
  const filePath = `${jobId}/${Date.now()}_${resumeFile.name}`;
  const { error: uploadError } = await supabase.storage
    .from("resumes")
    .upload(filePath, resumeFile);
  if (uploadError) throw uploadError;

  const { error } = await supabase.from("applications").insert({
    job_id: jobId,
    full_name: fullName,
    email,
    phone,
    cover_message: coverMessage,
    resume_path: filePath,
  });
  if (error) throw error;
}
