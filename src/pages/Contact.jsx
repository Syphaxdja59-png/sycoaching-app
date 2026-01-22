import React,{useEffect,useState} from 'react'
import { createI18n } from '../i18n'
import { saveContactMessage } from '../services/firestore'
const i18n=createI18n()
export default function Contact({lang}){ const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [message,setMessage]=useState(''); const [ok,setOk]=useState(false)
  useEffect(()=>i18n.setLang(lang),[lang])
  const submit=async(e)=>{ e.preventDefault(); await saveContactMessage({name,email,message,lang}); setOk(true); try{ await fetch('/.netlify/functions/send-contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,message,lang})}) }catch{} }
  return (<div className="container"><div className="card"><h2>{i18n.t('contact.title')}</h2>
    {ok ? <p>✅ Message sent</p> : (<form onSubmit={submit} style={{maxWidth:520}}>
      <div className="field"><label>{i18n.t('contact.name')}</label><input className="input" value={name} onChange={e=>setName(e.target.value)}/></div>
      <div className="field"><label>Email</label><input className="input" value={email} onChange={e=>setEmail(e.target.value)}/></div>
      <div className="field"><label>{i18n.t('contact.message')}</label><textarea className="input" rows="5" value={message} onChange={e=>setMessage(e.target.value)}/></div>
      <button className="btn btn-primary">{i18n.t('contact.send')}</button>
    </form>)}
    <p className="small" style={{marginTop:12}}>📩 {import.meta.env.VITE_CONTACT_EMAIL}</p>
  </div></div>) }
