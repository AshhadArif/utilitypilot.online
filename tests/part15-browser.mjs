import {chromium,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import tools from '../src/data/tools.json' with {type:'json'};
const base=process.env.AUDIT_BASE||'http://127.0.0.1:4173';
const viewports=[[360,800],[390,844],[430,932],[768,1024],[1366,768]];
const pages=[['home','/',8],['directory','/tools/',tools.length],['text','/tools/text/',8],['data','/tools/data/',12],['image','/tools/image/',6],['web','/tools/web/',10],['developer','/tools/developer/',7]];
const browser=await chromium.launch({channel:process.env.AUDIT_CHANNEL||'chrome',headless:true});
const report={base,generatedAt:new Date().toISOString(),viewports,pages:[],interactions:{},errors:[]};
await mkdir('test-results/part15',{recursive:true});
try{
 for(const [name,path,cardCount] of pages){
  const pageReport={name,path,cards:cardCount,viewports:{}};
  for(const [width,height] of viewports){
   const context=await browser.newContext({viewport:{width,height}}),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+path,{waitUntil:'domcontentloaded'});
   await page.waitForTimeout(100);
   const state=await page.evaluate(()=>({
    h1:document.querySelectorAll('h1').length,
    cards:document.querySelectorAll('.tool-card').length,
    overflow:document.documentElement.scrollWidth>innerWidth,
    searchBottom:(()=>{const el=document.querySelector('[data-finder]');if(!el)return null;return Math.round(el.getBoundingClientRect().bottom+scrollY);})(),
    categoryStripBottom:(()=>{const el=document.querySelector('.category-strip');if(!el)return null;return Math.round(el.getBoundingClientRect().bottom+scrollY);})(),
    collectionLinks:document.querySelectorAll('.category-nav a').length,
    currentCollection:document.querySelectorAll('.category-nav a[aria-current="page"]').length
   }));
   assert.equal(state.h1,1,`${name} ${width} h1`);
   assert.equal(state.cards,cardCount,`${name} ${width} cards`);
   assert.equal(state.overflow,false,`${name} ${width} overflow`);
   assert.ok(state.searchBottom<=height,`${name} ${width} search below first screen: ${state.searchBottom}`);
   if(name==='directory'||name==='text'||name==='data'||name==='image'||name==='web'||name==='developer'){
    assert.equal(state.collectionLinks,5,`${name} collection links`);
    assert.equal(state.currentCollection,name==='directory'?0:1,`${name} current collection`);
   }
   let violations=[];
   if(width===390||width===1366){const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();violations=axe.violations.map(v=>({id:v.id,targets:v.nodes.map(n=>n.target)}));assert.deepEqual(violations,[],`${name} ${width} axe`);}
   assert.deepEqual(errors,[],`${name} ${width} pageerror`);
   pageReport.viewports[`${width}x${height}`]={...state,violations,categoryStripVisible:state.categoryStripBottom===null?null:state.categoryStripBottom<=height};
   await context.close();
  }
  report.pages.push(pageReport);
 }
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),interactionErrors=[];
 page.on('pageerror',e=>interactionErrors.push(e.message));
 await page.goto(base+'/');
 await expect(page.locator('.home-hero h1')).toContainText('Practical tools for');
 await expect(page.locator('.hero-description')).toContainText('clear limits and no sign-up');
 assert.deepEqual(await page.locator('.quick-search a').allTextContents(),['Compare lists','Inspect CSV','Compress image']);
 assert.deepEqual(await page.locator('.quick-search a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),['/tools/text/compare-lists/','/tools/data/csv-viewer/','/tools/image/image-compressor/']);
 await expect(page.locator('.workflow-grid article')).toHaveCount(3);
 assert.deepEqual(await page.locator('.workflow-grid article').nth(0).locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),['/tools/data/csv-viewer/','/tools/data/csv-column-editor/','/tools/data/csv-merge/']);
 assert.deepEqual(await page.locator('.workflow-grid article').nth(1).locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),['/tools/data/json-formatter/','/tools/data/json-viewer/','/tools/data/json-to-csv/']);
 assert.deepEqual(await page.locator('.workflow-grid article').nth(2).locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),['/tools/image/image-inspector/','/tools/image/image-resizer/','/tools/image/image-compressor/']);
 await page.locator('.quick-search a').first().click();
 await expect(page).toHaveURL(/\/tools\/text\/compare-lists\/$/);
 await page.goto(base+'/tools/');
 const input=page.locator('#tool-search');
 await expect(input).toHaveAttribute('placeholder','Search 43 tools — try “CSV”');
 assert.deepEqual(await page.locator('.category-nav a').allTextContents(),['Text & Lists','Data & Tables','Images','Web & Publishing','Developer Tools']);
 await page.locator('[data-filter="image"]').click();
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(6);
 await expect(input).toHaveAttribute('placeholder','Try “resize” or “compress”');
 await page.locator('[data-filter=""]').click();
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(tools.length);
 await expect(input).toHaveAttribute('placeholder','Search 43 tools — try “CSV”');
 await page.locator('.category-nav a').filter({hasText:'Data & Tables'}).click();
 await expect(page).toHaveURL(/\/tools\/data\/$/);
 await expect(page.locator('h1')).toHaveText('Data & Tables');
 await expect(page.locator('.category-nav a[aria-current="page"]')).toHaveText('Data & Tables');
 await expect(input).toHaveAttribute('placeholder','Try “CSV” or “JSON”');
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(12);
 await input.fill('resize');
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(0);
 await expect(page.locator('.empty-search')).toBeVisible();
 await page.locator('[data-clear-search]').click();
 await expect(input).toHaveValue('');
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(12);
 await expect(page.locator('.empty-search')).toBeHidden();
 await page.goto(base+'/tools/image/');
 await expect(input).toHaveAttribute('placeholder','Try “resize” or “compress”');
 await input.fill('zzzz-no-tool');
 await expect(page.locator('[data-search-empty]')).toBeVisible();
 await expect(page.locator('.empty-search')).toBeVisible();
 await page.locator('[data-clear-search]').click();
 await expect(page.locator('[data-tool-grid] .tool-card')).toHaveCount(6);
 assert.deepEqual(interactionErrors,[]);
 report.interactions={quickTaskNavigation:true,categoryPreviews:true,filterCounts:true,contextualPlaceholder:true,collectionNavigation:true,hubScopedSearch:true,clearSearchRestoresCollection:true,workflowLinks:true};
 await page.screenshot({path:'test-results/part15/directory-mobile.png',fullPage:true});
 await context.close();
 report.errors=interactionErrors;
 await writeFile('test-results/part15/report.json',JSON.stringify(report,null,2));
 console.log('PASS Part 15: homepage positioning and quick tasks, workflow sequences, search above the fold on all viewports, directory collection links and placeholder updates, hub-scoped search and clear behavior, no overflow, zero axe violations at 390 and 1366');
}catch(e){await writeFile('test-results/part15/report.json',JSON.stringify(report,null,2));throw e;}finally{await browser.close();}
