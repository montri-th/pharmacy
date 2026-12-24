/**
 * Where a record comes from, on the page: a link when there is one; the site's name and the reason when the page's own
 * address carries a contact detail (`urlSite`; `{site, withheld}` in the table of links). The pharmacy never disappears.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from './helpers.js';
import {sourceLink, renderStore} from '../js/panel.js';
import {buildStoreDetail} from '../js/profile-model.js';
import {unitWords} from '../js/model.js';

const REASON = 'ไม่แสดงลิงก์ เพราะที่อยู่ของหน้านั้นมีข้อมูลติดต่อ';
const {data, index, raw} = load();
const ctx = {meta: data.meta, sources: data.sources, unit: unitWords('all'), index};
const card = r => renderStore(buildStoreDetail(r, {scopeRows: data.rows, allRows: data.rows, index, groups: data.groups}), ctx);

test('a withheld source shows the site and the reason, never a dead link', () => {
  const html = sourceLink({url: '', urlSite: 'example.org', urlWithheld: 'line_id'}, 'url', 'หลักฐาน');
  assert.ok(html.includes('example.org') && html.includes(REASON) && !html.includes('<a '));
  assert.match(sourceLink({url: 'https://example.org/a'}, 'url', 'หลักฐาน'), /<a class="source-link" href="https:\/\/example\.org\/a"/);
  assert.equal(sourceLink({url: ''}, 'url', 'หลักฐาน'), '');
});

test('the table of links keeps its positions: an entry is a link, or the site and the reason', () => {
  assert.equal(raw.urls.length, 369);
  assert.equal(raw.urls.filter(u => typeof u !== 'string').length, 3);
  for (const u of raw.urls) assert.ok(typeof u === 'string' ? /^https:\/\//.test(u) : /^[a-z0-9.-]+$/.test(u.site) && ['telephone', 'email', 'line_id', 'account_handle'].includes(u.withheld));
  assert.ok(Math.max(...raw.cols.url) === raw.urls.length - 1, 'the last link is still the one a row points to');
});

test('every pharmacy whose source link is withheld stays, and its card names the site; the others keep their link', () => {
  const held = data.rows.filter(r => r.urlSite);
  assert.equal(held.length, 5);
  for (const r of held) {
    assert.equal(r.url, '', r.id);
    const html = card(r);
    assert.equal(html.split(`>${r.urlSite}<`).length - 1, 1, `${r.id} names its site once`);
    assert.ok(html.includes(REASON) && !html.includes('เปิดหน้าแหล่ง'), r.id);
  }
  const linked = data.rows.find(r => r.url);
  assert.ok(card(linked).includes('เปิดหน้าแหล่ง') && !card(linked).includes(REASON));
});
