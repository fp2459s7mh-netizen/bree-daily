exports.handler = async (event) => {
  const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Content-Type": "application/json" };
  if (event.httpMethod === "OPTIONS") return { statusCode: 200, headers, body: "" };
  try {
    const body = JSON.parse(event.body || "{}");
    const niche = body.niche || body.topic || "Nurse";
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return { statusCode: 200, headers, body: JSON.stringify({ error: "NO_KEY", detail: "OPENAI_API_KEY is missing in Netlify Env Vars" }) };
    const prompt = `Write 1 short faceless video script for niche: ${niche}. Hook (1 line), Script (5-8 short lines), Caption (1-2 lines), Hashtags (5), CTA (1 line). Keep it simple, beginner-friendly, English.`;
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], max_tokens: 500, temperature: 0.7 })
    });
    const data = await res.json();
    if (!res.ok) {
      return { statusCode: 200, headers, body: JSON.stringify({ error: "OPENAI_ERROR", status: res.status, detail: (data.error && data.error.message) || JSON.stringify(data).slice(0, 300) }) };
    }
    const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    if (!text) return { statusCode: 200, headers, body: JSON.stringify({ error: "EMPTY", detail: "OpenAI returned empty" }) };
    return { statusCode: 200, headers, body: JSON.stringify({ script: text, text: text }) };
  } catch (e) {
    return { statusCode: 200, headers, body: JSON.stringify({ error: "FUNCTION_ERROR", detail: String(e && e.message || e).slice(0, 300) }) };
  }
};