// Een open quiz moet een nieuwe versie zelf ophalen, maar niet midden in een ronde.
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{execSync}=require('child_process');
const W=path.join(__dirname,'..'),bouw=v=>execSync('sh bouw.sh '+v,{cwd:W});
(async()=>{bouw('een');const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png'};
const srv=http.createServer((q,a)=>{const f=path.join(W,'_site',q.url.split('?')[0].replace(/\/$/,'/index.html'));if(!fs.existsSync(f)){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain','cache-control':'max-age=600'});a.end(fs.readFileSync(f))}).listen(0);
const b=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch()),p=await b.newPage();let n=0;p.on('framenavigated',()=>n++);await p.route('**fonts.g**',r=>r.abort());
const versie=()=>p.evaluate(()=>document.querySelector('script[src^=engine]').getAttribute('src')),zicht=()=>p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'))});
await p.goto('http://localhost:'+srv.address().port+'/');assert.match(await versie(),/een/);
await p.click('#niv1');bouw('twee');await zicht();await p.waitForTimeout(400);assert.match(await versie(),/een/);assert.equal(await p.evaluate(()=>quiz.st.v),'vraag');
await p.click('#stop');await p.waitForFunction(()=>/twee/.test(document.querySelector('script[src^=engine]').getAttribute('src')));await p.waitForTimeout(300);
assert.equal(new URL(p.url()).search,'');const k=n;await zicht();await p.waitForTimeout(300);assert.equal(n,k,'ververst te vaak');
console.log('OK versie ververst');await b.close();srv.close()})().catch(e=>{console.error('FOUT',e.message);process.exit(1)});
