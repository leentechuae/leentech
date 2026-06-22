export default async function handler(req, res) {
  const url = `${process.env.VITE_SUPABASE_URL}/rest/v1/jobs?select=id&limit=1`;

  const response = await fetch(url, {
    headers: {
      apikey: process.env.VITE_SUPABASE_ANON_KEY,
      authorization: `Bearer ${process.env.VITE_SUPABASE_ANON_KEY}`,
    },
  });

  if (!response.ok) {
    res.status(502).json({ ok: false, status: response.status });
    return;
  }

  res.status(200).json({ ok: true });
}
