(() => {
'use strict';
const dictionaries={"es":{"About":"Sobre mí","Experience":"Experiencia","Education":"Formación","Skills":"Competencias","Projects":"Proyectos","Contact":"Contacto","Resume":"Currículum","Based in Porto, Portugal":"En Oporto, Portugal","Full-Stack Developer | React & .NET":"Desarrollador Full Stack | React y .NET","View My Work":"Ver proyectos","About Me":"Sobre mí","Get In Touch":"Contactar","Professional Experience":"Experiencia profesional","Featured Projects":"Proyectos destacados","All Projects":"Todos los proyectos","Read case study":"Leer caso de estudio","Skip to main content":"Ir al contenido","I build React interfaces and .NET services backed by relational databases. My projects include an audited banking ledger, SQL analytics and tools for managing job applications.":"Desarrollo interfaces React y servicios .NET con bases de datos relacionales. Mis proyectos incluyen un sistema bancario con auditoría, análisis SQL y gestión de candidaturas."},"fr":{"About":"À propos","Experience":"Expérience","Education":"Formation","Skills":"Compétences","Projects":"Projets","Contact":"Contact","Resume":"CV","Based in Porto, Portugal":"À Porto, Portugal","Full-Stack Developer | React & .NET":"Développeur Full Stack | React et .NET","View My Work":"Voir les projets","About Me":"À propos","Get In Touch":"Me contacter","Professional Experience":"Expérience professionnelle","Featured Projects":"Projets à la une","All Projects":"Tous les projets","Read case study":"Lire l’étude de cas","Skip to main content":"Aller au contenu","I build React interfaces and .NET services backed by relational databases. My projects include an audited banking ledger, SQL analytics and tools for managing job applications.":"Je développe des interfaces React et des services .NET avec des bases de données relationnelles. Mes projets comprennent un système bancaire auditable, des analyses SQL et la gestion de candidatures."},"de":{"About":"Über mich","Experience":"Erfahrung","Education":"Ausbildung","Skills":"Kenntnisse","Projects":"Projekte","Contact":"Kontakt","Resume":"Lebenslauf","Based in Porto, Portugal":"In Porto, Portugal","Full-Stack Developer | React & .NET":"Full-Stack-Entwickler | React und .NET","View My Work":"Projekte ansehen","About Me":"Über mich","Get In Touch":"Kontakt aufnehmen","Professional Experience":"Berufserfahrung","Featured Projects":"Ausgewählte Projekte","All Projects":"Alle Projekte","Read case study":"Fallstudie lesen","Skip to main content":"Zum Inhalt springen","I build React interfaces and .NET services backed by relational databases. My projects include an audited banking ledger, SQL analytics and tools for managing job applications.":"Ich entwickle React-Oberflächen und .NET-Dienste mit relationalen Datenbanken. Meine Projekte umfassen ein Bankbuchungssystem mit Prüfprotokoll, SQL-Analysen und Bewerbungsverwaltung."}};
const additions={es:['Empleos de temporada y a tiempo parcial','Competencias','Uso diario','Buen dominio','Conocimientos básicos'],fr:['Emplois saisonniers et à temps partiel','Compétences','Usage quotidien','Bonne maîtrise','Notions'],de:['Saison- und Teilzeitstellen','Kenntnisse','Tägliche Nutzung','Gute Kenntnisse','Grundkenntnisse']};for(const [lang,values] of Object.entries(additions)){['Summer & Part-Time Jobs','Skills','Daily','Comfortable','Familiar'].forEach((key,i)=>dictionaries[lang][key]=values[i]);dictionaries[lang]['Full-Stack Developer · .NET, React, PostgreSQL']=dictionaries[lang]['Full-Stack Developer | React & .NET'];}
const names={en:'English',pt:'Português',es:'Español',fr:'Français',de:'Deutsch'};
const script=document.currentScript;
const bar=document.createElement('div');bar.className='language-switcher';
const label=document.createElement('label');label.textContent='Language / Idioma ';label.htmlFor='portfolio-language';
const select=document.createElement('select');select.id='portfolio-language';
Object.entries(names).forEach(([value,text])=>{const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option)});
bar.append(label,select);(document.querySelector('.nav-cta')||document.querySelector('main')||document.body).prepend(bar);
dictionaries.pt=portfolioPortuguese.text;
const patterns={pt:portfolioPortuguese.patterns};
const titles={en:document.title,pt:portfolioPortuguese.title};
const attributes=['aria-label','placeholder','title','alt'];
const skipped='script,style,pre,code,.language-switcher';
const normalise=text=>text.trim().replace(/\s+/g,' ');
let current='en';

function translate(english){
  const dictionary=dictionaries[current]||{};
  if(Object.hasOwn(dictionary,english))return dictionary[english];
  for(const [pattern,replacement] of patterns[current]||[]){
    const match=english.match(pattern);
    if(match)return replacement.replace('$1',()=>translate(match[1]));
  }
  return english;
}

// Each slot is one text node or attribute. It remembers the English source and the last
// value written here, so text set later by other scripts is recognised as new source text.
const slots=new Map();
function render(node,name){
  const value=name?node.getAttribute(name):node.data;
  if(value===null||!/\p{L}/u.test(value))return;
  if(!slots.has(node))slots.set(node,{});
  const key=name||'text';
  const slot=slots.get(node)[key]||(slots.get(node)[key]={});
  if(value!==slot.written)slot.source=toEnglish(value);
  const source=normalise(slot.source);
  const result=translate(source);
  const next=result===source?slot.source:slot.source.match(/^\s*/)[0]+result+slot.source.match(/\s*$/)[0];
  slot.written=next;
  if(next===value)return;
  if(name)node.setAttribute(name,next);else node.data=next;
}

// Scripts can copy translated text, such as a button label restored after sending.
function toEnglish(value){
  const text=normalise(value);
  const entry=Object.entries(dictionaries[current]||{}).find(([,translated])=>translated===text);
  return entry?value.replace(value.trim(),()=>entry[0]):value;
}

function visit(root){
  if(root.nodeType===Node.TEXT_NODE){if(root.parentElement&&!root.parentElement.closest(skipped))render(root);return;}
  if(root.nodeType!==Node.ELEMENT_NODE||root.closest(skipped))return;
  for(const name of attributes)if(root.hasAttribute(name))render(root,name);
  root.childNodes.forEach(visit);
}

const observer=new MutationObserver(records=>{
  for(const record of records){
    if(record.type==='childList')record.addedNodes.forEach(node=>{if(node.isConnected)visit(node);});
    else if(record.type==='characterData')visit(record.target);
    else if(!record.target.closest(skipped))render(record.target,record.attributeName);
  }
  observer.takeRecords();
});

function apply(language){
  const next=dictionaries[language]?language:'en';
  for(const node of slots.keys())if(!node.isConnected)slots.delete(node);
  visit(document.body);
  current=next;
  visit(document.body);
  observer.takeRecords();
  document.title=titles[next]||titles.en;
  document.documentElement.lang=next==='pt'?'pt-PT':next;
  select.value=next;
  try{localStorage.setItem('portfolio-language',next)}catch{}
}
let saved;try{saved=localStorage.getItem('portfolio-language')}catch{}apply(saved||'en');observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});select.addEventListener('change',()=>apply(select.value));
})();
