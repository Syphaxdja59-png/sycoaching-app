import React,{useEffect,useState} from "react";
import {readProgramFile,spreadsheetToProgram} from "../services/programImport";
const field={width:"100%",padding:10,border:"1px solid #64748b",borderRadius:8,background:"var(--bg, #020617)",color:"inherit"};
export default function ProgramLibrary({coachId,text,level,onApply}){
  const key="syphax:library:v1:"+coachId;
  const [items,setItems]=useState([]);
  const [title,setTitle]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    try{const data=JSON.parse(localStorage.getItem(key)||"[]");setItems(Array.isArray(data)?data:[]);}
    catch{setItems([]);setMessage("Bibliothèque locale illisible.");}
  },[key]);
  function persist(next){
    try{localStorage.setItem(key,JSON.stringify(next));setItems(next);return true;}
    catch{setMessage("Stockage local indisponible ou plein.");return false;}
  }
  function apply(next,nextLevel){
    if(text.trim() && text!==next && !window.confirm("Remplacer le texte de l'éditeur ? Le programme publié restera inchangé jusqu'à l'enregistrement."))return false;
    onApply(next,nextLevel);return true;
  }
  async function importFile(e){
    const file=e.target.files?.[0];e.target.value="";
    if(!file)return;
    setBusy(true);setMessage("");
    try{const next=await readProgramFile(file);if(apply(next,level))setMessage("Import chargé dans l'éditeur. Relis le résultat avant de publier.");}
    catch(err){setMessage(err.message||"Import impossible.");}
    finally{setBusy(false);}
  }
  function save(){
    if(!title.trim()||!text.trim()){setMessage("Indique un nom et ajoute un programme dans l'éditeur.");return;}
    if(text.length>200000){setMessage("Programme trop long.");return;}
    if(items.some(p=>p.title===title.trim())&&!window.confirm("Remplacer le modèle portant ce nom ?"))return;
    const next=[{id:crypto.randomUUID(),title:title.trim(),text,level},...items.filter(p=>p.title!==title.trim())];
    if(persist(next)){setTitle("");setMessage("Modèle enregistré sur cet appareil.");}
  }
  function backup(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(items,null,2)],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="syphax-programmes.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function restore(e){
    const file=e.target.files?.[0];e.target.value="";if(!file)return;
    try{
      if(file.size>5000000)throw new Error("Sauvegarde trop volumineuse.");
      const data=JSON.parse(await file.text());
      if(!Array.isArray(data)||data.some(p=>!p||typeof p.title!=="string"||!p.title.trim()||typeof p.text!=="string"||p.text.length>200000))throw new Error("Sauvegarde invalide.");
      const next=[...items];for(const p of data){if(!next.some(q=>q.title===p.title))next.push({id:crypto.randomUUID(),title:p.title,text:p.text,level:["Débutant","Intermédiaire","Avancé"].includes(p.level)?p.level:""});}
      if(persist(next))setMessage("Sauvegarde importée. Les modèles existants ont été conservés.");
    }catch(err){setMessage(err.message||"Restauration impossible.");}
  }
  return <section className="card" style={{marginBottom:20,display:"grid",gap:12}}>
    <h2 style={{margin:0}}>Importer et réutiliser un programme</h2>
    <p style={{margin:0}}>Importe un fichier TXT, CSV ou TSV. Dans Excel ou Numbers, exporte en CSV UTF-8 (une feuille à la fois). Pour un PDF, copie le texte ou convertis-le en TXT avant l'import.</p>
    <label>Choisir un fichier <input type="file" accept=".txt,.csv,.tsv" onChange={importFile} disabled={busy}/></label>
    <button className="btn" type="button" onClick={()=>{try{if(apply(spreadsheetToProgram(text,"clipboard.tsv"),level))setMessage("Tableau converti. Vérifie le résultat.");}catch(err){setMessage(err.message);}}}>Convertir le tableau Excel/Numbers collé dans l’éditeur</button>
    <hr/>
    <h3 style={{margin:0}}>Mes modèles</h3>
    <small>Bibliothèque locale : ce navigateur uniquement. N’y stocke que des modèles anonymisés, sans nom ni données personnelles de clients. Exporte une sauvegarde pour changer d'appareil.</small>
    <label>Nom du modèle<input style={field} value={title} onChange={e=>setTitle(e.target.value)} maxLength={100} placeholder="Hypertrophie · 8 semaines"/></label>
    <button className="btn" type="button" onClick={save}>Enregistrer le texte actuel comme modèle</button>
    {items.map(p=><div key={p.id} style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
      <strong style={{flex:1}}>{p.title}</strong>
      <button className="btn" type="button" onClick={()=>apply(p.text,p.level)}>Utiliser</button>
      <button className="btn" type="button" onClick={()=>{if(window.confirm("Supprimer ce modèle local ?"))persist(items.filter(q=>q.id!==p.id));}}>Supprimer</button>
    </div>)}
    <div style={{display:"flex",flexWrap:"wrap",gap:10}}>
      <button className="btn" type="button" onClick={backup} disabled={!items.length}>Exporter mes modèles</button>
      <label>Restaurer une sauvegarde <input type="file" accept=".json" onChange={restore}/></label>
    </div>
    {message&&<p role="status">{message}</p>}
  </section>;
}
