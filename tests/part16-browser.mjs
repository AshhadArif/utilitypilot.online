import {chromium,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import site from '../site.config.mjs';

const base=process.env.AUDIT_BASE||'http://127.0.0.1:4173';
const trustPages=[
 {name:'about',path:'/about/'},
 {name:'author',path:'/author/'},
 {name:'contact',path:'/contact/'},
 {name:'editorial-policy',path:'/editorial-policy/'},
 {name:'methodology',path:'/methodology/'},
 {name:'privacy-policy',path:'/privacy-policy/'},
 {name:'cookie-policy',path:'/cookie-policy/'},
 {name:'terms',path:'/terms/'},
 {name:'disclaimer',path:'/disclaimer/'},
 {name:'report-an-error',path:'/report-an-error/'}
];
const guidePages=[
 '/guides/compare-lists-and-text/',
 '/guides/unix-time-seconds-milliseconds-zones/'
];
const externalLinks=[
 ['/guides/compare-lists-and-text/','https://compareforge.online/','CompareForge','related resource for that kind of product and service comparison'],
 ['/guides/url-encoding-and-tracking/','https://bazminocreatives.com/','Bazmino Creatives','work beyond url setup'],
 ['/guides/color-contrast-method/','https://calculatorme.org/','CalculatorMe','related calculator resource'],
 ['/guides/unix-time-seconds-milliseconds-zones/','https://datepilot.online/','DatePilot','which this converter does not perform'],
 ['/tools/developer/unix-timestamp/','https://datepilot.online/','DatePilot','which this converter does not provide']
];
const browser=await chromium.launch({channel:process.env.AUDIT_CHANNEL||'chrome',headless:true});
const report={base,generatedAt:new Date().toISOString(),pages:[],guides:[],externalLinks:[],schema:{},errors:[]};
await mkdir('test-results/part16',{recursive:true});

async function schemaState(page){
 return page.evaluate(()=>{
  const graph=[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(s=>JSON.parse(s.textContent));
  const byType=type=>graph.filter(x=>x['@type']===type);
  return {
   org:byType('Organization')[0]||null,
   websites:byType('WebSite').length,
   webPages:byType('WebPage').length,
   articles:byType('Article').length,
   webPage:byType('WebPage')[0]||null,
   article:byType('Article')[0]||null,
   canonical:document.querySelector('link[rel="canonical"]')?.href||'',
   h1:document.querySelectorAll('h1').length,
   overflow:document.documentElement.scrollWidth>innerWidth
  };
 });
}

function assertSchema(state,{article=false}={}){
 assert.equal(state.h1,1,'h1 count');
 assert.equal(state.overflow,false,'horizontal overflow');
 assert.ok(state.org,'Organization schema');
 assert.equal(state.org.email,site.contactEmail);
 assert.equal(state.org.founder?.name,site.author.name);
 assert.equal(state.org.founder?.url,'https://utilitypilot.online/author/');
 assert.ok(!Object.hasOwn(state.org,'sameAs'),'empty sameAs must not be emitted');
 assert.equal(state.websites,1);
 assert.equal(state.webPages,1);
 assert.equal(state.webPage.author?.name,site.author.name);
 assert.equal(state.webPage.author?.url,'https://utilitypilot.online/author/');
 if(article){
  assert.equal(state.articles,1,'Article schema');
  assert.equal(state.article.author?.name,site.author.name);
  assert.equal(state.article.author?.url,'https://utilitypilot.online/author/');
 }else assert.equal(state.articles,0,'unexpected Article schema');
}

try{
 for(const [width,height] of [[390,844],[1366,768]]){
  for(const item of trustPages){
   const context=await browser.newContext({viewport:{width,height}}),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const response=await page.goto(base+item.path,{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,`${item.path} status`);
   const state=await schemaState(page);
   assert.equal(state.canonical,'https://utilitypilot.online'+item.path,`${item.path} canonical`);
   assertSchema(state);
   const text=await page.locator('article').innerText();
   if(item.name==='contact'){
    assert.ok(text.includes('response times depend on message volume'));
    assert.ok(!text.includes('few business days'));
    assert.ok(!text.includes('We read every message'));
    await expect(page.locator('article a[href^="mailto:"]')).toHaveAttribute('href',`mailto:${site.contactEmail}`);
   }
   if(item.name==='author'){
    assert.ok(text.includes('separate Microsoft Edge audit pass'));
    assert.ok(text.includes('not every browser, device or screen reader is tested'));
    assert.ok(!text.includes('before a page is treated as reviewed'));
   }
   if(item.name==='editorial-policy'){
    assert.ok(text.includes('does not mean that drafting or editing used no AI assistance'));
    assert.ok(text.includes('Some services referenced on UtilityPilot are affiliated with the site’s operator: CompareForge, Bazmino Creatives, CalculatorMe and DatePilot'));
    assert.ok(text.includes('not paid placements'));
    assert.ok(text.includes('does not receive affiliate commissions for these links'));
    assert.ok(text.includes('If a future mention is sponsored or uses affiliate tracking, it will be labelled and disclosed'));
    assert.ok(text.includes('use plain URLs with no affiliate tracking parameters'));
    assert.ok(text.includes('Any visible advertising, sponsorship or affiliate relationship will be disclosed'));
   }
   if(item.name==='methodology'){
    assert.ok(text.includes('The main browser suite runs in Chrome'));
    assert.ok(text.includes('independent pre-launch audit also included a Microsoft Edge pass'));
    assert.ok(text.includes('Checks are not run in every browser or on physical devices for every change'));
   }
   if(item.name==='report-an-error'){
    await expect(page.locator('#report-form')).toHaveAttribute('data-email',site.contactEmail);
    await page.locator('textarea[name="reportDetails"]').fill('Synthetic fixture: a small report prepared by the Part 16 browser test.');
    await page.locator('#report-form button[type="submit"]').click();
    await expect(page.locator('#email-report')).toBeVisible();
   }
   const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   const violations=axe.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));
   assert.deepEqual(violations,[],`${item.path} ${width} axe`);
   assert.deepEqual(errors,[],`${item.path} ${width} pageerror`);
   report.pages.push({...item,width,h1:state.h1,overflow:state.overflow,schema:true,violations:0});
   await context.close();
  }
 }
 const guideContext=await browser.newContext({viewport:{width:1280,height:900}}),guidePage=await guideContext.newPage();
 for(const path of guidePages){
  const response=await guidePage.goto(base+path,{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200,`${path} status`);
  const state=await schemaState(guidePage);
  assertSchema(state,{article:true});
  assert.equal(state.canonical,'https://utilitypilot.online'+path);
  const byline=await guidePage.locator('.byline').innerText();
  assert.ok(byline.includes('Written and reviewed by'));
  assert.ok(byline.includes('Fahad'));
  assert.ok(byline.includes('Editorial policy'));
  report.guides.push({path,schema:true,byline});
 }
 for(const [path,href,label,contextText] of externalLinks){
  await guidePage.goto(base+path,{waitUntil:'domcontentloaded'});
  const link=guidePage.locator(`article a[href="${href}"]`);
  await expect(link).toHaveCount(1);
  await expect(link).toHaveText(label);
  const paragraph=(await link.locator('xpath=ancestor::p[1]').innerText()).replace(/\s+/g,' ').toLowerCase();
  assert.ok(paragraph.includes(contextText),`${path} relationship context`);
  const attrs=await link.evaluate(a=>({href:a.getAttribute('href'),rel:a.getAttribute('rel'),target:a.getAttribute('target')}));
  report.externalLinks.push({path,...attrs,label,context:paragraph});
 }
 await guideContext.close();
 report.schema={organizationEmail:site.contactEmail,authorName:site.author.name,sameAsConfigured:site.author.sameAs.length};
 report.errors=[];
 await writeFile('test-results/part16/report.json',JSON.stringify(report,null,2));
 console.log('PASS Part 16: trust pages and trust schema at 390/1366, qualified author/testing/contact claims, AI byline and affiliated-link disclosures, zero axe violations, guide Article schema, report recipient and five existing external-link contexts');
}catch(e){await writeFile('test-results/part16/report.json',JSON.stringify(report,null,2));throw e;}finally{await browser.close();}
