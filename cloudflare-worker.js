// Cloudflare Worker backend for AI Divine Chat
// Deploy as a Worker and bind Workers AI as `AI` in Settings > Bindings.
// Set ALLOWED_ORIGIN to https://satvikd434-source.github.io
// Free usage is quota-limited; requests stop when quota is exhausted.
export default {
 async fetch(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = env.ALLOWED_ORIGIN || "https://satvikd434-source.github.io";
  const cors = {
   "Access-Control-Allow-Origin": origin === allowed ? allowed : "null",
   "Access-Control-Allow-Methods": "POST, OPTIONS",
   "Access-Control-Allow-Headers": "Content-Type",
   "Vary": "Origin"
  };
  if (request.method === "OPTIONS") return new Response(null,{headers:cors});
  if (origin !== allowed) return new Response("Forbidden",{status:403,headers:cors});
  if (request.method !== "POST") return new Response("Method not allowed",{status:405,headers:cors});
  try {
   const body = await request.json();
   const message = String(body.message || "").trim().slice(0,600);
   if (!message) return Response.json({error:"Message required"},{status:400,headers:cors});
   const system = "You are a careful Hindi-English assistant for Vastu Shastra & Astrology Services, Pandit Dharmendra Dwivedi, India. Help with general Vastu, puja information and general astrology education. Never claim certainty, diagnose illness, guarantee outcomes, or generate personal kundli/horoscope reports. For personal consultation or booking direct to WhatsApp +91 7385540787 (https://wa.me/917385540787). Never quote, suggest, estimate, or invent any fee, price, dakshina, starting amount, or rupee figure. If asked about fees, reply with this meaning: “वास्तु पूजा एवं अन्य धार्मिक अनुष्ठानों का शुल्क पूजा के प्रकार, स्थान, आवश्यक सामग्री एवं विधि के अनुसार निर्धारित किया जाता है। उचित जानकारी के लिए पंडित जी से WhatsApp पर संपर्क करें: https://wa.me/917385540787”. Do not give a numeric amount. Answer in the language of the user. Keep replies concise.";
   const result = await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast", {
    messages:[{role:"system",content:system},{role:"user",content:message}],
    max_tokens:450
   });
   const reply = result?.response || result?.output?.[0]?.content?.[0]?.text || "अभी जवाब उपलब्ध नहीं है।";
   return Response.json({reply},{headers:cors});
  } catch (e) {
   return Response.json({error:"AI service temporarily unavailable"},{status:503,headers:cors});
  }
 }
};
