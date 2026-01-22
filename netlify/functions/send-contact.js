import { Resend } from 'resend'
export async function handler(event){
  if (event.httpMethod!=='POST') return {statusCode:405, body:'Method Not Allowed'}
  try{
    const { name,email,message,lang } = JSON.parse(event.body||'{}')
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({ from:'SyCoaching <noreply@sycoaching.com>', to: process.env.CONTACT_INBOX || 'example@example.com', subject:`New contact message (${lang||'en'})`, reply_to: email, text:`Name: ${name}\nEmail: ${email}\n\n${message}` })
    return {statusCode:200, body:'ok'}
  }catch(e){ return {statusCode:500, body:e.message||'error'} }
}
