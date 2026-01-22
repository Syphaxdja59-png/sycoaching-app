import Stripe from 'stripe'
export async function handler(event){
  if (event.httpMethod!=='POST') return {statusCode:405, body:'Method Not Allowed'}
  const { plan } = JSON.parse(event.body||'{}')
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
  const prices={starter:{eur:5990},performance:{eur:11990},elite:{eur:24990}}
  if(!prices[plan]) return {statusCode:400, body:JSON.stringify({error:'Invalid plan'})}
  const session=await stripe.checkout.sessions.create({
    mode:'subscription',
    line_items:[{price_data:{currency:'eur',product_data:{name:`SyCoaching ${plan}`},unit_amount:prices[plan].eur,recurring:{interval:'month'}},quantity:1}],
    allow_promotion_codes:true,
    success_url: process.env.SUCCESS_URL || 'http://localhost:5173/pricing?success=1',
    cancel_url: process.env.CANCEL_URL || 'http://localhost:5173/pricing?canceled=1',
    automatic_tax:{enabled:true}
  })
  return {statusCode:200, body:JSON.stringify({id:session.id})}
}
