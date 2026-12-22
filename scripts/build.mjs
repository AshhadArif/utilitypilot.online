import {mkdir,writeFile,readFile,cp,rm,stat} from 'node:fs/promises';
import path from 'node:path';
import {build,transform} from 'esbuild';
import {layout,home,directory,toolPage,guidePage,guideCard,crumbs,search,tools,categories,guides,collectionFaqs,directoryFaqs,guideDirectoryFaqs} from '../src/render.mjs';
import {trust,trustPage} from '../src/trust.mjs';
import {configs} from '../src/data/configs.mjs';
import {content} from '../src/data/tool-content.mjs';
import site from '../site.config.mjs';
import {hostingerConfig} from './hostinger.mjs';
import {validateSite} from './validate-site.mjs';
import {assertDeploymentPrivacy} from './deployment-privacy.mjs';
const out=path.resolve('dist');if(out!==path.join(process.cwd(),'dist'))throw Error('Invalid build directory');
validateSite(site,{release:process.env.RELEASE==='1'||process.argv.includes('--release')});
const paths=new Set();for(const t of tools){if(paths.has(t.path)||!configs[t.slug]||!content[t.slug])throw Error('Invalid tool registry '+t.slug);paths.add(t.path);for(const p of t.related)if(!tools.some(x=>x.path===p))throw Error('Unknown related tool '+p);if(!guides.some(g=>g.slug===content[t.slug].guide))throw Error('Unknown guide');}
await assertDeploymentPrivacy('public');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});await cp('public',out,{recursive:true});await mkdir(path.join(out,'assets'),{recursive:true});
// Bundled dependencies retain their distribution notices in the deployed output.
const notices=[];
for(const name of ['diff','entities','marked','yaml']){
 const pkg=JSON.parse(await readFile(`node_modules/${name}/package.json`,'utf8'));
 notices.push(`${name} ${pkg.version}\n${'='.repeat(60)}\n${await readFile(`node_modules/${name}/LICENSE`,'utf8')}`);
}
await writeFile(path.join(out,'assets/third-party-notices.txt'),notices.join('\n\n'));
const bundle=await build({entryPoints:{site:'src/client/site.mjs',tool:'src/client/tool.mjs',worker:'src/client/worker.mjs'},bundle:true,format:'esm',splitting:true,outdir:'dist/assets',entryNames:'[name]',chunkNames:'chunks/[name]-[hash]',minify:true,sourcemap:false,target:['es2022'],metafile:true,logLevel:'warning',plugins:[{name:'search-index',setup(b){b.onResolve({filter:/^utilitypilot:search-index$/},()=>({path:'search-index',namespace:'utilitypilot'}));b.onLoad({filter:/.*/,namespace:'utilitypilot'},()=>({loader:'json',contents:JSON.stringify(tools.map(({name,slug,description,aliases,path,category})=>({name,slug,description,aliases,path,category})))}));}}]});
await writeFile('dist/assets/styles.css',(await transform(await readFile('src/styles.css','utf8'),{loader:'css',minify:true})).code);
const pages=[];
const faqsOf=c=>c.faqs||(c.faq?[c.faq]:[]);
const categoryTitle=c=>`${c.id==='developer'?c.name:c.id==='image'?'Image Tools':`${c.name} Tools`} | UtilityPilot`;
const latestGuideReview=guides.reduce((latest,g)=>g.reviewed&&g.reviewed>latest?g.reviewed:latest,site.contentUpdated);
async function page(pathname,title,description,body,options={}){const html=layout({path:pathname,title,description,body,...options});const file=pathname==='/'?'index.html':pathname.slice(1)+'index.html';await mkdir(path.dirname(path.join(out,file)),{recursive:true});await writeFile(path.join(out,file),html);pages.push({path:pathname,title,description,noindex:!!options.noindex,kind:options.kind||'page',updated:options.updated||site.contentUpdated});return html;}
await page('/','UtilityPilot — Practical tools for everyday digital tasks',`${tools.length} browser tools for text, CSV, JSON, images, web publishing and development. Clear results with local processing and useful explanations.`,home(),{kind:'home'});
await page('/tools/',`All ${tools.length} Online Tools | UtilityPilot`,'Find tools for text, lists, CSV, JSON, images and web publishing. Search by task and browse five focused collections.',directory(''),{faqs:directoryFaqs,updated:'2026-12-04',breadcrumbs:[['Tools']]});
for(const c of categories)await page(`/tools/${c.id}/`,categoryTitle(c),c.description,directory(c.id),{category:c.id,breadcrumbs:[['Tools','/tools/'],[c.name]],faqs:collectionFaqs[c.id]||[],updated:'2026-12-04'});
for(const t of tools)await page(t.path,content[t.slug].title||`${t.name} | UtilityPilot`,content[t.slug].description||content[t.slug].intro,toolPage(t),{kind:'tool',category:t.category,updated:content[t.slug].reviewed||site.contentUpdated,faqs:faqsOf(content[t.slug]),breadcrumbs:[['Tools','/tools/'],[categories.find(c=>c.id===t.category).name,`/tools/${t.category}/`],[t.name]]});
await page('/guides/','Practical Guides for Digital Tasks | UtilityPilot','Understand text cleanup, CSV imports, JSON conversion, image constraints and URL behavior with worked examples and connected tools.',`${crumbs([['Guides']])}<section class="page-heading"><p class="eyebrow">A LITTLE KNOW-HOW</p><h1>Understand the task.<br>Trust the result.</h1><p>Practical explanations for the details that matter. Real examples, clear methods, and the right tool for the next step.</p></section><section class="section prose"><p>These guides explain the method behind UtilityPilot’s tools—not generic overviews, but worked scenarios with concrete inputs, expected outputs and the mistakes that quietly corrupt data. Each guide connects to the tools that perform the operation locally in your browser, so you can read the reasoning and then run it on your own material.</p><p>Start with the category that matches your problem: text cleanup and counting, CSV and JSON structure, image constraints, URL encoding and tracking, or developer representations such as JWT and hashes. If you already know the task, search the tool directory instead; if you need the “why” before the “how”, read a guide first.</p></section><section class="guides-directory"><h2>Find a practical guide</h2><div class="guide-grid">${guides.map(guideCard).join('')}</div></section><section class="section prose" id="faqs"><h2>Frequently asked questions</h2>${guideDirectoryFaqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`,{faqs:guideDirectoryFaqs,updated:latestGuideReview,breadcrumbs:[['Guides']]});
for(const g of guides)await page(`/guides/${g.slug}/`,`${g.title} | UtilityPilot`,g.description,guidePage(g),{kind:'guide',category:g.category,updated:g.reviewed||site.contentUpdated,article:true,breadcrumbs:[['Guides','/guides/'],[g.title]],faqs:g.faqs});
for(const [slug,p] of Object.entries(trust))await page(`/${slug}/`,`${p.title} | UtilityPilot`,p.description,trustPage(slug),{noindex:slug==='report-an-error',updated:p.reviewed||site.contentUpdated,breadcrumbs:[[p.title]]});
const notFound=await page('/404/','Page not found | UtilityPilot','Find the tool you need in the UtilityPilot directory.',`<section class="not-found"><p class="eyebrow">404 · A SMALL DETOUR</p><h1>This page isn’t here.<br>Your next tool probably is.</h1><p>The link may have changed or the address may be mistyped. Search for a task or return to the complete tool directory.</p><a class="button primary" href="/tools/">Browse all tools →</a>${search('not-found-search')}</section>`,{noindex:true});await writeFile('dist/404.html',notFound);
const urls=pages.filter(p=>!p.noindex);await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(p=>`<url><loc>${site.origin}${p.path}</loc><lastmod>${p.updated||site.contentUpdated}</lastmod></url>`).join('')+'</urlset>\n');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
await writeFile('dist/route-manifest.json',JSON.stringify(pages,null,2));
await writeFile('dist/.htaccess',hostingerConfig(pages));
await assertDeploymentPrivacy(out);
await mkdir('test-results',{recursive:true});await writeFile('test-results/bundle.json',JSON.stringify(bundle.metafile,null,2));
console.log(`Built ${tools.length} working-tool routes, ${guides.length} guides; ${pages.length} HTML routes, ${urls.length} sitemap URLs.`);
if(!site.contactEmail)console.log('Local build: operator/contact/hosting facts are not configured. Release gate remains closed.');
