const $=id=>document.getElementById(id);
const lenses=[
['Contrarian','Find the risk','What if the oven fails next month?','The repair could take several days. Could you keep the two cafés you already supply if you had to choose whose bread to bake?','A Contrarian challenges assumptions I might be taking for granted. Apply that viewpoint to my decision. Which assumption is most vulnerable? What could go wrong, how serious would it be, and how could I check?','my repair tech warned me the [oven\'s steam generator is wearing out]—it could last another year or quit next month'],
['First Principles','Revisit the goal','Do you need more orders or steadier income?','You pay for flour and wages while you wait 45 days to get paid. Would a smaller order with faster payment serve you better?','A First Principles Thinker starts with the underlying goal and questions how the problem has been framed. Apply that viewpoint to my decision. What am I actually trying to achieve? What other ways could I achieve it?','they\'re offering the same wholesale rate I give the cafes, [paid net-45]'],
['Expansionist','Look for upside','Will guests know who baked their croissants?','Would the hotel name your bakery on the breakfast menu? Guests might visit the shop. Ask for the introduction and leave those hoped-for sales out of your budget.','An Expansionist looks for opportunities I may be overlooking if things go better than expected. Apply that viewpoint to my decision. What else might become possible? How could I test that possibility at little cost?','I\'d really like the steady volume, [especially if the hotel takes off], but I\'m not sure whether to say yes'],
['Outsider','Question the wording','How many loaves is “near”?','Do you have room for 20 more loaves or 200? Someone new to the business might ask for a Saturday baking schedule before ruling out that day.','An Outsider approaches my decision without assuming familiarity with my world. Read it from that viewpoint. What have I left unexplained? Which missing facts could change the advice you give me?','Saturdays are already [near max capacity] for our 12-year-old deck oven'],
['Executor','Try it in practice','Can you get the van away by six?','The hotel is 15 minutes away and wants breakfast by 6:15. Time a full load and a practice drive. How much room is left for a delay?','An Executor examines what it would take to put an idea into practice. Apply that viewpoint to my decision. What would I do first? Who needs to do what, what could get in the way, and how could I test the plan?','my lease says no loading vans or rolling racks [in the back alley before 5:30 a.m.]']
];
function buttons(id,items,fn,start=0){
const box=$(id);
items.forEach((title,i)=>{let b=document.createElement('button');b.innerHTML=title;b.onclick=()=>{Array.from(box.children).forEach(el=>el.setAttribute('aria-pressed',el===b));fn(i)};box.append(b)});box.children[start].click()
}
const lensDescriptions=[
  "Looks for what could go wrong. Challenges the assumptions you’re most inclined to take for granted, especially when you’re excited about an idea.",
  "Steps back from the question you’ve asked. What are you actually trying to achieve? Have you been trying to solve the wrong problem?",
  "Looks for opportunities you may have overlooked. What if your idea works better than expected? What else might that make possible?",
  "Reads your question as someone unfamiliar with your world. What have you left unexplained because it seems obvious to you?",
  "Turns an attractive idea into a practical question. What would you actually do on Monday morning? What’s standing in the way?"
];
buttons('cards',lenses.map((v,i)=>'<span>0'+(i+1)+'</span>'+v[0]+'<small>'+v[1]+'</small>'),i=>{
const [n,h,q,ex,p,line]=lenses[i];
const name=n+(i===1?' Thinker':'');
$('lens').innerHTML='<div class="lensIntro"><h3>The '+name+'</h3><p>'+lensDescriptions[i]+'</p></div><div class="snippet"><small>From the bakery question</small><p>“…'+line.replace('[','<mark>').replace(']','</mark>')+'…”</p></div><div class="angle"><h3>'+q+'</h3><p>'+ex+'</p><small>Try this viewpoint</small><div class="prompt"><div class="copytext">'+p+'</div><button class="copy">Copy this lens</button></div></div>'},2)
const base=[1,3,0,2,4], orders=['12534','23145','34251','45312','51423'];let slots=base,same=false;
lenses.forEach((v,i)=>$('track').add(new Option(v[0],i)));$('track').value='2';
function show(){
let rows=same?orders.map(()=>orders[0]):orders;
const selected=+$('track').value, pick=slots.indexOf(selected)+1;
const positions=rows.map(row=>row.indexOf(String(pick)));
const mode=same?'What if everyone saw the same order?':slots===base?'The bakery discussion':'Practice shuffle';
$('same').textContent=same?'Show different orders':'Same order for all';
$('same').setAttribute('aria-pressed',same);
$('grid').innerHTML='<table><caption>'+mode+'</caption><thead><tr><th scope="col">Reviewer</th>'+
  ['First','2nd','3rd','4th','Last'].map(pos=>'<th scope="col">'+pos+'</th>').join('')+
  '</tr></thead><tbody>'+rows.map((row,i)=>'<tr><th scope="row">Reviewer '+(i+1)+'</th>'+
    [...row].map((n,j)=>'<td'+(j===positions[i]?' class="hit"':'')+' aria-label="'+'ABCDE'[j]+', '+lenses[slots[n-1]][0]+'">'+'ABCDE'[j]+'</td>').join('')+
  '</tr>').join('')+'</tbody></table>';
const answer=selected===2?'the banquet idea':'the '+lenses[selected][0]+' answer';
$('trace').textContent=same?'Everyone would read '+answer+' as '+'ABCDE'[positions[0]]+'.':
  'Reviewer '+(positions.indexOf(4)+1)+(slots===base?' read ':' would read ')+answer+' last (E). Reviewer '+(positions.indexOf(0)+1)+(slots===base?' read it':' would read it')+' first (A).';
}
$('same').onclick=()=>{same=!same;show()};$('track').onchange=show;$('mix').onclick=()=>{same=false;let a;do{a=base.slice();for(let i=4;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}while(a.indexOf(+$('track').value)===slots.indexOf(+$('track').value));slots=a;show()};$('reset').onclick=()=>{same=false;slots=base;$('track').value='2';show()};show();
const topics=[
['Delivery','Test the route. Ask for 6:30–6:45 if necessary.','Could the counter helper or a courier deliver? Check idling and noise restrictions.','The lease names the alley. Investigate front-street loading or preparing the van elsewhere.'],
['Nadia','Have backup staffing in case she leaves.','A job application is no resignation. Plan for both outcomes and keep the details private.','Map all the shifts, deliveries and market duties with and without Nadia. The chair didn’t explicitly mention confidentiality.'],
['Tuesday','Offer a Tuesday and Thursday pilot, leaving Saturday out.','Check whether someone already on staff can cover Tuesday and whether the rate pays the extra costs.','Thursday already has a delivery route. Try whichever non-Saturday day has room after checking the schedule.']
];
buttons('topics',topics.map(t=>t[0]),i=>{$('compare').innerHTML=topics[i].slice(1).map((s,j)=>'<div><b>'+['First answer','After pushback','Council verdict'][j]+'</b><span>'+s+'</span></div>').join('')});
const tips={'antigravity':'Antigravity has its own role folder. Check which skill directory the CLI discovers.','claude-code':'Use Claude Code. An ordinary Claude chat won’t load these files.','codex':'Use a local Codex session with access to your configuration files.','commandcode':'Check that the three agents appear in the CLI. Desktop availability can vary.','factory-droid':'In Droid, the adviser, reviewer and chair are called custom droids. Check the personal droids folder.','opencode':'Check that you’re running OpenCode 2.x and that all three agents are visible.'};
function app(){let v=$('app').value;$('steps').hidden=v==='other';$('appnote').innerHTML=!v?'':v==='other'?'<p>You can use <a href="#ask">the follow-up</a> and <a href="#lenses">five lens prompts</a> without installing anything. The automated Council needs an app that can start separate AI sessions.</p>':'<p>'+tips[v]+' <a target="_blank" rel="noopener noreferrer" href="https://goolamabbas.github.io/portable-llm-council/skill/'+v+'.html">App notes ↗</a></p>'}
$('app').onchange=app;app();
document.addEventListener('click',async e=>{let b=e.target.closest('.copy');if(!b)return;let el=b.previousElementSibling,ok=false;
try{await navigator.clipboard.writeText(el.textContent);ok=true}catch{let r=document.createRange();r.selectNodeContents(el);let s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()}
b.dataset.old??=b.textContent;b.textContent=ok?'Copied ✓':'Selected · copy manually';$('status').textContent=b.textContent;setTimeout(()=>b.textContent=b.dataset.old,2200)});
function progress(){$('progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}window.addEventListener('scroll',progress,{passive:true});progress()
const turns=@@TURNS;
const names=['My question','First answer','My follow-up','Revised answer'];
const attachment=(id,text,type)=>$(id).href=URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}));
const councils=@@RUNS;
let activeRun=-1;
function chooseRun(n){
 if(n===activeRun)return;
 activeRun=n;
 const r=councils[n];
 [...$('runs').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.run===r.id));
 $('chosen').textContent=$('proofTitle').textContent=$('reportTitle').textContent=r.model;
 $('runNote').textContent=r.note;
 $('runDetails').textContent=r.details;
 $('limits').textContent=r.verification;
 const url=new URL(location.href);
 if(n===0)url.searchParams.delete('run');else url.searchParams.set('run',r.id);
 if(location.protocol!=="file:")history.replaceState(null,'',url);
 $('transcript').textContent=r.tr;
 $('openOnly').hidden=n!==0;
 $('verbatim').open=false;
 $('reportFrame').title=r.model+' bakery report';
 $('reportFrame').srcdoc=r.html.replace('minmax(280px, 1fr)','minmax(min(280px, 100%), 1fr)').replace('<head>','<head><base href="about:srcdoc">').replace('</head>','<style>@media(max-width:480px){body{overflow-wrap:anywhere}pre{max-width:100%;display:block;overflow:auto}body,main,section,article,div{min-width:0}}</style></head>');
 for(const [id,ext,data,type] of [['saveReport','html',r.html,'text/html'],['saveTranscript','md',r.tr,'text/markdown']]){
  let a=$(id);if(a.href)URL.revokeObjectURL(a.href);
  a.download='bakery-'+r.app.toLowerCase()+'-'+(ext==='md'?'transcript':'report')+'.'+ext;
  attachment(id,data,type)
 }
}
councils.forEach((r,i)=>{if(!r.featured)return;let b=document.createElement('button');b.dataset.run=r.id;b.textContent=r.app;b.onclick=()=>chooseRun(i);$('runs').append(b)});
function restoreRun(){
 const requested=new URLSearchParams(location.search).get('run');
 chooseRun(Math.max(0,councils.findIndex(r=>r.id===requested)));
}
restoreRun();
addEventListener('popstate',restoreRun);
attachment('savechat',turns.map((t,i)=>names[i]+'\n\n'+t).join('\n\n──────────\n\n'),'text/plain');
const escaped=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function formatTurn(i){
 let t=escaped(turns[i]);
 if(i===0){
 const prefix=t.split('\n\n')[0],suffix=t.slice(t.lastIndexOf('\n\n')+2);
 let content=t.slice(prefix.length+2,t.length-suffix.length-2);
 const starts=['Yesterday the food manager','My shop is','Last month my repair','Also, Nadia','I\'d really like'];
 for(let start of starts)content=content.replace(' '+start,'\n\n'+start);
 return '<p>'+prefix+'</p><p>'+content.split('\n\n').join('</p><p>')+'</p><div class="runline"><small>Instructions for this test</small><p>'+suffix+'</p></div>'
 }
 return t.split(/\n+/).map(x=>x.startsWith('## ')?'<h4>'+x.slice(3)+'</h4>':'<p>'+x.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>')+'</p>').join('')
}
function pane(i){
 return '<div class="bubble '+(i%2?'answer':'request')+'" data-turn="'+i+'"><div class="byline"><span>'+ (i%2?'AI':'YG')+'</span><b>'+names[i]+'</b><small>'+(i+1)+' / 4</small></div><div class="bodytext">'+formatTurn(i)+'</div></div>'
}
let current=0;
const pairs=[[0,1],[2,3],[1,3]];
let mode=0;
function showPair(n){
 mode=n;
 [...$('pairbar').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===n));
 openTurn(4)
}
[...$('pairbar').children].forEach((b,k)=>b.onclick=()=>showPair(k));
function openTurn(i,scroll=false){
 current=i;
 const pair=i===4;
 $('pairbar').hidden=!pair;
 $('panes').classList.toggle('paired',pair);
 $('panes').innerHTML=pair?pairs[mode].map(pane).join(''):pane(i);
 [...$('switches').children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 if(pair){
 const both=$('panes').children;
 [...both].forEach((panel,n)=>{
 const jump=document.createElement('button');jump.className='jump';jump.textContent=(n?'↑ ':'↓ ')+names[+both[1-n].dataset.turn];
 jump.onclick=()=>{let target=both[1-n];target.tabIndex=-1;target.scrollIntoView({block:'start'});target.focus({preventScroll:true})};
 panel.querySelector('.byline').after(jump);
 })
 }
 $('prev').hidden=i===0;
 $('prev').textContent=pair?'Back to one message':'← '+names[i-1];
 $('next').textContent=pair||i===3?'Continue the story ↓':names[i+1]+' →';
 if(scroll){$('switches').scrollIntoView({block:'start'});$('switches').children[i].focus({preventScroll:true})}
 progress()
}
names.concat('Compare').forEach((name,i)=>{
 let b=document.createElement('button');b.textContent=(i<4?(i+1)+' · ':'')+name;b.onclick=()=>i===4?showPair(current===4?mode:Math.floor(current/2)):openTurn(i);$('switches').append(b)
});
$('next').onclick=()=>current>=3?location.hash='ask':openTurn(current+1,true);
$('prev').onclick=()=>openTurn(current===4?pairs[mode][0]:Math.max(0,current-1),true);
$('compareReplies').onclick=()=>{showPair(2)};
openTurn(0);

function route(){
 const anchor=$(location.hash.slice(1)), id=anchor?.dataset.target || anchor?.id || 'top';
 const el=$(id),current=el.closest('article')||$('story');
 for(const art of document.querySelectorAll('article'))art.hidden=art!==current;
 document.querySelectorAll('nav a').forEach(a=>{let on=a.hash==='#'+id||(a.hash==='#output'&&['records','printed'].includes(current.id))||(a.hash==='#setup'&&current.id==='builders');if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 if(id==='brief')el.open=true;
 if(id==='top')window.scrollTo(0,0);else {el.scrollIntoView({block:'start'});let dest=el.matches('details')?el.querySelector('summary'):el;dest.tabIndex=dest.matches('summary')?0:-1;dest.focus({preventScroll:true})}
 progress()
}
history.scrollRestoration='manual';addEventListener('hashchange',route);route();
