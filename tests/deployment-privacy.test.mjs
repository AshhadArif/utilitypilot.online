import test from 'node:test';
import assert from 'node:assert/strict';
import {execFile,spawn} from 'node:child_process';
import {promisify} from 'node:util';
import {mkdtemp,mkdir,writeFile,readFile,rm,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import net from 'node:net';
import path from 'node:path';
import {PRIVATE_ROOTS,privateDeploymentReason,privateDocumentFiles,listDeploymentFiles,validateDeploymentPrivacy,privateDocumentReferenceReason,findPrivateDocumentReferences} from '../scripts/deployment-privacy.mjs';
import {hostingerConfig} from '../scripts/hostinger.mjs';

const run=promisify(execFile),root=process.cwd();
let buildPromise;
function ensureBuild(){buildPromise??=run(process.execPath,['scripts/build.mjs'],{cwd:root});return buildPromise;}

function freePort(){return new Promise((resolve,reject)=>{const server=net.createServer();server.once('error',reject);server.listen(0,'127.0.0.1',()=>{const port=server.address().port;server.close(error=>error?reject(error):resolve(port));});});}
async function startPreview(){
 const port=await freePort();
 const child=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,PORT:String(port),BIND_HOST:'127.0.0.1'},stdio:['ignore','pipe','pipe']});
 let output='',errors='';
 child.stdout.on('data',chunk=>output+=chunk);child.stderr.on('data',chunk=>errors+=chunk);
 await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error(`Preview startup timeout: ${output}${errors}`)),15000);
  child.once('exit',code=>{clearTimeout(timer);reject(Error(`Preview exited ${code}: ${errors}`));});
  const check=()=>{if(output.includes('UtilityPilot preview:')){clearTimeout(timer);resolve();}};
  child.stdout.on('data',check);check();
 });
 return {child,base:`http://127.0.0.1:${port}`};
}
async function stopPreview(child){if(child.exitCode!==null)return;const exited=new Promise(resolve=>child.once('exit',resolve));child.kill();await Promise.race([exited,new Promise(resolve=>setTimeout(resolve,5000))]);}

test('privacy classifier allows only public deployment files',()=>{
 for(const dir of PRIVATE_ROOTS)assert.ok(privateDeploymentReason(`${dir}/file`),dir);
 for(const file of ['README.md','docs/guide.md','private-audit/README.md','assets/private.md','assets/research.csv','assets/source.mjs','assets/research.json','package.json','package-lock.json','.env','.env.local','.gitignore','.gitattributes'])assert.ok(privateDeploymentReason(file),file);
 for(const file of ['index.html','assets/site.js','assets/styles.css','sitemap.xml','robots.txt','404.html','route-manifest.json','.htaccess','_headers','ads.txt','assets/third-party-notices.txt','tools/text/word-counter/index.html'])assert.equal(privateDeploymentReason(file),null,file);
 assert.equal(privateDeploymentReason('route-manifest.json',{allowBuildMetadata:false}),'internal JSON is not a public deployment asset');
});

test('privacy validator reports violations and renamed copies without deleting them',async()=>{
 const temp=await mkdtemp(path.join(tmpdir(),'utilitypilot-privacy-'));
 try{
  const repo=path.join(temp,'repo'),target=path.join(temp,'target'),clean=path.join(temp,'clean');
  await mkdir(path.join(repo,'docs'),{recursive:true});await mkdir(path.join(repo,'private-audit'),{recursive:true});
  await writeFile(path.join(repo,'docs/private.md'),'# Private planning\n');
  await writeFile(path.join(repo,'private-audit/report.csv'),'id,note\n1,private\n');
  await writeFile(path.join(repo,'README.md'),'# Internal README\n');
  await mkdir(path.join(target,'assets'),{recursive:true});await mkdir(path.join(target,'private-audit'),{recursive:true});
  await writeFile(path.join(target,'assets/guide.md'),'# Leaked\n');
  await writeFile(path.join(target,'assets/renamed.txt'),'id,note\n1,private\n');
  await writeFile(path.join(target,'private-audit/README.md'),'leak');
  await writeFile(path.join(target,'route-manifest.json'),'[]');
  await writeFile(path.join(target,'index.html'),'<h1>ok</h1>');
  const report=await validateDeploymentPrivacy(target,{sourceRoot:repo});
  assert.ok(report.violations.some(v=>v.path==='assets/guide.md'&&/extension/.test(v.reason)));
  assert.ok(report.violations.some(v=>v.path==='assets/renamed.txt'&&/matches private document/.test(v.reason)));
  assert.ok(report.violations.some(v=>v.path==='private-audit/README.md'&&/private source directory/.test(v.reason)));
  assert.ok(!report.violations.some(v=>v.path==='route-manifest.json'||v.path==='index.html'));
  await access(path.join(target,'assets/guide.md'));await access(path.join(target,'private-audit/README.md'));
  await mkdir(path.join(clean,'assets'),{recursive:true});
  await writeFile(path.join(clean,'index.html'),'ok');await writeFile(path.join(clean,'assets/site.js'),'console.log(1)');await writeFile(path.join(clean,'route-manifest.json'),'[]');
  const cleanReport=await validateDeploymentPrivacy(clean,{sourceRoot:repo});
  assert.equal(cleanReport.violations.length,0,JSON.stringify(cleanReport.violations));
 }finally{await rm(temp,{recursive:true,force:true});}
});

test('build output excludes every private document and private document reference',async()=>{
 await ensureBuild();
 const report=await validateDeploymentPrivacy('dist',{sourceRoot:root});
 assert.equal(report.violations.length,0,JSON.stringify(report.violations));
 assert.ok(report.filesChecked>0);
 const privateFiles=await privateDocumentFiles(root);
 assert.ok(privateFiles.length>=50);
 const distFiles=await listDeploymentFiles(path.join(root,'dist'));
 const distLower=new Set(distFiles.map(file=>file.toLowerCase()));
 for(const rel of privateFiles)assert.ok(!distLower.has(rel.toLowerCase()),rel);
 const htmlFiles=distFiles.filter(file=>file.endsWith('.html'));
 assert.ok(htmlFiles.length>=80);
 for(const rel of htmlFiles){
  const html=await readFile(path.join(root,'dist',...rel.split('/')),'utf8');
  const refs=findPrivateDocumentReferences(html,`https://utilitypilot.online/${rel}`);
  assert.deepEqual(refs,[],`${rel}: ${JSON.stringify(refs)}`);
 }
 const sitemap=await readFile(path.join(root,'dist','sitemap.xml'),'utf8');
 const locs=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
 assert.ok(locs.length>=80);
 for(const loc of locs)assert.equal(privateDocumentReferenceReason(loc),null,loc);
});

test('Hostinger configuration denies internal paths before canonical redirects',()=>{
 const config=hostingerConfig([]);
 const privacyRoot=config.indexOf('RewriteRule ^(?:docs|private-audit|test-results|tests|scripts|node_modules|\\.git|\\.cache)(?:/|$) - [R=404,L,NC]');
 assert.ok(privacyRoot>=0);
 assert.ok(config.indexOf('RewriteCond %{HTTPS} !=on')>privacyRoot);
 assert.ok(config.includes('RewriteRule (?:^|/)(?:README\\.md|package(?:-lock)?\\.json|\\.env(?:\\..*)?|\\.gitignore|\\.gitattributes)$ - [R=404,L,NC]'));
 assert.ok(config.includes('RewriteRule \\.(?:md|markdown|csv|mjs|json)$ - [R=404,L,NC]'));
 assert.ok(config.includes('RewriteRule ^(?:route-manifest\\.json|_headers)$ - [R=404,L]'));
});

test('local preview returns 404 for internal documentation paths and serves public assets',async()=>{
 await ensureBuild();
 const {child,base}=await startPreview();
 try{
  for(const pathname of ['/docs/UTILITYPILOT-PART-17-READINESS-REVIEW.md','/docs/','/private-audit/README.md','/README.md','/test-results/bundle.json','/scripts/build.mjs','/tests/part17.test.mjs','/assets/private.md','/assets/private.csv','/assets/private.mjs','/assets/private.json','/route-manifest.json','/DOCS/UTILITYPILOT-PART-17-READINESS-REVIEW.md','/docs/%55TILITYPILOT-PART-17-READINESS-REVIEW.md']){
   const response=await fetch(base+pathname);assert.equal(response.status,404,pathname);await response.arrayBuffer();
  }
  for(const pathname of ['/','/assets/social.png','/favicon.svg']){
   const response=await fetch(base+pathname);assert.equal(response.status,200,pathname);await response.arrayBuffer();
  }
 }finally{await stopPreview(child);}
});
