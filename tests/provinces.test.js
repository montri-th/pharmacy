/**
 * The panel's province list. It counts the rows of the filters as they stand: `update` rebuilds the province model before
 * the panel is drawn (until 0.5.20 the list kept the numbers of the filter before).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from './helpers.js';
import {buildProvinceModel, provinceRanking} from '../js/provinces.js';
import {filterRows} from '../js/model.js';

test('the province list follows the filter just chosen: the page rebuilds the frames before it draws the panel', () => {
  const {data, provincesGeo} = load();
  const list = values => provinceRanking(buildProvinceModel(filterRows(data.rows, {...values, province: ''}), provincesGeo)).map(p => [p.code, p.count]);
  const counted = group => {
    const by = new Map();
    for (const r of filterRows(data.rows, {})) if ((!group || r.groupId === group) && r.province) by.set(r.province, (by.get(r.province) || 0) + 1);
    return [...by];
  };
  const sorted = rows => [...rows].sort((a, b) => a[0].localeCompare(b[0]));
  const all = list({}), some = list({group: 'chain'});
  assert.deepEqual(sorted(all), sorted(counted('')));
  assert.deepEqual(sorted(some), sorted(counted('chain')), 'after a filter change every line is of that filter');
  assert.notDeepEqual(some, all.slice(0, some.length));
  assert.ok(some.length > 0 && some.every(([, count]) => count > 0), 'no line at zero');
  assert.deepEqual(some.map(([, count]) => count), some.map(([, count]) => count).sort((a, b) => b - a), 'most first');
  assert.deepEqual(provinceRanking(null), []);
  // In the page: `update` rebuilds the model for the filters as they stand, then draws; the panel reads no other list.
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  const update = app.slice(app.indexOf('function update('), app.indexOf('\n}\n', app.indexOf('function update(')));
  const built = update.indexOf('state.provinceModel = provinceModelNow();');
  assert.ok(built > 0 && built < update.indexOf('renderPanel('), 'the model is rebuilt before the panel is drawn');
  assert.match(app, /const provinceSummaries = \(\) => provinceRanking\(state\.provinceModel \|\| provinceModelNow\(\)\);/);
});
