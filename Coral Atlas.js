// ============================================================
// Which research station has the most coral within snorkelling distance?
// Allen Coral Atlas (v2.0) benthic map; coral/algae area inside a buffer around each station.
// ============================================================
// ---- 1. Global variables ----
var distance = 800;   // metres we are allowed to snorkel from the station
var aca = ee.Image('ACA/reef_habitat/v2_0');

// ---- 2. Research station locations ----
// [name, lon, lat]; check each point sits on the shore or cay on the satellite layer
var field_stations = ee.FeatureCollection([
  ['Heron Island',          151.91400746, -23.44100605],
  ['Hamilton Island',       148.95757924, -20.34639327],
  ['Lizard Island',         145.44647541, -14.66767257],
  ['Daydream Island',       148.81555647, -20.25161732],
  ['Orpheus Island',        146.49992691, -18.63411616],
  ['One Tree Island',       152.09167,    -23.50833],    // the cay itself (was in the lagoon)
  ['Gump Station, Moorea', -149.826,      -17.4907],
  ['Bocas del Toro',        -82.256565,     9.351553]
].map(function(s) {
  return ee.Feature(ee.Geometry.Point([s[1], s[2]]), {Station: s[0]});
}));
// ---- 3. Vector operations: buffer every station ----
var bufferedStations = field_stations.map(function(f) { return f.buffer(distance); });

// ---- 4. ACA operations ----
var benthic = aca.select('benthic');
var coral = benthic.eq(15).selfMask();            // class 15 = coral/algae
var px = ee.Image.pixelArea();                    // m² per pixel

// Two bands per buffer: coral/algae area, and all mapped area (any benthic class > 0)
var areas = ee.Image.cat([
  px.updateMask(benthic.eq(15)).rename('coral'),
  px.updateMask(benthic.gt(0)).rename('mapped')
]).unmask(0, false);

var results = areas.reduceRegions({
  reducer: ee.Reducer.sum(),
  collection: bufferedStations,
  scale: 5,
  tileScale: 8
}).map(function(f) {
  var coralKm2 = ee.Number(f.get('coral')).divide(1e6);
  var mappedKm2 = ee.Number(f.get('mapped')).divide(1e6);
  var bufKm2 = f.geometry().area(1).divide(1e6);
  return f.set({
    coral_km2: coralKm2, mapped_km2: mappedKm2, buffer_km2: bufKm2,
    pct_coral: coralKm2.divide(bufKm2).multiply(100),                   // % of whole buffer
    pct_mapped: coralKm2.divide(mappedKm2.max(1e-6)).multiply(100),     // % of mapped area only
    mapped_share: mappedKm2.divide(bufKm2).multiply(100)                // how much of the buffer is mapped
  });
}).sort('coral_km2', false);

// ---- 5. Map and console ----
Map.setOptions('SATELLITE');
Map.addLayer(coral, {palette: ['#FF7A59']}, 'Coral/algae');
Map.addLayer(bufferedStations, {color: '#FFD98A'}, distance + ' m buffers');
Map.addLayer(field_stations, {color: 'white'}, 'Stations');
Map.centerObject(field_stations.first(), 12);

results.evaluate(function(fc, err) {
  if (err || !fc) { print('Calculation failed:', err); return; }
  print('=== CORAL/ALGAE WITHIN ' + distance + ' m (most coral first) ===');
  fc.features.forEach(function(f) {
    var p = f.properties;
    print(p.Station + ':', p.coral_km2.toFixed(2) + ' km²',
          p.pct_coral.toFixed(1) + '% of buffer',
          p.pct_mapped.toFixed(1) + '% of mapped area',
          p.mapped_share.toFixed(0) + '% of buffer mapped' +
          (p.mapped_share < 50 ? '  <-- check point placement' : ''));
  });
});

// ---- 6. Export ----
Export.table.toDrive({
  collection: results,
  description: 'exportToDrive',
  fileNamePrefix: 'research_stations',
  fileFormat: 'CSV'
});

// ACA clipped to the Orpheus Island buffer (5 m GeoTIFF)
var orpheus = bufferedStations.filter(ee.Filter.eq('Station', 'Orpheus Island')).geometry();
Export.image.toDrive({
  image: aca.clip(orpheus),
  description: 'exportImageToDrive',
  fileNamePrefix: 'aca_orpheus',
  fileFormat: 'GeoTIFF',
  region: orpheus,
  scale: 5
});
