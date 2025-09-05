let leads = []; // temporary in-memory storage

export async function POST(request) {
  const body = await request.json();
  const { name, email } = body;

  if (!name || !email) {
    return new Response(JSON.stringify({ error: "Name and email required" }), {
      status: 400,
    });
  }

  // Save lead
  leads.push({ name, email, date: new Date().toISOString() });

  return new Response(JSON.stringify({ success: true, leads }), {
    status: 200,
  });
}
