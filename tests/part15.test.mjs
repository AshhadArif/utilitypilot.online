import test from 'node:test';
import assert from 'node:assert/strict';
import {home,directory,search,categories,tools,guides} from '../src/render.mjs';

const count=(html,pattern)=>(html.match(pattern)||[]).length;
const position=(html,token)=>{const index=html.indexOf(token);assert.ok(index>=0,`Missing ${token}`);return index;};

test('homepage states practical positioning and leads to the strongest tools',()=>{
 const html=home();
 for(const token of ['PRACTICAL BROWSER TOOLS','Practical tools for<br><span>text, data &amp;<br>web tasks.</span>','Browser tools for developers, analysts, designers','clear limits and no sign-up','placeholder="Try “resize” or “CSV”"'])assert.ok(html.includes(token),token);
 for(const token of ['WHAT THIS SITE IS','Worth a closer look','release-section'])assert.ok(!html.includes(token),token);
 const order=['class="home-hero"','class="category-strip"','FEATURED TOOLS','SUGGESTED WORKFLOWS','UNDERSTAND THE RESULT','WHO MAKES THIS','COMMON QUESTIONS','class="privacy-band"'].map(token=>position(html,token));
 assert.deepEqual([...order].sort((a,b)=>a-b),order);
 for(const [label,slug] of [['Compare lists','compare-lists'],['Inspect CSV','csv-viewer'],['Compress image','image-compressor']])assert.ok(html.includes(`<a href="${tools.find(t=>t.slug===slug).path}">${label}</a>`),label);
 const featured=[
  ['compare-lists','See what two lists share, what only one contains, and what they combine to cover.'],
  ['text-cleaner','Repair hard wraps, extra spaces and blank lines after copying text.'],
  ['csv-viewer','Check delimiters, headers and quoted fields before importing a CSV.'],
  ['csv-column-editor','Rename, reorder or keep only the columns your next import expects.'],
  ['json-compare','Spot additions, removals and changed values between two JSON documents.'],
  ['json-to-csv','Turn JSON object records into spreadsheet-ready CSV rows.'],
  ['image-inspector','Check pixel dimensions, file bytes, aspect ratio and transparency.'],
  ['image-compressor','Reduce image bytes toward a target and see the actual exported size.']
 ];
 const featuredSection=html.slice(position(html,'FEATURED TOOLS'),position(html,'class="workflow-section"'));
 assert.equal(count(featuredSection,/class="tool-card /g),8);
 for(const [slug,description] of featured){const tool=tools.find(t=>t.slug===slug);assert.ok(tool,slug);assert.ok(featuredSection.includes(`href="${tool.path}"`),slug);assert.ok(featuredSection.includes(description),slug);}
 for(const guide of [guides[0],guides[3],guides[8]])assert.ok(html.includes(`/guides/${guide.slug}/`),guide.slug);
});

test('homepage workflows are curated sequences with working links and no automatic-transfer claim',()=>{
 const html=home();
 assert.ok(html.includes('Suggested workflows'.toUpperCase())||html.includes('SUGGESTED WORKFLOWS'));
 assert.ok(html.includes('not automatic transfers'));
 const section=html.slice(position(html,'class="workflow-section"'),position(html,'UNDERSTAND THE RESULT'));
 assert.equal(count(section,/<article>/g),3);
 const sequences=[['csv-viewer','csv-column-editor','csv-merge'],['json-formatter','json-viewer','json-to-csv'],['image-inspector','image-resizer','image-compressor']];
 for(const sequence of sequences){const indexes=sequence.map(slug=>{const tool=tools.find(t=>t.slug===slug);assert.ok(tool,slug);return position(section,`href="${tool.path}"`);});assert.deepEqual([...indexes].sort((a,b)=>a-b),indexes,sequence.join(','));}
 assert.ok(!section.includes('/tools/text/word-counter/'));
});

test('directory puts search and collection navigation before filters without removing any tool',()=>{
 const html=directory('');
 assert.ok(!html.includes('HOW TO USE THIS DIRECTORY'));
 const start=position(html,'<section class="directory"');
 const searchIndex=position(html,'data-finder'),navIndex=position(html,'class="category-nav"'),controlsIndex=position(html,'class="directory-controls"'),gridIndex=position(html,'data-tool-grid');
 assert.ok(searchIndex>start&&navIndex>searchIndex&&controlsIndex>navIndex&&gridIndex>controlsIndex);
 assert.ok(html.includes('placeholder="Search 43 tools — try “CSV”"'));
 assert.ok(html.includes('class="filter-label" aria-hidden="true">Filter tools</span>'));
 assert.equal(count(html,/data-filter="/g),6);
 const nav=html.slice(navIndex,controlsIndex);
 for(const c of categories){assert.ok(nav.includes(`<a href="/tools/${c.id}/">${c.name.replace('&','&amp;')}</a>`),c.id);assert.ok(html.includes(`data-filter="${c.id}" data-placeholder="Try “`),c.id);}
 assert.ok(!nav.includes('aria-current'));
 const grid=html.slice(gridIndex,position(html,'<div class="empty-search"'));
 assert.equal(count(grid,/class="tool-card /g),tools.length);
 assert.ok(html.includes('data-clear-filters'));
});

test('each category hub has distinct task-focused copy, a current collection link and contextual search',()=>{
 assert.equal(new Set(categories.map(c=>c.hubIntro)).size,categories.length);
 for(const c of categories){
  const html=directory(c.id);
  assert.ok(c.hubIntro&&c.hubIntro!==c.description,c.id);
  assert.ok(html.includes(`<h1>${c.name.replace('&','&amp;')}</h1>`),c.id);
  assert.ok(html.includes(c.hubIntro),`${c.id} intro`);
  assert.equal(count(html,/aria-current="page"/g),2,`${c.id} current page breadcrumb and collection`);
  assert.ok(html.includes(`<a href="/tools/${c.id}/" aria-current="page">${c.name.replace('&','&amp;')}</a>`),c.id);
  const placeholder=html.match(/id="tool-search"[^>]*placeholder="([^"]+)"/)?.[1];
  const buttonPlaceholder=html.match(new RegExp(`data-filter="${c.id}" data-placeholder="([^"]+)"`))?.[1];
  assert.ok(placeholder&&buttonPlaceholder,`${c.id} placeholder`);
  assert.equal(placeholder,buttonPlaceholder,c.id);
  assert.equal(count(html,/class="tool-card /g),tools.filter(t=>t.category===c.id).length,c.id);
  assert.ok(!html.includes('HOW TO USE THIS DIRECTORY'),c.id);
 }
});

test('search labels and placeholders are escaped and expose combobox semantics',()=>{
 const html=search('fixture','Try “a” & <b>','Search <tools>');
 assert.ok(html.includes('placeholder="Try “a” &amp; &lt;b&gt;"'));
 assert.ok(html.includes('>Search &lt;tools&gt;</label>'));
 assert.ok(html.includes('aria-haspopup="listbox"'));
 assert.ok(html.includes('aria-controls="fixture-results"'));
});
