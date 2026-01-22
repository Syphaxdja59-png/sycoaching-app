import React,{useEffect} from 'react'
import { createI18n } from '../i18n'
const i18n=createI18n()
export default function Legal({lang}){ useEffect(()=>i18n.setLang(lang),[lang]); return (<div className="container"><div className="card">
  <h2>{i18n.t('legal.title')}</h2><p className="small">SyCoaching — Syphax Djaroun. Data via Firebase; payments via Stripe. Update this with your company details.</p>
</div></div>) }
