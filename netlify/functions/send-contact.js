// Native fetch avoids missing SDK dependencies in Netlify's function bundler.
export async function handler(event) {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_INBOX || !process.env.CONTACT_FROM)
    return { statusCode: 503, body: "Email service not configured" };
  try {
    const {name,email,message,lang} = JSON.parse(event.body || "{}");
    if (![name,email,message].every(v => typeof v === "string" && v.trim()) ||
        name.length > 200 || email.length > 254 || message.length > 5000 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return { statusCode: 400, body: "Invalid contact message" };
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM, to: [process.env.CONTACT_INBOX],
        subject: "New contact message (" + (lang === "fr" ? "fr" : "en") + ")",
        reply_to: email, text: "Name: " + name + "\nEmail: " + email + "\n\n" + message
      })
    });
    return { statusCode: response.ok ? 200 : 502, body: response.ok ? "ok" : "Email delivery failed" };
  } catch {
    return { statusCode: 400, body: "Invalid request or email service unavailable" };
  }
}
