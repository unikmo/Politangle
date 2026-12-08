import {EW_REGISTER,EW_CAMPAIGN_BRIEFS,EW_PARTY_ACTIONS,ELECTIONWATCH_DATA,EW_VOTE_COMPARISONS,EW_CONGRESS_SOURCES,ewCongressFor,ewCongressPresidents} from "./feed";
"use strict";
const normalizeExplorer=x=>String(x??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ß/g,"ss").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const groupParty=p=>p==="PDS"||p==="Linkspartei.PDS"?"Die Linke":p;
function matchesParty(p,q){
 if(!q||groupParty(p)===q)return true;
 return q==="CDU/CSU"&&["CDU","CSU"].includes(p)||p==="CDU/CSU"&&["CDU","CSU"].includes(q);
}
function pickEW(data,{q="",category="",country="",party="",year=""}){
 const norm=normalizeExplorer(q), n=norm.split(" ").filter(Boolean);
 const issue=data.aliases.find(a=>a.words.some(w=>normalizeExplorer(w)===norm))?.id;
 const labels=data.tax.find(t=>[t.en,t.de,...t.aliases].some(w=>normalizeExplorer(w)===norm))?.id;
 const donorQuery=["campaign finance","campaign financing","dark money","donor influence","political donations","lobbyist donations","big donors","wealthy donors","super pac","super pacs"].includes(norm)&&(!category||category==="populism");
 const activeLens=donorQuery||data.tax.find(t=>t.id===(category||labels))?.lens===true;
 const topicMatch=(r,k)=>!k||r.topic===k||r.lenses.includes(k);
 const words=(xs)=>{const a=normalizeExplorer(xs.join(" "));return n.every(w=>a.includes(w));};
 return {issue,activeLens,donorQuery,
  records:data.records.filter(r=>(activeLens?r.taggedLens:!r.taggedLens)&&(!country||country===r.country)&&matchesParty(r.party,party)&&(!year||String(r.year)===year)&&topicMatch(r,category)&&(!norm||(donorQuery?r.country==="US"&&r.lenses.includes("populism"):issue?r.keys.includes(issue):labels?topicMatch(r,labels):words([r.issue,r.title,r.note,r.candidate,r.action,r.vote,r.coalition,r.outcome])))),
  context:!party&&!activeLens?data.context.filter(r=>(!country||country===r.country)&&(!year||r.date.startsWith(year))&&topicMatch(r,category)&&(!norm||(labels&&!issue?topicMatch(r,labels):words([r.title,r.note,r.date])))):[]
 };
}
// Match reviewed evidence to an exact promise, never an entire topic or party.
function reviewedVoteIndex(comparisons){
 const key=({country,year,party},title)=>JSON.stringify([country,year,party,title]);
 const rows=new Map();
 for(const v of Object.values(comparisons)){
  if(!v.recordTitle)continue;
  const k=key(v,v.recordTitle);
  if(!rows.has(k))rows.set(k,[]);
  rows.get(k).push(v);
 }
 return r=>rows.get(key(r,r.title))??[];
}
function voteFieldStatus({de=false,checkedNoPromise=false,hasVote=false}={}){
 return {
  vote:de?"Abstimmung nicht verifiziert":"Vote not verified",
  alignment:checkedNoPromise ? (de?"Nicht im Wahlprogramm":"Not an election promise")
   : hasVote ? (de?"Abgleich nicht verifiziert":"Alignment not verified")
   : (de?"Nicht bewertbar":"Not assessed")
 };
}
export function mountElectionWatch(root){
 const signals = new AbortController();
 const listen=(el,event,handler)=>el.addEventListener(event,handler,{signal:signals.signal});
 const d={...EW_REGISTER,records:[...EW_CAMPAIGN_BRIEFS,...EW_REGISTER.records]}, pilot=ELECTIONWATCH_DATA.topics[0], by=id=>root.querySelector("#"+id);
 const q=by("q"), category=by("category"), country=by("country"), party=by("party"), year=by("term"), main=by("results");
 const text=(tag,s="",cls="")=>{const e=document.createElement(tag);e.textContent=s;e.className=cls;return e;};
 const name={US:"United States",DE:"Germany"};
 const option=(v,s)=>{const e=text("option",s);e.value=v;return e;};
 const themes=document.createElement("optgroup"), lenses=document.createElement("optgroup");
 themes.label="Policy areas";lenses.label="Cross-cutting lenses";
 for(const k of d.tax)(k.lens?lenses:themes).append(option(k.id,k.en));
 category.replaceChildren(option("","All topics"),themes,lenses);
 by("presets").replaceChildren();
 const qs=new URLSearchParams(location.search);
 q.value=qs.get("q")||qs.get("thema")||(qs.has("partei")||qs.has("periode")?"Mindestlohn":"");
 category.value=qs.get("topic")||"";country.value=qs.get("country")||(qs.has("partei")||qs.has("periode")?"DE":"");
 if(country.selectedIndex<0)country.value="";if(category.selectedIndex<0)category.value="";
 function filterOptions(p=party.value,y=year.value){
  const rr=d.records.filter(r=>!country.value||r.country===country.value);
  const german=!country.value||country.value==="DE"?pilot.terms:[];
  const known=[...new Set([...rr.map(x=>groupParty(x.party)),...german.flatMap(t=>t.parties.map(x=>groupParty(x.name)))])].sort((a,b)=>a.localeCompare(b));
  const ys=[...new Set([...rr.map(x=>x.year),...german.map(t=>t.year),...d.context.filter(x=>!country.value||country.value===x.country).map(x=>+x.date.slice(0,4))])].sort((a,b)=>b-a);
  party.replaceChildren(option("","All parties"),...known.map(x=>option(x,x==="Die Linke"?x+" / PDS":x)));
  year.replaceChildren(option("","All years"),...ys.map(x=>option(x,String(x))));
  if([...party.options].some(o=>o.value===p))party.value=p;
  if(ys.includes(+y))year.value=y;
 }
 filterOptions(qs.get("party")||qs.get("partei")||"",qs.get("year")||qs.get("periode")||"");
 for(const [label,query] of [["Minimum wage","Mindestlohn"],["Civil rights","Civil Rights & Liberties"],["Campaign finance","Campaign finance"]]){
  const b=text("button",label);b.type="button";b.onclick=()=>{category.value="";q.value=query;draw();};by("presets").append(b);
 }
 function url(){
  const p=new URLSearchParams();
  for(const [k,v] of Object.entries({q:q.value,topic:category.value,country:country.value,party:party.value,year:year.value}))if(v)p.set(k,v);
  history.replaceState(history.state,"",location.pathname+(p.size?"?"+p:""));
 }
 function makeLink(url,label){const a=text("a",label);a.href=url;a.rel="noopener noreferrer";return a;}
 function links(items){const a=text("div","","links");items.forEach((s,i)=>a.append(makeLink(s,"Source "+(items.length>1?i+1:""))));return a;}
 function detail(parent,title,message,urls=[]){
  if(!message&&!urls.length)return;
  const section=text("section","","detail-entry");section.append(text("strong",title));
  if(message)section.append(text("p",message));if(urls.length)section.append(links(urls));parent.append(section);
 }
 function compact(a,len=140){if(!a)return "";if(a.length<=len)return a;let s=a.slice(0,len);return s.slice(0,s.lastIndexOf(" "))+"…";}
 function fact(pre,body){const p=text("p","","quick");p.append(text("b",pre+" · "),document.createTextNode(body));return p;}
 function govLine(c,y,isElection){
  const label=text("div","","govline");
  if(c==="DE"&&d.governments[y])for(const x of d.governments[y]){
   const l=text("div");l.append(text("b",x.parties.join(" · ")));if(x.period)l.append(text("span","  |  "+x.period));label.append(l);
  }
  if(c==="US"){
   const congresses=ewCongressFor(y,isElection);
   if(congresses.length){
    label.classList.add("congress-control");label.setAttribute("aria-label","President and congressional control");
    const partyName={D:"Democrats",R:"Republicans"};
    const handovers=[];
    const date=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
    for(const [number,from,house,senate,change] of congresses){
     const suffix=number===91?"st":number===92?"nd":number===93?"rd":"th";
     const line=text("div","","congress-line");
     line.append(text("b",number+suffix+" Congress · "+from+"–"+(from+2)));
     const presidents=ewCongressPresidents(from);
     if(presidents.main.length){
      const sameParty=presidents.main.every(([, ,p])=>p===presidents.main[0][2]);
      const shown=sameParty&&presidents.main.length>1
       ? presidents.main.map(([,n])=>n).join(", then ")+" (both "+presidents.main[0][2]+")"
       : presidents.main.map(([,n,p])=>n+" ("+p+")").join(", then ");
      line.append(text("span","President: "+shown,"president-name"));
      if(presidents.outgoing){
       const [, outgoingName, outgoingParty]=presidents.outgoing;
       const [incomingDate,incomingName]=presidents.main[0];
       handovers.push(outgoingName+" ("+outgoingParty+") served at the start of this Congress until "+incomingName+" took office on "+date.format(new Date(incomingDate))+".");
      }
      for(const [start,n] of presidents.main.slice(1))handovers.push(n+" took office on "+date.format(new Date(start))+".");
     }
     line.append(text("span","House: "+partyName[house]),text("span",change?"Senate: changed hands":"Senate: "+partyName[senate]));
     label.append(line);
     if(change)label.append(text("p",change,"congress-shift"));
    }
    const l=text("details","","congress-sources");
    l.append(text("summary","Sources"));
    handovers.forEach(note=>l.append(text("p",note,"congress-shift")));
    for(const [title,href] of EW_CONGRESS_SOURCES)l.append(makeLink(href,title));
    label.firstElementChild.append(l);
   }
  }
  return label.childElementCount?label:null;
 }
 const reviewedVotes=reviewedVoteIndex(EW_VOTE_COMPARISONS);
 function voteComparison(c,y,party,date){
  return EW_VOTE_COMPARISONS[[c,y,party,date].join(":")]||null;
 }
 const dash=()=>{const el=text("span","—","missing");el.setAttribute("aria-label","No verified entry");return el;};
 function partyLabel(r){
  const node=text("div",r.party,"party-name");
  if(r.candidate)node.append(text("small",r.candidate,"candidate"));
  return node;
 }
 function cellList(values,cls=""){
  const list=text("ul","","cell-list");
  values.forEach(value=>list.append(text("li",value,cls)));
  return list;
 }
 function record(r){
  const de=r.country==="DE";
  const campaign=text("p",r.title,"rhead");
  const m=text("details","","more");m.append(text("summary",de?"Mehr & Quellen":"More & sources"));
  if(r.brief){
   detail(m,r.kind,r.note,r.source);
   const v=EW_PARTY_ACTIONS[[r.country,r.year,r.lenses[0],r.party].join(":")];
   if(!v)return {party:partyLabel(r),campaign,more:m};
   const actual=text("div","","actual-record");
   actual.append(text("p",v.money,"funding-amount"));
   const recipients=text("p","","funding-recipients");
   recipients.append(text("strong","To: "));
   v.recipients.forEach(({short,name,amount},i)=>{
    if(i)recipients.append(document.createTextNode(" · "));
    const item=text("span","","recipient-item");
    const committee=text("abbr",short);committee.title=name;committee.setAttribute("aria-label",name);
    item.append(committee,document.createTextNode(" "+amount));
    recipients.append(item);
   });
   actual.append(recipients,text("p",v.headline,"action-outcome"));
   const evidence=text("details","","more");evidence.append(text("summary","Evidence"));
   v.details.forEach(([title,body,sources])=>detail(evidence,title,body,sources));
   detail(evidence,r.kind,r.note,r.source);
   actual.append(evidence);
   return {party:partyLabel(r),campaign,actual,fundingPeriod:v.fundingPeriod};
  }
  const reviews=reviewedVotes(r);
  const recorded=r.vote&&r.voteSources.length?compact(r.vote,150):"";
  const vote=reviews.length?cellList(reviews.flatMap(v=>v.vote.split(" | "))):recorded;
  const status=voteFieldStatus({de,hasVote:!!vote});
  const coalition=de&&r.coalition&&r.coalitionSources.length?compact(r.coalition,145):"";
  let outcome="";
  if(r.outcome&&r.outcomeSources.length){
   const later=r.country==="US"&&r.year===1976&&r.party==="Republican"&&r.topic==="agriculture";
   outcome=(later?"Later, under Carter: ":"")+compact(r.outcome,155);
  }else if(!vote&&r.action&&r.actionSources.length){
   outcome=(de?"Schritt: ":"Action: ")+compact(r.action,140);
  }
  detail(m,de?"Wahlprogramm":"Campaign source",r.title,r.source);
  detail(m,"Action recorded",r.action,r.actionSources);
  detail(m,"Vote evidence",r.vote,r.voteSources);
  for(const v of reviews)detail(m,"Reviewed comparison · "+v.date,v.note,v.sources);
  if(de&&r.coalition)detail(m,"Koalitionsvertrag",r.coalition,r.coalitionSources);
  detail(m,"Outcome evidence",r.outcome,r.outcomeSources);
  for(const [title,body] of r.context)detail(m,title+" · research note",body);
  detail(m,"Evidence limit",r.limit||(!vote?"No specific vote is linked to this position in the current register.":""));
  const alignment=reviews.length?cellList(reviews.map(v=>v.label),"vote-result"):"";
  return {party:partyLabel(r),campaign,coalition,vote:vote||text("span",status.vote,"missing"),alignment:alignment||text("span",status.alignment,"missing"),outcome,more:m};
 }
 function contextRecord(r){
  const a=text("article","","record-row");
  a.append(text("p",r.date+" · Historical context","party-name context-mark"),text("p",r.title,"rhead"),text("p",r.note,"quick"));
  const m=text("details","","more");m.append(text("summary","More & sources"));
  detail(m,"Context, not a campaign pledge",r.limit,r.sources);a.append(m);return a;
 }
 function specialized(r){
  const inGov=r.p.role==="Regierung";
  const party=text("div",r.p.name,"party-name");
  if(inGov)party.append(text("small",r.year===2021&&r.p.party==="FDP"?"Regierung bis Nov. 2024":"Regierung","candidate governing"));
  const campaign=text("p",r.p.campaign?.label??r.p.campaignGap??"Position nicht belegt",r.p.campaign?"rhead":"rhead unverified");
  const acts=r.actions.filter(x=>Object.hasOwn(x.parties,r.p.party));
  const matches=acts.map(act=>voteComparison("DE",r.year,r.p.party,act.date)).filter(Boolean);
  const vote=text("ul","","cell-list");
  for(const act of acts){
   const li=text("li");li.append(text("b",act.parties[r.p.party]),document.createTextNode(" · "+act.label+(act.kind==="Ausschuss"?" (Ausschuss)":"")));vote.append(li);
  }
  const alignment=text("ul","","cell-list");
  for(const m of matches)alignment.append(text("li",m.label,"vote-result vote-"+m.verdict));
  const more=text("details","","more");more.append(text("summary","Mehr & Quellen"));
  if(r.p.campaign)detail(more,"Wahlprogramm",r.p.campaign.label,r.p.campaign.sources);
  else if(r.p.campaignEvidence)detail(more,"Geprüftes Wahlprogramm",r.p.campaignGap,r.p.campaignEvidence);
  if(inGov)detail(more,"Koalitionsvertrag",r.contract.note,r.contract.sources);
  if(inGov&&r.milestone)detail(more,"Umsetzung in der Wahlperiode",r.milestone.note,r.milestone.sources);
  if(r.p.note)detail(more,r.p.kind,r.p.note,r.p.sources);
  acts.forEach(x=>detail(more,x.kind+" · "+x.date,x.note,x.sources));
  matches.forEach(x=>detail(more,"Geprüfter Abgleich · "+x.date,x.note,x.sources));
  const status=voteFieldStatus({de:true,hasVote:!!acts.length,checkedNoPromise:!r.p.campaign&&r.p.campaignGap==="Nicht im Wahlprogramm"&&!!r.p.campaignEvidence?.length});
  return {party,campaign,coalition:inGov?r.contract.label:"",vote:acts.length?vote:text("span",status.vote,"missing"),alignment:matches.length?alignment:text("span",status.alignment,"missing"),outcome:r.outcome||"",more:more.childElementCount>1?more:null};
 }
 function comparisonTable(c,groups,title,campaignOnly){
  const de=c==="DE";
  const columns=[["party",de?"Partei":"Party"],["campaign",de?"Wahlprogramm":"Campaign position"]];
  const fundingPeriod=campaignOnly?groups.flat().find(entry=>entry.fundingPeriod)?.fundingPeriod:null;
  const actionLens=!!fundingPeriod;
  if(actionLens)columns.push(["actual","What they did"]);
  if(!campaignOnly){
   if(de)columns.push(["coalition","Koalitionsvertrag"]);
   columns.push(["vote",de?"Abstimmung":"Recorded vote"],["alignment",de?"Abgleich mit Wahlversprechen":"Promise alignment"],["outcome",de?"Umsetzung":"Outcome"]);
  }
  const holder=text("div","","comparison");
  const table=text("table","","comparison-table"+(actionLens?" action-table":campaignOnly?" campaign-table":de?" de-table":" us-table"));
  table.setAttribute("role","table");table.setAttribute("aria-label",title+" · "+name[c]);
  const cols=document.createElement("colgroup");
  const head=document.createElement("thead"), row=document.createElement("tr");head.setAttribute("role","rowgroup");row.setAttribute("role","row");
  for(const [k,l] of columns){
   cols.append(text("col","","col-"+k));
   const th=text("th",l);th.scope="col";th.setAttribute("role","columnheader");row.append(th);
  }
  head.append(row);table.append(cols,head);
  for(const group of groups){
   const body=document.createElement("tbody");body.setAttribute("role","rowgroup");
   const shared=group.length>1;
   group.forEach((entry,i)=>{
    const row=document.createElement("tr");row.setAttribute("role","row");
    for(const [k,l] of columns){
     if(k==="party"&&shared&&i)continue;
     const cell=text(k==="party"?"th":"td","","field-"+k);
     cell.setAttribute("role",k==="party"?"rowheader":"cell");
     if(k==="party"){cell.scope=shared?"rowgroup":"row";if(shared)cell.rowSpan=group.length;}
     if(k!=="party"&&k!=="campaign"){
      const label=text("span",l,"mobile-label");label.setAttribute("aria-hidden","true");cell.append(label);
     }
     if(entry[k] instanceof Node)cell.append(entry[k]);
     else if(entry[k])cell.append(document.createTextNode(entry[k]));
     else {cell.classList.add("empty-cell");cell.append(dash());}
     if(k==="campaign"&&entry.more)cell.append(entry.more);
     row.append(cell);
    }
    body.append(row);
   });
   table.append(body);
  }
  if(fundingPeriod){
   const scope=text("p","","funding-scope");
   scope.append(text("strong","Funding period: "),text("span",fundingPeriod.label+". "),
    text("span","National party committees only, not individual candidates or lawmakers."));
   holder.append(scope);
  }
  holder.append(table);return holder;
 }
 function panel(c,records,events,deep,campaignOnly=false){
  const section=text("section","","country-panel");if(!country.value)section.append(text("h3",name[c]));
  const tl=text("div","","timeline");
  const years=new Map;
  function add(y,type,obj){if(!years.has(y))years.set(y,{rows:[],events:[],deep:[]});years.get(y)[type].push(obj);}
  records.forEach(x=>add(x.year,"rows",x));events.forEach(e=>add(+e.date.slice(0,4),"events",e));
  if(deep)for(const t of pilot.terms.filter(t=>!year.value||+year.value===t.year)){
   const rr=t.parties.filter(p=>matchesParty(p.name,party.value)||matchesParty(p.party,party.value));if(rr.length)add(t.year,"deep",{...t,parties:rr});
  }
  if(!years.size){const e=text("div","","empty");e.append(text("p","No reviewed entries for these filters."));section.append(e);return section;}
  [...years.entries()].sort((a,b)=>b[0]-a[0]).forEach(([y,g],i)=>{
   const card=text("section","","period"), title=text("h4",g.deep[0]?.label??(g.rows.length?String(y)+" election":String(y)));
   card.append(title);
   if(c==="US"&&year.value&&y>2008&&g.rows.some(r=>EW_PARTY_ACTIONS[[r.country,r.year,r.lenses[0],r.party].join(":")])){
    const all=new URLSearchParams(location.search);all.delete("year");all.delete("periode");
    const link=makeLink("?"+all.toString(),"Earlier elections");link.className="earlier-elections";title.append(document.createTextNode(" "),link);
   }
   if(c==="US"||(!campaignOnly&&(g.rows.length||g.deep.length))){const gv=govLine(c,y,!!g.rows.length);if(gv)card.append(gv);}
   const show=text("details");show.open=!!year.value||i<2||years.size<=3;
   if(campaignOnly&&c==="US"&&i>0&&!year.value&&g.rows.some(r=>EW_PARTY_ACTIONS[[r.country,r.year,r.lenses[0],r.party].join(":")]))show.open=false;
   const sum=text("summary","","period-toggle");
   const n=g.deep.length?g.deep[0].parties.length:g.rows.length;
   sum.append(text("span",n?(show.open?"Hide entries":"Show "+n+(n===1?" entry":" entries")):"Historical context"));
   show.append(sum);
   // Populate closed periods on demand.
   function fill(){
    if(show.childElementCount>1)return;
    const body=text("div");
    const groups=[];
    for(const t of g.deep){
     const milestone=t.events.find(e=>e.kind==="Umsetzung");
     const result=({2005:"Branchenregelung reformiert",2009:"Allgemeiner Mindestlohn nicht beschlossen",2013:"8,50 € ab Januar 2015",2017:"12 € nicht erreicht",2021:"12 € ab Oktober 2022",2025:"13,90 € seit Januar 2026"})[t.year]??"";
     t.parties.forEach(p=>groups.push([specialized({p,actions:t.actions,year:t.year,contract:t.contract,outcome:p.role==="Regierung"?result:"",milestone})]));
    }
    const recordGroups=new Map();
    for(const r of g.rows){
     const key=[r.party,r.candidate].filter(Boolean).join(" · ");
     if(!recordGroups.has(key))recordGroups.set(key,[]);
     recordGroups.get(key).push(record(r));
    }
    groups.push(...recordGroups.values());
    if(groups.length)body.append(comparisonTable(c,groups,title.textContent,campaignOnly));
    g.events.forEach(r=>body.append(contextRecord(r)));
    show.append(body);
   }
   if(show.open)fill();show.addEventListener("toggle",()=>{if(show.open)fill();if(n)sum.firstElementChild.textContent=show.open?"Hide entries":"Show "+n+(n===1?" entry":" entries");});
   if(campaignOnly&&(c!=="US"||!g.rows.some(r=>EW_PARTY_ACTIONS[[r.country,r.year,r.lenses[0],r.party].join(":")])||i===0||year.value)){fill();card.append(show.lastElementChild);}
   else if(campaignOnly){card.append(show);}
   else if(i<2||years.size<=3||year.value){fill();card.append(show.lastElementChild);}
   else card.append(show);
   tl.append(card);
  });
  section.append(tl);return section;
 }
 const current=()=>({q:q.value,category:category.value,country:country.value,party:party.value,year:year.value});
 function browse(){
  by("browseIntro").hidden=false;root.classList.remove("has-results");
  by("presets").hidden=false;by("resultTitle").textContent="Browse topics";by("actualCount").textContent="";
  const blocks=[];
  for(const lens of [false,true]){
   const grid=text("div","","topic-grid");
   if(lens)blocks.push(text("h3","Cross-cutting lenses","lens-head"));
   d.tax.filter(t=>t.lens===lens).forEach(t=>{
    const f=pickEW(d,{...current(),category:t.id});
    const b=text("button","","topic-card");b.type="button";
    b.append(text("span",t.en),text("small",[...new Set(f.records.concat(f.context).map(x=>x.country))].sort().map(x=>x==="DE"?"DE":"US").join("  ·  ")||"No tagged records yet"));
    b.onclick=()=>{category.value=t.id;draw();category.focus();};grid.append(b);
   });
   blocks.push(grid);
  }
  main.replaceChildren(...blocks);
 }
 function draw(){
  url();
  if(!q.value.trim()&&!category.value&&!party.value&&!year.value&&!country.value){browse();return;}
  by("presets").hidden=true;by("browseIntro").hidden=true;root.classList.add("has-results");
  const f=pickEW(d,current()), top=d.tax.find(t=>t.id===category.value);
  const showDeep=(!country.value||country.value==="DE")&&(!top||top.id==="labor")&&(f.issue==="minimum wage"||(!q.value.trim()&&(!top||top.id==="labor"))||["labor employment","arbeit beschaftigung"].includes(normalizeExplorer(q.value)));
  by("resultTitle").textContent=f.donorQuery?"Campaign finance":q.value.trim()?q.value.trim():top?.en??"Election records";
  const cross=text("div","","country-sections"+(country.value?" single":""));
  const count=showDeep?f.records.filter(r=>r.country==="US").length+pilot.terms.filter(t=>!year.value||t.year===+year.value).reduce((n,t)=>n+t.parties.filter(p=>matchesParty(p.name,party.value)||matchesParty(p.party,party.value)).length,0):f.records.length;
  by("actualCount").textContent=f.activeLens?"":count?count+(count===1?" position":" positions"):"";
  for(const c of (country.value?[country.value]:["US","DE"]))cross.append(panel(c,f.records.filter(r=>r.country===c&&!(showDeep&&c==="DE")),f.context.filter(r=>r.country===c),showDeep&&c==="DE",f.activeLens));
  const components=[];
  if((f.donorQuery||top?.id==="populism")&&country.value!=="DE"&&!year.value){
   const history=text("p","Earlier context: ","finance-history");
   history.append(makeLink("https://www.govinfo.gov/app/details/PLAW-107publ155","2002 McCain–Feingold law"),document.createTextNode(" · "),makeLink("https://www.fec.gov/legal-resources/court-cases/citizens-united-v-fec/","2010 Citizens United ruling"));
   components.push(history);
  }
  components.push(cross);main.replaceChildren(...components);
 }
 listen(q,"input",draw);listen(category,"change",draw);listen(country,"change",()=>{filterOptions();draw();});listen(party,"change",draw);listen(year,"change",draw);draw();
 return ()=>signals.abort();
}
