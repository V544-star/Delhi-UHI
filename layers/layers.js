ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32643").setExtent([643605.000000, 3178365.000000, 673485.000000, 3212865.000000]);
var wms_layers = [];


        var lyr_WorldImagery_0 = new ol.layer.Tile({
            'title': 'World Imagery',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_LSTWEBMAP_1 = new ol.format.GeoJSON();
var features_LSTWEBMAP_1 = format_LSTWEBMAP_1.readFeatures(json_LSTWEBMAP_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32643'});
var jsonSource_LSTWEBMAP_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LSTWEBMAP_1.addFeatures(features_LSTWEBMAP_1);
var lyr_LSTWEBMAP_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LSTWEBMAP_1, 
                style: style_LSTWEBMAP_1,
                popuplayertitle: 'LST WEBMAP',
                interactive: true,
    title: 'LST WEBMAP<br />\
    <img src="styles/legend/LSTWEBMAP_1_0.png" /> 30-33 | LOW<br />\
    <img src="styles/legend/LSTWEBMAP_1_1.png" /> 33-37 | MODERATE<br />\
    <img src="styles/legend/LSTWEBMAP_1_2.png" /> 37-40 | HOT<br />\
    <img src="styles/legend/LSTWEBMAP_1_3.png" /> 40-43 | VERY HOT<br />\
    <img src="styles/legend/LSTWEBMAP_1_4.png" /> 43-46 | EXTREME<br />' });
var format_NDVIWEBMAP_2 = new ol.format.GeoJSON();
var features_NDVIWEBMAP_2 = format_NDVIWEBMAP_2.readFeatures(json_NDVIWEBMAP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32643'});
var jsonSource_NDVIWEBMAP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NDVIWEBMAP_2.addFeatures(features_NDVIWEBMAP_2);
var lyr_NDVIWEBMAP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NDVIWEBMAP_2, 
                style: style_NDVIWEBMAP_2,
                popuplayertitle: 'NDVI WEBMAP',
                interactive: true,
    title: 'NDVI WEBMAP<br />\
    <img src="styles/legend/NDVIWEBMAP_2_0.png" /> -1-0 | LOW VEGETATION<br />\
    <img src="styles/legend/NDVIWEBMAP_2_1.png" /> 0-0.2 | SPARSE VEGETATION<br />\
    <img src="styles/legend/NDVIWEBMAP_2_2.png" /> 0.2-0.5 | MODERATE VEGETATION<br />\
    <img src="styles/legend/NDVIWEBMAP_2_3.png" /> 0.5-0.8 | DENSE VEGETATION<br />\
    <img src="styles/legend/NDVIWEBMAP_2_4.png" /> 0.8-1 | HEALTHY VEGETATION<br />' });
var group_DELHI_CROPS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'DELHI_CROPS'});
var group_TOAp = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'TOAp'});
var group_COS = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'COS'});
var group_SIMPLIFIEDRESUTLS = new ol.layer.Group({
                                layers: [lyr_LSTWEBMAP_1,lyr_NDVIWEBMAP_2,],
                                fold: 'open',
                                title: 'SIMPLIFIED RESUTLS'});

lyr_WorldImagery_0.setVisible(true);lyr_LSTWEBMAP_1.setVisible(true);lyr_NDVIWEBMAP_2.setVisible(true);
var layersList = [lyr_WorldImagery_0,group_SIMPLIFIEDRESUTLS];
lyr_LSTWEBMAP_1.set('fieldAliases', {'fid': 'fid', '°C': '°C', });
lyr_NDVIWEBMAP_2.set('fieldAliases', {'fid': 'fid', 'NDVI': 'NDVI', });
lyr_LSTWEBMAP_1.set('fieldImages', {'fid': 'TextEdit', '°C': 'Range', });
lyr_NDVIWEBMAP_2.set('fieldImages', {'fid': 'TextEdit', 'NDVI': 'Range', });
lyr_LSTWEBMAP_1.set('fieldLabels', {'fid': 'hidden field', '°C': 'header label - visible with data', });
lyr_NDVIWEBMAP_2.set('fieldLabels', {'fid': 'hidden field', 'NDVI': 'inline label - visible with data', });
lyr_NDVIWEBMAP_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});