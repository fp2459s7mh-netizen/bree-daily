exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Content-Type": "application/json" }, body: "" };
  }
  try {
    const body = JSON.parse(event.body || "{}");
    const safeNiches = ["Nurse Life", "OFW Life", "Shy Creator", "UGC Tips", "AI Tips", "Busy Mom", "Student Life"];
    let niche = body.niche || body.topic || "Nurse Life";
    if (!safeNiches.includes(niche)) niche = "Nurse Life";
    const topic = body.topic || niche;
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + process.env.OPENAI_API_KEY
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You write short faceless video scripts with hook, script, caption, hashtags and CTA. English, simple, beginner-friendly, educational and relatable only. Never use these words or topics: earn, income, money, kitahan, commission, passive income, bonus, affiliate, get rich, sales promise. CTA must be a friendly question, not a sales or DM call." },
          { role: "user", content: "Niche: " + niche + ". Topic: " + topic + ". Give 1 script only. Hook (1 line), Script (5-8 short lines), Caption (1-2 lines), Hashtags (5), CTA (1 line)." }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });
    const data = await res.json();
    if (!res.ok) {
      return { statusCode: 200, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" }, body: JSON.stringify({ error: "OPENAI_ERROR", detail: (data.error && data.error.message) || "OpenAI error" }) };
    }
    const text = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    return {
      statusCode: 200,
      headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" },
      body: JSON.stringify({ script: text, text: text })
    };
  } catch (e) {
    return { statusCode: 500, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" }, body: JSON.stringify({ error: "failed", detail: String(e && e.message || e) }) };
  }
};
