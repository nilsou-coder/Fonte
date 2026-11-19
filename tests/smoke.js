const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname,'..','www','index.html'),'utf8');
const catalog = fs.readFileSync(path.join(__dirname,'..','www','catalog.js'),'utf8');
const assert = require('assert');
assert(html.includes('FONTE OPS'), 'brand present');
['Mission','Arsenal','Rapport','Dossier'].forEach(x=>assert(html.includes(x),`navigation label ${x}`));
assert(catalog.length > 100000, 'exercise catalogue loaded and substantial');
assert(html.includes('fonteops-export-v3')&&html.includes('localDatabaseDocs'), 'complete backup/restore format present');
assert(html.includes('opsRestoreDocs'), 'database restore routine present');
const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>(.*?)<\/script>/gs)].map(m=>m[1]).filter(x=>x.trim());
assert(scripts.length>=1, 'inline application script found');
const src=scripts.find(x=>x.includes('function opsSlots')) || scripts[scripts.length-1];
function extract(fn){
 const start=src.indexOf('function '+fn+'('); assert(start>=0,fn+' defined');
 let brace=src.indexOf('{',start), depth=0, end=brace;
 for(;end<src.length;end++){if(src[end]==='{')depth++;else if(src[end]==='}'&&--depth===0)break;}
 return src.slice(start,end+1);
}
const FORMAT_LABELS={complex:'Complex',interval:'Interval',amrap:'AMRAP'};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opsSlots=eval('('+extract('opsSlots')+')');
assert.deepStrictEqual(opsSlots({frequency:3}).map(x=>x.name),['Force','Conditionnement','Capacité']);
assert.equal(opsSlots({frequency:6}).length,6);
assert.equal(opsSlots({frequency:1}).length,2);
const opsRead=(k,fb)=>fb;
const opsWeekKey=()=> '2026-11-16';
const opsWeeklyPlan=new Function('opsWeekKey','opsRead','opsSlots','FORMAT_LABELS','esc','return '+extract('opsWeeklyPlan'))(opsWeekKey,opsRead,opsSlots,FORMAT_LABELS,esc);
const htmlPlan=opsWeeklyPlan({frequency:3});
assert(htmlPlan.includes('Préparer la mission')&&htmlPlan.includes('Marquer terminé'));
assert(htmlPlan.includes('Lundi')&&htmlPlan.includes('Mercredi'));
console.log('Fonte Ops smoke checks passed.');
