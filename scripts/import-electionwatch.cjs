"use strict";
// Intentionally export an allowlist, not the private research register.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const source=process.argv[2];if(!source)throw Error("Pass the reviewed ElectionWatch dist directory");
const read=f=>fs.readFileSync(path.join(source,f),"utf8");
const ctx=vm.createContext({});
const load=(f,id)=>(vm.runInContext(read(f),ctx),vm.runInContext(id,ctx));
const register=load("register.js","EW_REGISTER");
const reviews=load("vote-alignment.js","EW_VOTE_COMPARISONS");
const pilot=load("topics.js","ELECTIONWATCH_DATA");
const finance=load("party-actions.js","EW_PARTY_ACTIONS");
const briefs=load("campaign-briefs.js","EW_CAMPAIGN_BRIEFS");
const funding=briefs.filter(r=>r.country==="US"&&r.lenses.includes("populism")&&Object.hasOwn(finance,[r.country,r.year,"populism",r.party].join(":")));
assert.equal(funding.length,10);
const reviewedUS=Object.values(reviews).filter(r=>r.country==="US"&&["Pass Lilly Ledbetter legislation","Raise federal minimum wage to $15"].includes(r.recordTitle));
const records=register.records.filter(r=>reviewedUS.some(v=>v.year===r.year&&v.party===r.party&&v.country===r.country&&v.recordTitle===r.title)).map(({context,quality,...r})=>({...r,context:[]}));
assert.equal(records.length,2);
const reviewedDE=Object.values(reviews).filter(r=>r.country==="DE"&&[2013,2021].includes(r.year));
const union2013=pilot.topics[0].terms.find(t=>t.year===2013).parties.find(p=>p.party==="CDU/CSU");
reviewedDE.push({
 country:"DE",year:2013,party:"CDU/CSU",date:"2014-07-03",verdict:"not-equivalent",
 label:"Anderes Modell als im Wahlprogramm",
 note:"CDU und CSU warben für einen von Tarifpartnern festzulegenden Mindestlohn mit Spielraum für Unterschiede nach Region und Branche. Der Gesetzentwurf sah stattdessen einen allgemeinen Einstiegssatz von 8,50 € mit Übergangsregeln vor. In der Unionsfraktion stimmten 286 dafür, 5 dagegen, 2 enthielten sich und 18 stimmten nicht ab.",
 vote:"286 Ja, 5 Nein, 2 Enthaltungen",
 sources:[...union2013.campaign.sources,...union2013.sources,"https://www.bundestag.de/webarchiv/textarchiv/2014/kw27_de_tarifautonomie-286268"]
});
const terms=pilot.topics[0].terms.filter(t=>[2013,2021].includes(t.year)).map(t=>{
 const checked=reviewedDE.filter(v=>v.year===t.year);
 return {
  year:t.year,label:t.label,government:t.government,contract:t.contract,
  parties:t.parties.filter(p=>checked.some(v=>v.party===p.party)).map(({name,party,role,campaign})=>({name,party,role,campaign})),
  actions:t.actions.filter(a=>checked.some(v=>v.date===a.date)).map(a=>({...a,parties:Object.fromEntries(Object.entries(a.parties).filter(([p])=>checked.some(v=>v.party===p&&v.date===a.date)))})),
  events:t.events.filter(e=>e.kind==="Umsetzung")
 };
});
assert.equal(terms.reduce((n,t)=>n+t.parties.length,0),9);
const shortcuts=require("../lib/electionwatch/shortcut-evidence.json");
const infrastructure=require("../lib/electionwatch/us-infrastructure.json");
for(const e of [...shortcuts.entries,...infrastructure]){
 const platform=e.platform??shortcuts.platform;
 const row={
  country:"US",year:e.year??2020,party:e.party??"Democratic",candidate:e.candidate??"Joe Biden",
  role:e.role??(e.year?"":"Presidential ticket elected"),
  topic:e.topic,issue:e.issue,title:e.title,measure:e.measure,keys:[e.issue.toLowerCase()],lenses:[],
  source:[platform],action:e.action,vote:"",voteSources:[],coalition:"",coalitionSources:[],
  outcome:e.outcome,outcomeSources:e.outcomeSources,actionSources:e.comparison?.sources??e.outcomeSources,
  limit:e.limit??"",context:[],voteException:e.voteException
 };
 records.push(row);
 if(e.comparison)reviewedUS.push({...e.comparison,country:row.country,year:row.year,party:row.party,
  recordTitle:row.title,sources:[platform,...e.comparison.sources,...e.outcomeSources]});
}
const comparisonRows=Object.create(null);
for(const v of [...reviewedUS,...reviewedDE]){
 const dateKey=[v.country,v.year,v.party,v.date].join(":");
 // Several distinct platform promises can be compared with the same omnibus roll call.
 const key=Object.hasOwn(comparisonRows,dateKey)?dateKey+":"+v.recordTitle:dateKey;
 assert.ok(!Object.hasOwn(comparisonRows,key));
 comparisonRows[key]=v;
}
const c=(id,obj)=>'const '+id+' = '+JSON.stringify(obj,null,2)+';\n';
const allowed=new Set(["labor","rights","populism",...shortcuts.entries.map(e=>e.topic)]);
const data=c("EW_REGISTER",{records,context:[],governments:Object.fromEntries(terms.map(t=>[t.year,t.government])),tax:register.tax.filter(t=>allowed.has(t.id)).map(t=>t.id==="populism"?{...t,en:"Campaign finance",de:"Wahlkampffinanzierung"}:t),aliases:[...register.aliases.filter(a=>a.id==="minimum wage"),...shortcuts.entries.map(e=>({id:e.issue.toLowerCase(),words:[e.issue,...e.aliases]}))]})
+c("EW_CAMPAIGN_BRIEFS",funding)
+c("EW_PARTY_ACTIONS",Object.fromEntries(funding.map(r=>{const k=[r.country,r.year,"populism",r.party].join(":");return [k,finance[k]]})))
+c("ELECTIONWATCH_DATA",{topics:[{terms}]})
+c("EW_VOTE_COMPARISONS",comparisonRows);
const congress=read("us-congress.js").replace(/^if\(typeof module.*$/gm,"");
fs.writeFileSync("lib/electionwatch/feed.js",data+congress+'\nexport {EW_REGISTER,EW_CAMPAIGN_BRIEFS,EW_PARTY_ACTIONS,ELECTIONWATCH_DATA,EW_VOTE_COMPARISONS,EW_CONGRESS_SOURCES,ewCongressFor,ewCongressPresidents};\n');
