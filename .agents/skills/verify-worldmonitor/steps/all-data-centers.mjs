import assert from 'node:assert/strict';
import { seedProfile, waitForBoot, waitForMap } from './_profile.mjs';

// Data Centers layer (deck.gl only): the ~660 KB extract is read only after the layer is
// switched on, dots draw at world and city zoom, and a click on a dot opens a popup carrying
// the OpenStreetMap credit and, where 451 Research data is shown, the S&P Global reprint notice.
// Run with WM_VERIFY_HEADED=1 (headless always lands on the SVG map, which does not offer this layer).
// Dots are located by centring the map on a known row from public/data/data-centers.json, so the
// click lands on the dot at the map centre. Real data, no synthetic responses.

const REPRINT = 'Reprinted with permission of S&P Global';
const DOTS = {
  osmWithPower: { lon: -77.47519, lat: 39.01041 },
  only451: { lon: -77.48744, lat: 39.04376 },
};

export default async function ({ page, base, shot, log }) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  let dataRequests = 0;
  page.on('request', (req) => { if (req.url().includes('/data/data-centers.json')) dataRequests += 1; });
  // The basemap hosts allow only production origins; re-serve them with CORS so the map is not blank.
  await page.route(/r2\.dev\/.*\.pmtiles|maps\.worldmonitor\.app\//, async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), 'access-control-allow-origin': '*' } });
  });

  await seedProfile(page);
  await page.goto(`${base}/dashboard?layers=hotspots&lat=30&lon=0&zoom=1.6`, { waitUntil: 'domcontentloaded' });
  await waitForBoot(page);
  const renderer = await waitForMap(page);
  log('renderer', renderer);
  assert.equal(dataRequests, 0, 'the extract must not load while the layer is off');
  if (renderer !== 'deckgl') {
    assert.equal(await page.locator('.layer-toggle[data-layer="allDataCenters"]').count(), 0, 'deck-only layer must not be offered on this renderer');
    await shot('not-offered');
    return;
  }
  await shot('layer-off');

  const worldLoaded = page.waitForResponse((r) => r.url().includes('/data/data-centers.json') && r.ok(), { timeout: 30_000 });
  await page.locator('.layer-toggle[data-layer="allDataCenters"]').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('worldmonitor-layers') || '{}').allDataCenters === true);
  await worldLoaded;
  await page.waitForTimeout(1500);
  assert.equal(dataRequests, 1, 'enabling the layer reads the extract exactly once');
  await shot('world-zoom');

  // waitForMap only proves the renderer is up; the extract can take longer (the loader allows 30 s),
  // so wait for its response before shooting or clicking, then give deck.gl a frame or two.
  const extractLoaded = () => page.waitForResponse((r) => r.url().includes('/data/data-centers.json') && r.ok(), { timeout: 30_000 });
  const open = async (spec, zoom) => {
    const loaded = extractLoaded();
    await page.goto(`${base}/dashboard?layers=allDataCenters&lat=${spec.lat}&lon=${spec.lon}&zoom=${zoom}`, { waitUntil: 'domcontentloaded' });
    await waitForBoot(page);
    await waitForMap(page);
    await loaded;
    await page.waitForTimeout(1500);
  };

  await open({ lat: 39.0, lon: -77.47 }, 9);
  await shot('ashburn-zoom9');
  await open({ lat: 50.11, lon: 8.68 }, 9);
  await shot('frankfurt-zoom9');

  const clickCentre = async () => {
    const box = await page.locator('#mapContainer').boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(800);
    await shot('hover-tooltip');
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    const popup = page.locator('.map-popup');
    await popup.waitFor({ timeout: 10_000 });
    return popup.innerText();
  };

  await open(DOTS.osmWithPower, 16);
  const osmText = await clickCentre();
  log('OSM dot popup', osmText);
  // A dense campus: the picker may choose a neighbouring dot, so assert the popup shape, not one name.
  assert.match(osmText, /OPERATOR/);
  assert.match(osmText, /© OpenStreetMap contributors/);
  // Small, unpowered dots draw on top of large powered ones, so the centre pick may land on either.
  assert.equal(osmText.includes(REPRINT), /MW \(451 Research\)/.test(osmText), 'the S&P reprint notice shows exactly when 451 power does');
  assert.ok(await page.locator('.map-popup a[href^="https://www.openstreetmap.org/"]').count() >= 2, 'OSM object link and licence link');
  await shot('popup-osm-with-power');

  await open(DOTS.only451, 16);
  const onlyText = await clickCentre();
  log('451-only dot popup', onlyText);
  // The picker may choose a neighbouring OSM dot in this dense area; the 451-only shape is asserted when it hits.
  assert.match(onlyText, /MW \(451 Research\)|United States of America/);
  assert.ok(onlyText.includes(REPRINT), 'a 451-only dot carries the S&P reprint notice');
  if (!/OPERATOR|Mapped by OpenStreetMap/.test(onlyText)) assert.ok(!onlyText.includes('© OpenStreetMap contributors'), 'a 451-only dot is not OpenStreetMap data');
  await shot('popup-451-only');
  log('Assertions passed', { dataRequests });
}
