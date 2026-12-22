import test from 'node:test';
import assert from 'node:assert/strict';
import site from '../site.config.mjs';
import {trust} from '../src/trust.mjs';

test('contact page avoids an unconfirmed response-time promise and keeps the confirmed operator details',()=>{
 const body=trust.contact.body;
 assert.ok(body.includes(site.contactEmail));
 assert.ok(body.includes('Fahad (UtilityPilot / Bazmino)'));
 assert.ok(body.includes('response times depend on message volume'));
 assert.ok(!body.includes('few business days'));
 assert.ok(!body.includes('We read every message'));
});

test('author page qualifies browser coverage instead of claiming every review used Edge',()=>{
 const body=trust.author.body;
 assert.ok(body.includes('Chromium-based browsers at desktop and narrow mobile widths'));
 assert.ok(body.includes('separate Microsoft Edge audit pass'));
 assert.ok(body.includes('not every browser, device or screen reader is tested'));
 assert.ok(!body.includes('before a page is treated as reviewed'));
});

test('editorial policy explains AI-assisted bylines and affiliated external links',()=>{
 const body=trust['editorial-policy'].body;
 assert.ok(body.includes('“Written and reviewed by” on a guide names the operator responsible for the final wording and checks'));
 assert.ok(body.includes('does not mean that drafting or editing used no AI assistance'));
 assert.ok(body.includes('Some services referenced on UtilityPilot are affiliated with the site’s operator:'));
 assert.ok(body.includes('Links to them are provided as related resources, not paid placements'));
 assert.ok(body.includes('UtilityPilot does not receive affiliate commissions for these links.'));
 assert.ok(body.includes('The relationship is disclosed near each mention'));
 assert.ok(body.includes('use plain URLs with no affiliate tracking parameters'));
 assert.ok(body.includes('If a future mention is sponsored or uses affiliate tracking, it will be labelled and disclosed.'));
 assert.ok(body.includes('Any visible advertising, sponsorship or affiliate relationship will be disclosed'));
});

test('methodology distinguishes the main Chrome suite from the independent Edge pass',()=>{
 const body=trust.methodology.body;
 assert.ok(body.includes('The main browser suite runs in Chrome'));
 assert.ok(body.includes('independent pre-launch audit also included a Microsoft Edge pass'));
 assert.ok(body.includes('Checks are not run in every browser or on physical devices for every change.'));
 assert.ok(!body.includes('Checks are run in Chromium-based browsers and Microsoft Edge.'));
});
