import test from 'node:test';
import assert from 'node:assert/strict';
import {guides} from '../src/data/guides.mjs';
import {newContent} from '../src/data/new-content.mjs';
import {trust} from '../src/trust.mjs';
import {affiliatedServices,affiliatedServiceNames,relationshipDisclosure} from '../src/data/relationships.mjs';

const expected=[
 {name:'CompareForge',url:'https://compareforge.online/'},
 {name:'Bazmino Creatives',url:'https://bazminocreatives.com/'},
 {name:'CalculatorMe',url:'https://calculatorme.org/'},
 {name:'DatePilot',url:'https://datepilot.online/'}
];
const publicHtml=[
 ...guides.flatMap(g=>g.sections.map(([title,html])=>({page:`/guides/${g.slug}/`,title,html}))),
 ...Object.entries(newContent).flatMap(([slug,content])=>(content.sections||[]).map(section=>({page:`/tools/${slug}/`,title:section.title,html:section.html}))),
 ...Object.entries(trust).map(([slug,page])=>({page:`/${slug}/`,title:page.title,html:page.body}))
];
const forbidden=[
 'a dedicated side-by-side tool such as',
 'keeps the differences structured',
 'full-funnel marketing partner',
 'offers a broad set of free online calculators',
 'dedicated date and time toolkit like',
 'handles those calculations',
 'covers those calculations',
 'named-service recommendations currently',
 'some guides mention a named third-party service as an optional next step'
];

test('relationship registry records the owner-confirmed affiliated services and destinations',()=>{
 assert.deepEqual(affiliatedServices,expected);
 assert.equal(affiliatedServiceNames,'CompareForge, Bazmino Creatives, CalculatorMe and DatePilot');
});

test('relationship disclosure names the affiliation, unpaid status and absence of commissions',()=>{
 for(const {name} of expected){
  const html=relationshipDisclosure(name);
  assert.ok(html.startsWith('<p class="relationship-note">'));
  assert.ok(html.includes(`<strong>Relationship:</strong> ${name} is affiliated with UtilityPilot’s operator.`));
  assert.ok(html.includes('This is a related resource, not a paid placement; UtilityPilot receives no affiliate commission for the link.'));
 }
 assert.throws(()=>relationshipDisclosure('Unlisted Service'),/Unknown affiliated service/);
});

test('every affiliated recommendation is plain, non-promotional and immediately followed by its disclosure',()=>{
 const linked=publicHtml.filter(section=>expected.some(service=>section.html.includes(service.url)));
 assert.equal(linked.length,5);
 for(const section of linked){
  for(const service of expected.filter(service=>section.html.includes(service.url))){
   const anchor=`<a href="${service.url}">${service.name}</a>`;
   assert.ok(section.html.includes(anchor),`${section.page} ${section.title} plain anchor`);
   const linkAt=section.html.indexOf(anchor);
   const disclosure=relationshipDisclosure(service.name);
   const disclosureAt=section.html.indexOf(disclosure,linkAt);
   assert.ok(disclosureAt>linkAt,`${section.page} ${section.title} disclosure after link`);
   assert.equal(section.html.indexOf('</p>',linkAt),section.html.indexOf('</p><p class="relationship-note">',linkAt),`${section.page} ${section.title} adjacent disclosure`);
   assert.ok(section.html.slice(linkAt,disclosureAt).includes(service.name));
  }
 }
});

test('affiliated links have no sponsored attribute, target, query parameters or tracking fragments',()=>{
 const anchors=publicHtml.flatMap(section=>[...section.html.matchAll(/<a\b[^>]*href="https:\/\/(?:compareforge\.online|bazminocreatives\.com|calculatorme\.org|datepilot\.online)\/?"[^>]*>/g)].map(match=>({page:section.page,tag:match[0]})));
 assert.equal(anchors.length,5);
 for(const {page,tag} of anchors){
  const href=tag.match(/href="([^"]+)"/)?.[1]||'';
  const parsed=new URL(href);
  assert.equal(parsed.search,'',`${page} query parameters`);
  assert.equal(parsed.hash,'',`${page} fragment`);
  assert.ok(!/\b(?:rel|target)\s*=/.test(tag),`${page} unexpected rel or target`);
  assert.ok(!/utm_|affiliate|commission|sponsored/i.test(tag),`${page} tracking attribute`);
 }
});

test('public content removes the old promotional recommendation wording',()=>{
 for(const section of publicHtml){
  const html=section.html.toLowerCase();
  for(const phrase of forbidden)assert.ok(!html.includes(phrase),`${section.page} still contains ${phrase}`);
 }
});

test('editorial policy discloses the affiliation and unpaid link status without vague recommendations',()=>{
 const body=trust['editorial-policy'].body;
 assert.ok(body.includes('Some services referenced on UtilityPilot are affiliated with the site’s operator: CompareForge, Bazmino Creatives, CalculatorMe and DatePilot.'));
 assert.ok(body.includes('Links to them are provided as related resources, not paid placements, and UtilityPilot does not receive affiliate commissions for these links.'));
 assert.ok(body.includes('The relationship is disclosed near each mention, and the current links use plain URLs with no affiliate tracking parameters.'));
 assert.ok(body.includes('Other external references support a technical explanation and do not imply endorsement.'));
 assert.ok(body.includes('A link does not guarantee the destination’s results.'));
 assert.ok(body.includes('If a future mention is sponsored or uses affiliate tracking, it will be labelled and disclosed.'));
 assert.ok(!body.includes('no affiliate links'));
 assert.ok(!body.includes('Those mentions are examples, not requirements'));
});
