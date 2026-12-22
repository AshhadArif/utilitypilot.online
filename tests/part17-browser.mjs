import {chromium,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';

const base=process.env.AUDIT_BASE||'http://127.0.0.1:4173';
const cases=[
 {
  path:'/guides/compare-lists-and-text/',name:'CompareForge',url:'https://compareforge.online/',
  recommendation:'a related resource for that kind of product and service comparison'
 },
 {
  path:'/guides/url-encoding-and-tracking/',name:'Bazmino Creatives',url:'https://bazminocreatives.com/',
  recommendation:'for work beyond url setup, the affiliated'
 },
 {
  path:'/guides/color-contrast-method/',name:'CalculatorMe',url:'https://calculatorme.org/',
  recommendation:'a related calculator resource'
 },
 {
  path:'/guides/unix-time-seconds-milliseconds-zones/',name:'DatePilot',url:'https://datepilot.online/',
  recommendation:'which this converter does not perform'
 },
 {
  path:'/tools/developer/unix-timestamp/',name:'DatePilot',url:'https://datepilot.online/',
  recommendation:'which this converter does not provide'
 }
];
const forbidden=[
 'a dedicated side-by-side tool such as',
 'keeps the differences structured',
 'full-funnel marketing partner',
 'offers a broad set of free online calculators',
 'dedicated date and time toolkit like',
 'handles those calculations',
 'covers those calculations',
 'the named-service recommendations currently in the guides',
 'some guides mention a named third-party service as an optional next step'
];
const normalize=text=>text.replace(/\s+/g,' ').trim();
const browser=await chromium.launch({channel:process.env.AUDIT_CHANNEL||'chrome',headless:true});
const report={base,generatedAt:new Date().toISOString(),mentions:[],policy:{},errors:[]};
await mkdir('test-results/part17',{recursive:true});

async function axe(page){return new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();}
async function axeSummary(page){
 const results=await axe(page);
 return results.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));
}

try{
 for(const [width,height] of [[390,844],[1366,768]]){
  const context=await browser.newContext({viewport:{width,height}}),page=await context.newPage();
  for(const item of cases){
   const errors=[];
   const onPageError=error=>errors.push(error.message);
   page.on('pageerror',onPageError);
   const response=await page.goto(base+item.path,{waitUntil:'domcontentloaded'});
   assert.equal(response.status(),200,`${item.path} ${width} status`);
   const link=page.locator(`article a[href="${item.url}"]`);
   await expect(link).toHaveCount(1);
   await expect(link).toHaveText(item.name);
   const attrs=await link.evaluate(a=>{
    const url=new URL(a.href);
    return {href:a.getAttribute('href'),text:a.textContent.trim(),rel:a.getAttribute('rel'),target:a.getAttribute('target'),search:url.search,hash:url.hash};
   });
   assert.equal(attrs.href,item.url);
   assert.equal(attrs.text,item.name);
   assert.equal(attrs.rel,null,'affiliated links must not be marked sponsored');
   assert.equal(attrs.target,null);
   assert.equal(attrs.search,'');
   assert.equal(attrs.hash,'');
   const recommendation=normalize(await link.locator('xpath=ancestor::p[1]').innerText());
   assert.ok(recommendation.toLowerCase().includes(item.recommendation),`${item.path} ${width} neutral recommendation`);
   const note=link.locator('xpath=ancestor::p[1]/following-sibling::*[1]');
   assert.equal(await note.count(),1,`${item.path} ${width} adjacent disclosure`);
   assert.equal(await note.evaluate(el=>el.tagName),'P');
   assert.ok(((await note.getAttribute('class'))||'').split(/\s+/).includes('relationship-note'));
   await expect(note).toBeVisible();
   const expectedNote=`Relationship: ${item.name} is affiliated with UtilityPilot’s operator. This is a related resource, not a paid placement; UtilityPilot receives no affiliate commission for the link.`;
   const noteText=normalize(await note.innerText());
   assert.equal(noteText,expectedNote,`${item.path} ${width} disclosure wording`);
   const box=await note.boundingBox();
   assert.ok(box&&box.width>0&&box.height>0,`${item.path} ${width} disclosure box`);
   assert.ok(box.x>=0&&box.x+box.width<=width+0.5,`${item.path} ${width} disclosure within viewport`);
   const articleText=(await page.locator('article').innerText()).toLowerCase();
   for(const phrase of forbidden)assert.ok(!articleText.includes(phrase),`${item.path} ${width} old wording: ${phrase}`);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   assert.equal(overflow,false,`${item.path} ${width} horizontal overflow`);
   const violations=await axeSummary(page);
   assert.deepEqual(violations,[],`${item.path} ${width} axe`);
   assert.deepEqual(errors,[],`${item.path} ${width} pageerror`);
   report.mentions.push({path:item.path,width,name:item.name,href:attrs.href,rel:attrs.rel,target:attrs.target,recommendation,noteText,box,violations:0});
   page.off('pageerror',onPageError);
  }
  const policyErrors=[];
  const onPolicyError=error=>policyErrors.push(error.message);
  page.on('pageerror',onPolicyError);
  const response=await page.goto(base+'/editorial-policy/',{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200,`editorial policy ${width} status`);
  await expect(page.getByRole('heading',{name:'Affiliated services and external links'})).toBeVisible();
  const policyText=normalize(await page.locator('article').innerText());
  const expectedPolicy=[
   'Some services referenced on UtilityPilot are affiliated with the site’s operator: CompareForge, Bazmino Creatives, CalculatorMe and DatePilot.',
   'Links to them are provided as related resources, not paid placements, and UtilityPilot does not receive affiliate commissions for these links.',
   'The relationship is disclosed near each mention, and the current links use plain URLs with no affiliate tracking parameters.',
   'If a future mention is sponsored or uses affiliate tracking, it will be labelled and disclosed.'
  ];
  for(const sentence of expectedPolicy)assert.ok(policyText.includes(sentence),`editorial policy ${width} includes: ${sentence}`);
  for(const phrase of forbidden)assert.ok(!policyText.toLowerCase().includes(phrase),`editorial policy ${width} old wording: ${phrase}`);
  const policyAnchors=await page.locator('article a').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')));
  for(const item of cases)assert.ok(!policyAnchors.includes(item.url),`editorial policy ${width} should name ${item.name} without linking it`);
  const policyOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  assert.equal(policyOverflow,false,`editorial policy ${width} horizontal overflow`);
  const policyViolations=await axeSummary(page);
  assert.deepEqual(policyViolations,[],`editorial policy ${width} axe`);
  assert.deepEqual(policyErrors,[],`editorial policy ${width} pageerror`);
  report.policy[width]={status:200,heading:'Affiliated services and external links',violations:0,affiliatedAnchors:0};
  page.off('pageerror',onPolicyError);
  await context.close();
 }
 console.log('PASS Part 17: visible adjacent affiliation disclosures on five pages at 390/1366, plain unpaid links without tracking or sponsored attributes, neutral recommendation wording, editorial-policy affiliation statement, zero axe violations and no horizontal overflow');
}catch(error){report.errors.push(error.message);throw error;}finally{
 await writeFile('test-results/part17/report.json',JSON.stringify(report,null,2));
 await browser.close();
}
