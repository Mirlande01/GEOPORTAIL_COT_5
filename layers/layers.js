ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32631").setExtent([434842.111285, 701657.331448, 438854.021496, 704443.258144]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_5mearrondissement_1 = new ol.format.GeoJSON();
var features_5mearrondissement_1 = format_5mearrondissement_1.readFeatures(json_5mearrondissement_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_5mearrondissement_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_5mearrondissement_1.addFeatures(features_5mearrondissement_1);
var lyr_5mearrondissement_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_5mearrondissement_1, 
                style: style_5mearrondissement_1,
                popuplayertitle: '5ème arrondissement',
                interactive: false,
                title: '<img src="styles/legend/5mearrondissement_1.png" /> 5ème arrondissement'
            });
var format_PARCELLE_2 = new ol.format.GeoJSON();
var features_PARCELLE_2 = format_PARCELLE_2.readFeatures(json_PARCELLE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_PARCELLE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARCELLE_2.addFeatures(features_PARCELLE_2);
var lyr_PARCELLE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARCELLE_2, 
                style: style_PARCELLE_2,
                popuplayertitle: 'PARCELLE',
                interactive: true,
                title: '<img src="styles/legend/PARCELLE_2.png" /> PARCELLE'
            });
var format_Routes_3 = new ol.format.GeoJSON();
var features_Routes_3 = format_Routes_3.readFeatures(json_Routes_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Routes_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Routes_3.addFeatures(features_Routes_3);
var lyr_Routes_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Routes_3, 
                style: style_Routes_3,
                popuplayertitle: 'Routes',
                interactive: true,
                title: '<img src="styles/legend/Routes_3.png" /> Routes'
            });
var format_Equipementspublics_4 = new ol.format.GeoJSON();
var features_Equipementspublics_4 = format_Equipementspublics_4.readFeatures(json_Equipementspublics_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32631'});
var jsonSource_Equipementspublics_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Equipementspublics_4.addFeatures(features_Equipementspublics_4);
var lyr_Equipementspublics_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Equipementspublics_4, 
                style: style_Equipementspublics_4,
                popuplayertitle: 'Equipements publics',
                interactive: true,
    title: 'Equipements publics<br />\
    <img src="styles/legend/Equipementspublics_4_0.png" /> Ecole<br />\
    <img src="styles/legend/Equipementspublics_4_1.png" /> Marché<br />\
    <img src="styles/legend/Equipementspublics_4_2.png" /> Police<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_5mearrondissement_1.setVisible(true);lyr_PARCELLE_2.setVisible(true);lyr_Routes_3.setVisible(true);lyr_Equipementspublics_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_5mearrondissement_1,lyr_PARCELLE_2,lyr_Routes_3,lyr_Equipementspublics_4];
lyr_5mearrondissement_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'ARROND_L': 'ARROND_L', 'ARROND_C': 'ARROND_C', 'ARROND_L_A': 'ARROND_L_A', 'DENSITE': 'DENSITE', 'Z_PROJET_C': 'Z_PROJET_C', 'pop': 'pop', 'km': 'km', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_PARCELLE_2.set('fieldAliases', {'id': 'id', 'NOM': 'NOM', 'TYPE': 'TYPE', 'PARCELLES': 'PARCELLES', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Routes_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'highway': 'highway', 'surface': 'surface', 'name': 'name', });
lyr_Equipementspublics_4.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'operator': 'operator', 'addr_postc': 'addr_postc', 'addr_city': 'addr_city', 'school_HT': 'school_HT', 'disused': 'disused', 'abandoned': 'abandoned', 'operator_t': 'operator_t', 'name_fr': 'name_fr', 'addr_house': 'addr_house', 'addr_stree': 'addr_stree', 'religion': 'religion', 'name': 'name', 'denominati': 'denominati', 'wheelchair': 'wheelchair', 'website': 'website', 'phone': 'phone', 'email': 'email', 'layer': 'layer', 'path': 'path', });
lyr_5mearrondissement_1.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'ARROND_L': 'TextEdit', 'ARROND_C': 'TextEdit', 'ARROND_L_A': 'TextEdit', 'DENSITE': 'TextEdit', 'Z_PROJET_C': 'TextEdit', 'pop': 'TextEdit', 'km': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_PARCELLE_2.set('fieldImages', {'id': 'TextEdit', 'NOM': 'TextEdit', 'TYPE': 'TextEdit', 'PARCELLES': 'TextEdit', 'SUPERFICIE': '', });
lyr_Routes_3.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'name': 'TextEdit', });
lyr_Equipementspublics_4.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'operator': 'TextEdit', 'addr_postc': 'TextEdit', 'addr_city': 'TextEdit', 'school_HT': 'TextEdit', 'disused': 'TextEdit', 'abandoned': 'TextEdit', 'operator_t': 'TextEdit', 'name_fr': 'TextEdit', 'addr_house': 'TextEdit', 'addr_stree': 'TextEdit', 'religion': 'TextEdit', 'name': 'TextEdit', 'denominati': 'TextEdit', 'wheelchair': 'TextEdit', 'website': 'TextEdit', 'phone': 'TextEdit', 'email': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_5mearrondissement_1.set('fieldLabels', {'OBJECTID_1': 'no label', 'ARROND_L': 'no label', 'ARROND_C': 'no label', 'ARROND_L_A': 'no label', 'DENSITE': 'no label', 'Z_PROJET_C': 'no label', 'pop': 'no label', 'km': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_PARCELLE_2.set('fieldLabels', {'id': 'no label', 'NOM': 'inline label - visible with data', 'TYPE': 'no label', 'PARCELLES': 'no label', 'SUPERFICIE': 'no label', });
lyr_Routes_3.set('fieldLabels', {'full_id': 'inline label - always visible', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'inline label - visible with data', 'surface': 'no label', 'name': 'no label', });
lyr_Equipementspublics_4.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'operator': 'no label', 'addr_postc': 'no label', 'addr_city': 'no label', 'school_HT': 'no label', 'disused': 'no label', 'abandoned': 'no label', 'operator_t': 'no label', 'name_fr': 'no label', 'addr_house': 'no label', 'addr_stree': 'no label', 'religion': 'no label', 'name': 'no label', 'denominati': 'no label', 'wheelchair': 'no label', 'website': 'no label', 'phone': 'no label', 'email': 'no label', 'layer': 'inline label - visible with data', 'path': 'no label', });
lyr_Equipementspublics_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});