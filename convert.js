const fs = require("fs");
const { JSDOM } = require("jsdom");
const tj = require("@tmcw/togeojson");

const kmlFile = "input.kml";
const geojsonFile = "output.geojson";

// Load KML file
const kmlData = fs.readFileSync(kmlFile, "utf8");

// Create DOM using JSDOM
const dom = new JSDOM(kmlData, { contentType: "text/xml" }).window.document;

// Convert
const geojson = tj.kml(dom);

// Save
fs.writeFileSync(geojsonFile, JSON.stringify(geojson, null, 2));

console.log("✔ KML converted to GeoJSON:", geojsonFile);
