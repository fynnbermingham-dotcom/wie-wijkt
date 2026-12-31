// Speelt in een echte browser elk type op elk niveau en vergelijkt tekening met antwoord.
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const assert=require('assert');(async()=>{const b=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch());
const c=await b.newContext({viewport:{width:360,height:640},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.route('**fonts.g**',r=>r.abort());await p.goto('file://'+__dirname+'/../index.html');
const breed=async w=>{const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(x<=0,'horizontaal scrollen '+w+' '+x)};await breed('start');
let n=0,max=0,art=-999;
for(const lv of[1,2,3]){await p.evaluate(lv=>{const r=[];for(const t of['boeg','loef','motor','oplopen','wal'])for(let k=0;k<2;k++)r.push({type:t,niveau:lv,seed:k*977+lv});quiz.speelRonde(lv,r)},lv);
 let goed=0;for(let i=0;i<10;i++){await p.waitForTimeout(40);
  const d=await p.evaluate(()=>{const s=quiz.scene,W=s.wind*Math.PI/180;
   return{wijkt:s.wijkt,type:s.type,pijl:document.querySelector('#doek .wind [transform^=rotate]').getAttribute('transform'),wind:s.wind,oevers:document.querySelectorAll('#doek .oever').length,
   boten:[...document.querySelectorAll('#doek .boot')].map((g,j)=>{const z=g.querySelector('.groot');let kant=null;if(z){const m=z.getScreenCTM(),q=z.getAttribute('d').match(/ (-?[\d.]+) (-?[\d.]+)Z/),e=new DOMPoint(+q[1],+q[2]).matrixTransform(m),o=new DOMPoint(0,-1).matrixTransform(m);
     kant=(e.x-o.x)*-Math.sin(W)+(e.y-o.y)*Math.cos(W)}const h=g.querySelector('.hit').getBoundingClientRect();return{zeil:!!z,t:s.boten[j].t,kant,x:h.x+h.width/2,y:h.y+h.height/2,w:h.width}})}});
  for(const q of d.boten){assert.equal(q.zeil,q.t==='zeil');if(q.zeil)assert(q.kant>-0.01,'zeil niet aan lij op scherm');assert(q.w>=44,'tikvlak '+q.w)}
  assert.equal(((+d.pijl.match(/[\d.-]+/)[0])-d.wind+360)%360,180);assert.equal(d.oevers,d.type==='wal'?1:0);
  const fout=i%5===4,k=fout?1-d.wijkt:d.wijkt;if(!fout)goed++;await p.touchscreen.tap(d.boten[k].x,d.boten[k].y);await p.waitForTimeout(40);
  assert.equal(await p.evaluate(()=>quiz.st.v),'antwoord');assert.equal(await p.textContent('#doek .merk'),'wijkt');assert((await p.getAttribute('#doek .spoor','d')).length>20);const o=await p.textContent('#oordeel');assert.equal(/^Niet goed/.test(o),fout,o);assert(/6\.\d/.test(await p.textContent('#artikel')));
  art=Math.max(art,await p.evaluate(()=>document.querySelector('#artikel').getBoundingClientRect().bottom-document.querySelector('#antwoord .rij').getBoundingClientRect().top));max=Math.max(max,await p.evaluate(()=>document.querySelector('#verder').getBoundingClientRect().bottom));await breed('antwoord');n++;await p.tap('#verder')}
 assert.equal(await p.evaluate(()=>document.querySelectorAll('.fouten article').length),2);assert((await p.textContent('#score')).startsWith(goed+' van 10'));assert.equal(await p.locator('#lijst li').count(),10);await breed('eind');
 await p.tap('#oefen');assert.equal(await p.evaluate(()=>quiz.st.ronde.length),2);}
await p.tap('#stop');assert(/Beste 8\/10/.test(await p.textContent('#niveaus')));
assert.deepEqual(err,[]);assert(art<=0,'artikel onder knoppen '+art);console.log('OK',n,'vragen; onderkant knop Volgende max',Math.round(max),'van 640');await b.close()})().catch(e=>{console.error('FOUT',e.message);process.exit(1)});
