// Native fetch avoids missing SDK dependencies in Netlify's function bundler.
// Checkout remains disabled until pricing and Stripe configuration are confirmed.
export async function handler(event) {
  const json = (statusCode, data) => ({ statusCode, headers: {"Content-Type":"application/json"}, body: JSON.stringify(data) });
  if (event.httpMethod !== "POST") return json(405,{error:"Method not allowed"});
  const env = process.env;
  if (env.STRIPE_CHECKOUT_ENABLED !== "true" || !env.STRIPE_SECRET_KEY || !env.SUCCESS_URL || !env.CANCEL_URL)
    return json(503,{error:"Checkout not enabled"});
  try {
    const {plan} = JSON.parse(event.body || "{}");
    const keys = {starter:"STRIPE_PRICE_STARTER",performance:"STRIPE_PRICE_PERFORMANCE",elite:"STRIPE_PRICE_ELITE"};
    if (typeof plan !== "string" || !Object.hasOwn(keys,plan)) return json(400,{error:"Invalid plan"});
    const price = env[keys[plan]];
    if (!price || !/^price_[a-zA-Z0-9]+$/.test(price)) return json(503,{error:"Price not configured"});
    const body = new URLSearchParams({
      mode:"subscription",
      "line_items[0][price]":price,
      "line_items[0][quantity]":"1",
      allow_promotion_codes:"true",
      success_url:env.SUCCESS_URL,
      cancel_url:env.CANCEL_URL,
      "automatic_tax[enabled]":"true"
    });
    const response = await fetch("https://api.stripe.com/v1/checkout/sessions",{
      method:"POST",
      headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY,"Content-Type":"application/x-www-form-urlencoded"},
      body
    });
    const result = await response.json();
    if (!response.ok || !result.id) return json(502,{error:"Checkout unavailable"});
    return json(200,{id:result.id,url:result.url});
  } catch {
    return json(400,{error:"Invalid request or checkout unavailable"});
  }
}
