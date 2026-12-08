// Convert delimited spreadsheets to readable program text without dropping columns.
export function parseDelimited(text, delimiter) {
  const rows=[]; let row=[], cell="", quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"' && quoted && text[i+1]==='"'){cell+='"'; i++;}
    else if(c==='"' && (quoted || cell==="")) quoted=!quoted;
    else if(c===delimiter && !quoted){row.push(cell);cell="";}
    else if((c==="\n" || c==="\r") && !quoted){
      if(c==="\r" && text[i+1]==="\n")i++;
      row.push(cell);rows.push(row);row=[];cell="";
    } else cell+=c;
  }
  if(quoted)throw new Error("Guillemets non fermés dans le fichier.");
  if(cell||row.length){row.push(cell);rows.push(row);}
  return rows.filter(r=>r.some(c=>c.trim()));
}
const normalize=s=>s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export function spreadsheetToProgram(text, filename="") {
  text=text.replace(/^\uFEFF/,"");
  const first=text.split(/\r?\n/,1)[0];
  const delimiter=filename.toLowerCase().endsWith(".tsv")||first.includes("\t")?"\t":first.includes(";")?";":",";
  const rows=parseDelimited(text,delimiter);
  if(!rows.length)throw new Error("Le tableau est vide.");
  const [headers,...data]=rows;
  if(headers.length<2)throw new Error("Le séparateur du tableau n'a pas été reconnu.");
  const wi=headers.findIndex(h=>["semaine","week"].includes(normalize(h)));
  const si=headers.findIndex(h=>["seance","session","jour","day"].includes(normalize(h)));
  const out=[];let week="",session="";
  for(const row of data){
    const w=wi>=0?row[wi]?.trim():"", s=si>=0?row[si]?.trim():"";
    if(w && w!==week){out.push("", /^semaine\s/i.test(w)?w:/^\d+$/.test(w)?"Semaine "+w+" :":w);week=w;session="";}
    if(s && s!==session){out.push("", "Séance : "+s);session=s;}
    const fields=row.map((v,i)=>v.trim()&&i!==wi&&i!==si?(headers[i]?.trim()||"Colonne "+(i+1))+" : "+v.trim():"").filter(Boolean);
    if(fields.length)out.push("- "+fields.join(" | "));
  }
  if(!out.length)throw new Error("Aucune ligne de programme détectée.");
  return out.join("\n").trim();
}
export async function readProgramFile(file){
  if(file.size>500000)throw new Error("Fichier trop volumineux (500 Ko maximum).");
  const ext=file.name.split(".").pop().toLowerCase();
  if(!["txt","csv","tsv"].includes(ext))throw new Error("Exporte d'abord le fichier en TXT, CSV ou TSV.");
  const text=(await file.text()).replace(/^\uFEFF/,"");
  if(!text.trim())throw new Error("Fichier vide.");
  if(text.includes("\u0000")||text.includes("\uFFFD"))throw new Error("Enregistre le fichier en UTF-8.");
  return ext==="txt"?text:spreadsheetToProgram(text,file.name);
}
