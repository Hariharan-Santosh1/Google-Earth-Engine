var bed = ee.Image('NOAA/NGDC/ETOPO1').select('bedrock');   // metres; ocean negative
var wdpa = ee.FeatureCollection('WCMC/WDPA/current/polygons');

var zones = {
  'Abyssal plains':    {label: 'Abyssal plains (3000–6000 m)',    color: '#1b4f9c', img: bed.gte(-6000).and(bed.lt(-3000))},
  'Slopes':            {label: 'Slopes (250–3000 m)',             color: '#4fb3d9', img: bed.gte(-3000).and(bed.lt(-250))},
  'Hadal trenches':    {label: 'Hadal trenches (>6000 m)',        color: '#d7263d', img: bed.lt(-6000)},
  'Submarine canyons': {label: 'Submarine canyons (>200 m, >6°)', color: '#ffd23f', img: ee.Terrain.slope(bed).gt(6).and(bed.lt(-200))}
};

var mpas = {
  Marine:  {label: 'Marine MPAs',  color: '#00ff99', fc: wdpa.filter(ee.Filter.eq('REALM', 'Marine'))},
  Coastal: {label: 'Coastal MPAs', color: '#ff8c00', fc: wdpa.filter(ee.Filter.eq('REALM', 'Coastal'))}
};

// ===== Map + legend =====
Map.setOptions('SATELLITE');
Map.setCenter(150, -15, 4);

var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px 12px'}});
legend.add(ui.Label('Legend', {fontWeight: 'bold', fontSize: '14px', margin: '0 0 6px 0'}));

function addItem(item, layer, show) {
  Map.addLayer(layer, item.fc ? {} : {palette: [item.color]}, item.label, show);
  legend.add(ui.Panel([
    ui.Label('', {backgroundColor: item.color, padding: '8px', margin: '0 6px 4px 0'}),
    ui.Label(item.label, {margin: '2px 0 4px 0', fontSize: '12px'})
  ], ui.Panel.Layout.Flow('horizontal')));
}

Object.keys(zones).forEach(function(k) { addItem(zones[k], zones[k].img.selfMask(), true); });
Object.keys(mpas).forEach(function(k) {
  var m = mpas[k];
  addItem(m, m.fc.style({color: m.color, fillColor: m.color + '33', width: 1}), false);
});
Map.add(legend);

// ===== Console statistics =====
var km2 = ee.Image.pixelArea().divide(1e6);
var ocean = bed.lt(0);
var bands = [km2.updateMask(ocean).rename('Total ocean')], attr = {};

Object.keys(zones).forEach(function(k) { bands.push(km2.updateMask(zones[k].img).rename(k)); });
Object.keys(mpas).forEach(function(k) {
  bands.push(km2.updateMask(ocean).updateMask(ee.Image().byte().paint(mpas[k].fc, 1)).rename(k));
  attr[k + 'N'] = mpas[k].fc.size();
  attr[k + 'Km2'] = mpas[k].fc.aggregate_sum('GIS_M_AREA');
});

var fmt = function(x) { return Math.round(x).toLocaleString() + ' km²'; };
var pct = function(a, b) { return (100 * a / b).toFixed(1) + '%'; };

// Raster areas at 20 km (approximate); MPA counts/areas from WDPA attributes (overlaps double counted)
ee.Image.cat(bands).reduceRegion({
  reducer: ee.Reducer.sum(), geometry: ee.Geometry.Rectangle([-180, -85, 180, 85], null, false),
  scale: 20000, maxPixels: 1e13, tileScale: 8
}).combine(ee.Dictionary(attr)).evaluate(function(d, err) {
  if (err || !d) { print('Calculation failed:', err); return; }
  var total = d['Total ocean'];

  print('Total ocean:', fmt(total));
  print('=== OCEAN ZONES (zones overlap) ===');
  Object.keys(zones).forEach(function(k) { print(k + ':', fmt(d[k]), pct(d[k], total)); });

  print('=== MPAs ===');
  Object.keys(mpas).forEach(function(k) {
    print(mpas[k].label + ':', fmt(d[k]), pct(d[k], total) + ' of ocean;',
          d[k + 'N'] + ' sites, ' + fmt(d[k + 'Km2']) + ' (WDPA attribute)');
  });
});
