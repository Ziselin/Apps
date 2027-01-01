const ui = Object.fromEntries([
  "globeApp", "menuButton", "menuButtonIcon", "menuCloseButton", "menuOverlay", "sideMenu",
  "themeToggleButton", "themeToggleIcon", "exportProjectButton", "exportMenu", "fullscreenButton", "mapDiagnosticsToggle",
  "saveSearchLayerButton",
  "mapSearchInput", "mapSearchOptions", "mapSearchInfoButton", "mapSearchInfoPopup",
  "openWorkspaceButton", "returnPreviewButton", "globe", "mapLibreContainer", "globeCanvas", "mapDiagnosticsStack", "mapEngineDiagnostics", "mapHarmonyDiagnostics",
  "viewToolsDrawer", "viewToolsDrawerTab", "viewToolsDrawerPanel", "projectionToggle", "graticuleToggle", "admin1Toggle",
  "reliefToggle", "reliefAttribution", "riverAttribution", "europePilotAttribution", "germanBoundaryDate", "germanBoundaryCredit", "germanMapDetailCredit", "europeMapDetailCredit",
  "browserActionsMenuButton", "browserActionsMenu",
  "editorBackButton",
  "newProjectButton", "importBoundarySetButton", "importBoundarySetFromFolderButton", "boundarySetImportInput", "projectBrowserList", "libraryBrowserList",
  "boundarySearchInput", "boundarySearchButton", "boundarySearchResults",
  "layerEditorTitle", "layerEditorSummary", "layerEditorContent", "layerMetaList",
].map((id) => [id, document.getElementById(id)]));

let viewToolsDrawerCloseTimer = null;
let mapSearchDebounceTimer = null;
let mapSearchRequestSerial = 0;
let mapLibreAdmin1ViewportTimer = null;
let showTerrainRelief = false;
let mapLibreAdmin1PendingSignature = "";
const mapLibreAdmin1RetryAfter = new Map();
let mapSearchOptionCache = null;
const mapSearchSegmentResolveCache = new Map();
let wikidataMapSearchLoadingCount = 0;
const wikidataMapSearchCache = new Map();
const MAP_SEARCH_INPUT_DEBOUNCE_MS = 260;
const MAP_SEARCH_ADMIN1_SYNC_DELAY_MS = 180;
const earthMapLazyAssetPromises = new Map();

function resetMapSearchOptionCache() {
  mapSearchOptionCache = null;
}

const DEFAULT_LAYER_FILL_COLOR = "#c6a86a";
const DEFAULT_LAYER_OUTLINE_COLOR = "#8f9690";
const LIGHT_MAP_SELECTED_COLOR = "#9fa29d";
const LIGHT_MAP_SELECTED_OUTLINE_COLOR = "#6f7571";
const LIGHT_MAP_SPECIAL_HIGHLIGHT_COLOR = "#b88a3a";
const LIGHT_MAP_SPECIAL_OUTLINE_COLOR = "#7d602d";
const LIGHT_MAP_ADMIN0_BOUNDARY_COLOR = "rgba(76,82,79,.82)";
const LIGHT_MAP_ADMIN1_BOUNDARY_COLOR = "rgba(98,105,100,.48)";
const LIGHT_MAP_ADMIN1_SPECIAL_BOUNDARY_COLOR = "rgba(76,82,79,.72)";
const LIGHT_MAP_COASTLINE_COLOR = "#2e8eba";
const DARK_MAP_COASTLINE_COLOR = "#2e8eba";
const DARK_MAP_WATER_COLOR = "#c8ebff";
const DARK_MAP_SELECTED_COLOR = "#fefee9";
const DARK_MAP_UNSELECTED_COLOR = "#e0e0e0";
const DARK_MAP_SPECIAL_HIGHLIGHT_COLOR = "#c12737";
const DARK_MAP_BOUNDARY_COLOR = "#666666";
const DEFAULT_CONTINENTAL_MAP_ID = "continental-natural-earth-10m-land";
const OSM_TOPOGRAPHIC_MAP_ID = "continental-osm-topographic-unlabeled";
const EARTHMAP_ARCHIVE_DB_NAME = "ziselin-earthmap-archive";
const EARTHMAP_ARCHIVE_DB_VERSION = 1;
const EARTHMAP_BOUNDARY_FEATURE_STORE = "boundarySetFeatures";
const NATURAL_EARTH_ARCHIVE_ID = "natural-earth-10m-archive";
const EARTHMAP_BOUNDARY_SET_SCHEMA = "ziselin-boundary-set-v1";
const EARTHMAP_GEARBOX_SCHEMA = "ziselin-gearbox-v1";
const EARTHMAP_PROJECT_DISPLAY_STYLE_VERSION = "boundary-hierarchy-v1";
// Stabiler Kernbetrieb: EarthMap lädt nur Länder (ADM0) und Gliedstaaten
// (ADM1). Die wesentlich schwereren Regionalarchive ADM2–ADM5 bleiben als
// Offline-Archiv erhalten, sind aber weder Teil der Suche noch des Renderpfads.
const EARTHMAP_MAX_ACTIVE_ADMIN_LEVEL = 1;
// EarthMap-Manifest: Diese App wird über normalisierte Boundary-Sets,
// GearBoxes und robuste Render-Commits erweitert. Neue Datenquellen oder
// Matchingpfade müssen die Regeln in `globus/globus-engineering-manifest.md`
// einhalten: keine zweite Geometriewahrheit, keine Parent-Codes als Identität,
// keine doppelten Einheiten durch getrennte Geometrieteile, keine UI-Blockade
// durch Hydrierung. Das allgemeine App-Manifest liegt unter
// `atlas-engineering-manifest.md`.
const EARTHMAP_ENGINE_ADMIN0_BASE = "../assets/earthmap-engine/boundary-sets/natural-earth/10m/admin0/";
const EARTHMAP_ENGINE_ADMIN1_BASE = "../assets/earthmap-engine/boundary-sets/natural-earth/10m/admin1/";
const EARTHMAP_ENGINE_ADMIN2_BASE = "../assets/earthmap-engine/boundary-sets/natural-earth/10m/admin2/";
const EARTHMAP_ENGINE_GEOB_CURRENT_BASE = "../assets/earthmap-engine/boundary-sets/geoboundaries/current/";
const EARTHMAP_ENGINE_OSM_EUROPE_BASE = "../assets/earthmap-engine/boundary-sets/osm/europe/";
const EARTHMAP_ENGINE_PROVIDER_BOUNDARY_LEVELS = [];
const EARTHMAP_RENDER_ENGINE_V2 = "maplibre-pilot";
const MAPLIBRE_LAND_SOURCE_ID = "earthmap-natural-earth-land";
const MAPLIBRE_RELIEF_SOURCE_ID = "globus-elevation";
const MAPLIBRE_RELIEF_LAYER_ID = "globus-relief";
const MAPLIBRE_RELIEF_MIN_ZOOM = 3.5;
const MAPLIBRE_GRATICULE_ID = "globus-graticule";
const MAPLIBRE_COASTLINE_SOURCE_ID = "earthmap-natural-earth-coastline-lines";
const MAPLIBRE_LAND_FILL_LAYER_ID = "earthmap-natural-earth-land-fill";
const MAPLIBRE_COASTLINE_LAYER_ID = "earthmap-natural-earth-coastline";
const MAPLIBRE_WATER_SOURCE_ID = "earthmap-natural-earth-water";
const MAPLIBRE_WATER_FILL_LAYER_ID = "earthmap-natural-earth-water-fill";
const MAPLIBRE_WATER_OUTLINE_LAYER_ID = "earthmap-natural-earth-water-outline";
const MAPLIBRE_ADMIN0_SOURCE_ID = "earthmap-natural-earth-admin0";
const MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID = "earthmap-natural-earth-admin0-boundaries";
const MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID = "earthmap-natural-earth-admin0-boundaries-low";
const MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_SOURCE_ID = "earthmap-natural-earth-admin0-special-boundaries";
const MAPLIBRE_ADMIN0_FILL_LAYER_ID = "earthmap-natural-earth-admin0-fill";
const MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID = "earthmap-natural-earth-admin0-boundary";
const MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID = "earthmap-natural-earth-admin0-boundary-low";
const MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID = "earthmap-natural-earth-admin0-special-boundary";
const MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID = "earthmap-natural-earth-admin1-boundaries";
const MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID = "earthmap-natural-earth-admin1-boundary";
const MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID = "earthmap-natural-earth-admin1-special-boundary";
const MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID = "earthmap-search-highlight";
const MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID = "earthmap-search-context-fill";
const MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID = "earthmap-search-focus-fill";
const MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID = "earthmap-search-context-outline";
const MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID = "earthmap-search-focus-outline";
const MAPLIBRE_VALUE_LABEL_OVERLAY_CLASS = "earthmap-value-label-overlay";
// Architekturregel: Boundary-Sets speichern geografische Einheiten, Geometrie,
// Provenienz, Lizenz und Gültigkeit. GearBoxes speichern dagegen nur die
// Übersetzung externer Tabellen auf diese Boundaries: Join-Spalten, Wertspalten,
// Quellenhinweise und Darstellungsregeln. Statistikdaten werden dadurch nicht
// versehentlich zur zweiten Kartenwahrheit.
const NATURAL_EARTH_ADMIN1_BOUNDARY_LAYER_ZOOM = 3.15;
const NATURAL_EARTH_ADMIN1_BOUNDARY_LOAD_ZOOM = 2.75;
const MAPLIBRE_ADMIN_A1_ZOOM = 2.75;
const MAPLIBRE_ADMIN_A2_ZOOM = 5.65;
const MAPLIBRE_ADMIN_A3_ZOOM = 6.7;

// Display tiers describe what the user sees, independent of source ADM tags.
const LEGACY_A1_LEVEL_MISMATCH_COUNTRIES = new Set(["BEL", "ESP", "FRA", "GBR", "HUN", "ITA", "LVA"]);
const SINGLE_TIER_DISTRICT_SOURCES = new Set(["AZE", "GRC", "MCO", "SVN", "XKX"]);
// The country outline represents A1 here. Its stored subdivisions start at A2.
const NATIONAL_A1_COUNTRIES = new Set(["IRL", "PRT", "CHE", "SVN", "MDA", "XKX", "NLD", "LUX", "MKD"]);
const INCOMPATIBLE_LEGACY_A1_COUNTRIES = [
  ...LEGACY_A1_LEVEL_MISMATCH_COUNTRIES,
  ...[...NATIONAL_A1_COUNTRIES].map(iso3 => iso3 === "XKX" ? "KOS" : iso3),
];
const MAPLIBRE_ADMIN1_LOAD_BATCH_SIZE = 3;
const MAPLIBRE_ADMIN1_WIDE_VIEW_ZOOM = 3.5;
const MAPLIBRE_ADMIN1_WIDE_VIEW_LOAD_LIMIT = 18;
const MAPLIBRE_FULL_LAND_LOAD_ZOOM = 2.15;
const MAPLIBRE_REGIONAL_LAND_LOAD_ZOOM = 1.15;
const MAPLIBRE_REGIONAL_LAND_SOURCE = "ne_10m_land_hierarchy_regional_surface";
const MAPLIBRE_ADMIN0_DETAIL_LOAD_ZOOM = 2.25;
const MAPLIBRE_WATER_LOAD_ZOOM = 2.35;
const MAPLIBRE_BAIKONUR_BBOX = [62.75, 45.52, 64.02, 46.44];
const NATURAL_EARTH_ARCHIVE_DATASETS = [
  {
    id: "admin_0_countries",
    label: "Staaten und abhängige Gebiete",
    detail: "10m",
    path: `${EARTHMAP_ENGINE_ADMIN0_BASE}index.json`,
    status: "Boundary-Set-v1 gekachelt · Küsten an Grundkarte ausgerichtet",
  },
  {
    id: "admin_1_states_provinces",
    label: "Gliedstaaten / Provinzen",
    detail: "10m",
    path: `${EARTHMAP_ENGINE_ADMIN1_BASE}index.json`,
    status: "Boundary-Set-v1 nach ISO-3 gekachelt · Küsten an Grundkarte ausgerichtet",
  },
  {
    id: "lakes",
    label: "Seen und Gewässerflächen",
    detail: "10m",
    path: "../assets/geojson/natural-earth/10m/ne_10m_lakes.geojson",
    status: "GeoJSON eingebunden",
  },
  {
    id: "enclosed_seas",
    label: "Binnenmeere",
    detail: "10m",
    path: "../assets/geojson/natural-earth/10m/ne_10m_enclosed_seas.geojson",
    status: "aus Natural-Earth-Marineflächen extrahiert",
  },
];
const CONTINENTAL_MAP_OPTIONS = [
  {
    value: "none",
    label: "Keine Grundkarte",
    detail: "Es wird keine Kontinental- oder Küstenliniengrundkarte dargestellt.",
    renderable: true,
  },
  {
    value: DEFAULT_CONTINENTAL_MAP_ID,
    label: "Natural Earth 10 m",
    detail: "Renderbare Vektor-Grundkarte aus der lokalen Natural-Earth-10m-Hierarchie.",
    renderable: true,
  },
  {
    value: OSM_TOPOGRAPHIC_MAP_ID,
    label: "OSM topografisch · unbeschriftet",
    detail: "Lokaler, unbeschrifteter topografischer Grundkartenstil auf der vorhandenen Vektor-Geometrie. Echte OSM-Offline-Tiles können später als Datenquelle ergänzt werden.",
    renderable: true,
  },
];

const MAP_SEARCH_UNION_ALIASES = [
  {
    id: "european-union",
    wikidataId: "Q458",
    names: ["Europäische Union", "EU", "European Union", "Union européenne", "Europaeische Union"],
    // EarthMap nutzt "EU" als kartografischen Kurzanker für die
    // europäische Integrationslinie ab EWG/EG. Der rechtliche Name ändert
    // sich historisch, der Suchanker bleibt für Nutzer bewusst stabil.
    valid_from: "1958-01-01",
    iso3: [
      "AUT", "BEL", "BGR", "HRV", "CYP", "CZE", "DNK", "EST", "FIN",
      "FRA", "DEU", "GRC", "HUN", "IRL", "ITA", "LVA", "LTU", "LUX",
      "MLT", "NLD", "POL", "PRT", "ROU", "SVK", "SVN", "ESP", "SWE",
      // Räumliche EU-Darstellung: Natural Earth führt einzelne EU-Gebiete
      // nicht zwingend innerhalb des Mitgliedstaats, sondern als eigene
      // Admin-0-Geometrien. Für die Karte ergänzen wir diese ausdrücklich,
      // damit "EU" nicht nur Mitgliedstaaten, sondern den dargestellten
      // EU-Geltungsraum markiert. Nicht-EU-Gebiete wie Grönland/Färöer
      // bleiben bewusst draußen.
      "GLP", "GUF", "MAF", "MTQ", "MYT", "REU",
    ],
  },
  {
    id: "united-nations",
    wikidataId: "Q1065",
    names: ["Vereinte Nationen", "United Nations", "UN", "UNO", "United Nations Organization"],
    // UN-Regel: Diese Liste bildet aktuelle Mitgliedstaaten ab, nicht
    // Gründungsmitglieder. Wikidata führt für Q1065 u. a. P112 (Gründer);
    // diese Eigenschaft darf hier gerade NICHT als Mitgliedschaftsersatz
    // verwendet werden, weil sie historische Gründung und aktuelle
    // Zugehörigkeit vermischt.
    iso3: [
      "AFG", "ALB", "DZA", "AND", "AGO", "ATG", "ARG", "ARM", "AUS",
      "AUT", "AZE", "BHS", "BHR", "BGD", "BRB", "BLR", "BEL", "BLZ",
      "BEN", "BTN", "BOL", "BIH", "BWA", "BRA", "BRN", "BGR", "BFA",
      "BDI", "CPV", "KHM", "CMR", "CAN", "CAF", "TCD", "CHL", "CHN",
      "COL", "COM", "COG", "CRI", "CIV", "HRV", "CUB", "CYP", "CZE",
      "PRK", "COD", "DNK", "DJI", "DMA", "DOM", "ECU", "EGY", "SLV",
      "GNQ", "ERI", "EST", "SWZ", "ETH", "FJI", "FIN", "FRA", "GAB",
      "GMB", "GEO", "DEU", "GHA", "GRC", "GRD", "GTM", "GIN", "GNB",
      "GUY", "HTI", "HND", "HUN", "ISL", "IND", "IDN", "IRN", "IRQ",
      "IRL", "ISR", "ITA", "JAM", "JPN", "JOR", "KAZ", "KEN", "KIR",
      "KWT", "KGZ", "LAO", "LVA", "LBN", "LSO", "LBR", "LBY", "LIE",
      "LTU", "LUX", "MDG", "MWI", "MYS", "MDV", "MLI", "MLT", "MHL",
      "MRT", "MUS", "MEX", "FSM", "MDA", "MCO", "MNG", "MNE", "MAR",
      "MOZ", "MMR", "NAM", "NRU", "NPL", "NLD", "NZL", "NIC", "NER",
      "NGA", "MKD", "NOR", "OMN", "PAK", "PLW", "PAN", "PNG", "PRY",
      "PER", "PHL", "POL", "PRT", "QAT", "KOR", "ROU", "RUS", "RWA",
      "KNA", "LCA", "VCT", "WSM", "SMR", "STP", "SAU", "SEN", "SRB",
      "SYC", "SLE", "SGP", "SVK", "SVN", "SLB", "SOM", "ZAF", "SSD",
      "ESP", "LKA", "SDN", "SUR", "SWE", "CHE", "SYR", "TJK", "THA",
      "TLS", "TGO", "TON", "TTO", "TUN", "TUR", "TKM", "TUV", "UGA",
      "UKR", "ARE", "GBR", "TZA", "USA", "URY", "UZB", "VUT", "VEN",
      "VNM", "YEM", "ZMB", "ZWE",
    ],
  },
  {
    id: "g7",
    wikidataId: "Q176451",
    names: ["G7", "Gruppe der Sieben", "Group of Seven"],
    iso3: ["CAN", "FRA", "DEU", "ITA", "JPN", "GBR", "USA"],
  },
  {
    id: "nato",
    wikidataId: "Q7184",
    names: ["NATO", "North Atlantic Treaty Organization", "Organisation des Nordatlantikvertrags", "Nordatlantikpakt"],
    iso3: [
      "ALB", "BEL", "BGR", "CAN", "HRV", "CZE", "DNK", "EST", "FIN",
      "FRA", "DEU", "GRC", "HUN", "ISL", "ITA", "LVA", "LTU", "LUX",
      "MNE", "NLD", "MKD", "NOR", "POL", "PRT", "ROU", "SVK", "SVN",
      "ESP", "SWE", "TUR", "GBR", "USA",
    ],
  },
  {
    id: "asean",
    wikidataId: "Q7768",
    names: ["ASEAN", "Verband Südostasiatischer Nationen", "Association of Southeast Asian Nations"],
    valid_from: "1967-08-08",
    iso3: ["BRN", "KHM", "IDN", "LAO", "MYS", "MMR", "PHL", "SGP", "THA", "TLS", "VNM"],
  },
  {
    id: "brics",
    wikidataId: "Q243630",
    names: ["BRICS", "BRICS-Staaten", "BRICS Plus"],
    iso3: ["BRA", "RUS", "IND", "CHN", "ZAF", "EGY", "ETH", "IDN", "IRN", "ARE"],
  },
  {
    id: "g20",
    wikidataId: "Q19771",
    names: ["G20", "Gruppe der Zwanzig", "Group of Twenty"],
    iso3: [
      "ARG", "AUS", "BRA", "CAN", "CHN", "FRA", "DEU", "IND", "IDN",
      "ITA", "JPN", "MEX", "RUS", "SAU", "ZAF", "KOR", "TUR", "GBR", "USA",
    ],
  },
  {
    id: "oecd",
    wikidataId: "Q41550",
    names: ["OECD", "Organisation für wirtschaftliche Zusammenarbeit und Entwicklung"],
    iso3: [
      "AUS", "AUT", "BEL", "CAN", "CHL", "COL", "CRI", "CZE", "DNK",
      "EST", "FIN", "FRA", "DEU", "GRC", "HUN", "ISL", "IRL", "ISR",
      "ITA", "JPN", "KOR", "LVA", "LTU", "LUX", "MEX", "NLD", "NZL",
      "NOR", "POL", "PRT", "SVK", "SVN", "ESP", "SWE", "CHE", "TUR",
      "GBR", "USA",
    ],
  },
  {
    id: "opec",
    wikidataId: "Q7795",
    names: ["OPEC", "Organisation erdölexportierender Länder"],
    iso3: ["DZA", "COG", "GNQ", "GAB", "IRN", "IRQ", "KWT", "LBY", "NGA", "SAU", "ARE", "VEN"],
  },
  {
    id: "mercosur",
    wikidataId: "Q4264",
    names: ["Mercosur", "Mercosul", "Gemeinsamer Markt des Südens"],
    iso3: ["ARG", "BOL", "BRA", "PRY", "URY"],
  },
  {
    id: "ecsc",
    wikidataId: "Q161549",
    names: [
      "EGKS",
      "Europäische Gemeinschaft für Kohle und Stahl",
      "European Coal and Steel Community",
      "ECSC",
    ],
    // Wikidata führt Luxemburg aktuell nicht in der P463-Mitgliedschaft der
    // EGKS, obwohl Luxemburg Gründungsmitglied war. Diese kuratierte Liste ist
    // deshalb eine fachliche Ergänzung zur Wikidata-Antwort. Ohne Jahresangabe
    // bleibt die EGKS wegen ihres Enddatums weiterhin nicht darstellbar.
    valid_from: "1952-07-23",
    valid_to: "2002-07-23",
    iso3: ["BEL", "DEU", "FRA", "ITA", "LUX", "NLD"],
    supplementWikidataIso3: true,
    requiresTemporalQuery: true,
  },
  {
    id: "usmca",
    wikidataId: "Q28959740",
    names: ["USMCA", "CUSMA", "T-MEC", "NAFTA", "Nordamerikanisches Freihandelsabkommen"],
    iso3: ["CAN", "MEX", "USA"],
  },
  {
    id: "cis",
    wikidataId: "Q7779",
    names: ["GUS", "CIS", "Gemeinschaft Unabhängiger Staaten", "Commonwealth of Independent States"],
    iso3: ["ARM", "AZE", "BLR", "KAZ", "KGZ", "MDA", "RUS", "TJK", "UZB"],
  },
  {
    id: "au",
    wikidataId: "Q7159",
    names: ["Afrikanische Union", "AU", "African Union"],
    iso3: [
      "DZA", "AGO", "BEN", "BWA", "BFA", "BDI", "CMR", "CPV", "CAF",
      "TCD", "COM", "COG", "COD", "CIV", "DJI", "EGY", "GNQ", "ERI",
      "SWZ", "ETH", "GAB", "GMB", "GHA", "GIN", "GNB", "KEN", "LSO",
      "LBR", "LBY", "MDG", "MWI", "MLI", "MRT", "MUS", "MAR", "MOZ",
      "NAM", "NER", "NGA", "RWA", "STP", "SEN", "SYC", "SLE", "SOM",
      "ZAF", "SSD", "SDN", "TZA", "TGO", "TUN", "UGA", "ZMB", "ZWE",
      "ESH",
    ],
  },
];

// A year query includes members whose membership overlaps that calendar year.
// https://www.consilium.europa.eu/en/policies/how-enlargement-works/timeline-accession-eu-member-states/
// https://www.nato.int/en/about-us/organization/nato-member-countries
const MAP_SEARCH_UNION_MEMBERSHIP_HISTORY = {
  "european-union": [
    [1958, ["BEL", "DEU", "FRA", "ITA", "LUX", "NLD"]],
    [1973, ["DNK", "IRL"]],
    [1973, ["GBR"], 2020],
    [1981, ["GRC"]],
    [1986, ["ESP", "PRT"]],
    [1995, ["AUT", "FIN", "SWE"]],
    [2004, ["CYP", "CZE", "EST", "HUN", "LTU", "LVA", "MLT", "POL", "SVK", "SVN"]],
    [2007, ["BGR", "ROU"]],
    [2013, ["HRV"]],
  ],
  nato: [
    [1949, ["BEL", "CAN", "DNK", "FRA", "GBR", "ISL", "ITA", "LUX", "NLD", "NOR", "PRT", "USA"]],
    [1952, ["GRC", "TUR"]],
    [1955, ["DEU"]],
    [1982, ["ESP"]],
    [1999, ["CZE", "HUN", "POL"]],
    [2004, ["BGR", "EST", "LTU", "LVA", "ROU", "SVK", "SVN"]],
    [2009, ["ALB", "HRV"]],
    [2017, ["MNE"]],
    [2020, ["MKD"]],
    [2023, ["FIN"]],
    [2024, ["SWE"]],
  ],
};

const MAP_SEARCH_ADMIN0_RELATION_OVERRIDES = [
  {
    child_iso3: "ALD",
    parent_iso3: "FIN",
    // Natural Earth führt Åland als eigene Admin-0-Geometrie ALD. Fachlich ist
    // Åland autonomer Teil Finnlands und im EU-Geltungsraum enthalten. Die
    // Suchdarstellung ergänzt diese Geometrie deshalb bei "Finnland", ohne die
    // stabilen Boundary-IDs von FIN und ALD zusammenzulegen. Die Struktur
    // folgt bewusst den Boundary-Kategoriefeldern, damit spätere Sonderfälle
    // über Eigenschaften/Archivdaten gepflegt werden können statt über eine
    // zweite Suchwahrheit.
    classification: {
      type: "constituent_state",
      rank: 2,
      sovereignty_status: "autonomous",
      constitutional_status: "autonomous_region",
      relation_to_parent: "part_of",
      parent_id: "FIN",
      geometry_scope: "core_territory",
    },
    applies_to: {
      search_parent_context: true,
      search_parent_display: true,
      organization_scope: ["european-union"],
    },
  },
  {
    child_iso3: "GRL",
    parent_iso3: "DNK",
    valid_from: "1973-01-01",
    valid_to: "1985-02-01",
    // Generische Geltungsraum-Ergänzung: Grönland war über Dänemark Teil des
    // EG/EU-Geltungsraums, ist aber kein eigener Mitgliedstaat. Solche Fälle
    // werden deshalb nicht in die Mitgliederliste geschrieben, sondern als
    // zeitgebundene territoriale Scope-Relation modelliert.
    classification: {
      type: "associated_territory",
      rank: 1,
      sovereignty_status: "associated",
      constitutional_status: "autonomous_territory",
      relation_to_parent: "territorial_scope_via_parent",
      parent_id: "DNK",
      geometry_scope: "associated_territory",
    },
    applies_to: {
      organization_scope: ["european-union"],
    },
  },
  {
    child_iso3: "DZA",
    parent_iso3: "FRA",
    valid_from: "1958-01-01",
    valid_to: "1962-07-05",
    // Algerien lag als Teil Frankreichs im frühen EWG-Geltungsraum. Das ist
    // keine eigenständige Mitgliedschaft, sondern eine historische territoriale
    // Anwendung. Die Relation bleibt darum zeitlich eng begrenzt und allgemein
    // als Organisation-Geltungsraum kodiert.
    classification: {
      type: "associated_territory",
      rank: 1,
      sovereignty_status: "integrated_overseas_territory",
      constitutional_status: "former_integral_territory",
      relation_to_parent: "territorial_scope_via_parent",
      parent_id: "FRA",
      geometry_scope: "historical_associated_territory",
    },
    applies_to: {
      organization_scope: ["european-union"],
    },
  },
];

const MAP_SEARCH_COUNTRY_ALIASES = [
  { names: ["Russische Föderation", "Russian Federation", "Rossijskaja Federazija"], iso3: "RUS" },
  { names: ["Vereinigte Staaten", "USA", "United States", "United States of America", "US"], iso3: "USA" },
  { names: ["Vereinigtes Königreich", "UK", "United Kingdom", "Great Britain", "Großbritannien"], iso3: "GBR" },
  { names: ["Belarus", "Weißrussland", "Weissrussland", "Belorussia", "Republic of Belarus"], iso3: "BLR" },
  { names: ["Südkorea", "South Korea", "Republik Korea", "Republic of Korea"], iso3: "KOR" },
  { names: ["Nordkorea", "North Korea", "Demokratische Volksrepublik Korea"], iso3: "PRK" },
  { names: ["Iran", "Islamische Republik Iran", "Islamic Republic of Iran"], iso3: "IRN" },
  { names: ["Vereinigte Arabische Emirate", "VAE", "UAE", "United Arab Emirates"], iso3: "ARE" },
  { names: ["Elfenbeinküste", "Côte d’Ivoire", "Cote d Ivoire", "Ivory Coast"], iso3: "CIV" },
];

// Historische Geltungsraum-Regel:
// Wikidata kann für Organisationen sauber sagen, dass "Deutschland" zu einem
// Zeitpunkt Mitglied war. Für Karten vor der Wiedervereinigung ist die heutige
// ADM0-Fläche DEU aber fachlich falsch. Bis echte historische Boundary-Sets
// vorliegen, ersetzen wir DEU bei Organisationssuchen vor dem 03.10.1990 durch
// heutige ADM1-Flächen als transparente Approximation. Berlin wird nach der
// aktuellen Projektentscheidung pauschal dem Osten zugerechnet; Saarland gehört
// erst ab 1957 zur westdeutschen Ersatzfläche.
const HISTORICAL_GERMANY_REUNIFICATION_DATE = "1990-10-03";
const HISTORICAL_GERMANY_SAARLAND_EFFECTIVE_YEAR = 1957;
const HISTORICAL_WEST_GERMANY_ADM1_CODES = [
  "DE-BW", "DE-BY", "DE-HB", "DE-HH", "DE-HE", "DE-NI", "DE-NW", "DE-RP", "DE-SH",
];
const HISTORICAL_EAST_GERMANY_ADM1_CODES = ["DE-BB", "DE-BE", "DE-MV", "DE-SN", "DE-ST", "DE-TH"];

const MAP_TYPE_CHOICES = [
  { value: "", label: "—", description: "Noch nicht fachlich zugeordnet." },
  { value: "state", label: "1 · Staat / Großverband", description: "Souveräner oder quasi-souveräner Staat bzw. Großverband, z. B. Königreich Frankreich, Republik Venedig, Osmanisches Reich." },
  { value: "composite_realm", label: "2 · Zusammengesetzter Rechtsraum", description: "Übergeordneter Rechts-, Reichs- oder Ordnungsraum, der nicht zwingend ein moderner Zentralstaat ist, z. B. HRR, Deutscher Bund, Habsburgermonarchie." },
  { value: "constituent_state", label: "3 · Gliedstaat / Teilstaat", description: "Gliedstaat, Teilstaat oder privilegierter Akteur innerhalb eines größeren Verbandes, z. B. Kurfürstentum Sachsen, Kanton, Bundesstaat." },
  { value: "territorial_holding", label: "4 · Besitz- oder Herrschaftsraum", description: "Konkreter Besitz- oder Herrschaftsraum eines Akteurs, auch wenn er administrativ nicht sauber eingegliedert ist." },
  { value: "administrative_division", label: "5 · Verwaltungseinheit", description: "Normale Verwaltungseinheit innerhalb eines Staates oder Teilstaates, z. B. Provinz, Gouvernement, Département, Kreis." },
  { value: "jurisdictional_region", label: "6 · Rechts- oder Organisationsraum", description: "Rechts-, Gerichts-, Steuer-, Militär- oder Organisationsraum, der keine allgemeine Verwaltungseinheit ist, z. B. Reichskreis." },
  { value: "dependent_polity", label: "7 · Abhängiges Gemeinwesen", description: "Gemeinwesen mit eigener Herrschaftsstruktur, aber begrenzter Außen- oder Innenautonomie, z. B. Vasall, Protektorat, Tributstaat." },
  { value: "colony_or_overseas_possession", label: "8 · Kolonie / Überseegebiet", description: "Kolonie, Handelsstützpunkt, Überseegebiet oder Besitzung außerhalb des Kernraums." },
  { value: "personal_union_member", label: "9 · Personalunionsglied", description: "Gebiet, das über eine Person mit anderen Herrschaften verbunden ist, rechtlich aber getrennt bleibt." },
  { value: "claimed_or_disputed_area", label: "10 · Anspruchs- oder Streitgebiet", description: "Beanspruchtes, umstrittenes, nominell kontrolliertes oder nur teilweise kontrolliertes Gebiet." },
];

const MAP_RANK_CHOICES = [
  { value: "", label: "—", description: "Noch nicht hierarchisch eingeordnet." },
  { value: "0", label: "0 · Makro-/Zivilisationsraum", description: "Sehr großer Ordnungs-, Kultur- oder Zivilisationsraum, z. B. Christendom, Dar al-Islam, Sinosphere." },
  { value: "1", label: "1 · Staat / Reich / Großverband", description: "Souveräner Hauptakteur oder oberste politische Ordnung, z. B. Frankreich, Osmanisches Reich, HRR." },
  { value: "2", label: "2 · Teilstaat / große Abhängigkeit", description: "Teilstaat, Kronland, Reichsstand, Kolonie oder abhängiger Staat, z. B. Kurbrandenburg, Böhmen, Britisch-Indien." },
  { value: "3", label: "3 · regionale Division / Jurisdiktion", description: "Provinz, Kreis, Gouvernement, Département oder Reichskreis." },
  { value: "4", label: "4 · lokale Einheit", description: "Lokale Verwaltungseinheit, Stadtgebiet, Distrikt, Grafschaft, Amt oder Herrschaft." },
];

const PROJECT_RANK_OUTLINE_DEFAULTS = {
  "0": { strokeColor: "#5f665f", strokeWidth: 1.65, strokeStyle: "solid" },
  "1": { strokeColor: "#626862", strokeWidth: 1.35, strokeStyle: "solid" },
  "2": { strokeColor: "#777f78", strokeWidth: 1.05, strokeStyle: "dashed" },
  "3": { strokeColor: "#929991", strokeWidth: 0.74, strokeStyle: "solid" },
  "4": { strokeColor: "#b7bdb5", strokeWidth: 0.52, strokeStyle: "solid" },
};

const PROJECT_STROKE_STYLE_CHOICES = [
  { value: "solid", label: "Durchgezogen" },
  { value: "dashed", label: "Gestrichelt" },
  { value: "dotted", label: "Punktiert" },
  { value: "dash_dot", label: "Strich-Punkt" },
];

const SOVEREIGNTY_STATUS_CHOICES = [
  { value: "", label: "—", description: "Noch nicht hinsichtlich politisch-rechtlicher Eigenständigkeit eingeordnet." },
  { value: "sovereign", label: "1 · Souverän", description: "Eigenständiger Staat mit eigener Außenhoheit." },
  { value: "composite_sovereign", label: "2 · Zusammengesetzt souverän", description: "Zusammengesetzter Großstaat oder Reich mit mehreren Rechtskörpern, z. B. HRR, Habsburgermonarchie, Polen-Litauen." },
  { value: "supranational", label: "3 · Supranational", description: "Institutionenraum oberhalb souveräner Mitgliedstaaten mit übertragenen Hoheitsrechten, z. B. EU oder EG." },
  { value: "semi_sovereign", label: "4 · Halbsouverän", description: "Weitgehend eigenständig, aber in eine übergeordnete Ordnung eingebunden, z. B. Reichsstand im HRR." },
  { value: "autonomous", label: "5 · Autonom", description: "Interne Selbstverwaltung ohne volle Souveränität." },
  { value: "dependent", label: "6 · Abhängig", description: "Abhängig von Schutz-, Tribut-, Vasallen- oder Kolonialmacht." },
  { value: "non_sovereign", label: "7 · Nicht souverän", description: "Reine Verwaltungs-, Rechts- oder Organisationsregion." },
  { value: "occupied", label: "8 · Besetzt", description: "Militärisch oder faktisch besetzt, ohne stabile rechtliche Eingliederung." },
  { value: "disputed", label: "9 · Umstritten", description: "Gebiet mit konkurrierenden Herrschaftsansprüchen oder unklarem Status." },
  { value: "claimed", label: "10 · Beansprucht", description: "Beansprucht, aber nicht oder kaum kontrolliert." },
];

const CONSTITUTIONAL_STATUS_CHOICES = [
  { value: "", label: "—", description: "Noch nicht hinsichtlich dauerhaft hervorzuhebender Binnenordnung eingeordnet." },
  { value: "ordinary", label: "1 · Normale Verwaltungseinheit", description: "Keine besondere konstitutionelle Hervorhebung; Darstellung nur über normale Provinz-/Detailansicht." },
  { value: "federal_subject", label: "2 · Föderationssubjekt", description: "Gliedstaat eines Bundesstaats, z. B. deutsches Bundesland, US-Bundesstaat, kanadische Provinz." },
  { value: "autonomous_region", label: "3 · Autonome Region", description: "Region mit verfassungsrechtlich oder gesetzlich hervorgehobener Selbstverwaltung, z. B. Autonome Gemeinschaften Spaniens." },
  { value: "constituent_country", label: "4 · Konstituierender Landesteil", description: "Konstitutionell hervorgehobener Landesteil eines Staates, z. B. Home Nations, falls als saubere Geometrie vorhanden." },
  { value: "special_region", label: "5 · Sonderregion", description: "Sonderstatus mit politisch-rechtlicher Eigenstellung, der nicht gut in die anderen Kategorien passt." },
];

const RELATION_TO_PARENT_CHOICES = [
  { value: "", label: "—", description: "Noch nicht bestimmt." },
  { value: "none", label: "1 · Kein Parent", description: "Oberste Ebene ohne übergeordnetes Gebiet." },
  { value: "part_of", label: "2 · Teil von", description: "Generisches Teil-von-Verhältnis, wenn nichts Spezifischeres passt." },
  { value: "member", label: "3 · Mitglied", description: "Verfassungsrechtliches Mitglied eines Verbandes, z. B. Reichsstand, Kanton, Bundesstaat." },
  { value: "administrative_subdivision", label: "4 · Verwaltungsgliederung", description: "Normale Verwaltungseinheit, z. B. Provinz, Département, Gouvernement." },
  { value: "jurisdictional", label: "5 · Jurisdiktion", description: "Rechts-, Gerichts-, Steuer-, Militär- oder Organisationsraum." },
  { value: "dynastic_union", label: "6 · Dynastischer Verbund", description: "Mehrere Gebiete unter einem Herrscherhaus oder Besitzverbund." },
  { value: "personal_union", label: "7 · Personalunion", description: "Rechtlich getrennte Gebiete mit demselben Monarchen." },
  { value: "vassalage_or_tributary", label: "8 · Vasall / Tribut", description: "Vasallen-, Lehns-, Tribut- oder Suzeränitätsverhältnis." },
  { value: "protectorate", label: "9 · Protektorat", description: "Schutzverhältnis mit eingeschränkter Souveränität." },
  { value: "colonial_possession", label: "10 · Kolonialbesitz", description: "Koloniale Besitz- oder Herrschaftsbeziehung." },
  { value: "military_occupation", label: "11 · Militärische Besetzung", description: "Faktische militärische Kontrolle." },
  { value: "claim_or_dispute", label: "12 · Anspruch / Streit", description: "Anspruch, Streitgebiet oder nicht final kontrollierter Raum." },
];

const GEOMETRY_SCOPE_CHOICES = [
  { value: "", label: "—", description: "Noch nicht bestimmt, was die Geometrie genau abbildet." },
  { value: "de_jure_extent", label: "1 · Rechtlicher Geltungsraum", description: "Rechtlich anerkannter oder beanspruchter Geltungsbereich einer politischen Ordnung." },
  { value: "de_facto_control", label: "2 · Faktische Kontrolle", description: "Tatsächlich kontrolliertes Gebiet, unabhängig vom Rechtsanspruch." },
  { value: "full_territorial_extent", label: "3 · Gesamter territorialer Umfang", description: "Gesamter territorialer Umfang einer Entität, inklusive verstreuter Besitzungen." },
  { value: "core_territory", label: "4 · Kerngebiet", description: "Kernland ohne Außenbesitzungen, Kolonien oder abhängige Gebiete." },
  { value: "administrative_extent", label: "5 · Verwaltungsgebiet", description: "Gebiet einer konkreten Verwaltungseinheit." },
  { value: "jurisdictional_extent", label: "6 · Geltungsraum einer Ordnung", description: "Geltungsraum einer Rechts-, Gerichts-, Steuer-, Zoll-, Militär- oder Organisationsordnung." },
  { value: "dynastic_possession", label: "7 · Dynastischer Besitz", description: "Besitzkomplex eines Hauses oder Herrschers, nicht zwingend ein einheitlicher Staat." },
  { value: "inside_parent_only", label: "8 · Nur innerhalb des Parents", description: "Nur der Teil einer Entität, der innerhalb des Parent-Gebiets liegt." },
  { value: "outside_parent_only", label: "9 · Nur außerhalb des Parents", description: "Nur der Teil einer Entität außerhalb des Parent-Gebiets." },
  { value: "claimed_extent", label: "10 · Beanspruchter Raum", description: "Beanspruchtes, aber nicht zwingend kontrolliertes Gebiet." },
  { value: "disputed_extent", label: "11 · Strittiger Raum", description: "Gebiet mit konkurrierender oder strittiger Zuordnung." },
  { value: "sphere_of_influence", label: "12 · Einflussraum", description: "Einflussraum ohne direkte territoriale Eingliederung oder Verwaltung." },
];

function normalizeProjectStrokeStyle(value) {
  return PROJECT_STROKE_STYLE_CHOICES.some((choice) => choice.value === value) ? value : "solid";
}

function normalizeProjectRankKey(value) {
  const key = String(value ?? "");
  return Object.prototype.hasOwnProperty.call(PROJECT_RANK_OUTLINE_DEFAULTS, key) ? key : "3";
}

function createDefaultRankOutlineStyles(existing = {}) {
  return Object.fromEntries(Object.entries(PROJECT_RANK_OUTLINE_DEFAULTS).map(([rank, defaults]) => {
    const source = existing?.[rank] || {};
    const width = Number(source.strokeWidth);
    return [rank, {
      strokeColor: source && Object.prototype.hasOwnProperty.call(source, "strokeColor")
        ? normalizeColorValue(source.strokeColor, "") || ""
        : defaults.strokeColor,
      strokeWidth: Number.isFinite(width) && width >= 0 ? width : defaults.strokeWidth,
      strokeStyle: normalizeProjectStrokeStyle(source.strokeStyle || defaults.strokeStyle),
    }];
  }));
}

function normalizeProjectDisplaySettings(project, legacyContinentalMap = null) {
  const source = project?.displaySettings || {};
  const needsLocatorDefault = source.styleProfileVersion !== EARTHMAP_PROJECT_DISPLAY_STYLE_VERSION;
  // Projekt-Darstellungsregel: Der Renderer darf nicht mit freien,
  // verstreuten Magic Numbers arbeiten. Der Projektordner hält die
  // kartografische Rang-Hierarchie. Die konkrete Farbwelt bleibt Theme-Sache:
  // hell ist für den Atlas-/LaTeX-Look reserviert, dunkel für den sachlichen
  // Wikipedia-/Locator-Look. Manuelle Projektänderungen bleiben danach erhalten.
  return {
    ...source,
    styleProfileVersion: EARTHMAP_PROJECT_DISPLAY_STYLE_VERSION,
    continentalMapId: normalizeContinentalMapId(source.continentalMapId
      || (legacyContinentalMap?.display?.visible === false ? "none" : DEFAULT_CONTINENTAL_MAP_ID),
    ),
    rankOutlineStyles: createDefaultRankOutlineStyles(needsLocatorDefault ? {} : source.rankOutlineStyles),
  };
}

function createEditorTabButton(id, panel, label, active = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `editor-tab${active ? " is-active" : ""}`;
  button.id = id;
  button.dataset.editorTab = panel;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", active ? "true" : "false");
  const panelIds = {
    gearbox: "panelGearBox",
    collections: "panelCollections",
    properties: "panelProperties",
  };
  button.setAttribute("aria-controls", panelIds[panel] || `panel-${panel}`);
  button.textContent = label;
  if (panel !== "properties") {
    button.addEventListener("click", () => setEditorTab(panel));
  }
  return button;
}

function normalizeToolEditorTab(tabName = "") {
  return tabName === "collections" ? "collections" : "gearbox";
}

function createStatisticWorkTabButton(key, label, active = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `editor-tab${active ? " is-active" : ""}`;
  button.dataset.editorTab = `statistic-${key}`;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", active ? "true" : "false");
  button.setAttribute("aria-controls", "panelGearBox");
  button.textContent = label;
  button.addEventListener("click", () => {
    const draft = ensureGearBoxDraft();
    draft.activeTab = key;
    state.gearBoxModeAction = "work";
    renderEditorTabs();
    renderGearBoxPanel();
    updateEditorModeView();
  });
  return button;
}

function createStatisticLayerTabButton(key, label, active = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `editor-tab${active ? " is-active" : ""}`;
  button.dataset.editorTab = `statistic-layer-${key}`;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", active ? "true" : "false");
  button.setAttribute("aria-controls", "panelProperties");
  button.textContent = label;
  button.addEventListener("click", () => {
    state.statisticLayerActiveTab = key;
    renderEditorTabs();
    renderObjectEditor();
    updateEditorModeView();
  });
  return button;
}

function isGearBoxWorkMode() {
  return state.gearBoxModeAction === "work" || state.gearBoxModeAction === "csv";
}

function renderEditorTabs() {
  const tabs = document.querySelector(".editor-tabs");
  if (!tabs) return;
  if (state.editorMode === "tool") state.activeEditorTab = normalizeToolEditorTab(state.activeEditorTab);
  const propertiesMode = state.editorMode === "object" || state.editorMode === "archive-object" || state.editorMode === "project" || state.editorMode === "subfolder";
  if (propertiesMode) {
    const item = getActiveLibraryItem();
    if (state.editorMode === "object" && isStatisticLayerItem(item)) {
      const activeStatisticTab = state.statisticLayerActiveTab || "properties";
      tabs.replaceChildren(
        createStatisticLayerTabButton("properties", "Eigenschaften", activeStatisticTab === "properties"),
        createStatisticLayerTabButton("values", "Werte", activeStatisticTab === "values"),
        createStatisticLayerTabButton("csv", "CSV-Code", activeStatisticTab === "csv"),
      );
      return;
    }
    tabs.replaceChildren(createEditorTabButton("tabProperties", "properties", "Eigenschaften", true));
    return;
  }
  if (state.activeEditorTab === "gearbox" && isGearBoxWorkMode()) {
    const activeWorkTab = ensureGearBoxDraft().activeTab || (state.gearBoxModeAction === "csv" ? "csv" : "editor");
    tabs.replaceChildren(
      createStatisticWorkTabButton("editor", "Eigenschaften", activeWorkTab === "editor"),
      createStatisticWorkTabButton("values", "Werte", activeWorkTab === "values"),
      createStatisticWorkTabButton("csv", "CSV-Code", activeWorkTab === "csv"),
    );
    return;
  }
  tabs.replaceChildren(
    createEditorTabButton("tabGearBox", "gearbox", "Statistik", state.activeEditorTab === "gearbox"),
    createEditorTabButton("tabCollections", "collections", "Importieren", state.activeEditorTab === "collections"),
  );
}

function initializeEarthMapEditorShell() {
  const editorPanel = document.querySelector(".editor-panel");
  const tabs = editorPanel?.querySelector(".editor-tabs");
  const searchPanel = document.getElementById("panelBoundarySearch");
  const layerPanel = document.getElementById("panelLayerEditor");
  if (!editorPanel || !tabs || !searchPanel) return;

  tabs.replaceChildren(
    createEditorTabButton("tabGearBox", "gearbox", "Statistik", true),
    createEditorTabButton("tabCollections", "collections", "Importieren"),
  );

  const propertiesPanel = document.createElement("section");
  propertiesPanel.id = "panelProperties";
  propertiesPanel.className = "editor-tab-panel";
  propertiesPanel.dataset.editorPanel = "properties";
  propertiesPanel.setAttribute("role", "tabpanel");
  propertiesPanel.setAttribute("aria-labelledby", "tabProperties");
  propertiesPanel.hidden = true;

  searchPanel.id = "panelGearBox";
  searchPanel.dataset.editorPanel = "gearbox";
  searchPanel.setAttribute("aria-labelledby", "tabGearBox");
  searchPanel.classList.add("is-active");
  searchPanel.hidden = false;
  searchPanel.innerHTML = `
    <div class="editor-section gearbox-tool-section">
      <h3>Statistik</h3>
      <p>Statistiken koppeln externe CSV-/JSON-Werte an ein Boundary-Set. Sie speichern keine Geometrie und keine zweite Statistik-Wahrheit, sondern Join-Regeln, Wertspalten, Quellen und Darstellung.</p>
      <div class="gearbox-mode-row">
        <button type="button" id="gearBoxCreateButton" class="secondary-button mode-decision-button">Statistik erstellen</button>
        <button type="button" id="gearBoxGenerateButton" class="secondary-button mode-decision-button">Statistik generieren</button>
        <button type="button" id="gearBoxCsvCodeButton" class="secondary-button mode-decision-button" hidden>CSV-Code</button>
      </div>
    </div>
    <div id="gearBoxWorkspace" class="editor-section gearbox-workspace"></div>
    <input id="gearBoxCsvFileInput" type="file" accept=".csv,text/csv,.tsv,text/tab-separated-values,.json,application/json" hidden>
  `;
  if (layerPanel) {
    const objectEditor = document.createElement("div");
    objectEditor.id = "mapObjectEditor";
    objectEditor.className = "map-object-editor";
    objectEditor.hidden = true;
    while (layerPanel.firstChild) objectEditor.appendChild(layerPanel.firstChild);
    propertiesPanel.appendChild(objectEditor);
    layerPanel.remove();
  }

  const collectionsPanel = document.createElement("section");
  collectionsPanel.id = "panelCollections";
  collectionsPanel.className = "editor-tab-panel";
  collectionsPanel.dataset.editorPanel = "collections";
  collectionsPanel.setAttribute("role", "tabpanel");
  collectionsPanel.setAttribute("aria-labelledby", "tabCollections");
  collectionsPanel.hidden = true;
  collectionsPanel.innerHTML = `
    <div class="editor-section collection-tool-section">
      <h3>Importieren</h3>
      <p>Lade GeoJSON, KML, KMZ, gezippte Shapefiles oder ein Ziselin-Boundary-Set. Die Sammlung wird zuerst hier geprüft, in unser GeoJSON-Modell normalisiert und erst mit „Zum Projekt hinzufügen“ in das aktive Projekt übernommen.</p>
      <div class="collection-import-actions">
        <button type="button" id="importBoundarySetButton" class="secondary-button">Vom Desktop importieren</button>
        <button type="button" id="importBoundarySetFromFolderButton" class="secondary-button">Aus Importordner importieren</button>
      </div>
      <p class="structured-editor-field-help">Importordner: <code>earthmap/imports</code>. Lege dort GeoJSON, KML/KMZ oder gezippte Shapefiles ab.</p>
    </div>
    <div class="editor-section collection-tool-section">
      <h3 id="collectionImportTitle">Keine Sammlung geladen</h3>
      <p id="collectionImportSummary" class="empty-state">Importiere eine komplexe Karte, um Quelle, Lizenz, Einheiten und Kompatibilität zu prüfen.</p>
      <div id="collectionImportContent" class="layer-editor-content" hidden>
        <dl id="collectionImportMetaList" class="layer-meta-list"></dl>
        <button type="button" id="addCollectionToProjectButton" class="secondary-button">Zum Projekt hinzufügen</button>
      </div>
    </div>
  `;

  tabs.insertAdjacentElement("afterend", propertiesPanel);
  searchPanel.insertAdjacentElement("afterend", collectionsPanel);

  Object.assign(ui, Object.fromEntries([
    "mapObjectEditor", "importBoundarySetButton", "importBoundarySetFromFolderButton", "collectionImportTitle", "collectionImportSummary",
    "collectionImportContent", "collectionImportMetaList", "addCollectionToProjectButton",
    "gearBoxCreateButton", "gearBoxGenerateButton", "gearBoxCsvCodeButton", "gearBoxWorkspace", "gearBoxCsvFileInput",
  ].map((id) => [id, document.getElementById(id)])));
}

initializeEarthMapEditorShell();

const STORAGE_KEY = "earthmap-projects-v1";
const STORAGE_BACKUP_KEY = "earthmap-projects-v1-backup";
const STORAGE_EMPTY_ALLOWED_KEY = "earthmap-projects-v1-empty-allowed";
const LEGACY_STORAGE_KEY = "globemap-projects-v1";
const ACTIVE_PROJECT_STORAGE_KEY = "earthmap-active-project-v1";
const THEME_STORAGE_KEY = "earthmap-theme";
const VIEW_SETTINGS_STORAGE_KEY = "earthmap-view-settings-v1";
const MAP_PROJECTION_GLOBE = "globe";
const MAP_PROJECTION_FLAT = "map";
const NATURAL_EARTH_ASSET_BASE = "../assets/geojson/natural-earth/";
const boundaryFeatureRenderCache = new Map();
const boundaryFeatureVectorPathCache = new Map();

const GEOMETRY_BASE_REGISTRY = {
  naturalEarthModern: {
    id: "natural-earth-modern",
    label: "Natural Earth · moderne Erde",
    kind: "modern-earth",
    source: "Natural Earth",
    geometryType: "political-and-physical-boundaries",
    detailLevels: [
      { id: "10m-hierarchy", label: "10m · Vektorhierarchie", use: "Algorithmische Detailsteuerung", path: `${NATURAL_EARTH_ASSET_BASE}10m/tiles-vector-hierarchy/` },
    ],
  },
};

function createBoundaryDataBindingDefaults() {
  return {
    supports_external_datasets: true,
    preferred_keys: [
      "stable_id",
      "version_id",
      "wikidata_id",
      "iso3",
      "official_code",
      "name+parent+valid_at",
    ],
    join_notes: "Statistikdaten werden nicht im Boundary-Set gespeichert. Externe Datenblätter referenzieren diese Grenzen über stabile IDs, Versions-IDs, Wikidata-IDs, ISO-/Amtsschlüssel oder als Fallback über Name, Parent und Zeitbezug.",
  };
}

// Architekturregel: Earth-Map-Projekte referenzieren Boundary-Sets, statt eine
// einzelne Weltgeometrie fest einzubauen. Ein Boundary-Set beschreibt eine
// zitierbare, zeitlich gültige Fassung politischer/geografischer Grenzen.
// Statistikdaten bleiben externe Datenblätter und docken später über stabile
// Boundary-IDs, Versions-IDs, Wikidata-IDs oder ISO-Schlüssel an.
function createDefaultBoundarySets() {
  const stableId = "natural-earth-modern-land";
  const versionId = `${stableId}@undated-reference`;
  return [{
    id: `boundary-${Date.now()}`,
    schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
    stable_id: stableId,
    version_id: versionId,
    role: "default",
    geometryBaseId: GEOMETRY_BASE_REGISTRY.naturalEarthModern.id,
    label: GEOMETRY_BASE_REGISTRY.naturalEarthModern.label,
    valid_from: "",
    valid_to: null,
    valid_precision: "unknown",
    temporal_status: "undated_reference",
    data_binding: createBoundaryDataBindingDefaults(),
    temporalModel: {
      kind: "present-day",
      validAt: "current",
    },
    detailStrategy: GEOMETRY_BASE_REGISTRY.naturalEarthModern.detailLevels.map((level, index) => ({
      ...level,
      minZoom: index === 0 ? 1 : index === 1 ? 7.05 : 16,
    })),
  }];
}

function createDefaultLibraryFolders() {
  return [
    {
      id: "folder-continental-maps",
      type: "continental-maps",
      title: "Kontinentalkarten",
      description: "Grundkarten für Kontinente, Küstenlinien und großräumige Landflächen.",
      items: [createDefaultContinentalMapItem(), createOsmTopographicMapItem()],
    },
    {
      id: "folder-boundary-maps",
      type: "boundary-maps",
      title: "einfache Karten",
      description: "Einzeln hinzugefügte Länder-, Grenz- und Regionskarten dieses Projekts.",
      items: [],
      subfolders: [],
    },
    {
      id: "folder-boundary-collections",
      type: "boundary-collections",
      title: "komplexe Karten",
      description: "Standardisierte Boundary-Sets mit einzeln referenzierbaren Flächen.",
      items: [],
      subfolders: [],
    },
  ];
}

function createDefaultContinentalMapItem() {
  return {
    id: DEFAULT_CONTINENTAL_MAP_ID,
    kind: "continental-map",
    name: "Natural Earth 10 m",
    source: "Natural Earth",
    adminLevel: "Landflächen / Küstenlinien",
    detail: "10m",
    license: "Public Domain",
    sourceUrl: `${NATURAL_EARTH_ASSET_BASE}10m/ne_10m_land.geojson`,
    importedAt: "system-default",
    temporalCoverage: {
      label: "gegenwärtige Natural-Earth-Grundkarte",
      from: "",
      to: "",
    },
    display: {
      visible: true,
      color: "#b8b8b4",
      outlineColor: "#8f9690",
    },
    geometryRef: {
      provider: "natural-earth",
      detail: "10m",
      dataset: "land",
    },
    locked: true,
  };
}

function createOsmTopographicMapItem() {
  return {
    id: OSM_TOPOGRAPHIC_MAP_ID,
    kind: "continental-map",
    name: "OSM topografisch · unbeschriftet",
    source: "OpenStreetMap-Stil · lokale Vektorgrundkarte",
    adminLevel: "Topografische Hintergrundkarte ohne Beschriftung",
    detail: "lokal gerendert",
    license: "Natural Earth Public Domain; OSM-Stilreferenz ohne Tile-Daten",
    sourceUrl: "https://www.openstreetmap.org/copyright",
    importedAt: "system-prepared",
    temporalCoverage: {
      label: "gegenwärtige topografische Grunddarstellung",
      from: "",
      to: "",
    },
    display: {
      visible: true,
      color: "#e7e2d1",
      outlineColor: "#9fa79f",
    },
    geometryRef: {
      provider: "local-osm-style",
      dataset: "topographic-unlabeled",
      status: "renderable",
    },
    locked: true,
  };
}

function createEarthMapProject(title = "Neues Globus-Projekt") {
  return {
    id: `earthmap-${Date.now()}`,
    title,
    iconName: "mdi:folder",
    iconColor: "#9a6419",
    status: "in Vorbereitung",
    activeBoundarySetId: "",
    activeLibraryItemId: "",
    displaySettings: {
      continentalMapId: DEFAULT_CONTINENTAL_MAP_ID,
    },
    boundarySets: createDefaultBoundarySets(),
    libraryFolders: createDefaultLibraryFolders(),
    naturalEarthOverrides: {},
    dataLayers: [],
    classification: {
      mode: "manual-breaks",
      breaks: [
        { from: 0, to: 10, color: "#d9cc98" },
        { from: 11, to: 50, color: "#b9c59d" },
        { from: 51, to: 200, color: "#6e9388" },
      ],
    },
  };
}

function repairLegacyText(value) {
  if (typeof value !== "string") return value;
  return value
    .replaceAll("Â·", "·")
    .replaceAll("Ã¤", "ä")
    .replaceAll("Ã¶", "ö")
    .replaceAll("Ã¼", "ü")
    .replaceAll("Ã„", "Ä")
    .replaceAll("Ã–", "Ö")
    .replaceAll("Ãœ", "Ü")
    .replaceAll("ÃŸ", "ß");
}

function normalizeLibraryItem(item) {
  return {
    id: item?.id || `layer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind: item?.kind || "boundary-map",
    name: repairLegacyText(item?.name || "Unbenannte Karte"),
    source: repairLegacyText(item?.source || ""),
    iso3: String(item?.iso3 || ""),
    wikidataId: normalizeWikidataId(item?.wikidataId || item?.wikidata_id || item?.wikidata || ""),
    adminLevel: repairLegacyText(item?.adminLevel || item?.level || ""),
    detail: repairLegacyText(item?.detail || ""),
    license: repairLegacyText(item?.license || ""),
    sourceUrl: item?.sourceUrl || item?.apiUrl || "",
    importedAt: item?.importedAt || new Date().toISOString(),
    temporalCoverage: {
      label: repairLegacyText(item?.temporalCoverage?.label || "gegenwärtig / aktuell"),
      from: item?.temporalCoverage?.from || "",
      to: item?.temporalCoverage?.to || "",
    },
    display: {
      visible: item?.display?.visible !== false,
      color: item?.display && Object.prototype.hasOwnProperty.call(item.display, "color") ? item.display.color : DEFAULT_LAYER_FILL_COLOR,
      outlineColor: item?.display && Object.prototype.hasOwnProperty.call(item.display, "outlineColor")
        ? item.display.outlineColor
        : item?.display?.strokeColor || DEFAULT_LAYER_OUTLINE_COLOR,
    },
    geometryRef: item?.geometryRef || null,
    boundarySet: item?.boundarySet || null,
    locked: item?.locked === true,
  };
}

function createLibrarySubfolder(title = "Neuer Unterordner", id = "") {
  return {
    id: id || `subfolder-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: repairLegacyText(title || "Neuer Unterordner"),
    items: [],
  };
}

function normalizeLibrarySubfolder(subfolder) {
  return {
    id: subfolder?.id || `subfolder-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: repairLegacyText(subfolder?.title || "Unbenannter Unterordner"),
    items: Array.isArray(subfolder?.items) ? subfolder.items.map(normalizeLibraryItem) : [],
  };
}

function normalizeLibraryFolders(folders) {
  const defaults = createDefaultLibraryFolders();
  const incoming = Array.isArray(folders) ? folders : [];
  return defaults.map((folder) => {
    const existing = incoming.find((candidate) => candidate?.type === folder.type || candidate?.id === folder.id) || {};
    let items = Array.isArray(existing.items)
      ? existing.items.map(normalizeLibraryItem)
      : (folder.items || []).map(normalizeLibraryItem);
    if (folder.type === "continental-maps") {
      [createDefaultContinentalMapItem(), createOsmTopographicMapItem()].map(normalizeLibraryItem).forEach((defaultItem) => {
        const existingDefault = items.find((item) => item.id === defaultItem.id);
        if (existingDefault) {
          Object.assign(existingDefault, {
            kind: defaultItem.kind,
            source: existingDefault.source || defaultItem.source,
            adminLevel: existingDefault.adminLevel || defaultItem.adminLevel,
            detail: existingDefault.detail || defaultItem.detail,
            license: existingDefault.license || defaultItem.license,
            sourceUrl: existingDefault.sourceUrl || defaultItem.sourceUrl,
            temporalCoverage: existingDefault.temporalCoverage || defaultItem.temporalCoverage,
            geometryRef: existingDefault.geometryRef || defaultItem.geometryRef,
            locked: true,
          });
        } else {
          items = [...items, defaultItem];
        }
      });
    }
    return {
      ...folder,
      ...existing,
      title: folder.type === "boundary-maps" && ["Länderkarten", "Einzelkarten"].includes(repairLegacyText(existing.title))
        ? "einfache Karten"
        : folder.type === "boundary-collections" && ["Kartensammlungen", "Sammlungen"].includes(repairLegacyText(existing.title))
          ? "komplexe Karten"
        : repairLegacyText(existing.title || folder.title),
      description: repairLegacyText(existing.description || folder.description),
      items,
      subfolders: Array.isArray(existing.subfolders)
        ? existing.subfolders.map(normalizeLibrarySubfolder)
        : (folder.subfolders || []).map(normalizeLibrarySubfolder),
    };
  });
}

function normalizeDataLayer(layer) {
  const title = repairLegacyText(layer?.title || layer?.name || "Statistischer Datenlayer");
  const normalized = {
    id: layer?.id || `data-layer-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind: layer?.kind || "gearbox-data-layer",
    origin: layer?.origin || "csv",
    title,
    name: title,
    importedAt: layer?.importedAt || new Date().toISOString(),
    schema: layer?.schema || "ziselin-earthmap-data-layer-v1",
    gearBox: layer?.gearBox || null,
    table: {
      format: layer?.table?.format || "csv",
      delimiter: layer?.table?.delimiter || ";",
      hasHeader: layer?.table?.hasHeader !== false,
      headers: Array.isArray(layer?.table?.headers) ? layer.table.headers.map(repairLegacyText) : [],
      rows: Array.isArray(layer?.table?.rows) ? layer.table.rows : [],
      raw: String(layer?.table?.raw || ""),
    },
    valueMatches: Array.isArray(layer?.valueMatches) ? layer.valueMatches : [],
    visible: layer?.visible !== false,
    matchPreview: layer?.matchPreview || null,
  };
  return normalizeSearchDataLayerProvenance(normalized);
}

function normalizeSearchDataLayerProvenance(layer) {
  if (layer?.origin !== "search") return layer;
  const table = layer.table || {};
  const rows = Array.isArray(table.rows) ? table.rows : [];
  const rowNotes = rows.map((row) => repairLegacyText(row?.source_note || "").trim()).filter(Boolean);
  const commonSearchNote = layer.gearBox?.source?.note || [...new Set(rowNotes)][0] || layer.title || "";
  layer.gearBox = layer.gearBox || {};
  layer.gearBox.source = {
    label: "Globus-Suche",
    url: "",
    accessed_at: layer.gearBox.source?.accessed_at || layer.importedAt?.slice?.(0, 10) || new Date().toISOString().slice(0, 10),
    ...(layer.gearBox.source || {}),
    note: commonSearchNote,
    origin_type: "search",
  };
  if (table.headers?.includes("source_note")) {
    table.headers = table.headers.filter((header) => header !== "source_note");
  }
  table.rows = rows.map((row) => {
    const { source_note: _sourceNote, ...compactRow } = row || {};
    return compactRow;
  });
  table.raw = serializeDelimitedRows(table.headers || [], table.rows || [], table.delimiter || ";");
  layer.valueMatches = (Array.isArray(layer.valueMatches) ? layer.valueMatches : []).map((match, index) => ({
    ...match,
    source: {
      ...(match?.source || {}),
      label: match?.source?.label || table.rows[index]?.source_label || "Globus-Suche",
      accessed_at: match?.source?.accessed_at || table.rows[index]?.source_accessed_at || layer.gearBox.source.accessed_at,
      note: commonSearchNote,
    },
  }));
  return layer;
}

function sanitizeDataLayerForStorage(layer) {
  const normalized = normalizeDataLayer(layer);
  return {
    ...normalized,
    // Statistiklayer speichern die Tabelle, Join-Regeln und Darstellungslogik.
    // Die Geometrie wird beim Rendern aus dem Boundary-Archiv rekonstruiert;
    // sonst bläht ein Datenimport den Projektindex unnötig auf und kann
    // localStorage sprengen.
    valueMatches: (normalized.valueMatches || []).map((match) => {
      const { feature, ...storedMatch } = match || {};
      return storedMatch;
    }),
  };
}

function sanitizeProjectForStorage(project) {
  return {
    ...project,
    dataLayers: Array.isArray(project?.dataLayers)
      ? project.dataLayers.map(sanitizeDataLayerForStorage)
      : [],
  };
}

function normalizeProject(project) {
  const normalized = {
    ...createEarthMapProject(project?.title || "Globus-Projekt"),
    ...project,
    boundarySets: Array.isArray(project?.boundarySets) && project.boundarySets.length ? project.boundarySets : createDefaultBoundarySets(),
    libraryFolders: normalizeLibraryFolders(project?.libraryFolders),
  };
  normalized.title = repairLegacyText(normalized.title);
  normalized.iconName = normalizeProjectIconName(normalized.iconName || "mdi:folder");
  normalized.iconColor = normalizeColorValue(normalized.iconColor, "#9a6419") || "#9a6419";
  const legacyContinentalMap = getLibraryFolder(normalized, "continental-maps")?.items?.find((item) => (
    item.id === "continental-natural-earth-10m-land" || item.geometryRef?.dataset === "land"
  ));
  normalized.displaySettings = normalizeProjectDisplaySettings(normalized, legacyContinentalMap);
  normalized.boundarySets = normalized.boundarySets.map((boundarySet) => ({
    ...boundarySet,
    label: repairLegacyText(boundarySet.label),
    detailStrategy: (boundarySet.detailStrategy || []).map((level) => ({
      ...level,
      label: repairLegacyText(level.label),
      use: repairLegacyText(level.use),
    })),
  }));
  normalized.activeBoundarySetId = normalized.activeBoundarySetId || normalized.boundarySets[0]?.id || "";
  normalized.activeLibraryItemId = String(normalized.activeLibraryItemId || "");
  normalized.dataLayers = Array.isArray(normalized.dataLayers) ? normalized.dataLayers.map(normalizeDataLayer) : [];
  normalized.naturalEarthOverrides = normalized.naturalEarthOverrides && typeof normalized.naturalEarthOverrides === "object"
    ? normalized.naturalEarthOverrides
    : {};
  return normalized;
}

function isGeneratedStartProject(project) {
  const boundaryMaps = getLibraryFolder(project, "boundary-maps")?.items || [];
  const hasLayers = Array.isArray(project?.dataLayers) && project.dataLayers.length > 0;
  // Migrationsregel: Frühere Builds haben die neutrale Start-Erde als echtes
  // Projekt "Weltkarte · Grundmodell" gespeichert. Diese Ansicht ist aber nur
  // der leere App-Zustand und darf nicht als Nutzerdatensatz weiterleben.
  return project?.title === "Weltkarte · Grundmodell" && !hasLayers && boundaryMaps.length === 0;
}

function readStoredEarthMapProjects(key = STORAGE_KEY) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(parsed?.projects) ? parsed.projects : null;
  } catch (error) {
    console.warn("Earth-Map-Projektspeicher konnte nicht gelesen werden.", error);
    return null;
  }
}

function loadProjects() {
  try {
    const storedProjects = readStoredEarthMapProjects(STORAGE_KEY);
    if (Array.isArray(storedProjects)) {
      const projects = storedProjects.map(normalizeProject).filter((project) => !isGeneratedStartProject(project));
      // Sicherheitsregel: Laden darf niemals stillschweigend einen ehemals
      // nicht-leeren Projektspeicher zu einer leeren Projektliste machen. In
      // diesem Fall versuchen wir zuerst das Backup und schreiben beim Laden
      // grundsätzlich nicht direkt zurück.
      if (storedProjects.length && !projects.length) {
        const backupProjects = readStoredEarthMapProjects(STORAGE_BACKUP_KEY);
        if (Array.isArray(backupProjects) && backupProjects.length) {
          return backupProjects.map(normalizeProject).filter((project) => !isGeneratedStartProject(project));
        }
      }
      // Eine gespeicherte leere Projektliste ist ein gültiger Zustand: Sie
      // bedeutet "neutrale Start-Erde". Backups dürfen gelöschte Projekte
      // nicht wiederbeleben und dürfen neue Projektanlagen nicht blockieren.
      return projects;
    }
    const legacyProjects = readStoredEarthMapProjects(LEGACY_STORAGE_KEY);
    if (Array.isArray(legacyProjects) && legacyProjects.length) {
      const projects = legacyProjects.map(normalizeProject).filter((project) => !isGeneratedStartProject(project));
      if (projects.length) localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects }));
      return projects;
    }
  } catch (error) {
    console.warn("Earth-Map-Projekte konnten nicht gelesen werden.", error);
  }
  return [];
}

function loadActiveProjectId(projects) {
  try {
    const stored = localStorage.getItem(ACTIVE_PROJECT_STORAGE_KEY);
    if (stored === "") return "";
    if (stored && projects.some((project) => project.id === stored)) return stored;
  } catch {
    // Ohne localStorage fällt EarthMap auf die neutrale Startansicht zurück.
  }
  return "";
}

function createInitialCollapsedBrowserNodeIds(projects) {
  // Browserregel: Beim Start oder Refresh beginnt die Projektbibliothek
  // aufgeräumt. Die geöffneten Baumzustände sind reine Sitzungsgesten und
  // werden bewusst nicht dauerhaft gespeichert.
  return (projects || []).flatMap((project) => {
    const folderNodes = (project.libraryFolders || []).map((folder) => `${folder.type}:${project.id}`);
    const typedSubfolderNodes = (project.libraryFolders || []).flatMap((folder) => (
      (folder.subfolders || []).map((subfolder) => `subfolder:${project.id}:${folder.type}:${subfolder.id}`)
    ));
    const projectSubfolderIds = new Set((project.libraryFolders || [])
      .filter((folder) => folder.type === "boundary-maps" || folder.type === "boundary-collections")
      .flatMap((folder) => (folder.subfolders || []).map((subfolder) => subfolder.id)));
    const projectSubfolderNodes = [...projectSubfolderIds].map((id) => `subfolder:${project.id}:project-layers:${id}`);
    return [
      `project:${project.id}`,
      ...folderNodes,
      ...typedSubfolderNodes,
      ...projectSubfolderNodes,
    ];
  });
}

function loadViewSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(VIEW_SETTINGS_STORAGE_KEY) || "{}");
    const admin1VisibilityVersion = parsed.admin1VisibilityVersion === 1 ? 1 : 0;
    return {
      showGraticule: parsed.showGraticule === true,
      // Migrationsregel: Admin-1-Boundaries sind inzwischen regulärer Teil der
      // Kartenlesbarkeit. Ältere lokale Einstellungen hatten sie noch implizit
      // deaktiviert; diese Altlast heben wir einmalig an. Danach respektiert
      // der Fußleisten-Schalter wieder den expliziten Nutzerzustand.
      showAdmin1Boundaries: admin1VisibilityVersion === 1
        ? parsed.showAdmin1Boundaries !== false
        : true,
      mapProjectionMode: parsed.mapProjectionMode === MAP_PROJECTION_FLAT ? MAP_PROJECTION_FLAT : MAP_PROJECTION_GLOBE,
    };
  } catch {
    return { showGraticule: false, showAdmin1Boundaries: true, mapProjectionMode: MAP_PROJECTION_GLOBE };
  }
}

function persistViewSettings() {
  try {
    localStorage.setItem(VIEW_SETTINGS_STORAGE_KEY, JSON.stringify({
      showGraticule: state.showGraticule === true,
      showAdmin1Boundaries: state.showAdmin1Boundaries === true,
      admin1VisibilityVersion: 1,
      mapProjectionMode: state.mapProjectionMode === MAP_PROJECTION_FLAT ? MAP_PROJECTION_FLAT : MAP_PROJECTION_GLOBE,
    }));
  } catch (error) {
    console.warn("EarthMap-Ansichtseinstellungen konnten nicht gespeichert werden.", error);
  }
}

const state = {
  projects: loadProjects(),
  ...loadViewSettings(),
  activeProjectId: "",
  openProjectBrowserMenuId: null,
  openFolderBrowserMenuId: null,
  openLayerBrowserMenuId: null,
  draggedLibraryItem: null,
  browserActionsMenuOpen: false,
  collapsedBrowserNodeIds: [],
  expandedArchiveNodeIds: [],
  detailsLayoutMode: "normal",
  detailsLayoutStep: 0,
  pendingBoundarySetImport: null,
  gearBoxModeAction: null,
  gearBoxWorkSource: "create",
  gearBoxDraft: null,
  gearBoxPromptRequest: "",
  gearBoxPromptAdminLevel: "ADM0",
  gearBoxPromptScope: "",
  gearBoxGeneratedPrompt: "",
  gearBoxPromptCopied: false,
  editorMode: "tool",
  activeEditorTab: "gearbox",
  statisticLayerActiveTab: "properties",
  previousToolEditorTab: "gearbox",
  activeEditorItemId: "",
  activeEditorChapterKey: "",
  pendingDisplayLayerIds: new Set(),
  previewDataLayerSyncRequested: false,
  previewDataLayerSyncHydrateNow: false,
  activeSubfolderRef: null,
  activeArchiveItem: null,
  viewToolsDrawerOpen: false,
  engineDiagnosticsCollapsed: false,
  harmonyDiagnosticsCollapsed: true,
  boundarySetFeatureCache: new Map(),
  loadingBoundarySetIds: new Set(),
  mapSearchHighlight: null,
  naturalEarthAdmin0EngineIndex: null,
  naturalEarthAdmin0EngineChunkCache: new Map(),
  naturalEarthAdmin0EngineChunkPromises: new Map(),
  naturalEarthAdmin1EngineIndex: null,
  naturalEarthAdmin1Dataset: null,
  naturalEarthAdmin1Loading: false,
  naturalEarthAdmin1Error: "",
  naturalEarthAdmin1CountryChunkCache: new Map(),
  naturalEarthAdmin1CountryChunkPromises: new Map(),
  naturalEarthAdmin1LineChunkCache: new Map(),
  naturalEarthAdmin1LineChunkPromises: new Map(),
  naturalEarthAdmin1BoundaryLoading: false,
  naturalEarthAdmin1BoundaryLoaded: false,
  naturalEarthAdmin1BoundaryError: "",
  naturalEarthAdmin2EngineIndex: null,
  naturalEarthAdmin2Dataset: null,
  naturalEarthAdmin2Loading: false,
  naturalEarthAdmin2Error: "",
  naturalEarthAdmin2CountryChunkCache: new Map(),
  naturalEarthAdmin2CountryChunkPromises: new Map(),
  providerBoundaryIndexCache: new Map(),
  providerBoundaryIndexPromises: new Map(),
  providerBoundaryLoadProgress: new Map(),
  providerBoundaryDatasetCache: new Map(),
  providerBoundaryChunkCache: new Map(),
  providerBoundaryChunkPromises: new Map(),
  naturalEarthAdmin0BoundaryRings: null,
  naturalEarthAdmin1BoundaryRings: null,
  naturalEarthAdmin0BoundaryPreparing: false,
  naturalEarthAdmin1BoundaryPreparing: false,
  backgroundTaskQueue: [],
  backgroundTaskRunning: false,
  backgroundTaskSerial: 0,
  projectDataLayerReloadSerial: 0,
  heavyMapLayerWorkEnabled: false,
  heavyMapLayerWorkTimer: 0,
  naturalEarthLakePolygons: null,
  naturalEarthLakeRings: null,
  naturalEarthLakePreparing: false,
  naturalEarthEnclosedSeaPolygons: null,
  naturalEarthEnclosedSeaRings: null,
  naturalEarthEnclosedSeaPreparing: false,
};

state.activeProjectId = loadActiveProjectId(state.projects);
state.collapsedBrowserNodeIds = createInitialCollapsedBrowserNodeIds(state.projects);
const PROJECT_DELETE_HOLD_MS = 820;
let projectDeleteHoldState = null;
let layerDeleteHoldState = null;

function persistProjects(options = {}) {
  try {
    const projects = state.projects.map(sanitizeProjectForStorage);
    const storedProjects = readStoredEarthMapProjects(STORAGE_KEY);
    if (!projects.length && Array.isArray(storedProjects) && storedProjects.length && options.allowEmpty !== true) {
      console.warn("Earth-Map-Projekte: Leerspeichern wurde verhindert, weil vorher Projekte vorhanden waren.");
      showEarthMapFeedback?.("Schutz aktiviert: Projektliste wurde nicht leer überschrieben.");
      return false;
    }
    // Persistenzregel: Der Primärspeicher ist autoritativ. Das Backup ist nur
    // Rettungsnetz und darf niemals verhindern, dass neue Projekte oder
    // gespeicherte Suchen angelegt werden. Browser-Quotas treffen zuerst das
    // Backup; deshalb wird es bewusst best-effort geschrieben.
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects }));
    if (!projects.length && options.allowEmpty === true) {
      localStorage.setItem(STORAGE_EMPTY_ALLOWED_KEY, "true");
    } else if (projects.length) {
      localStorage.removeItem(STORAGE_EMPTY_ALLOWED_KEY);
    }
    localStorage.setItem(ACTIVE_PROJECT_STORAGE_KEY, state.activeProjectId || "");
    if (Array.isArray(storedProjects) && storedProjects.length) {
      try {
        localStorage.setItem(STORAGE_BACKUP_KEY, JSON.stringify({
          savedAt: new Date().toISOString(),
          projects: storedProjects,
        }));
      } catch (backupError) {
        console.warn("Earth-Map-Projektbackup konnte nicht aktualisiert werden.", backupError);
      }
    }
    return true;
  } catch (error) {
    console.warn("Earth-Map-Projekte konnten nicht gespeichert werden.", error);
    return false;
  }
}

function openEarthMapArchiveDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB ist in diesem Browser nicht verfügbar."));
      return;
    }
    const request = window.indexedDB.open(EARTHMAP_ARCHIVE_DB_NAME, EARTHMAP_ARCHIVE_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(EARTHMAP_BOUNDARY_FEATURE_STORE)) {
        db.createObjectStore(EARTHMAP_BOUNDARY_FEATURE_STORE, { keyPath: "id" });
      }
    };
    request.onerror = () => reject(request.error || new Error("EarthMap-Archiv konnte nicht geöffnet werden."));
    request.onsuccess = () => resolve(request.result);
  });
}

async function saveBoundarySetFeaturesToArchive(boundarySet) {
  const features = Array.isArray(boundarySet?.features) ? boundarySet.features : [];
  if (!boundarySet?.id || !features.length) return null;
  const db = await openEarthMapArchiveDb();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction(EARTHMAP_BOUNDARY_FEATURE_STORE, "readwrite");
    const store = transaction.objectStore(EARTHMAP_BOUNDARY_FEATURE_STORE);
    store.put({
      id: boundarySet.id,
      features,
      updatedAt: new Date().toISOString(),
    });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Geometrien konnten nicht im EarthMap-Archiv gespeichert werden."));
    transaction.onabort = () => reject(transaction.error || new Error("Geometriespeicherung wurde abgebrochen."));
  });
  db.close();
  state.boundarySetFeatureCache.set(boundarySet.id, features);
  return {
    provider: "indexeddb",
    database: EARTHMAP_ARCHIVE_DB_NAME,
    store: EARTHMAP_BOUNDARY_FEATURE_STORE,
    key: boundarySet.id,
    featureCount: features.length,
    storedAt: new Date().toISOString(),
  };
}

async function loadBoundarySetFeaturesFromArchive(key) {
  if (!key) return [];
  const db = await openEarthMapArchiveDb();
  const record = await new Promise((resolve, reject) => {
    const transaction = db.transaction(EARTHMAP_BOUNDARY_FEATURE_STORE, "readonly");
    const request = transaction.objectStore(EARTHMAP_BOUNDARY_FEATURE_STORE).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("Geometrien konnten nicht aus dem EarthMap-Archiv gelesen werden."));
  });
  db.close();
  return Array.isArray(record?.features) ? record.features : [];
}

async function ensureArchivedBoundarySetFeatures(item) {
  const storage = item?.boundarySet?.geometryStorage;
  const key = storage?.key || item?.boundarySet?.id || "";
  if (storage?.provider !== "indexeddb" || !key) return [];
  const cached = state.boundarySetFeatureCache.get(key);
  if (cached?.length) return cached;
  const features = await loadBoundarySetFeaturesFromArchive(key);
  state.boundarySetFeatureCache.set(key, features);
  return features;
}

function getActiveProject() {
  return state.projects.find((project) => project.id === state.activeProjectId) || null;
}

function getActiveBoundarySet(project = getActiveProject()) {
  return project?.boundarySets?.find((set) => set.id === project.activeBoundarySetId) || project?.boundarySets?.[0] || null;
}

function getLibraryFolder(project, folderType) {
  return project?.libraryFolders?.find((folder) => folder.type === folderType) || null;
}

function getActiveLibraryItem(project = getActiveProject()) {
  if (state.editorMode === "archive-object") return state.activeArchiveItem || null;
  const activeId = project?.activeLibraryItemId || "";
  if (!activeId) return null;
  const dataLayer = (project?.dataLayers || []).find((candidate) => candidate.id === activeId);
  if (dataLayer) return dataLayer;
  for (const folder of project.libraryFolders || []) {
    const item = folder.items?.find((candidate) => candidate.id === activeId);
    if (item) return item;
    for (const subfolder of folder.subfolders || []) {
      const nestedItem = subfolder.items?.find((candidate) => candidate.id === activeId);
      if (nestedItem) return nestedItem;
    }
  }
  return null;
}

function getLibraryFolderItems(folder) {
  const directItems = Array.isArray(folder?.items) ? folder.items : [];
  const nestedItems = (folder?.subfolders || []).flatMap((subfolder) => (
    Array.isArray(subfolder.items) ? subfolder.items : []
  ));
  return [...directItems, ...nestedItems];
}

function getAllProjectLibraryItems(project = getActiveProject()) {
  return (project?.libraryFolders || []).flatMap((folder) => getLibraryFolderItems(folder));
}

function findLibraryItemLocation(project, itemId) {
  if (!project || !itemId) return null;
  const dataLayerIndex = (project.dataLayers || []).findIndex((layer) => layer.id === itemId);
  if (dataLayerIndex >= 0) {
    return {
      project,
      folder: { type: "data-layers", title: "Statistik" },
      subfolder: null,
      items: project.dataLayers,
      index: dataLayerIndex,
      item: project.dataLayers[dataLayerIndex],
    };
  }
  for (const folder of project.libraryFolders || []) {
    const directIndex = (folder.items || []).findIndex((item) => item.id === itemId);
    if (directIndex >= 0) {
      return {
        project,
        folder,
        subfolder: null,
        items: folder.items,
        index: directIndex,
        item: folder.items[directIndex],
      };
    }
    for (const subfolder of folder.subfolders || []) {
      const nestedIndex = (subfolder.items || []).findIndex((item) => item.id === itemId);
      if (nestedIndex >= 0) {
        return {
          project,
          folder,
          subfolder,
          items: subfolder.items,
          index: nestedIndex,
          item: subfolder.items[nestedIndex],
        };
      }
    }
  }
  return null;
}

function isBrowserNodeCollapsed(nodeId) {
  return state.collapsedBrowserNodeIds.includes(nodeId);
}

function toggleBrowserNode(nodeId) {
  const collapsed = new Set(state.collapsedBrowserNodeIds);
  if (collapsed.has(nodeId)) collapsed.delete(nodeId);
  else collapsed.add(nodeId);
  state.collapsedBrowserNodeIds = [...collapsed];
  renderProjectBrowser();
}

function isArchiveBrowserNodeCollapsed(nodeId) {
  return !state.expandedArchiveNodeIds.includes(nodeId);
}

function toggleArchiveBrowserNode(nodeId) {
  const expanded = new Set(state.expandedArchiveNodeIds);
  if (expanded.has(nodeId)) expanded.delete(nodeId);
  else expanded.add(nodeId);
  state.expandedArchiveNodeIds = [...expanded];
  renderProjectBrowser();
  if (expanded.has(nodeId) && nodeId.includes(":admin1:")) {
    loadNaturalEarthAdmin1Dataset();
  }
  if (expanded.has(nodeId) && nodeId.includes(":admin2:")) {
    loadNaturalEarthAdmin2Dataset();
  }
  const providerMatch = nodeId.match(/:provider:([^:]+):([A-Z]{3}):(ADM\d)(?::|$)/i);
  if (expanded.has(nodeId) && providerMatch) {
    const providerKey = getProviderBoundaryKey(providerMatch[1], providerMatch[2], providerMatch[3]);
    setProviderBoundaryLoadProgress(providerKey, 8, "Index wird angefordert");
    renderProjectBrowser();
    void loadProviderBoundaryDataset(providerMatch[1], providerMatch[2], providerMatch[3])
      .then(() => {
        setProviderBoundaryLoadProgress(providerKey, 100, "geladen");
        renderProjectBrowser();
        window.setTimeout(() => {
          clearProviderBoundaryLoadProgress(providerKey);
          renderProjectBrowser();
        }, 360);
      })
      .catch(() => {
        clearProviderBoundaryLoadProgress(providerKey);
        renderProjectBrowser();
      });
  }
}

function getVisibleBoundaryMapItems(project = getActiveProject()) {
  const folder = getLibraryFolder(project, "boundary-maps");
  return getLibraryFolderItems(folder).filter((item) => item.display?.visible !== false);
}

function getVisibleBoundaryCollectionItems(project = getActiveProject()) {
  const folder = getLibraryFolder(project, "boundary-collections");
  return getLibraryFolderItems(folder).filter((item) => item.display?.visible !== false);
}

function getVisibleProjectBoundaryItems(project = getActiveProject()) {
  return [
    ...getVisibleBoundaryMapItems(project),
    ...getVisibleBoundaryCollectionItems(project),
  ];
}

function getContinentalMapItems(project = getActiveProject()) {
  const folder = getLibraryFolder(project, "continental-maps");
  return getLibraryFolderItems(folder);
}

function normalizeContinentalMapId(value) {
  if (value === "natural-earth-10m") return DEFAULT_CONTINENTAL_MAP_ID;
  if (value === "osm-topographic-unlabeled") return OSM_TOPOGRAPHIC_MAP_ID;
  if (value === "none") return "none";
  return value || DEFAULT_CONTINENTAL_MAP_ID;
}

function getContinentalMapChoices(project = getActiveProject()) {
  return [
    { value: "none", label: "Keine Grundkarte" },
    ...getContinentalMapItems(project).map((item) => ({
      value: item.id,
      label: item.name || item.id,
    })),
  ];
}

function getSelectedContinentalMapOption(project = getActiveProject()) {
  const selectedId = normalizeContinentalMapId(project?.displaySettings?.continentalMapId || DEFAULT_CONTINENTAL_MAP_ID);
  const item = getContinentalMapItems(project).find((candidate) => candidate.id === selectedId);
  if (item) {
    return {
      value: item.id,
      label: item.name,
      detail: [item.source, item.detail, item.license].filter(Boolean).join(" · "),
      renderable: item.id === DEFAULT_CONTINENTAL_MAP_ID || item.id === OSM_TOPOGRAPHIC_MAP_ID,
    };
  }
  return CONTINENTAL_MAP_OPTIONS.find((option) => option.value === selectedId)
    || CONTINENTAL_MAP_OPTIONS.find((option) => option.value === DEFAULT_CONTINENTAL_MAP_ID)
    || CONTINENTAL_MAP_OPTIONS[0];
}

function shouldRenderContinentalBaseMap(project = getActiveProject()) {
  // Architekturregel: Die neutrale Start-Erde bleibt sichtbar, solange noch kein
  // Projekt geladen ist. Sobald ein Projekt aktiv ist, steuert dessen
  // Darstellungseigenschaft die Grundkarte; sie ist kein Browserobjekt mehr.
  if (!project) return true;
  const option = getSelectedContinentalMapOption(project);
  return [DEFAULT_CONTINENTAL_MAP_ID, OSM_TOPOGRAPHIC_MAP_ID].includes(option?.value) && option.renderable !== false;
}

function getActiveContinentalMapId(project = getActiveProject()) {
  if (!project) return DEFAULT_CONTINENTAL_MAP_ID;
  return getSelectedContinentalMapOption(project)?.value || DEFAULT_CONTINENTAL_MAP_ID;
}

function isOsmTopographicBaseMap(project = getActiveProject()) {
  return getActiveContinentalMapId(project) === OSM_TOPOGRAPHIC_MAP_ID;
}

function getContinentalRenderStyle(project = getActiveProject()) {
  const dark = document.body.classList.contains("earthmap-theme-dark");
  if (isOsmTopographicBaseMap(project)) {
    return dark
      ? {
        sea: DARK_MAP_WATER_COLOR,
        land: DARK_MAP_UNSELECTED_COLOR,
        outline: DARK_MAP_COASTLINE_COLOR,
        contour: "rgba(102,102,102,.26)",
        shade: "rgba(0,0,0,.035)",
      }
      : {
        sea: "#eef2ef",
        land: "#e8e2ce",
        outline: "rgba(95,104,98,.46)",
        contour: "rgba(155,132,82,.24)",
        shade: "rgba(82,92,86,.08)",
      };
  }
  return {
    sea: dark ? DARK_MAP_WATER_COLOR : getThemeMapColor("--sea", "#fbfbf8"),
    land: dark ? DARK_MAP_UNSELECTED_COLOR : getThemeMapColor("--land", "#c4c4c0"),
    outline: dark ? DARK_MAP_COASTLINE_COLOR : getThemeMapColor("--land-outline", "rgba(92,96,94,.46)"),
    contour: "",
    shade: "",
  };
}

function getNaturalEarthCountryFeatureByIso3(iso3) {
  const normalizedIso3 = String(iso3 || "").toUpperCase();
  if (!normalizedIso3) return null;
  const features = getNaturalEarthCountryDataset().features;
  return features.find((feature) => getNaturalEarthIso3(feature).toUpperCase() === normalizedIso3) || null;
}

function loadEarthMapScriptAsset(key, src, isReady) {
  if (typeof isReady === "function" && isReady()) return Promise.resolve(true);
  if (earthMapLazyAssetPromises.has(key)) return earthMapLazyAssetPromises.get(key);
  const promise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve(typeof isReady === "function" ? Boolean(isReady()) : true);
    script.onerror = () => {
      console.warn(`EarthMap-Asset konnte nicht geladen werden: ${src}`);
      resolve(false);
    };
    document.head.appendChild(script);
  }).finally(() => {
    if (typeof isReady === "function" && !isReady()) earthMapLazyAssetPromises.delete(key);
  });
  earthMapLazyAssetPromises.set(key, promise);
  return promise;
}

function runWhenIdle(callback, timeout = 1800) {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(callback, { timeout });
  } else {
    window.setTimeout(callback, Math.min(timeout, 900));
  }
}

function waitForNextFrame() {
  return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}

function waitForEarthMapIdle(timeout = 1200) {
  return new Promise((resolve) => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(resolve, { timeout });
    } else {
      window.setTimeout(resolve, Math.min(timeout, 120));
    }
  });
}

function pauseEarthMapBackgroundTasks() {
  state.backgroundTaskSerial += 1;
}

function removeEarthMapBackgroundTasksByKeyPrefix(prefixes = []) {
  const normalizedPrefixes = prefixes.map((prefix) => String(prefix || "")).filter(Boolean);
  if (!normalizedPrefixes.length) return 0;
  const before = state.backgroundTaskQueue.length;
  state.backgroundTaskQueue = state.backgroundTaskQueue.filter((entry) => (
    !normalizedPrefixes.some((prefix) => String(entry.key || "").startsWith(prefix))
  ));
  return before - state.backgroundTaskQueue.length;
}

function queueEarthMapBackgroundTask(label, task, options = {}) {
  if (typeof task !== "function") return;
  const key = options.key || label;
  if (key && state.backgroundTaskQueue.some((entry) => entry.key === key)) return;
  state.backgroundTaskQueue.push({
    key,
    label,
    task,
    priority: Number(options.priority) || 0,
  });
  state.backgroundTaskQueue.sort((a, b) => b.priority - a.priority);
  runEarthMapBackgroundTaskQueue();
}

function runEarthMapBackgroundTaskQueue() {
  if (state.backgroundTaskRunning) return;
  if (!state.backgroundTaskQueue.length) return;
  state.backgroundTaskRunning = true;
  const serial = state.backgroundTaskSerial;
  const runNext = async () => {
    if (serial !== state.backgroundTaskSerial || isNavigatingGlobe) {
      state.backgroundTaskRunning = false;
      if (state.backgroundTaskQueue.length) {
        runWhenIdle(runEarthMapBackgroundTaskQueue, 900);
      }
      return;
    }
    const entry = state.backgroundTaskQueue.shift();
    if (!entry) {
      state.backgroundTaskRunning = false;
      return;
    }
    const isHeavyDataLayerTask = String(entry.key || "").startsWith("gearbox-");
    if (isHeavyDataLayerTask && isNaturalEarthTileWorkPending()) {
      state.backgroundTaskQueue.push(entry);
      state.backgroundTaskQueue.sort((a, b) => b.priority - a.priority);
      state.backgroundTaskRunning = false;
      runWhenIdle(runEarthMapBackgroundTaskQueue, 900);
      return;
    }
    try {
      await waitForEarthMapIdle(900);
      if (serial !== state.backgroundTaskSerial || isNavigatingGlobe) {
        state.backgroundTaskQueue.unshift(entry);
        state.backgroundTaskRunning = false;
        runWhenIdle(runEarthMapBackgroundTaskQueue, 900);
        return;
      }
      await entry.task({
        yield: () => waitForEarthMapIdle(700),
        shouldPause: () => serial !== state.backgroundTaskSerial
          || isNavigatingGlobe
          || (isHeavyDataLayerTask && isNaturalEarthTileWorkPending()),
      });
    } catch (error) {
      console.warn(`EarthMap-Hintergrundaufgabe fehlgeschlagen: ${entry.label}`, error);
    }
    state.backgroundTaskRunning = false;
    if (state.backgroundTaskQueue.length) runEarthMapBackgroundTaskQueue();
  };
  void runNext();
}

function loadNaturalEarthCountries10m() {
  return loadEarthMapScriptAsset(
    "natural-earth-admin0-countries-10m",
    "../assets/geojson/natural-earth/10m/ne_10m_admin_0_countries.coast-aligned.js?v=20260709b",
    () => Boolean(window.EarthMapNaturalEarthCountries10m?.features?.length),
  ).then(() => {
    resetMapSearchOptionCache();
    return getNaturalEarthCountryDataset();
  });
}

async function loadNaturalEarthAdmin0EngineIndex() {
  if (state.naturalEarthAdmin0EngineIndex?.chunks?.length) return state.naturalEarthAdmin0EngineIndex;
  await loadEarthMapScriptAsset(
    "earthmap-engine-natural-earth-admin0-index",
    `${EARTHMAP_ENGINE_ADMIN0_BASE}index.js?v=20260717a`,
    () => Boolean(window.EarthMapBoundarySetIndexNaturalEarth10mAdmin0?.chunks?.length),
  );
  state.naturalEarthAdmin0EngineIndex = window.EarthMapBoundarySetIndexNaturalEarth10mAdmin0 || null;
  resetMapSearchOptionCache();
  return state.naturalEarthAdmin0EngineIndex;
}

async function loadNaturalEarthAdmin0EngineBoundaryLines() {
  if (window.EarthMapBoundarySetLinesNaturalEarth10mAdmin0?.features?.length) {
    return window.EarthMapBoundarySetLinesNaturalEarth10mAdmin0;
  }
  const index = await loadNaturalEarthAdmin0EngineIndex();
  const scriptFile = index?.boundary_lines?.scriptFile || "lines.js";
  await loadEarthMapScriptAsset(
    "earthmap-engine-natural-earth-admin0-lines",
    `${EARTHMAP_ENGINE_ADMIN0_BASE}${scriptFile}?v=20260717a`,
    () => Boolean(window.EarthMapBoundarySetLinesNaturalEarth10mAdmin0?.features?.length),
  );
  return window.EarthMapBoundarySetLinesNaturalEarth10mAdmin0 || null;
}

function getNaturalEarthAdmin0EngineIndex() {
  return state.naturalEarthAdmin0EngineIndex || window.EarthMapBoundarySetIndexNaturalEarth10mAdmin0 || null;
}

function getNaturalEarthAdmin0EngineEntryByIso3(iso3) {
  const normalizedIso3 = String(iso3 || "").toUpperCase();
  if (!normalizedIso3) return null;
  const index = getNaturalEarthAdmin0EngineIndex();
  return index?.chunks?.find((candidate) => (
    String(candidate.country_iso3 || candidate.provider_boundary_id || "").toUpperCase() === normalizedIso3
  )) || null;
}

function getNaturalEarthAdmin0EngineEntryByWikidataId(wikidataId) {
  const normalizedWikidataId = normalizeWikidataId(wikidataId);
  if (!normalizedWikidataId) return null;
  const index = getNaturalEarthAdmin0EngineIndex();
  return index?.chunks?.find((candidate) => (
    normalizeWikidataId(candidate.wikidata_id) === normalizedWikidataId
    || (Array.isArray(candidate.match_keys) && candidate.match_keys.some((key) => (
      normalizeWikidataId(key) === normalizedWikidataId
    )))
  )) || null;
}

function getNaturalEarthAdmin0TitleByIso3(iso3) {
  const entry = getNaturalEarthAdmin0EngineEntryByIso3(iso3);
  if (entry?.title) return repairLegacyText(entry.title);
  const feature = getNaturalEarthCountryFeatureByIso3(iso3);
  return feature ? getNaturalEarthCountryName(feature) : "";
}

function getNaturalEarthAdmin0EngineEntryByArchiveKey(archiveKey) {
  const normalizedKey = String(archiveKey || "");
  if (!normalizedKey) return null;
  const index = getNaturalEarthAdmin0EngineIndex();
  return index?.chunks?.find((candidate) => candidate.stable_id === normalizedKey) || null;
}

function getNaturalEarthAdmin0EngineChunkFromWindow(stableId) {
  return window.EarthMapBoundarySetChunksNaturalEarth10mAdmin0?.[stableId] || null;
}

function getFeatureFromBoundarySetChunk(boundarySet) {
  return Array.isArray(boundarySet?.features) ? boundarySet.features[0] || null : null;
}

function toNaturalEarthAdmin0EngineFeature(boundarySet) {
  const feature = getFeatureFromBoundarySetChunk(boundarySet);
  if (!feature) return null;
  return {
    ...feature,
    properties: {
      ...(feature.properties || {}),
      ISO_A3: boundarySet.country_iso3 || boundarySet.provider_boundary_id || feature.properties?.ISO_A3 || "",
      ISO_A2: boundarySet.country_iso2 || feature.properties?.ISO_A2 || "",
      ADM0_A3: boundarySet.country_iso3 || feature.properties?.ADM0_A3 || "",
      NAME: boundarySet.title || feature.name || feature.properties?.NAME || "",
      NAME_EN: boundarySet.title || feature.properties?.NAME_EN || "",
      WIKIDATAID: boundarySet.wikidata_id || feature.wikidata_id || feature.properties?.WIKIDATAID || "",
      _ziselinBoundarySetStableId: boundarySet.stable_id || "",
      _ziselinEngineSource: "boundary-set-v1-admin0",
    },
  };
}

async function loadNaturalEarthAdmin0EngineChunk(entry) {
  const stableId = String(entry?.stable_id || "");
  if (!stableId) return null;
  if (state.naturalEarthAdmin0EngineChunkCache.has(stableId)) {
    return state.naturalEarthAdmin0EngineChunkCache.get(stableId);
  }
  const existing = getNaturalEarthAdmin0EngineChunkFromWindow(stableId);
  if (existing?.features?.length) {
    state.naturalEarthAdmin0EngineChunkCache.set(stableId, existing);
    return existing;
  }
  if (state.naturalEarthAdmin0EngineChunkPromises.has(stableId)) {
    return state.naturalEarthAdmin0EngineChunkPromises.get(stableId);
  }
  const scriptFile = entry?.scriptFile || "";
  if (!scriptFile) return null;
  const promise = loadEarthMapScriptAsset(
    `earthmap-engine-natural-earth-admin0-chunk-${stableId}`,
    `${EARTHMAP_ENGINE_ADMIN0_BASE}${scriptFile}?v=${entry.bytes || "1"}`,
    () => Boolean(getNaturalEarthAdmin0EngineChunkFromWindow(stableId)?.features?.length),
  )
    .then(() => {
      const chunk = getNaturalEarthAdmin0EngineChunkFromWindow(stableId);
      if (chunk?.features?.length) state.naturalEarthAdmin0EngineChunkCache.set(stableId, chunk);
      return chunk || null;
    })
    .finally(() => {
      state.naturalEarthAdmin0EngineChunkPromises.delete(stableId);
    });
  state.naturalEarthAdmin0EngineChunkPromises.set(stableId, promise);
  return promise;
}

async function loadNaturalEarthAdmin0EngineFeature(entry) {
  const chunk = await loadNaturalEarthAdmin0EngineChunk(entry);
  return toNaturalEarthAdmin0EngineFeature(chunk);
}

function getLoadedNaturalEarthAdmin0EngineFeatures() {
  return [...state.naturalEarthAdmin0EngineChunkCache.values()]
    .map(toNaturalEarthAdmin0EngineFeature)
    .filter(Boolean);
}

function requestNaturalEarthAdmin0EngineFeatureByIso3(iso3) {
  const entry = getNaturalEarthAdmin0EngineEntryByIso3(iso3);
  if (!entry) return;
  void loadNaturalEarthAdmin0EngineFeature(entry).then((feature) => {
    if (!feature) return;
    boundaryFeatureRenderCache.clear();
    boundaryFeatureVectorPathCache.clear();
    scheduleGlobeRender();
  });
}

function loadNaturalEarthAdmin0BoundaryLayer() {
  return loadEarthMapScriptAsset(
    "natural-earth-admin0-boundaries-10m",
    "../assets/geojson/natural-earth/10m/ne_10m_admin_0_countries.coastless.boundaries.js?v=europe-detail-switch-6",
    () => Boolean(window.EarthMapNaturalEarthAdmin0Boundaries10m?.features?.length),
  ).then(() => {
    state.naturalEarthAdmin0BoundaryRings = null;
    state.naturalEarthAdmin0BoundaryPreparing = false;
    scheduleGlobeRender();
  });
}

function loadNaturalEarthLakesLayer() {
  return loadEarthMapScriptAsset(
    "natural-earth-lakes-10m",
    "../assets/geojson/natural-earth/10m/ne_10m_lakes.js?v=20260709a",
    () => Boolean(window.EarthMapNaturalEarthLakes10m?.features?.length),
  ).then(() => {
    state.naturalEarthLakePolygons = null;
    state.naturalEarthLakeRings = null;
    state.naturalEarthLakePreparing = false;
    scheduleGlobeRender();
  });
}

function scheduleNaturalEarthBackgroundAssets() {
  // Performance-Regel: Mobile Geräte bekommen zuerst eine interaktive Kugel.
  // Schwere Natural-Earth-Zusatzdaten werden in Ruhephasen nachgeladen und
  // dürfen den ersten Paint nicht blockieren. Explizite Such- und Archivaktionen
  // rufen dieselben Loader sofort ab.
  runWhenIdle(() => { void loadNaturalEarthAdmin0EngineIndex().then(() => renderProjectBrowser()); }, 1200);
  runWhenIdle(() => { void loadNaturalEarthAdmin1Dataset().then(() => renderProjectBrowser()); }, 1700);
  runWhenIdle(() => { void loadNaturalEarthAdmin0BoundaryLayer(); }, 2200);
  runWhenIdle(() => { void loadNaturalEarthLakesLayer(); }, 2600);
}

async function ensureNaturalEarthSearchBaseLoaded() {
  if (getNaturalEarthAdmin0EngineIndex()?.chunks?.length) return;
  beginWikidataMapSearchLoading();
  try {
    await loadNaturalEarthAdmin0EngineIndex();
  } finally {
    endWikidataMapSearchLoading();
  }
}

function getNaturalEarthCountryDataset() {
  const engineIndex = getNaturalEarthAdmin0EngineIndex();
  if (engineIndex?.chunks?.length) {
    return {
      detail: "10m",
      label: "10m · Engine Boundary-Set-v1 · Admin-0",
      sourceUrl: `${EARTHMAP_ENGINE_ADMIN0_BASE}index.json`,
      features: getLoadedNaturalEarthAdmin0EngineFeatures(),
      index: engineIndex,
    };
  }
  const tenMeter = window.EarthMapNaturalEarthCountries10m;
  if (tenMeter?.features?.length) {
    return {
      detail: "10m",
      label: "10m · Natural-Earth-Admin-0 · küstenausgerichtet",
      sourceUrl: `${NATURAL_EARTH_ASSET_BASE}10m/ne_10m_admin_0_countries.coast-aligned.geojson`,
      features: tenMeter.features,
    };
  }
  const fallback = window.EarthMapNaturalEarthCountries;
  return {
    detail: "110m",
    label: "110m · Natural-Earth-Fallback",
    sourceUrl: `${NATURAL_EARTH_ASSET_BASE}110m/ne_110m_admin_0_countries.geojson`,
    features: fallback?.features || [],
  };
}

async function loadNaturalEarthAdmin1Dataset() {
  if (state.naturalEarthAdmin1Dataset) return;
  if (state.naturalEarthAdmin1Loading) {
    await earthMapLazyAssetPromises.get("earthmap-engine-natural-earth-admin1-index");
  }
  state.naturalEarthAdmin1Loading = true;
  state.naturalEarthAdmin1Error = "";
  renderProjectBrowser();
  await loadNaturalEarthAdmin1EngineIndex();
  state.naturalEarthAdmin1Loading = false;
  const index = getNaturalEarthAdmin1EngineIndex();
  if (index?.feature_index?.length) {
    state.naturalEarthAdmin1Dataset = {
      detail: "10m",
      label: "10m · Engine Boundary-Set-v1 · Admin-1",
      sourceUrl: `${EARTHMAP_ENGINE_ADMIN1_BASE}index.json`,
      features: index.feature_index.map(toNaturalEarthAdmin1EngineMetadataFeature),
      index,
    };
    state.naturalEarthAdmin1Error = "";
    renderProjectBrowser();
    return;
  }
  state.naturalEarthAdmin1Error = "Gliedstaaten / Provinzen konnten nicht geladen werden.";
  renderProjectBrowser();
}

function getNaturalEarthAdmin1MetadataFeatures() {
  return state.naturalEarthAdmin1Dataset?.features
    || window.EarthMapNaturalEarthAdmin1Metadata10m?.features
    || [];
}

async function loadNaturalEarthAdmin1EngineIndex() {
  if (state.naturalEarthAdmin1EngineIndex?.chunks?.length) return state.naturalEarthAdmin1EngineIndex;
  await loadEarthMapScriptAsset(
    "earthmap-engine-natural-earth-admin1-index",
    `${EARTHMAP_ENGINE_ADMIN1_BASE}index.js?v=20260712a`,
    () => Boolean(window.EarthMapBoundarySetIndexNaturalEarth10mAdmin1?.chunks?.length),
  );
  state.naturalEarthAdmin1EngineIndex = window.EarthMapBoundarySetIndexNaturalEarth10mAdmin1 || null;
  resetMapSearchOptionCache();
  return state.naturalEarthAdmin1EngineIndex;
}

function getNaturalEarthAdmin1EngineIndex() {
  return state.naturalEarthAdmin1EngineIndex || window.EarthMapBoundarySetIndexNaturalEarth10mAdmin1 || null;
}

function toNaturalEarthAdmin1EngineMetadataFeature(entry = {}) {
  return {
    type: "Feature",
    id: entry.stable_id,
    stable_id: entry.stable_id,
    version_id: entry.version_id,
    name: repairLegacyText(entry.title || entry.provider_boundary_id || "Unbenannte Region"),
    wikidata_id: normalizeWikidataId(entry.wikidata_id || ""),
    match_tokens: entry.match_keys || [],
    bbox: entry.bbox,
    properties: {
      name: repairLegacyText(entry.title || ""),
      name_de: repairLegacyText(entry.title || ""),
      name_en: repairLegacyText(entry.title || ""),
      iso_3166_2: entry.iso_3166_2 || "",
      adm1_code: entry.adm1_code || "",
      wikidataid: entry.wikidata_id || "",
      adm0_a3: entry.country_iso3 || "",
      sov_a3: entry.country_iso3 || "",
      admin: getNaturalEarthAdmin0TitleByIso3(entry.country_iso3) || entry.country_iso3 || "",
      geonunit: getNaturalEarthAdmin0TitleByIso3(entry.country_iso3) || entry.country_iso3 || "",
      type: "Gliedstaat / Provinz",
      type_en: "Admin-1",
    },
  };
}

async function loadNaturalEarthAdmin2Dataset() {
  if (EARTHMAP_MAX_ACTIVE_ADMIN_LEVEL < 2) {
    state.naturalEarthAdmin2Dataset = null;
    state.naturalEarthAdmin2Loading = false;
    state.naturalEarthAdmin2Error = "";
    return null;
  }
  if (state.naturalEarthAdmin2Dataset) return;
  if (state.naturalEarthAdmin2Loading) {
    await earthMapLazyAssetPromises.get("earthmap-engine-natural-earth-admin2-index");
  }
  state.naturalEarthAdmin2Loading = true;
  state.naturalEarthAdmin2Error = "";
  renderProjectBrowser();
  await loadNaturalEarthAdmin2EngineIndex();
  state.naturalEarthAdmin2Loading = false;
  const index = getNaturalEarthAdmin2EngineIndex();
  if (index?.feature_index?.length) {
    state.naturalEarthAdmin2Dataset = {
      detail: "10m",
      label: "10m · Engine Boundary-Set-v1 · Admin-2",
      sourceUrl: `${EARTHMAP_ENGINE_ADMIN2_BASE}index.json`,
      features: index.feature_index.map(toNaturalEarthAdmin2EngineMetadataFeature),
      index,
    };
    state.naturalEarthAdmin2Error = "";
    renderProjectBrowser();
    return;
  }
  state.naturalEarthAdmin2Error = "Counties / Kreise konnten nicht geladen werden.";
  renderProjectBrowser();
}

function getNaturalEarthAdmin2MetadataFeatures() {
  return state.naturalEarthAdmin2Dataset?.features || [];
}

async function loadNaturalEarthAdmin2EngineIndex() {
  if (EARTHMAP_MAX_ACTIVE_ADMIN_LEVEL < 2) return null;
  if (state.naturalEarthAdmin2EngineIndex?.chunks?.length) return state.naturalEarthAdmin2EngineIndex;
  await loadEarthMapScriptAsset(
    "earthmap-engine-natural-earth-admin2-index",
    `${EARTHMAP_ENGINE_ADMIN2_BASE}index.js?v=20260719a`,
    () => Boolean(window.EarthMapBoundarySetIndexNaturalEarth10mAdmin2?.chunks?.length),
  );
  state.naturalEarthAdmin2EngineIndex = window.EarthMapBoundarySetIndexNaturalEarth10mAdmin2 || null;
  resetMapSearchOptionCache();
  return state.naturalEarthAdmin2EngineIndex;
}

function getNaturalEarthAdmin2EngineIndex() {
  return state.naturalEarthAdmin2EngineIndex || window.EarthMapBoundarySetIndexNaturalEarth10mAdmin2 || null;
}

function toNaturalEarthAdmin2EngineMetadataFeature(entry = {}) {
  const countryTitle = getNaturalEarthAdmin0TitleByIso3(entry.country_iso3) || entry.country_iso3 || "";
  return {
    type: "Feature",
    id: entry.stable_id,
    stable_id: entry.stable_id,
    version_id: entry.version_id,
    name: repairLegacyText(entry.title || entry.provider_boundary_id || "Unbenannte Region"),
    wikidata_id: normalizeWikidataId(entry.wikidata_id || ""),
    match_tokens: entry.match_keys || [],
    bbox: entry.bbox,
    properties: {
      name: repairLegacyText(entry.title || ""),
      name_de: repairLegacyText(entry.title || ""),
      name_en: repairLegacyText(entry.title || ""),
      adm2_code: entry.adm2_code || "",
      iso_3166_2: entry.iso_3166_2 || "",
      fips: entry.fips || "",
      wikidataid: entry.wikidata_id || "",
      adm0_a3: entry.country_iso3 || "",
      sov_a3: entry.country_iso3 || "",
      admin: countryTitle,
      geonunit: countryTitle,
      ziselin_parent_admin1_code: entry.parent_admin1_code || entry.parent_id || "",
      type: "County / Kreis",
      type_en: "Admin-2",
    },
  };
}

function getNaturalEarthAdmin2ChunkIndexEntry(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return null;
  return (getNaturalEarthAdmin2EngineIndex()?.chunks || [])
    .find((chunk) => String(chunk.country_iso3 || chunk.iso3 || "").toUpperCase() === normalizedIso) || null;
}

function getNaturalEarthAdmin2FeatureIndexEntry(archiveKey) {
  const normalizedKey = String(archiveKey || "");
  if (!normalizedKey) return null;
  return (getNaturalEarthAdmin2EngineIndex()?.feature_index || [])
    .find((entry) => entry.stable_id === normalizedKey || entry.version_id === normalizedKey) || null;
}

function getNaturalEarthAdmin2ChunkFromWindow(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return window.EarthMapBoundarySetChunksNaturalEarth10mAdmin2?.[normalizedIso] || null;
}

function toNaturalEarthAdmin2ChunkDataset(iso3, data, sourceUrl) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return {
    detail: "10m",
    label: `10m · Natural-Earth-Admin-2 · ${normalizedIso}`,
    sourceUrl,
    features: Array.isArray(data?.features) ? data.features : [],
  };
}

function loadNaturalEarthAdmin2CountryChunkScript(iso3, entry) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  const scriptFile = entry?.scriptFile || "";
  if (!normalizedIso || !scriptFile) return Promise.resolve({ type: "FeatureCollection", features: [] });
  const existing = getNaturalEarthAdmin2ChunkFromWindow(normalizedIso);
  if (existing?.features?.length) {
    return Promise.resolve(toNaturalEarthAdmin2ChunkDataset(normalizedIso, existing, `${EARTHMAP_ENGINE_ADMIN2_BASE}${scriptFile}`));
  }
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `${EARTHMAP_ENGINE_ADMIN2_BASE}${scriptFile}?v=${entry?.bytes || "1"}`;
    script.async = true;
    script.onload = () => {
      const data = getNaturalEarthAdmin2ChunkFromWindow(normalizedIso);
      resolve(toNaturalEarthAdmin2ChunkDataset(normalizedIso, data, script.src));
    };
    script.onerror = () => {
      console.warn(`Natural-Earth-Admin-2-Script-Chunk ${normalizedIso} konnte nicht geladen werden.`);
      resolve({ type: "FeatureCollection", features: [] });
    };
    document.head.appendChild(script);
  });
}

async function loadNaturalEarthAdmin2CountryChunk(iso3) {
  if (EARTHMAP_MAX_ACTIVE_ADMIN_LEVEL < 2) {
    return { type: "FeatureCollection", features: [] };
  }
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return { type: "FeatureCollection", features: [] };
  if (state.naturalEarthAdmin2CountryChunkCache.has(normalizedIso)) {
    return state.naturalEarthAdmin2CountryChunkCache.get(normalizedIso);
  }
  if (state.naturalEarthAdmin2CountryChunkPromises.has(normalizedIso)) {
    return state.naturalEarthAdmin2CountryChunkPromises.get(normalizedIso);
  }
  await loadNaturalEarthAdmin2EngineIndex();
  const entry = getNaturalEarthAdmin2ChunkIndexEntry(normalizedIso);
  if (!entry) return { type: "FeatureCollection", features: [] };
  // Provider-Regel: Natural Earth liefert ADM2 aktuell nicht global. Dieser
  // Loader behandelt ADM2 trotzdem wie ADM1 als gekachelte Referenzebene, damit
  // spätere OSM-/Archiv-Chunks dieselbe Datenflusslogik nutzen können.
  const promise = fetch(`${EARTHMAP_ENGINE_ADMIN2_BASE}${entry.file}`, { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const dataset = toNaturalEarthAdmin2ChunkDataset(normalizedIso, data, `${EARTHMAP_ENGINE_ADMIN2_BASE}${entry.file}`);
      state.naturalEarthAdmin2CountryChunkCache.set(normalizedIso, dataset);
      return dataset;
    })
    .catch(async (error) => {
      console.warn(`Natural-Earth-Admin-2-GeoJSON-Chunk ${normalizedIso} konnte nicht geladen werden, versuche Script-Fallback.`, error);
      const dataset = await loadNaturalEarthAdmin2CountryChunkScript(normalizedIso, entry);
      if (dataset.features?.length) state.naturalEarthAdmin2CountryChunkCache.set(normalizedIso, dataset);
      return dataset;
    })
    .finally(() => {
      state.naturalEarthAdmin2CountryChunkPromises.delete(normalizedIso);
    });
  state.naturalEarthAdmin2CountryChunkPromises.set(normalizedIso, promise);
  return promise;
}

function normalizeProviderBoundaryProvider(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (["geoboundaries", "geoboundaries-gbopen", "gbopen"].includes(normalized)) return "geoboundaries";
  if (["osm", "openstreetmap", "osm-europe"].includes(normalized)) return "osm";
  return normalized;
}

function getProviderBoundaryConfig(provider, iso3, adm) {
  const normalizedProvider = normalizeProviderBoundaryProvider(provider);
  const normalizedIso = String(iso3 || "").toUpperCase();
  const normalizedAdm = String(adm || "").toUpperCase();
  return EARTHMAP_ENGINE_PROVIDER_BOUNDARY_LEVELS.find((entry) => (
    normalizeProviderBoundaryProvider(entry.provider) === normalizedProvider
    && String(entry.iso3 || "").toUpperCase() === normalizedIso
    && String(entry.adm || "").toUpperCase() === normalizedAdm
  )) || null;
}

function getProviderBoundaryKey(provider, iso3, adm) {
  return [
    normalizeProviderBoundaryProvider(provider),
    String(iso3 || "").toUpperCase(),
    String(adm || "").toUpperCase(),
  ].join(":");
}

function setProviderBoundaryLoadProgress(cacheKey, value, label = "") {
  if (!cacheKey) return;
  state.providerBoundaryLoadProgress.set(cacheKey, {
    value: clamp(Math.round(Number(value) || 0), 0, 100),
    label,
  });
}

function clearProviderBoundaryLoadProgress(cacheKey) {
  if (!cacheKey) return;
  state.providerBoundaryLoadProgress.delete(cacheKey);
}

function getProviderBoundaryLoadProgress(provider, iso3, adm) {
  return state.providerBoundaryLoadProgress.get(getProviderBoundaryKey(provider, iso3, adm)) || null;
}

function getProviderBoundaryScriptBase(config) {
  const normalizedIso = String(config?.iso3 || "").toUpperCase();
  const normalizedAdm = String(config?.adm || "").toUpperCase();
  if (!config?.base || !normalizedIso || !normalizedAdm) return "";
  return `${config.base}${normalizedIso}/${normalizedAdm}/`;
}

function getProviderBoundaryIndexFromWindow(config) {
  const store = window?.[config?.windowIndex];
  const key = `${String(config?.iso3 || "").toUpperCase()}:${String(config?.adm || "").toUpperCase()}`;
  return store?.[key] || null;
}

function getProviderBoundaryChunkFromWindow(config) {
  const store = window?.[config?.windowChunks];
  const key = `${String(config?.iso3 || "").toUpperCase()}:${String(config?.adm || "").toUpperCase()}`;
  return store?.[key] || null;
}

async function loadProviderBoundaryIndex(provider, iso3, adm) {
  const config = getProviderBoundaryConfig(provider, iso3, adm);
  if (!config) return null;
  const cacheKey = getProviderBoundaryKey(config.provider, config.iso3, config.adm);
  if (state.providerBoundaryIndexCache.has(cacheKey)) return state.providerBoundaryIndexCache.get(cacheKey);
  if (state.providerBoundaryIndexPromises.has(cacheKey)) return state.providerBoundaryIndexPromises.get(cacheKey);
  const base = getProviderBoundaryScriptBase(config);
  const promise = loadEarthMapScriptAsset(
    `earthmap-engine-provider-boundary-index-${cacheKey}`,
    `${base}index.js?v=20260726b`,
    () => Boolean(getProviderBoundaryIndexFromWindow(config)?.feature_index?.length),
  )
    .then(() => {
      const index = getProviderBoundaryIndexFromWindow(config);
      if (index?.feature_index?.length) {
        state.providerBoundaryIndexCache.set(cacheKey, index);
        resetMapSearchOptionCache();
        return index;
      }
      return null;
    })
    .finally(() => {
      state.providerBoundaryIndexPromises.delete(cacheKey);
    });
  state.providerBoundaryIndexPromises.set(cacheKey, promise);
  return promise;
}

function toProviderBoundaryMetadataFeature(entry = {}, config = {}) {
  const title = repairLegacyText(entry.title || entry.provider_boundary_id || "Unbenannte Boundary");
  const countryTitle = getNaturalEarthAdmin0TitleByIso3(entry.country_iso3) || entry.country_iso3 || "";
  const provider = normalizeProviderBoundaryProvider(config.provider || entry.provider);
  const adm = String(entry.admin_level || config.adm || "").toUpperCase();
  return {
    type: "Feature",
    id: entry.stable_id,
    stable_id: entry.stable_id,
    version_id: entry.version_id,
    name: title,
    wikidata_id: normalizeWikidataId(entry.wikidata_id || ""),
    match_tokens: entry.match_keys || [],
    bbox: entry.bbox,
    properties: {
      name: title,
      name_de: title,
      name_en: title,
      shapeName: title,
      ziselin_provider: provider,
      ziselin_provider_boundary_id: entry.provider_boundary_id || "",
      ziselin_provider_family: provider,
      ziselin_engine_source: provider,
      ziselin_boundary_set_stable_id: entry.stable_id || "",
      ziselin_admin_level: adm,
      ziselin_rank: entry.rank || "",
      ziselin_parent_id: entry.parent_id || entry.country_iso3 || "",
      adm0_a3: entry.country_iso3 || "",
      sov_a3: entry.country_iso3 || "",
      admin: countryTitle,
      geonunit: countryTitle,
      wikidataid: entry.wikidata_id || "",
      type: adm,
      type_en: adm,
    },
  };
}

async function loadProviderBoundaryDataset(provider, iso3, adm) {
  const config = getProviderBoundaryConfig(provider, iso3, adm);
  if (!config) return null;
  const cacheKey = getProviderBoundaryKey(config.provider, config.iso3, config.adm);
  if (state.providerBoundaryDatasetCache.has(cacheKey)) return state.providerBoundaryDatasetCache.get(cacheKey);
  setProviderBoundaryLoadProgress(cacheKey, 18, "Index wird geladen");
  const index = await loadProviderBoundaryIndex(config.provider, config.iso3, config.adm);
  if (!index?.feature_index?.length) return null;
  setProviderBoundaryLoadProgress(cacheKey, 72, "Einheiten werden vorbereitet");
  const dataset = {
    detail: `${String(config.adm || "").toUpperCase()} · ${String(config.iso3 || "").toUpperCase()}`,
    label: `${repairLegacyText(index.title || config.provider)} · Engine Boundary-Set-v1`,
    sourceUrl: `${getProviderBoundaryScriptBase(config)}index.json`,
    provider: normalizeProviderBoundaryProvider(config.provider),
    iso3: String(config.iso3 || "").toUpperCase(),
    adm: String(config.adm || "").toUpperCase(),
    features: index.feature_index.map((entry) => toProviderBoundaryMetadataFeature(entry, config)),
    index,
  };
  state.providerBoundaryDatasetCache.set(cacheKey, dataset);
  setProviderBoundaryLoadProgress(cacheKey, 100, "geladen");
  return dataset;
}

function getLoadedProviderBoundaryMetadataFeatures() {
  return [...state.providerBoundaryDatasetCache.values()].flatMap((dataset) => dataset?.features || []);
}

async function loadProviderBoundaryChunk(provider, iso3, adm) {
  const config = getProviderBoundaryConfig(provider, iso3, adm);
  if (!config) return { type: "FeatureCollection", features: [] };
  const cacheKey = getProviderBoundaryKey(config.provider, config.iso3, config.adm);
  if (state.providerBoundaryChunkCache.has(cacheKey)) return state.providerBoundaryChunkCache.get(cacheKey);
  if (state.providerBoundaryChunkPromises.has(cacheKey)) return state.providerBoundaryChunkPromises.get(cacheKey);
  const index = await loadProviderBoundaryIndex(config.provider, config.iso3, config.adm);
  const chunkEntry = index?.chunks?.[0] || null;
  if (!chunkEntry) return { type: "FeatureCollection", features: [] };
  const base = getProviderBoundaryScriptBase(config);
  const scriptFile = chunkEntry.scriptFile || "";
  const promise = loadEarthMapScriptAsset(
    `earthmap-engine-provider-boundary-chunk-${cacheKey}`,
    `${base}${scriptFile}?v=${chunkEntry.bytes || "1"}`,
    () => Boolean(getProviderBoundaryChunkFromWindow(config)?.features?.length),
  )
    .then(() => {
      const chunk = getProviderBoundaryChunkFromWindow(config) || { type: "FeatureCollection", features: [] };
      state.providerBoundaryChunkCache.set(cacheKey, chunk);
      return chunk;
    })
    .finally(() => {
      state.providerBoundaryChunkPromises.delete(cacheKey);
    });
  state.providerBoundaryChunkPromises.set(cacheKey, promise);
  return promise;
}

function getProviderBoundaryFeatureProvider(feature) {
  const props = feature?.properties || {};
  return normalizeProviderBoundaryProvider(props.ziselin_provider || props.ziselin_provider_family || "");
}

function getProviderBoundaryFeatureAdminLevel(feature) {
  const props = feature?.properties || {};
  const stableId = String(feature?.stable_id || feature?.id || "");
  return String(
    props.ziselin_admin_level
    || props.shapeType
    || stableId.match(/:(adm\d):/i)?.[1]
    || "",
  ).toUpperCase();
}

function getBoundaryAdminLevelNumber(value) {
  const match = String(value || "").toUpperCase().match(/^ADM(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function isProviderBoundaryFeature(feature) {
  return Boolean(getProviderBoundaryFeatureProvider(feature) && getProviderBoundaryFeatureAdminLevel(feature));
}

function getProviderBoundaryFeatureCountryIso3(feature) {
  const props = feature?.properties || {};
  return String(props.adm0_a3 || props.shapeGroup || props.sov_a3 || props.ziselin_country_iso3 || "").toUpperCase();
}

function getProviderBoundaryFeatureName(feature) {
  const props = feature?.properties || {};
  return repairLegacyText(
    feature?.name
    || props.name_de
    || props.name
    || props.shapeName
    || props.NAME
    || "Unbenannte Boundary",
  );
}

function getProviderBoundarySearchValues(props, feature = null) {
  return [
    feature?.stable_id,
    feature?.version_id,
    feature?.id,
    feature?.name,
    feature?.wikidata_id,
    props.name_de,
    props.name,
    props.name_en,
    props.shapeName,
    props.shapeISO,
    props.shapeID,
    props.shapeGroup,
    props.shapeType,
    props.ziselin_provider_boundary_id,
    props.ziselin_parent_id,
    props.wikidataid,
    ...(Array.isArray(feature?.match_tokens) ? feature.match_tokens : []),
  ].map(repairLegacyText);
}

async function findProviderBoundaryFeature(query, scopeFeature = null, options = {}) {
  if (EARTHMAP_MAX_ACTIVE_ADMIN_LEVEL < 2) return null;
  const scopeIso = String(
    options.iso3
    || getProviderBoundaryFeatureCountryIso3(scopeFeature)
    || getNaturalEarthAdmin2CountryIso3(scopeFeature)
    || getNaturalEarthAdmin1CountryIso3(scopeFeature)
    || getNaturalEarthIso3(scopeFeature)
    || "",
  ).toUpperCase();
  const wantedLevels = Array.isArray(options.levels) && options.levels.length
    ? options.levels.map((level) => String(level || "").toUpperCase())
    : ["ADM2", "ADM3", "ADM4", "ADM5"];
  const scopeProviderLevel = getProviderBoundaryFeatureAdminLevel(scopeFeature);
  const scopeProviderLevelNumber = getBoundaryAdminLevelNumber(scopeProviderLevel);
  const configs = EARTHMAP_ENGINE_PROVIDER_BOUNDARY_LEVELS.filter((config) => (
    (!scopeIso || String(config.iso3 || "").toUpperCase() === scopeIso)
    && wantedLevels.includes(String(config.adm || "").toUpperCase())
    && (!scopeProviderLevelNumber || getBoundaryAdminLevelNumber(config.adm) > scopeProviderLevelNumber)
  ));
  for (const config of configs) {
    const dataset = await loadProviderBoundaryDataset(config.provider, config.iso3, config.adm);
    const scopedMetadataFeatures = (dataset?.features || []).filter((feature) => (
      !scopeFeature
      || !isProviderBoundaryFeature(scopeFeature)
      || boundaryFeatureBboxCenterIsInside(feature, scopeFeature)
    ));
    const metadataMatch = findBestFeatureMatch(
      scopedMetadataFeatures,
      (props, feature) => getProviderBoundarySearchValues(props, feature),
      query,
    );
    if (!metadataMatch) continue;
    const chunk = await loadProviderBoundaryChunk(config.provider, config.iso3, config.adm);
    const features = (chunk?.features || []).filter((feature) => (
      !scopeFeature
      || !isProviderBoundaryFeature(scopeFeature)
      || boundaryFeatureBboxCenterIsInside({ ...feature, bbox: feature.bbox || metadataMatch.bbox }, scopeFeature)
    ));
    // Architekturregel: Der Index darf die Suche breit unterstützen
    // (Name, Alias, Landeskontext). Beim Umschalten auf die volle Geometrie
    // müssen wir dagegen strikt über Identitäten gehen. Sonst matcht z.B.
    // jedes deutsche ADM3-Feature über den gemeinsamen Token "DEU" und das
    // erste Feature im Chunk — Stuttgart — gewinnt fälschlich.
    const metadataIdentityKeys = [
      metadataMatch.stable_id,
      metadataMatch.version_id,
      metadataMatch.provider_boundary_id,
      ...(Array.isArray(metadataMatch.merged_stable_ids) ? metadataMatch.merged_stable_ids : []),
      ...(Array.isArray(metadataMatch.merged_provider_boundary_ids) ? metadataMatch.merged_provider_boundary_ids : []),
    ].filter(Boolean);
    const fullFeature = features.find((feature) => (
      metadataIdentityKeys.some((key) => providerBoundaryFeatureHasArchiveKey(feature, key))
    )) || findBestFeatureMatch(
      features,
      (props, feature) => getProviderBoundarySearchValues(props, feature),
      query,
    );
    if (fullFeature) {
      return {
        ...fullFeature,
        bbox: fullFeature.bbox || metadataMatch.bbox,
        stable_id: fullFeature.stable_id || metadataMatch.stable_id,
        version_id: fullFeature.version_id || metadataMatch.version_id,
        wikidata_id: fullFeature.wikidata_id || metadataMatch.wikidata_id,
        match_tokens: fullFeature.match_tokens || metadataMatch.match_tokens,
        properties: {
          ...(metadataMatch.properties || {}),
          ...(fullFeature.properties || {}),
        },
      };
    }
  }
  return null;
}

async function ensureNaturalEarthAdmin1ChunkIndexLoaded() {
  await loadNaturalEarthAdmin1EngineIndex();
}

function getNaturalEarthAdmin1ChunkIndexEntry(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return null;
  const engineEntry = (getNaturalEarthAdmin1EngineIndex()?.chunks || [])
    .find((chunk) => String(chunk.country_iso3 || chunk.iso3 || "").toUpperCase() === normalizedIso);
  if (engineEntry) return engineEntry;
  return (window.EarthMapNaturalEarthAdmin1ChunkIndex10m?.chunks || [])
    .find((chunk) => String(chunk.iso3 || "").toUpperCase() === normalizedIso) || null;
}

function getNaturalEarthAdmin1FeatureIndexEntry(archiveKey) {
  const normalizedKey = String(archiveKey || "");
  if (!normalizedKey) return null;
  return (getNaturalEarthAdmin1EngineIndex()?.feature_index || [])
    .find((entry) => entry.stable_id === normalizedKey || entry.version_id === normalizedKey) || null;
}

function getNaturalEarthAdmin1ChunkFromWindow(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return window.EarthMapBoundarySetChunksNaturalEarth10mAdmin1?.[normalizedIso]
    || window.EarthMapNaturalEarthAdmin1CountryChunks10m?.[normalizedIso]
    || null;
}

function getNaturalEarthAdmin1LineChunkFromWindow(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return window.EarthMapBoundarySetLineChunksNaturalEarth10mAdmin1?.[normalizedIso] || null;
}

function toNaturalEarthAdmin1ChunkDataset(iso3, data, sourceUrl) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return {
    detail: "10m",
    label: `10m · Natural-Earth-Admin-1 · ${normalizedIso}`,
    sourceUrl,
    features: Array.isArray(data?.features) ? data.features : [],
  };
}

function toNaturalEarthAdmin1LineChunkDataset(iso3, data, sourceUrl) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return {
    detail: "10m",
    label: `10m · Natural-Earth-Admin-1-Linien · ${normalizedIso}`,
    sourceUrl,
    features: Array.isArray(data?.features) ? data.features : [],
  };
}

function loadNaturalEarthAdmin1CountryChunkScript(iso3, entry) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  const scriptFile = entry?.scriptFile || String(entry?.file || "").replace(/\.geojson$/i, ".js").replace("admin1-by-country/", "admin1-by-country-js/");
  const basePath = entry?.stable_id || entry?.country_iso3 ? EARTHMAP_ENGINE_ADMIN1_BASE : `${NATURAL_EARTH_ASSET_BASE}10m/`;
  if (!normalizedIso || !scriptFile) return Promise.resolve({ type: "FeatureCollection", features: [] });
  const existing = getNaturalEarthAdmin1ChunkFromWindow(normalizedIso);
  if (existing?.features?.length) {
    return Promise.resolve(toNaturalEarthAdmin1ChunkDataset(normalizedIso, existing, `${basePath}${scriptFile}`));
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `${basePath}${scriptFile}?v=${entry?.bytes || "1"}`;
    script.async = true;
    script.onload = () => {
      const data = getNaturalEarthAdmin1ChunkFromWindow(normalizedIso);
      resolve(toNaturalEarthAdmin1ChunkDataset(normalizedIso, data, script.src));
    };
    script.onerror = () => {
      console.warn(`Natural-Earth-Admin-1-Script-Chunk ${normalizedIso} konnte nicht geladen werden.`);
      resolve({ type: "FeatureCollection", features: [] });
    };
    document.head.appendChild(script);
  });
}

function loadNaturalEarthAdmin1LineChunkScript(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return Promise.resolve({ type: "FeatureCollection", features: [] });
  const scriptFile = `lines-js/natural-earth-10m-admin1-lines-${normalizedIso.toLowerCase()}.js`;
  const sourceUrl = `${EARTHMAP_ENGINE_ADMIN1_BASE}${scriptFile}`;
  const existing = getNaturalEarthAdmin1LineChunkFromWindow(normalizedIso);
  if (existing?.features?.length) {
    return Promise.resolve(toNaturalEarthAdmin1LineChunkDataset(normalizedIso, existing, sourceUrl));
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = `${sourceUrl}?v=20260714a`;
    script.async = true;
    script.onload = () => {
      const data = getNaturalEarthAdmin1LineChunkFromWindow(normalizedIso);
      resolve(toNaturalEarthAdmin1LineChunkDataset(normalizedIso, data, script.src));
    };
    script.onerror = () => {
      console.warn(`Natural-Earth-Admin-1-Linienchunk ${normalizedIso} konnte nicht geladen werden.`);
      resolve({ type: "FeatureCollection", features: [] });
    };
    document.head.appendChild(script);
  });
}

async function loadNaturalEarthAdmin1CountryChunk(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return { type: "FeatureCollection", features: [] };
  if (state.naturalEarthAdmin1CountryChunkCache.has(normalizedIso)) {
    return state.naturalEarthAdmin1CountryChunkCache.get(normalizedIso);
  }
  if (state.naturalEarthAdmin1CountryChunkPromises.has(normalizedIso)) {
    return state.naturalEarthAdmin1CountryChunkPromises.get(normalizedIso);
  }

  await ensureNaturalEarthAdmin1ChunkIndexLoaded();
  const entry = getNaturalEarthAdmin1ChunkIndexEntry(normalizedIso);
  if (!entry) return { type: "FeatureCollection", features: [] };
  // Online-Regel: Admin-1-Geometrien werden nicht mehr als globaler 38-MB-
  // Block geladen. Metadata bleibt global, echte Geometrie kommt pro ISO-3-
  // Chunk nach Bedarf. Das hält GitHub-Dateien klein und Suchinteraktionen
  // online performant. App-/Dateikontexte können fetch() auf lokalen GeoJSON-
  // Dateien blockieren; darum gibt es darunter denselben Chunk zusätzlich als
  // Script-Fallback. So bleibt die Suche nach "Texas; Vereinigte Staaten"
  // genauso zuverlässig wie die schon per Script geladenen Grundkarten.
  const basePath = entry?.stable_id || entry?.country_iso3 ? EARTHMAP_ENGINE_ADMIN1_BASE : `${NATURAL_EARTH_ASSET_BASE}10m/`;
  const promise = fetch(`${basePath}${entry.file}`, { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const dataset = toNaturalEarthAdmin1ChunkDataset(normalizedIso, data, `${basePath}${entry.file}`);
      state.naturalEarthAdmin1CountryChunkCache.set(normalizedIso, dataset);
      return dataset;
    })
    .catch(async (error) => {
      console.warn(`Natural-Earth-Admin-1-GeoJSON-Chunk ${normalizedIso} konnte nicht geladen werden, versuche Script-Fallback.`, error);
      const dataset = await loadNaturalEarthAdmin1CountryChunkScript(normalizedIso, entry);
      if (dataset.features?.length) state.naturalEarthAdmin1CountryChunkCache.set(normalizedIso, dataset);
      return dataset;
    })
    .finally(() => {
      state.naturalEarthAdmin1CountryChunkPromises.delete(normalizedIso);
    });
  state.naturalEarthAdmin1CountryChunkPromises.set(normalizedIso, promise);
  return promise;
}

async function loadNaturalEarthAdmin1LineChunk(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return { type: "FeatureCollection", features: [] };
  if (state.naturalEarthAdmin1LineChunkCache.has(normalizedIso)) {
    return state.naturalEarthAdmin1LineChunkCache.get(normalizedIso);
  }
  if (state.naturalEarthAdmin1LineChunkPromises.has(normalizedIso)) {
    return state.naturalEarthAdmin1LineChunkPromises.get(normalizedIso);
  }
  // Die ADM1-Grenzlinien werden engine-seitig vorbereitet. Der Renderer soll
  // nicht mehr aus jedem Polygonlauf Segmente ableiten und zusammenstitching
  // betreiben; das war langsam und erzeugte die fragmentarischen Linienbilder.
  // Polygone bleiben separat erhalten, weil Suche, Statistik und Eigenschaften
  // weiterhin die vollständigen Flächen und Metadaten brauchen.
  const promise = loadNaturalEarthAdmin1LineChunkScript(normalizedIso)
    .then((dataset) => {
      const prepared = removeWorldEdgesFromBoundaryLines(dataset);
      prepared.features.forEach((feature, index) => {
        feature.id = `${normalizedIso}:${index}`;
      });
      if (prepared.features.length) state.naturalEarthAdmin1LineChunkCache.set(normalizedIso, prepared);
      return prepared;
    })
    .finally(() => {
      state.naturalEarthAdmin1LineChunkPromises.delete(normalizedIso);
    });
  state.naturalEarthAdmin1LineChunkPromises.set(normalizedIso, promise);
  return promise;
}

function requestNaturalEarthAdmin1BoundaryLayerForZoom() {
  if (globeZoom < NATURAL_EARTH_ADMIN1_BOUNDARY_LOAD_ZOOM) return;
  if (state.naturalEarthAdmin1BoundaryLoaded || state.naturalEarthAdmin1BoundaryLoading) return;
  if (isNavigatingGlobe) return;

  state.naturalEarthAdmin1BoundaryLoading = true;
  state.naturalEarthAdmin1BoundaryError = "";
  const script = document.createElement("script");
  script.src = "../assets/geojson/natural-earth/10m/ne_10m_admin_1_states_provinces.coastless.boundaries.js?v=20260709c";
  script.async = true;
  script.onload = () => {
    state.naturalEarthAdmin1BoundaryLoading = false;
    state.naturalEarthAdmin1BoundaryLoaded = Boolean(window.EarthMapNaturalEarthAdmin1Boundaries10m?.features?.length);
    state.naturalEarthAdmin1BoundaryRings = null;
    state.naturalEarthAdmin1BoundaryPreparing = false;
    scheduleGlobeRender();
  };
  script.onerror = () => {
    state.naturalEarthAdmin1BoundaryLoading = false;
    state.naturalEarthAdmin1BoundaryError = "Gliedstaaten / Provinzen konnten nicht als Kartenlayer geladen werden.";
    console.warn(state.naturalEarthAdmin1BoundaryError);
  };

  const appendScript = () => {
    if (globeZoom < NATURAL_EARTH_ADMIN1_BOUNDARY_LOAD_ZOOM || isNavigatingGlobe) {
      state.naturalEarthAdmin1BoundaryLoading = false;
      scheduleGlobeRender();
      return;
    }
    document.head.appendChild(script);
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(appendScript, { timeout: 1800 });
  } else {
    window.setTimeout(appendScript, 900);
  }
}

function getSquaredDistanceToSegment(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) {
    const px = point[0] - start[0];
    const py = point[1] - start[1];
    return px * px + py * py;
  }
  const t = clamp(((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy), 0, 1);
  const projected = [start[0] + t * dx, start[1] + t * dy];
  const px = point[0] - projected[0];
  const py = point[1] - projected[1];
  return px * px + py * py;
}

function simplifyOpenLine(points, toleranceSquared, startIndex = 0, endIndex = points.length - 1, keep = new Set([0, points.length - 1])) {
  if (endIndex <= startIndex + 1) return keep;
  let maxDistance = 0;
  let splitIndex = -1;
  for (let index = startIndex + 1; index < endIndex; index += 1) {
    const distance = getSquaredDistanceToSegment(points[index], points[startIndex], points[endIndex]);
    if (distance > maxDistance) {
      maxDistance = distance;
      splitIndex = index;
    }
  }
  if (maxDistance > toleranceSquared && splitIndex > -1) {
    keep.add(splitIndex);
    simplifyOpenLine(points, toleranceSquared, startIndex, splitIndex, keep);
    simplifyOpenLine(points, toleranceSquared, splitIndex, endIndex, keep);
  }
  return keep;
}

function simplifyClosedRing(ring, tolerance) {
  const source = (ring || []).filter((point) => Number.isFinite(point?.[0]) && Number.isFinite(point?.[1]));
  if (source.length < 4 || tolerance <= 0) return source;
  const open = source.slice(0, -1);
  if (open.length < 3) return source;
  const keep = simplifyOpenLine(open, tolerance * tolerance);
  const simplified = [...keep].sort((a, b) => a - b).map((index) => open[index]);
  if (simplified.length < 3) return [];
  simplified.push(simplified[0]);
  return simplified;
}

function simplifyBoundaryFeatureForZoom(feature, detail) {
  if (!feature || detail !== "10m") return feature;
  const tolerance = Math.max(0.0001, getNaturalEarth10mDetailThreshold() * 0.7);
  const iso3 = getNaturalEarthIso3(feature) || feature.properties?.NAME || "unknown";
  const cacheKey = `${iso3}|${tolerance.toFixed(5)}`;
  if (boundaryFeatureRenderCache.has(cacheKey)) return boundaryFeatureRenderCache.get(cacheKey);
  if (boundaryFeatureRenderCache.size > 180) boundaryFeatureRenderCache.clear();

  // Renderregel: Natural-Earth-Länder verwenden den 10m-Masterdatensatz und
  // werden erst zur Anzeige vereinfacht. Dadurch bleiben Quellen-/Layerdaten
  // bibliotheksfähig, während die sichtbare Vektordichte denselben Zoomtakt
  // nutzt wie die Küstenlinien.
  const simplifyPolygon = (polygon) => (polygon || [])
    .map((ring) => simplifyClosedRing(ring, tolerance))
    .filter((ring) => ring.length >= 4);
  const geometry = feature.geometry?.type === "Polygon"
    ? { type: "Polygon", coordinates: simplifyPolygon(feature.geometry.coordinates) }
    : feature.geometry?.type === "MultiPolygon"
      ? { type: "MultiPolygon", coordinates: (feature.geometry.coordinates || []).map(simplifyPolygon).filter((polygon) => polygon.length) }
      : feature.geometry;
  const simplified = { ...feature, geometry };
  boundaryFeatureRenderCache.set(cacheKey, simplified);
  return simplified;
}

function getRenderableBoundaryFeature(item) {
  const provider = item?.geometryRef?.provider || "";
  if (provider !== "natural-earth" && item?.source !== "Natural Earth") return null;
  const dataset = getNaturalEarthCountryDataset();
  const iso3 = item.geometryRef?.iso3 || item.iso3;
  const feature = getNaturalEarthCountryFeatureByIso3(iso3);
  if (!feature && dataset.index?.chunks?.length) {
    requestNaturalEarthAdmin0EngineFeatureByIso3(iso3);
  }
  return simplifyBoundaryFeatureForZoom(feature, dataset.detail);
}

function normalizeBoundarySetFeaturesForRender(features) {
  return (features || [])
    .map((feature) => ({
      type: "Feature",
      properties: {
        ...(feature.properties || {}),
        ziselin_id: feature.id,
        name: feature.name,
        wikidata_id: feature.wikidata_id || "",
      },
      geometry: feature.geometry,
    }))
    .filter((feature) => feature.geometry);
}

function requestArchivedBoundarySetFeatures(item) {
  const storage = item?.boundarySet?.geometryStorage;
  const key = storage?.key || item?.boundarySet?.id || "";
  if (storage?.provider !== "indexeddb" || !key || state.loadingBoundarySetIds.has(key)) return;
  state.loadingBoundarySetIds.add(key);
  loadBoundarySetFeaturesFromArchive(key)
    .then((features) => {
      state.boundarySetFeatureCache.set(key, features);
      renderObjectEditor();
      renderGlobe();
    })
    .catch((error) => {
      console.warn("Archivierte EarthMap-Geometrien konnten nicht geladen werden.", error);
    })
    .finally(() => {
      state.loadingBoundarySetIds.delete(key);
    });
}

function getRenderableBoundaryFeatures(item) {
  if (item?.boundarySet?.features?.length) {
    return normalizeBoundarySetFeaturesForRender(item.boundarySet.features);
  }
  const archiveKey = item?.boundarySet?.geometryStorage?.key;
  if (archiveKey) {
    const cached = state.boundarySetFeatureCache.get(archiveKey);
    if (cached?.length) return normalizeBoundarySetFeaturesForRender(cached);
    requestArchivedBoundarySetFeatures(item);
    return [];
  }
  const feature = getRenderableBoundaryFeature(item);
  return feature ? [feature] : [];
}

function hexToRgba(hex, alpha = 1) {
  const value = String(hex || "").trim();
  const match = value.match(/^#?([0-9a-f]{6})$/i);
  if (!match) return `rgba(198,168,106,${alpha})`;
  const intValue = Number.parseInt(match[1], 16);
  const red = (intValue >> 16) & 255;
  const green = (intValue >> 8) & 255;
  const blue = intValue & 255;
  return `rgba(${red},${green},${blue},${alpha})`;
}

function normalizeColorValue(value, fallback = "") {
  const raw = String(value || "").trim();
  const short = raw.match(/^#?([0-9a-f]{3})$/i);
  if (short) {
    return `#${short[1].split("").map((char) => `${char}${char}`).join("")}`.toLowerCase();
  }
  const full = raw.match(/^#?([0-9a-f]{6})$/i);
  if (full) return `#${full[1].toLowerCase()}`;
  // Farbwerte aus Karten-/Statistikmetadaten kommen gelegentlich als
  // achtstelliger RGBA-Hexcode. Canvas-Füllungen dieser App arbeiten zentral
  // mit RGB plus separatem Alpha; darum wird hier nur der RGB-Anteil
  // normalisiert, statt den Wert später als ungültig zu verwerfen.
  const rgba = raw.match(/^#?([0-9a-f]{6})[0-9a-f]{2}$/i);
  if (rgba) return `#${rgba[1].toLowerCase()}`;
  return fallback;
}

function isEarthMapDarkMode() {
  return document.body.classList.contains("earthmap-theme-dark");
}

function getMapLayerFillColor(value) {
  const color = normalizeColorValue(value, "");
  if (!isEarthMapDarkMode()) return color;
  if (!color || color.toLowerCase() === DEFAULT_LAYER_FILL_COLOR.toLowerCase()) return DARK_MAP_SELECTED_COLOR;
  return color;
}

function getMapBoundaryColor(value) {
  const color = normalizeColorValue(value, "");
  if (!isEarthMapDarkMode()) return color;
  if (!color || color.toLowerCase() === DEFAULT_LAYER_OUTLINE_COLOR.toLowerCase()) return DARK_MAP_BOUNDARY_COLOR;
  return color;
}

function normalizeWikidataId(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const match = raw.match(/(?:^|\/)(Q\d+)(?:$|[/?#])/i) || raw.match(/\bQ\d+\b/i);
  return match ? match[1].toUpperCase() : raw.toUpperCase();
}

function normalizeProjectIconName(value) {
  const raw = String(value || "").trim();
  return /^[a-z0-9-]+:[a-z0-9-]+$/i.test(raw) ? raw.toLowerCase() : "mdi:folder";
}

function getIconifyPreviewUrl(iconName, color = "#9a6419", size = 24) {
  const normalizedName = normalizeProjectIconName(iconName);
  if (normalizedName === "mdi:folder") {
    const fill = normalizeColorValue(color, "#9a6419") || "#9a6419";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Number(size)}" height="${Number(size)}" viewBox="0 0 24 24"><path fill="${fill}" d="M10 4H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8z"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  const [prefix, ...nameParts] = normalizedName.split(":");
  const iconPath = nameParts.join(":");
  const normalizedColor = encodeURIComponent(normalizeColorValue(color, "#9a6419") || "#9a6419");
  return `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(iconPath)}.svg?height=${size}&color=${normalizedColor}`;
}

function isNeutralPaletteColor(color) {
  const normalized = normalizeColorValue(color);
  if (!normalized) return true;
  const intValue = Number.parseInt(normalized.slice(1), 16);
  const red = (intValue >> 16) & 255;
  const green = (intValue >> 8) & 255;
  const blue = intValue & 255;
  const spread = Math.max(red, green, blue) - Math.min(red, green, blue);
  const isBlackish = red <= 20 && green <= 20 && blue <= 20;
  const isWhitish = red >= 235 && green >= 235 && blue >= 235;
  return isBlackish || isWhitish || spread <= 10;
}

function collectProjectPaletteColors(project = getActiveProject(), extraColors = []) {
  const palette = [];
  const seen = new Set();
  const pushColor = (value) => {
    const normalized = normalizeColorValue(value);
    if (!normalized || isNeutralPaletteColor(normalized) || seen.has(normalized)) return;
    seen.add(normalized);
    palette.push(normalized);
  };

  // Farbregel: Earth Map unterscheidet wie TimeMap freie Farbwahl von
  // Projektfarben. Die Palette sammelt deshalb nur Farben, die im aktuellen
  // Projekt bereits semantisch verwendet werden, statt globale Appfarben
  // ungezielt anzubieten.
  pushColor(DEFAULT_LAYER_FILL_COLOR);
  pushColor(DEFAULT_LAYER_OUTLINE_COLOR);
  pushColor(DARK_MAP_SPECIAL_HIGHLIGHT_COLOR);
  (project?.classification?.breaks || []).forEach((entry) => pushColor(entry?.color));
  (project?.libraryFolders || []).forEach((folder) => {
    getLibraryFolderItems(folder).forEach((item) => {
      pushColor(item?.display?.color);
      pushColor(item?.display?.outlineColor);
    });
  });
  (Array.isArray(extraColors) ? extraColors : [extraColors]).forEach(pushColor);
  return palette.slice(0, 12);
}

function formatDateTime(value) {
  if (!value) return "";
  try {
    return new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
  } catch {
    return value;
  }
}

function slugifyFilename(value, fallback = "earth-map") {
  const slug = String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || fallback;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function markDisplayLayerPending(layer) {
  if (!layer?.id) return;
  state.pendingDisplayLayerIds.add(layer.id);
}

function applyPendingDisplayLayerChanges() {
  const project = getActiveProject();
  const pendingIds = state.pendingDisplayLayerIds;
  if (!project || !pendingIds?.size) return false;
  const layers = Array.isArray(project.dataLayers) ? project.dataLayers : [];
  const affectedLayers = layers.filter((layer) => pendingIds.has(layer.id));
  if (!affectedLayers.length) {
    pendingIds.clear();
    return false;
  }
  pendingIds.clear();
  requestPreviewDataLayerSync();
  return true;
}

function refreshDataLayerDisplayStyles(layer) {
  if (!layer || !Array.isArray(layer.valueMatches)) return false;
  let changed = false;
  layer.valueMatches.forEach((match) => {
    const displayStyle = getDataLayerMatchDisplayStyle(layer, match);
    const nextFill = displayStyle.fill || "";
    const nextOutline = displayStyle.outline || "";
    if (match.fill !== nextFill) {
      match.fill = nextFill;
      changed = true;
    }
    if (match.outline !== nextOutline) {
      match.outline = nextOutline;
      changed = true;
    }
  });
  return changed;
}

function refreshActiveProjectDataLayerDisplayStyles() {
  const project = getActiveProject();
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  let changed = false;
  layers.forEach((layer) => {
    if (layer?.kind !== "gearbox-data-layer") return;
    changed = refreshDataLayerDisplayStyles(layer) || changed;
  });
  if (changed) persistProjects();
  return changed;
}

function reloadActiveProjectFromStorageForRender(options = {}) {
  const activeProjectId = state.activeProjectId;
  const activeEditorItemId = state.activeEditorItemId;
  const activeChapterKey = state.activeEditorChapterKey;
  const hydrateNow = state.previewDataLayerSyncHydrateNow === true;
  state.previewDataLayerSyncHydrateNow = false;
  if (options.skipStorageReload !== true) {
    state.projects = loadProjects();
    state.activeProjectId = state.projects.some((project) => project.id === activeProjectId)
      ? activeProjectId
      : loadActiveProjectId(state.projects);
    state.activeEditorItemId = activeEditorItemId;
    state.activeEditorChapterKey = activeChapterKey;
  }
  const project = getActiveProject();
  if (project && options.skipSavedSearchHydration !== true) {
    rehydrateSavedSearchLayers(project, {
      persist: false,
      refreshExisting: true,
      forceHydration: hydrateNow,
      hydrateDelay: hydrateNow ? 0 : undefined,
    });
  }
  return project;
}

function rebuildProjectDataLayerForRender(layer) {
  if (!layer || layer.kind !== "gearbox-data-layer") return false;
  if (layer.origin === "search") {
    rebuildSearchResultDataLayerMatches(layer);
    const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
    const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
    // Gespeicherte Suchkarten können nach einem Reload zunächst gar keine
    // Matches besitzen. Dann reicht die alte Prüfung auf "kaputte Matches"
    // nicht aus: Auch "noch keine zeichnungsfähigen Matches" muss die
    // Hydration starten, sonst bleiben mehrere sichtbare Suchreihen leer.
    if (rows.length && drawableMatches.length < rows.length) {
      scheduleSearchResultLayerHydration(layer, { delay: 40 });
    }
  } else {
    rebuildGearBoxDataLayerMatches(layer);
    if ((layer.valueMatches || []).some((match) => !hasDrawableBoundaryFeature(match?.feature))) {
      scheduleGearBoxLayerGeometryHydration(layer, { force: true });
    }
  }
  refreshDataLayerDisplayStyles(layer);
  return true;
}

function rebuildActiveProjectDataLayersForRender() {
  const project = getActiveProject();
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  let changed = false;
  layers.forEach((layer) => {
    if (layer?.visible === false) return;
    changed = rebuildProjectDataLayerForRender(layer) || changed;
  });
  if (changed) persistProjects();
  return changed;
}

function prepareProjectDataLayerRenderReload(layers = []) {
  const activeLayers = layers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false);
  if (!activeLayers.length) return 0;
  const reloadSerial = state.projectDataLayerReloadSerial + 1;
  state.projectDataLayerReloadSerial = reloadSerial;
  // Vollreload-Regel: Sobald die Renderansicht betreten wird, gehören alte
  // Such-/Statistik-Jobs nicht mehr zur Wahrheit. Sie werden aus der Queue
  // entfernt und laufende Jobs über Serial/Revision entwertet. Nur die
  // Engine-Grundlayer bleiben unberührt.
  pauseEarthMapBackgroundTasks();
  removeEarthMapBackgroundTasksByKeyPrefix(["search-layer-hydrate-", "gearbox-hydrate-"]);
  activeLayers.forEach((layer) => {
    layer._projectDataLayerReloadSerial = reloadSerial;
    if (layer.origin === "search") {
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
      layer._searchGeometryHydrationQueued = false;
      layer._searchGeometryHydrationPending = false;
      layer._searchHydrationRevision = (layer._searchHydrationRevision || 0) + 1;
      layer._searchHydrationScheduleToken = "";
      layer._searchHydrationActiveToken = "";
      layer._searchHydrationLastMatched = drawableMatches.length;
      layer._searchHydrationLastMissing = Math.max(0, rows.length - drawableMatches.length);
      // Renderwechsel darf kein Abriss sein: vorhandene, bereits aufgelöste
      // Boundary-Geometrien bleiben stehen. Nur fehlende Zeilen werden
      // danach hydratisiert. Das verhindert die leere Zwischenlage
      // "gespeicherte Zeilen · 0/0 drawable" bei größeren Suchkarten.
      layer.valueMatches = drawableMatches;
      layer.matchPreview = {
        ...(layer.matchPreview || {}),
        headers: layer.table?.headers || [],
        rowCount: rows.length,
        matched: drawableMatches.length,
        missing: rows
          .filter((row) => !drawableMatches.some((match) => doesSearchResultMatchRow(match, row)))
          .slice(0, 12)
          .map((row) => row.boundary_key || row.boundary_label || "—"),
        pending: drawableMatches.length < rows.length,
      };
    } else {
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
      layer._gearBoxGeometryHydrationPending = false;
      layer._gearBoxGeometryHydrationLastAttemptAt = 0;
      layer._gearBoxHydrationRevision = (layer._gearBoxHydrationRevision || 0) + 1;
      layer.valueMatches = drawableMatches;
      layer.matchPreview = {
        ...(layer.matchPreview || {}),
        headers: layer.table?.headers || [],
        rowCount: rows.length,
        matched: drawableMatches.length,
        pending: drawableMatches.length < rows.length,
      };
    }
  });
  state.backgroundTaskRunning = false;
  return reloadSerial;
}

function reloadVisibleProjectDataLayersForRender(project = getActiveProject(), options = {}) {
  const layers = Array.isArray(project?.dataLayers)
    ? project.dataLayers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false)
    : [];
  if (!layers.length) return false;
  const reloadSerial = options.reloadSerial || prepareProjectDataLayerRenderReload(layers);
  let searchDelay = Number.isFinite(Number(options.searchDelay)) ? Math.max(0, Number(options.searchDelay)) : 0;
  layers.forEach((layer) => {
    // Renderwechsel-Regel: Die Projektkarten sind die fachliche Darstellung,
    // die Engine-Grundlayer nur der Hintergrund. Beim Wechsel in den Renderer
    // werden daher alle sichtbaren Projektkarten neu an ihre Tabellen und
    // Boundary-Geometrien gekoppelt; so hängt die Anzeige nicht mehr an
    // schwer durchschaubaren Pending-/Cache-Bedingungen.
    if (layer.origin === "search") {
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
      const needsGeometryHydration = rows.length && drawableMatches.length < rows.length;
      if (needsGeometryHydration) {
        scheduleSearchResultLayerHydration(layer, {
          force: options.force === true,
          delay: searchDelay,
          reloadSerial,
        });
        searchDelay += 110;
      } else {
        layer._searchHydrationLastMatched = drawableMatches.length;
        layer._searchHydrationLastMissing = 0;
        layer.matchPreview = {
          ...(layer.matchPreview || {}),
          headers: layer.table?.headers || [],
          rowCount: rows.length,
          matched: drawableMatches.length,
          missing: [],
          pending: false,
        };
      }
    } else {
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
      if (rows.length && drawableMatches.length < rows.length) {
        scheduleGearBoxLayerGeometryHydration(layer, {
          force: options.force === true,
          reloadSerial,
        });
      } else {
        layer.matchPreview = {
          ...(layer.matchPreview || {}),
          headers: layer.table?.headers || [],
          rowCount: rows.length,
          matched: drawableMatches.length,
          pending: false,
        };
      }
    }
  });
  ensureVisibleSearchLayersHydratedForRender(project, {
    reloadSerial,
    attempts: 8,
  });
  return true;
}

function ensureVisibleSearchLayersHydratedForRender(project = getActiveProject(), options = {}) {
  const reloadSerial = Number(options.reloadSerial) || state.projectDataLayerReloadSerial || 0;
  const attempt = Number(options.attempt) || 0;
  const maxAttempts = Number.isFinite(Number(options.attempts)) ? Math.max(1, Number(options.attempts)) : 6;
  const layers = Array.isArray(project?.dataLayers)
    ? project.dataLayers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.origin === "search" && layer.visible !== false)
    : [];
  if (!layers.length) return false;
  const incompleteLayers = layers.filter((layer) => {
    if (layer.visible === false) return false;
    if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return false;
    const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
    if (!rows.length) return false;
    const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
    return drawableMatches.length < rows.length;
  });
  if (!incompleteLayers.length) {
    syncMapLibreSearchHighlight({ syncAdmin1: false });
    renderMapHarmonyDiagnostics();
    return true;
  }
  if (attempt >= maxAttempts) {
    renderMapHarmonyDiagnostics();
    return false;
  }
  const delay = Math.min(2200, 520 + attempt * 360);
  window.setTimeout(() => {
    const now = Date.now();
    const stillIncomplete = incompleteLayers.filter((layer) => {
      if (layer.visible === false) return false;
      if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return false;
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
      return rows.length && drawableMatches.length < rows.length;
    });
    stillIncomplete.forEach((layer, index) => {
      const lastActivityAt = Math.max(
        Number(layer._searchHydrationScheduledAt) || 0,
        Number(layer._searchHydrationLastRunAt) || 0,
        Number(layer._searchHydrationPausedAt) || 0,
      );
      const looksStale = !lastActivityAt || now - lastActivityAt > 2600;
      if ((layer._searchGeometryHydrationPending || layer._searchGeometryHydrationQueued) && !looksStale) return;
      scheduleSearchResultLayerHydration(layer, {
        force: true,
        delay: index * 90,
        reloadSerial,
      });
    });
    syncMapLibreSearchHighlight({ syncAdmin1: false });
    renderMapHarmonyDiagnostics();
    ensureVisibleSearchLayersHydratedForRender(project, {
      reloadSerial,
      attempts: maxAttempts,
      attempt: attempt + 1,
    });
  }, delay);
  return true;
}

function isEarthMapPreviewMode() {
  return !ui.globeApp?.classList.contains("workspace-mode-details");
}

function flushPreviewDataLayerSync({ forceReinstall = false, reloadActiveLayers = false } = {}) {
  if (!state.previewDataLayerSyncRequested && !forceReinstall) return false;
  if (!isEarthMapPreviewMode()) return false;
  const map = mapLibreEngineState.map;
  if (!map || !map.isStyleLoaded?.()) {
    window.setTimeout(() => flushPreviewDataLayerSync({ forceReinstall: true }), 160);
    return false;
  }
  state.previewDataLayerSyncRequested = false;
  // Editor-Änderungen werden bewusst erst beim Rückwechsel in die Karte
  // vollständig aus dem Projektordner rekonstruiert: Tabellenzeilen werden
  // erneut gematcht, Styles erneut auf Matches projiziert und die MapLibre-
  // Source neu installiert. Der Button "Änderungen übernehmen" ist damit ein
  // echter Commit und kein bloßes Formular-Update.
  let shouldHydrateSearchNow = state.previewDataLayerSyncHydrateNow === true || reloadActiveLayers === true;
  let renderReloadSerial = 0;
  const resync = () => {
    const forceSearchHydration = shouldHydrateSearchNow;
    shouldHydrateSearchNow = false;
    map.resize?.();
    reloadActiveProjectFromStorageForRender({
      skipSavedSearchHydration: reloadActiveLayers === true,
      skipStorageReload: reloadActiveLayers === true,
    });
    rebuildActiveProjectDataLayersForRender();
    if (reloadActiveLayers === true) {
      if (!renderReloadSerial) {
        const project = getActiveProject();
        const layers = Array.isArray(project?.dataLayers)
          ? project.dataLayers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false)
          : [];
        renderReloadSerial = prepareProjectDataLayerRenderReload(layers);
      }
      reloadVisibleProjectDataLayersForRender(getActiveProject(), {
        force: forceSearchHydration,
        searchDelay: forceSearchHydration ? 0 : 120,
        reloadSerial: renderReloadSerial,
      });
    } else {
      hydrateVisibleSavedSearchLayers(getActiveProject(), {
        force: forceSearchHydration,
        delay: forceSearchHydration ? 0 : 120,
      });
    }
    syncMapLibreSearchHighlight({ syncAdmin1: false, forceReinstall: true });
    orderMapLibreReadableBoundaryLayers();
    renderMapHarmonyDiagnostics();
  };
  window.requestAnimationFrame?.(resync);
  window.setTimeout(resync, 120);
  window.setTimeout(resync, 420);
  return true;
}

function requestPreviewDataLayerSync({ forceNow = false } = {}) {
  state.previewDataLayerSyncRequested = true;
  if (forceNow || isEarthMapPreviewMode()) {
    flushPreviewDataLayerSync({ forceReinstall: true });
  }
}

function requestProjectDataLayerSync({ forceNow = false } = {}) {
  // Projektwechsel-Regel: Die Suchzeile ist eine temporäre Live-Anzeige.
  // Gespeicherte Such-/Statistikkarten gehören dagegen zum aktiven
  // Projektordner. Beim Wechsel des aktiven Projekts darf ein altes
  // Live-Suchergebnis deshalb nicht im Renderkanal stehen bleiben.
  state.mapSearchHighlight = null;
  state.previewDataLayerSyncHydrateNow = true;
  ui.mapSearchInput?.classList.remove("has-search-error");
  ui.mapSearchInput?.removeAttribute("title");
  syncSaveSearchLayerButton();
  removeMapLibreSearchHighlightLayer();
  requestPreviewDataLayerSync({ forceNow });
}

function requestThemeDataLayerSync({ forceNow = false } = {}) {
  // Theme-Regel: Hell/Dunkel verändert nur die Darstellung, nicht den
  // fachlichen Zustand. Deshalb bleiben aktives Projekt und Live-Suche
  // erhalten; die thematischen Layer werden aber wie nach einem Commit neu
  // aus Projekt- und Suchdaten installiert.
  state.previewDataLayerSyncHydrateNow = true;
  requestPreviewDataLayerSync({ forceNow });
}

function setWorkspaceMode(mode) {
  ui.globeApp.classList.toggle("workspace-mode-details", mode === "details");
  ui.globeApp.classList.toggle("workspace-mode-preview", mode !== "details");
  if (mode === "details") setDetailsLayoutMode(state.detailsLayoutMode);
  if (mode !== "details") {
    window.requestAnimationFrame?.(() => {
      applyPendingDisplayLayerChanges();
      state.previewDataLayerSyncHydrateNow = true;
      flushPreviewDataLayerSync({ forceReinstall: true, reloadActiveLayers: true });
    });
  }
}

function isNarrowDetailsViewport() {
  return window.matchMedia("(max-width: 900px)").matches;
}

function normalizeDetailsLayoutMode(mode) {
  if (isNarrowDetailsViewport()) return mode === "editor" ? "editor" : "browser";
  return ["normal", "browser", "editor"].includes(mode) ? mode : "normal";
}

function setDetailsLayoutMode(mode) {
  const normalizedMode = normalizeDetailsLayoutMode(mode);
  state.detailsLayoutMode = normalizedMode;
  ui.globeApp?.classList.toggle("details-layout-normal", normalizedMode === "normal");
  ui.globeApp?.classList.toggle("details-layout-browser", normalizedMode === "browser");
  ui.globeApp?.classList.toggle("details-layout-editor", normalizedMode === "editor");
}

function cycleDetailsLayoutMode() {
  if (isNarrowDetailsViewport()) {
    setDetailsLayoutMode(state.detailsLayoutMode === "browser" ? "editor" : "browser");
    return;
  }
  const order = ["normal", "browser", "normal", "editor"];
  state.detailsLayoutStep = (state.detailsLayoutStep + 1) % order.length;
  setDetailsLayoutMode(order[state.detailsLayoutStep]);
}

function setBrowserActionsMenuOpen(isOpen) {
  state.browserActionsMenuOpen = Boolean(isOpen);
  if (ui.browserActionsMenu) ui.browserActionsMenu.hidden = !state.browserActionsMenuOpen;
  ui.browserActionsMenuButton?.setAttribute("aria-expanded", state.browserActionsMenuOpen ? "true" : "false");
}

function setMenuOpen(isOpen) {
  if (isOpen) {
    ui.sideMenu.querySelectorAll("details[open]").forEach((details) => {
      details.open = false;
    });
  }
  ui.sideMenu.classList.toggle("is-open", isOpen);
  ui.sideMenu.setAttribute("aria-hidden", String(!isOpen));
  ui.sideMenu.inert = !isOpen;
  ui.menuOverlay.hidden = !isOpen;
  ui.menuButton.setAttribute("aria-expanded", String(isOpen));
}

function setExportMenuOpen(isOpen) {
  if (ui.exportMenu) ui.exportMenu.hidden = !isOpen;
  ui.exportProjectButton?.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    // Manche eingebettete Browser blockieren Vollbild; die UI bleibt dann einfach unverändert.
  }
}

function updateFullscreenButtonState() {
  ui.fullscreenButton?.classList.toggle("is-active", Boolean(document.fullscreenElement));
}

function setViewToolsDrawerOpen(isOpen) {
  state.viewToolsDrawerOpen = Boolean(isOpen);
  ui.viewToolsDrawer?.classList.toggle("is-open", state.viewToolsDrawerOpen);
  if (ui.viewToolsDrawerPanel) {
    if (viewToolsDrawerCloseTimer) {
      window.clearTimeout(viewToolsDrawerCloseTimer);
      viewToolsDrawerCloseTimer = null;
    }
    ui.viewToolsDrawerPanel.classList.remove("is-closing");
    if (state.viewToolsDrawerOpen) {
      ui.viewToolsDrawerPanel.hidden = false;
    } else if (!ui.viewToolsDrawerPanel.hidden) {
      ui.viewToolsDrawerPanel.classList.add("is-closing");
      viewToolsDrawerCloseTimer = window.setTimeout(() => {
        ui.viewToolsDrawerPanel.hidden = true;
        ui.viewToolsDrawerPanel.classList.remove("is-closing");
        viewToolsDrawerCloseTimer = null;
      }, 190);
    }
  }
  ui.viewToolsDrawerTab?.setAttribute("aria-expanded", state.viewToolsDrawerOpen ? "true" : "false");
}

function syncViewToolsControls() {
  if (ui.projectionToggle) {
    const isFlatMap = state.mapProjectionMode === MAP_PROJECTION_FLAT;
    ui.projectionToggle.setAttribute("aria-pressed", "false");
    ui.projectionToggle.classList.remove("is-active");
    ui.projectionToggle.setAttribute("aria-label", isFlatMap ? "Zur Globusansicht wechseln" : "Zur Kartenansicht wechseln");
    const label = ui.projectionToggle.querySelector(".app-view-drawer-option-label");
    if (label) label.textContent = isFlatMap ? "Globusansicht" : "Kartenansicht";
  }
  ui.graticuleToggle?.setAttribute("aria-pressed", state.showGraticule === true ? "true" : "false");
  ui.graticuleToggle?.classList.toggle("is-active", state.showGraticule === true);
  ui.admin1Toggle?.setAttribute("aria-pressed", state.showAdmin1Boundaries === true ? "true" : "false");
  ui.admin1Toggle?.classList.toggle("is-active", state.showAdmin1Boundaries === true);
  if (ui.reliefToggle) {
    ui.reliefToggle.disabled = !mapLibreEngineState.active;
    ui.reliefToggle.setAttribute("aria-pressed", String(showTerrainRelief));
    ui.reliefToggle.classList.toggle("is-active", showTerrainRelief);
  }
}

function applyMapLibreProjection() {
  const map = mapLibreEngineState.map;
  if (!map || typeof map.setProjection !== "function") return;
  // Architekturregel: Theme und Kartenart sind getrennte Zustände. MapLibre
  // setzt beim Stylewechsel die Projektion zurück; deshalb wird die gewünschte
  // Ansicht zentral nach jedem Initial- und Restyle-Vorgang erneut angewendet.
  const projectionType = state.mapProjectionMode === MAP_PROJECTION_FLAT ? "mercator" : "globe";
  try {
    map.setProjection({ type: projectionType });
  } catch (error) {
    mapLibreEngineState.status = projectionType === "globe" ? "ready-no-globe-projection" : "ready-no-map-projection";
    mapLibreEngineState.error = error?.message || String(error);
  }
}

function setMapProjectionMode(mode) {
  state.mapProjectionMode = mode === MAP_PROJECTION_FLAT ? MAP_PROJECTION_FLAT : MAP_PROJECTION_GLOBE;
  syncViewToolsControls();
  persistViewSettings();
  applyMapLibreProjection();
  syncMapLibreCamera();
  renderGlobe();
}

function toggleMapProjectionMode() {
  setMapProjectionMode(state.mapProjectionMode === MAP_PROJECTION_FLAT ? MAP_PROJECTION_GLOBE : MAP_PROJECTION_FLAT);
}

function setGraticuleVisible(isVisible) {
  state.showGraticule = Boolean(isVisible);
  syncViewToolsControls();
  persistViewSettings();
  syncMapLibreGraticule();
  renderGlobe();
}

function setAdmin1BoundariesVisible(isVisible) {
  state.showAdmin1Boundaries = Boolean(isVisible);
  syncViewToolsControls();
  persistViewSettings();
  syncMapLibreAdmin1Visibility();
  void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
  renderGlobe();
}

function setTheme(theme, persist = true, { render = true } = {}) {
  const isDark = theme === "dark";
  document.body.classList.toggle("earthmap-theme-dark", isDark);
  ui.themeToggleButton?.setAttribute("aria-pressed", isDark ? "true" : "false");
  ui.themeToggleButton?.setAttribute("aria-label", isDark ? "Hellen Modus aktivieren" : "Dunklen Modus aktivieren");
  if (ui.themeToggleIcon) {
    ui.themeToggleIcon.src = isDark
      ? "../assets/icons/globus/boxicons/sun-bright-ffb347.svg"
      : "../assets/icons/globus/material-symbols-light/dark-mode-rounded-213633.svg";
  }
  if (ui.menuButtonIcon) {
    ui.menuButtonIcon.src = isDark
      ? "../assets/icons/globus/material-symbols/menu-ffb347.svg"
      : "../assets/icons/globus/material-symbols/menu-213633.svg";
  }
  syncMapLibreTheme();
  if (mapLibreEngineState.map) {
    requestThemeDataLayerSync({ forceNow: true });
  }
  if (render && ui.globeCanvas) renderGlobe();
  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (error) {
      console.warn("EarthMap theme preference could not be saved", error);
    }
  }
}

function getStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch (error) {
    return "light";
  }
}

function toggleTheme() {
  setTheme(document.body.classList.contains("earthmap-theme-dark") ? "light" : "dark");
}

function getEarthMapExportTitle() {
  return getActiveProject()?.title || "Globus";
}

function getLiveRenderBackgroundColor() {
  let element = ui.globe;
  while (element) {
    const color = window.getComputedStyle(element).backgroundColor;
    if (color && color !== "rgba(0, 0, 0, 0)" && color !== "transparent") return color;
    element = element.parentElement;
  }
  return window.getComputedStyle(document.body).backgroundColor || "#fff";
}

function getEarthMapLivePngBlob() {
  return new Promise((resolve, reject) => {
    const baseCanvas = webglState.ready ? webglState.canvas : ui.globeCanvas;
    if (!baseCanvas?.width || !baseCanvas?.height) {
      reject(new Error("png-export-empty"));
      return;
    }

    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = baseCanvas.width;
    exportCanvas.height = baseCanvas.height;
    const exportCtx = exportCanvas.getContext("2d");
    exportCtx.fillStyle = getLiveRenderBackgroundColor();
    exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);

    // PNG-Regel: PNG ist ein Abbild der aktuellen Live-Ansicht. Bei WebGL
    // besteht diese Ansicht aus zwei Canvas-Ebenen: Kugel/Grundkarte unten und
    // 2D-Annotationen/Suchmarkierungen oben. Beide Ebenen werden hier bewusst
    // zusammengeführt, damit Export und Bildschirmbild deckungsgleich bleiben.
    if (webglState.ready) exportCtx.drawImage(webglState.canvas, 0, 0, exportCanvas.width, exportCanvas.height);
    exportCtx.drawImage(ui.globeCanvas, 0, 0, exportCanvas.width, exportCanvas.height);

    exportCanvas.toBlob((pngBlob) => {
      if (pngBlob) resolve(pngBlob);
      else reject(new Error("png-export-empty"));
    }, "image/png");
  });
}

async function exportEarthMapPng() {
  // PNG-Regel: Anders als der HTML-Export ist PNG ein Abbild der aktuellen
  // Live-Ansicht. Es übernimmt also Zoom, Ausschnitt, Theme-Farben und gerade
  // sichtbare Suchmarkierungen exakt aus dem Renderfenster.
  renderGlobe();
  const blob = await getEarthMapLivePngBlob();
  downloadBlob(blob, `${slugifyFilename(getEarthMapExportTitle(), "earth-map")}.png`);
}

function cloneCoordinatesForExport(coordinates) {
  if (!Array.isArray(coordinates)) return [];
  if (typeof coordinates[0] === "number") {
    return [Number(coordinates[0]) || 0, Number(coordinates[1]) || 0];
  }
  return coordinates.map(cloneCoordinatesForExport);
}

function cloneGeometryForExport(geometry) {
  if (!geometry || typeof geometry !== "object") return null;
  if (geometry.type === "GeometryCollection") {
    return {
      type: "GeometryCollection",
      geometries: (geometry.geometries || []).map(cloneGeometryForExport).filter(Boolean),
    };
  }
  return {
    type: geometry.type,
    coordinates: cloneCoordinatesForExport(geometry.coordinates),
  };
}

function cloneFeatureForExport(feature) {
  const geometry = cloneGeometryForExport(feature?.geometry || feature);
  return geometry ? { type: "Feature", properties: {}, geometry } : null;
}

function cloneFeatureCollectionForExport(geojson) {
  if (geojson?.type === "FeatureCollection") {
    return {
      type: "FeatureCollection",
      features: (geojson.features || []).map(cloneFeatureForExport).filter(Boolean),
    };
  }
  const feature = cloneFeatureForExport(geojson);
  return { type: "FeatureCollection", features: feature ? [feature] : [] };
}

function cloneFeatureForGeoJsonExport(feature, extraProperties = {}) {
  const geometry = cloneGeometryForExport(feature?.geometry || feature);
  if (!geometry) return null;
  return {
    type: "Feature",
    properties: {
      ...(feature?.properties || {}),
      ...extraProperties,
    },
    geometry,
  };
}

function getGeoJsonExportFeatures(item) {
  if (item?.boundarySet?.features?.length) {
    return item.boundarySet.features
      .map((feature) => ({
        type: "Feature",
        properties: {
          ...(feature.properties || {}),
          ziselin_id: feature.id,
          name: feature.name,
          wikidata_id: feature.wikidata_id || "",
        },
        geometry: feature.geometry,
      }))
      .filter((feature) => feature.geometry);
  }
  const archiveKey = item?.boundarySet?.geometryStorage?.key;
  if (archiveKey && state.boundarySetFeatureCache.has(archiveKey)) {
    return (state.boundarySetFeatureCache.get(archiveKey) || [])
      .map((feature) => ({
        type: "Feature",
        properties: {
          ...(feature.properties || {}),
          ziselin_id: feature.id,
          name: feature.name,
          wikidata_id: feature.wikidata_id || "",
        },
        geometry: feature.geometry,
      }))
      .filter((feature) => feature.geometry);
  }
  const provider = item?.geometryRef?.provider || "";
  if (provider === "natural-earth" || item?.source === "Natural Earth") {
    const feature = getNaturalEarthCountryFeatureByIso3(item.geometryRef?.iso3 || item.iso3);
    return feature ? [feature] : [];
  }
  return getRenderableBoundaryFeatures(item);
}

function getSubfolderItemEntries(project, folderType, subfolderId) {
  if (!project || !subfolderId) return [];
  if (folderType === "project-layers") {
    return getProjectSubfolderItems(project, subfolderId);
  }
  const folder = getLibraryFolder(project, folderType);
  const subfolder = (folder?.subfolders || []).find((candidate) => candidate.id === subfolderId);
  return (subfolder?.items || []).map((item) => ({ item, folderType }));
}

function getHighestResolutionEarthMapExportLand(project) {
  if (!shouldRenderContinentalBaseMap(project)) {
    return { type: "FeatureCollection", features: [] };
  }

  const countries = getNaturalEarthCountryDataset();
  // Exportregel: Die HTML-Publikationsfassung darf nicht vom gerade sichtbaren
  // Tile-/Zoomzustand abhängen. Wenn die 10m-Weltgrundlage geladen ist, wird
  // sie vollständig serialisiert; nur falls sie fehlt, greifen wir auf den
  // interaktiven Arbeitsstand zurück.
  if (countries.detail === "10m" && countries.features?.length) {
    return { type: "FeatureCollection", features: countries.features };
  }

  return getInteractiveNaturalEarthSource()
    || activeNaturalEarthSource
    || mapLibreEngineState.fullLandGeoJson
    || window.GlobusRegionalLandSurface
    || getMapLibrePilotLandDataset()?.geojson
    || { type: "FeatureCollection", features: [] };
}

function getEarthMapSearchExportHighlights() {
  const highlight = state.mapSearchHighlight;
  const selectedFeatures = Array.isArray(highlight?.selectedFeatures)
    ? highlight.selectedFeatures
    : [highlight?.countryFeature].filter(Boolean);
  const focusFeatures = Array.isArray(highlight?.focusFeatures)
    ? highlight.focusFeatures
    : [highlight?.provinceFeature].filter(Boolean);
  const contextColor = getMapSearchSelectedAreaColor();
  const contextOutlineColor = getMapSearchSelectedOutlineColor();
  const focusColor = getMapSearchSpecialHighlightColor();
  const focusOutlineColor = getMapSearchSpecialOutlineColor();

  // Exportregel: Suchmarkierungen sind kein gespeicherter Projektlayer, gehören
  // aber zum aktuellen Darstellungszustand. Für den HTML-Export werden sie
  // deshalb separat serialisiert und im Minimalviewer über den Projektkarten
  // gezeichnet.
  return [
    ...selectedFeatures.map((feature, index) => {
      const featureCollection = cloneFeatureCollectionForExport(feature);
      return {
        role: "context",
        fillMode: index > 0 ? "diagonal-hatch" : "solid",
        color: contextColor,
        outlineColor: contextOutlineColor,
        feature: featureCollection,
        samples: createLandSamples(extractLandRings(featureCollection), 0.55),
      };
    }),
    ...focusFeatures.map((feature) => {
      const featureCollection = cloneFeatureCollectionForExport(feature);
      return {
        role: "focus",
        fillMode: "solid",
        color: focusColor,
        outlineColor: focusOutlineColor,
        feature: featureCollection,
        samples: createLandSamples(extractLandRings(featureCollection), 0.55),
      };
    }),
  ].filter((entry) => entry.feature?.features?.length);
}

function getEarthMapWaterFeatureCollectionForExport() {
  const features = [
    ...(window.EarthMapNaturalEarthLakes10m?.features || []),
    ...(window.EarthMapNaturalEarthEnclosedSeas10m?.features || []),
  ];
  return { type: "FeatureCollection", features };
}

function buildSubfolderGeoJsonExport(project, folderType, subfolder) {
  const folder = folderType === "project-layers"
    ? { type: "project-layers", title: "Projektkarten" }
    : getLibraryFolder(project, folderType);
  const entries = getSubfolderItemEntries(project, folderType, subfolder?.id);
  const features = [];

  // Exportregel: Unterordner werden als Standard-GeoJSON exportiert. Ziselin-
  // Metadaten werden vorerst in properties geschrieben, damit GIS-Tools die
  // Datei direkt öffnen können. Welche fachlichen Attribute dauerhaft in den
  // Export gehören, schärfen wir später am Boundary-Set-Standard nach.
  entries.forEach(({ item, folderType: itemFolderType }, itemIndex) => {
    const classification = item.boundarySet || item.classification || {};
    getGeoJsonExportFeatures(item).forEach((feature, featureIndex) => {
      const cloned = cloneFeatureForGeoJsonExport(feature, {
        ziselin_project_id: project.id,
        ziselin_project_title: project.title,
        ziselin_subfolder_id: subfolder.id,
        ziselin_subfolder_title: subfolder.title,
        ziselin_folder_type: itemFolderType || folderType,
        ziselin_folder_title: getLibraryFolder(project, itemFolderType || folderType)?.title || folder.title || "",
        ziselin_layer_id: item.id,
        ziselin_layer_name: item.name,
        ziselin_layer_source: item.source || "",
        ziselin_layer_detail: item.detail || "",
        ziselin_layer_license: item.license || "",
        ziselin_layer_color: item.display?.color || "",
        ziselin_layer_outline_color: item.display?.outlineColor || "",
        ziselin_type: classification.type || "",
        ziselin_rank: classification.rank ?? "",
        ziselin_sovereignty_status: classification.sovereignty_status || "",
        ziselin_constitutional_status: classification.constitutional_status || "",
        ziselin_relation_to_parent: classification.relation_to_parent || "",
        ziselin_parent_id: classification.parent_id || "",
        ziselin_geometry_scope: classification.geometry_scope || "",
        ziselin_item_index: itemIndex,
        ziselin_feature_index: featureIndex,
      });
      if (cloned) features.push(cloned);
    });
  });

  return {
    type: "FeatureCollection",
    name: subfolder?.title || "Unterordner",
    properties: {
      ziselin_schema: "earthmap-subfolder-export-v1",
      exported_at: new Date().toISOString(),
      project_id: project.id,
      project_title: project.title,
      folder_type: folderType,
      folder_title: folder?.title || "",
      subfolder_id: subfolder?.id || "",
      subfolder_title: subfolder?.title || "",
      layer_count: entries.length,
      feature_count: features.length,
    },
    features,
  };
}

async function exportLibrarySubfolder(project, folderType, subfolder) {
  const entries = getSubfolderItemEntries(project, folderType, subfolder?.id);
  await Promise.all(entries.map(({ item }) => ensureArchivedBoundarySetFeatures(item)));
  const geojson = buildSubfolderGeoJsonExport(project, folderType, subfolder);
  if (!geojson.features.length) {
    window.alert("Der Unterordner enthält keine exportierbaren Karten.");
    return;
  }
  const filename = `${slugifyFilename(project?.title, "earth-map")}-${slugifyFilename(subfolder?.title, "unterordner")}.geojson`;
  const blob = new Blob([JSON.stringify(geojson, null, 2)], { type: "application/geo+json;charset=utf-8" });
  downloadBlob(blob, filename);
}

function getEarthMapHtmlExportState() {
  const project = getActiveProject();
  // Exportregel: Das HTML ist ein eigenständiger, interaktiver Minimalviewer.
  // Auch hier gilt die 10m-Masterregel: Exportiert wird die höchste verfügbare
  // vollständige Weltgrundlage, nicht nur der im Editor gerade geladene Ausschnitt.
  const land = getHighestResolutionEarthMapExportLand(project);
  const landRings = extractLandRings(land);
  const layers = getVisibleProjectBoundaryItems(project).map((item) => {
    const features = getRenderableBoundaryFeatures(item);
    if (!features.length) return null;
    const layerFeature = cloneFeatureCollectionForExport({ type: "FeatureCollection", features });
    return {
      id: item.id,
      name: item.name,
      color: normalizeColorValue(item.display?.color, ""),
      outlineColor: normalizeColorValue(item.display?.outlineColor, ""),
      feature: layerFeature,
      samples: createLandSamples(extractLandRings(layerFeature), 0.55),
    };
  }).filter((layer) => layer?.feature);

  return {
    land: cloneFeatureCollectionForExport(land),
    coastline: createLandCoastlineCollection(land),
    water: cloneFeatureCollectionForExport(getEarthMapWaterFeatureCollectionForExport()),
    landSamples: createLandSamples(landRings, 1.15),
    layers,
    searchHighlights: getEarthMapSearchExportHighlights(),
    rotation: { ...rotation },
    zoom: 1,
  };
}

function buildEarthMapHtmlExport() {
  let stateJson = "";
  try {
    stateJson = JSON.stringify(getEarthMapHtmlExportState()).replace(/</g, "\\u003c");
  } catch (error) {
    console.error("Earth Map export state could not be serialized", error);
    stateJson = JSON.stringify({
      land: { type: "FeatureCollection", features: [] },
      water: { type: "FeatureCollection", features: [] },
      landSamples: [],
      layers: [],
      searchHighlights: [],
      rotation: { ...rotation },
      zoom: 1,
    });
  }
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Globus</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #fff; }
    body { cursor: grab; }
    body.is-dragging { cursor: grabbing; }
    canvas { display: block; width: 100vw; height: 100vh; background: #fff; touch-action: none; }
  </style>
</head>
<body>
  <canvas id="earthMapCanvas" aria-label="Interaktiver Earth-Map-Globus"></canvas>
  <script src="https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js"></script>
  <script>
  (() => {
    const EXPORT_STATE = ${stateJson};
    const canvas = document.getElementById("earthMapCanvas");
    const ctx = canvas.getContext("2d");
    const DEG = Math.PI / 180;
    const WATER = "#fbfbf8";
    const LAND = "#b8b8b4";
    const LAND_STROKE = "#ffffff";
    const SPHERE_STROKE = "#a9aaa7";
    let rotation = {
      lon: Number(EXPORT_STATE.rotation?.lon) || 0,
      lat: Number(EXPORT_STATE.rotation?.lat) || 0,
    };
    const zoom = 1;
    let drag = null;
    let view = { width: 1, height: 1, radius: 1, cx: 0, cy: 0 };
    let renderFrame = 0;
    let pendingDraftRender = false;

    function colorWithAlpha(hex, alpha) {
      const match = String(hex || "").trim().match(/^#?([0-9a-f]{6})$/i);
      if (!match) return "rgba(198,168,106," + alpha + ")";
      const value = parseInt(match[1], 16);
      return "rgba(" + ((value >> 16) & 255) + "," + ((value >> 8) & 255) + "," + (value & 255) + "," + alpha + ")";
    }

    function rotatePoint(lon, lat) {
      const lambda = (lon + rotation.lon) * DEG;
      const phi = lat * DEG;
      const tilt = rotation.lat * DEG;
      const cosPhi = Math.cos(phi);
      const x = cosPhi * Math.sin(lambda);
      const y = Math.sin(phi) * Math.cos(tilt) - cosPhi * Math.cos(lambda) * Math.sin(tilt);
      const z = Math.sin(phi) * Math.sin(tilt) + cosPhi * Math.cos(lambda) * Math.cos(tilt);
      return { x, y, z };
    }

    function projectPosition(position) {
      const point = rotatePoint(Number(position[0]), Number(position[1]));
      if (point.z <= 0.012) return null;
      return {
        x: view.cx + point.x * view.radius,
        y: view.cy - point.y * view.radius,
      };
    }

    function forEachPolygon(geometry, callback) {
      if (!geometry) return;
      if (geometry.type === "Polygon") {
        callback(geometry.coordinates || []);
      } else if (geometry.type === "MultiPolygon") {
        (geometry.coordinates || []).forEach((polygon) => callback(polygon || []));
      } else if (geometry.type === "GeometryCollection") {
        (geometry.geometries || []).forEach((child) => forEachPolygon(child, callback));
      }
    }

    function drawRing(ring) {
      let hasPoint = false;
      let moved = false;
      let previous = null;
      const maxSegmentLength = view.radius * 0.36;
      for (const position of ring || []) {
        const projected = projectPosition(position);
        if (!projected) {
          moved = false;
          previous = null;
          continue;
        }
        if (previous) {
          const dx = projected.x - previous.x;
          const dy = projected.y - previous.y;
          if (Math.hypot(dx, dy) > maxSegmentLength) {
            moved = false;
          }
        }
        hasPoint = true;
        if (!moved) {
          ctx.moveTo(projected.x, projected.y);
          moved = true;
        } else {
          ctx.lineTo(projected.x, projected.y);
        }
        previous = projected;
      }
      return hasPoint;
    }

    function drawFeatureCollection(geojson, fill, stroke, lineWidth) {
      const features = geojson?.type === "FeatureCollection" ? geojson.features : [geojson];
      ctx.beginPath();
      let hasShape = false;
      for (const feature of features || []) {
        forEachPolygon(feature?.geometry || feature, (polygon) => {
          for (const ring of polygon) {
            if (drawRing(ring)) {
              ctx.closePath();
              hasShape = true;
            }
          }
        });
      }
      if (!hasShape) return;
      ctx.fillStyle = fill;
      ctx.fill("evenodd");
      if (stroke && lineWidth > 0) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    }

    function drawFeatureLines(geojson, stroke, lineWidth) {
      const features = geojson?.type === "FeatureCollection" ? geojson.features : [geojson];
      ctx.beginPath();
      let hasLine = false;
      for (const feature of features || []) {
        if (feature?.geometry?.type === "MultiLineString") {
          for (const line of feature.geometry.coordinates) {
            if (drawRing(line)) hasLine = true;
          }
          continue;
        }
        forEachPolygon(feature?.geometry || feature, (polygon) => {
          for (const ring of polygon) {
            if (drawRing(ring)) hasLine = true;
          }
        });
      }
      if (!hasLine) return;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }

    function drawSurfaceSamples(samples, fill, radiusFactor, minRadius) {
      const dotRadius = Math.max(minRadius, view.radius * radiusFactor);
      ctx.fillStyle = fill;
      for (const sample of samples || []) {
        const point = projectPosition([sample.lon, sample.lat]);
        if (!point) continue;
        ctx.beginPath();
        ctx.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function createD3Projection() {
      if (!window.d3?.geoOrthographic || !window.d3?.geoPath) return null;
      return window.d3.geoOrthographic()
        .translate([view.cx, view.cy])
        .scale(view.radius)
        .rotate([rotation.lon, rotation.lat])
        .clipAngle(90)
        .precision(0.45);
    }

    function drawDiagonalHatchInCurrentClip(color, lineWidth, spacing) {
      const extent = Math.max(view.width, view.height) * 1.6;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      for (let offset = -extent; offset < extent; offset += spacing) {
        ctx.moveTo(view.cx + offset - extent, view.cy + extent);
        ctx.lineTo(view.cx + offset + extent, view.cy - extent);
      }
      ctx.stroke();
    }

    function drawD3Feature(geojson, fill, stroke, lineWidth, options = {}) {
      const projection = createD3Projection();
      if (!projection) return false;
      const path = window.d3.geoPath(projection, ctx);
      ctx.beginPath();
      path(geojson);
      if (options.fillMode === "diagonal-hatch") {
        ctx.fillStyle = options.baseFill || "rgba(255,255,255,.08)";
        ctx.fill("evenodd");
        ctx.save();
        ctx.beginPath();
        path(geojson);
        ctx.clip("evenodd");
        drawDiagonalHatchInCurrentClip(
          options.hatchColor || fill,
          options.hatchLineWidth || 1.25,
          options.hatchSize || 17,
        );
        ctx.restore();
      } else {
        ctx.fillStyle = fill;
        ctx.fill("evenodd");
      }
      if (stroke && lineWidth > 0) {
        ctx.beginPath();
        path(geojson);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
      return true;
    }

    function resizeCanvas() {
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      view.width = width;
      view.height = height;
      view.cx = width / 2;
      view.cy = height / 2;
      view.radius = Math.min(width, height) * 0.47 * zoom;
    }

    function render(draft = false) {
      ctx.clearRect(0, 0, view.width, view.height);
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, view.width, view.height);
      ctx.save();
      ctx.beginPath();
      ctx.arc(view.cx, view.cy, view.radius, 0, Math.PI * 2);
      ctx.fillStyle = WATER;
      ctx.fill();
      ctx.clip();
      // Bewegungsregel: Die volle 10m-Geometrie bleibt die Zielfassung. Während
      // des Ziehens rendern wir jedoch eine leichte Vorschau, damit die Rotation
      // unmittelbar der Hand folgt; beim Loslassen wird wieder vollständig gezeichnet.
      if (draft) {
        drawSurfaceSamples(EXPORT_STATE.landSamples, "rgba(184,184,180,.78)", .0068, 1.4);
        for (const layer of EXPORT_STATE.layers || []) {
          drawSurfaceSamples(layer.samples, colorWithAlpha(layer.color, .82), .0058, 1.15);
        }
        for (const highlight of EXPORT_STATE.searchHighlights || []) {
          drawSurfaceSamples(highlight.samples, colorWithAlpha(highlight.color, highlight.role === "focus" ? .86 : .72), .0058, 1.15);
        }
      } else {
        const d3Rendered = drawD3Feature(EXPORT_STATE.land, "rgba(184,184,180,.82)", null, 0);
        const coastlineWidth = Math.max(.55, view.radius * .001);
        if (!d3Rendered) {
          drawSurfaceSamples(EXPORT_STATE.landSamples, "rgba(184,184,180,.78)", .0068, 1.4);
          drawFeatureLines(EXPORT_STATE.coastline, "rgba(126,130,128,.44)", coastlineWidth);
        } else {
          drawD3Feature(EXPORT_STATE.coastline, "transparent", "rgba(126,130,128,.44)", coastlineWidth);
        }
        for (const layer of EXPORT_STATE.layers || []) {
          const layerRendered = drawD3Feature(layer.feature, colorWithAlpha(layer.color, .78), colorWithAlpha(layer.outlineColor || layer.color, .98), Math.max(.7, view.radius * .0013));
          if (!layerRendered) {
            drawSurfaceSamples(layer.samples, colorWithAlpha(layer.color, .82), .0058, 1.15);
            drawFeatureLines(layer.feature, colorWithAlpha(layer.outlineColor || layer.color, .98), Math.max(.7, view.radius * .0013));
          }
        }
        for (const highlight of EXPORT_STATE.searchHighlights || []) {
          const isFocus = highlight.role === "focus";
          const renderedHighlight = drawD3Feature(
            highlight.feature,
            colorWithAlpha(highlight.color, isFocus ? .74 : .66),
            colorWithAlpha(highlight.outlineColor || highlight.color, isFocus ? .9 : .78),
            Math.max(isFocus ? .82 : .58, view.radius * .0012),
            {
              fillMode: highlight.fillMode,
              baseFill: colorWithAlpha(highlight.color, .16),
              hatchColor: colorWithAlpha(highlight.color, .66),
              hatchLineWidth: 1.25,
              hatchSize: 17,
            },
          );
          if (!renderedHighlight) {
            drawSurfaceSamples(highlight.samples, colorWithAlpha(highlight.color, isFocus ? .86 : .72), .0058, 1.15);
            drawFeatureLines(highlight.feature, colorWithAlpha(highlight.outlineColor || highlight.color, isFocus ? .9 : .78), Math.max(isFocus ? .82 : .58, view.radius * .0012));
          }
        }
        // Layerregel: Wasserflächen sind Teil der physischen Grundkarte. Sie
        // werden nach thematischen Markierungen erneut gezeichnet, damit Länder-
        // und Suchflächen Seen oder Binnenmeere nicht überdecken.
        drawD3Feature(EXPORT_STATE.water, WATER, "rgba(126,130,128,.28)", Math.max(.45, view.radius * .0008));
      }
      const gradient = ctx.createRadialGradient(
        view.cx - view.radius * .38,
        view.cy - view.radius * .42,
        view.radius * .05,
        view.cx,
        view.cy,
        view.radius
      );
      gradient.addColorStop(0, "rgba(255,255,255,.42)");
      gradient.addColorStop(.62, "rgba(255,255,255,.02)");
      gradient.addColorStop(1, "rgba(0,0,0,.10)");
      ctx.fillStyle = gradient;
      ctx.fillRect(view.cx - view.radius, view.cy - view.radius, view.radius * 2, view.radius * 2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(view.cx, view.cy, view.radius, 0, Math.PI * 2);
      ctx.strokeStyle = SPHERE_STROKE;
      ctx.lineWidth = Math.max(1, view.radius * .002);
      ctx.stroke();
    }

    function requestRender(draft = false) {
      pendingDraftRender = draft;
      if (renderFrame) return;
      renderFrame = window.requestAnimationFrame(() => {
        const shouldDraft = pendingDraftRender;
        renderFrame = 0;
        pendingDraftRender = false;
        render(shouldDraft);
      });
    }

    canvas.addEventListener("pointerdown", (event) => {
      drag = { x: event.clientX, y: event.clientY, lon: rotation.lon, lat: rotation.lat };
      document.body.classList.add("is-dragging");
      canvas.setPointerCapture(event.pointerId);
    });
    function getLatitudeLimit() {
      const t = Math.max(0, Math.min(1, (zoom - 1) / 5));
      const eased = 1 - ((1 - t) ** 2);
      return 58 + eased * 31.2;
    }
    canvas.addEventListener("pointermove", (event) => {
      if (!drag) return;
      const sensitivity = 0.42 / Math.sqrt(Math.max(1, zoom));
      const latitudeLimit = getLatitudeLimit();
      rotation.lon = drag.lon - (event.clientX - drag.x) * sensitivity;
      rotation.lat = Math.max(-latitudeLimit, Math.min(latitudeLimit, drag.lat - (event.clientY - drag.y) * sensitivity));
      requestRender(true);
    });
    canvas.addEventListener("pointerup", (event) => {
      drag = null;
      document.body.classList.remove("is-dragging");
      try { canvas.releasePointerCapture(event.pointerId); } catch (_) {}
      requestRender(false);
    });
    // Exportregel: Der HTML-Export bleibt drehbar, aber nicht zoombar. So ist
    // die Ansicht als saubere Publikationsfassung stabil und unabhängig von
    // Mausrad- oder Touchpad-Gesten.
    canvas.addEventListener("wheel", (event) => event.preventDefault(), { passive: false });
    window.addEventListener("resize", () => {
      resizeCanvas();
      requestRender(false);
    });
    function renderWhenReady(attempt = 0) {
      resizeCanvas();
      render();
      if (window.d3?.geoOrthographic || attempt >= 30) return;
      window.setTimeout(() => renderWhenReady(attempt + 1), 120);
    }
    renderWhenReady();
  })();
  </script>
</body>
</html>`;
}

async function exportEarthMapHtml() {
  try {
    await Promise.all([
      loadNaturalEarthCountries10m(),
      loadNaturalEarthLakesLayer(),
    ]);
    renderGlobe();
    const blob = new Blob([buildEarthMapHtmlExport()], { type: "text/html;charset=utf-8" });
    downloadBlob(blob, `${slugifyFilename(getEarthMapExportTitle(), "earth-map")}.html`);
  } catch (error) {
    console.error("HTML export failed", error);
    window.alert(`HTML-Export fehlgeschlagen: ${error?.message || "unbekannter Fehler"}`);
  }
}

function handleExportFormat(format) {
  setExportMenuOpen(false);
  if (format === "html") {
    exportEarthMapHtml();
  } else if (format === "png") {
    exportEarthMapPng().catch((error) => {
      console.error("PNG export failed", error);
      window.alert("PNG-Export fehlgeschlagen. Bitte versuche es erneut.");
    });
  }
}

const ctx = ui.globeCanvas.getContext("2d");
const DEG = Math.PI / 180;
const hasD3Geo = typeof window.d3?.geoOrthographic === "function" && typeof window.d3?.geoPath === "function";
document.documentElement.dataset.geoEngine = hasD3Geo ? "d3-orthographic" : "canvas-fallback";

// Geodatenregel: Die sichtbare Weltgeometrie kommt nicht aus handgebauten
// Platzhalterpolygonen, sondern aus dem Geometrie-Basisdatensatz des aktiven
// Projekts. Natural Earth ist hier die erste echte moderne Basis. Die
// Renderer-Schicht arbeitet mit Lon/Lat-Ringen und Oberflächenproben; dadurch
// bleibt die Darstellung auf der Kugeloberfläche stabil und kann später auch
// historische oder paläogeografische Grenzräume mit derselben Schnittstelle anzeigen.

const NATURAL_EARTH_LAND_DETAILS = {
  "10m": { key: "10m-land-vector-hierarchy", tileBasePath: `${NATURAL_EARTH_ASSET_BASE}10m/tiles-vector-hierarchy/`, minZoom: 1 },
};

let activeNaturalEarthSource = null;
let pendingNaturalEarthDetail = "";
let activeNaturalEarthTileSignature = "";
let pendingNaturalEarthTileBuildSignature = "";
const pendingNaturalEarthTiles = new Set();
const naturalEarthTileLoadQueue = [];
let naturalEarthTileLoadActiveCount = 0;
const naturalEarthSurfaceCache = {
  signature: "",
  fillRings: [],
  outlineRings: [],
};

const geoState = {
  detailLevel: "10m",
  landRings: [],
  landSamples: [],
  status: "loading",
  samplesReady: false,
  sampleGeneration: 0,
};

const webglState = {
  canvas: document.createElement("canvas"),
  gl: null,
  program: null,
  positionBuffer: null,
  sphereVertexCount: 0,
  mapTexture: null,
  mapTextureSignature: "",
  landMesh: null,
  landLineMesh: null,
  landSignature: "",
  layerMeshes: new Map(),
  layerSignature: "",
  maxTextureSize: 4096,
  ready: false,
};

const mapLibreEngineState = {
  map: null,
  status: "initializing",
  error: "",
  active: false,
  styleLoaded: false,
  lastFrameAt: 0,
  lastDiagnosticsAt: 0,
  lastCameraSyncAt: 0,
  movingFps: 0,
  movingFrameMs: 0,
  lastRenderGapMs: 0,
  frameCount: 0,
  renderPhase: "idle",
  sourceCount: 0,
  layerCount: 0,
  landLayerVisible: false,
  landSourceReady: false,
  coastlineLayerVisible: false,
  coastlineWidth: 0,
  coastlineColor: "",
  landSource: "none",
  landFeatureCount: 0,
  landLoadMs: 0,
  fullLandRequested: false,
  regionalLandPending: false,
  fullLandPending: false,
  fullLandGeoJson: null,
  fullLandPromise: null,
  fullLandLoadMode: "none",
  waterGeoJson: null,
  waterPromise: null,
  waterLayerVisible: false,
  waterSourceReady: false,
  waterFeatureCount: 0,
  waterLoadMs: 0,
  waterLoadMode: "none",
  waterDetail: "none",
  admin0GeoJson: null,
  admin0BoundaryGeoJson: null,
  admin0SpecialBoundaryGeoJson: null,
  admin0Promise: null,
  admin0BoundaryPromise: null,
  admin0LayerVisible: false,
  admin0SourceReady: false,
  admin0BoundarySourceReady: false,
  admin0FeatureCount: 0,
  admin0BoundaryFeatureCount: 0,
  admin0LoadedChunks: 0,
  admin0TotalChunks: 0,
  admin0LoadMs: 0,
  admin1Iso3: [],
  admin1ViewportIso3: [],
  admin1DemandMode: "none",
  admin1LayerVisible: false,
  admin1SourceReady: false,
  admin1LineFeatureCount: 0,
  admin1LoadMs: 0,
  searchResolveMs: 0,
  searchHighlightFeatures: 0,
  searchHighlightContextFeatures: 0,
  searchHighlightFocusFeatures: 0,
  searchHighlightSourceReady: false,
};

function getMapLibreZoomFromGlobeZoom() {
  // Übergangsregel: Die alte Globussteuerung arbeitet mit einem linearen
  // Skalierungsfaktor, MapLibre dagegen mit logarithmischen Zoomstufen. Diese
  // Übersetzung ist bewusst zentralisiert, damit wir den Motorwechsel später
  // kalibrieren können, ohne Eingabelogik und Renderlogik zu vermischen.
  return clamp(Math.log2(Math.max(1, globeZoom)) + 0.65, 0, 17);
}

function getEarthMapMapLibreStyle() {
  const style = getContinentalRenderStyle();
  return {
    version: 8,
    name: "Globus MapLibre",
    sources: {},
    layers: [
      {
        id: "earthmap-water-background",
        type: "background",
        paint: {
          "background-color": style.sea,
        },
      },
    ],
  };
}

function stripGeoJsonAltitudeCoordinates(coordinates) {
  if (!Array.isArray(coordinates)) return coordinates;
  if (typeof coordinates[0] === "number") return coordinates.slice(0, 2);
  return coordinates.map(stripGeoJsonAltitudeCoordinates);
}

function cloneGeoJsonForMapLibre(geojson) {
  return {
    ...geojson,
    features: (geojson?.features || []).map((feature, index) => ({
      ...feature,
      id: feature.id || feature.properties?._earthMapFeatureId || `earthmap-land-${index}`,
      geometry: feature.geometry ? {
        ...feature.geometry,
        coordinates: stripGeoJsonAltitudeCoordinates(feature.geometry.coordinates),
      } : feature.geometry,
      properties: {
        ...(feature.properties || {}),
        stable_id: feature.properties?._earthMapFeatureId || `earthmap-land-${index}`,
      },
    })),
  };
}

function isLandDatelineEdge(start, end) {
  return Math.abs(start[0]) >= 179.99999 && Math.abs(end[0]) >= 179.99999;
}

function getLandCoastlineRuns(ring) {
  const runs = [];
  let run = [];
  for (let index = 1; index < ring.length; index += 1) {
    const start = ring[index - 1];
    const end = ring[index];
    // Natural Earth closes land polygons along the dateline and the pole.
    // These edges are needed by the fill, but do not describe a coastline.
    const pole = Math.abs(start[1]) >= 89.99999 && Math.abs(end[1]) >= 89.99999;
    if (isLandDatelineEdge(start, end) || pole) {
      if (run.length > 1) runs.push(run);
      run = [];
      continue;
    }
    if (!run.length) run.push(start);
    run.push(end);
  }
  if (run.length > 1) runs.push(run);
  return runs;
}

function createLandCoastlineCollection(land) {
  const features = [];
  for (const { geometry } of land.features || []) {
    if (geometry?.type !== "Polygon" && geometry?.type !== "MultiPolygon") continue;
    const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
    const coordinates = polygons.flatMap(polygon => polygon.flatMap(getLandCoastlineRuns));
    if (coordinates.length) {
      features.push({ type: "Feature", properties: {}, geometry: { type: "MultiLineString", coordinates } });
    }
  }
  return { type: "FeatureCollection", features };
}

function removeWorldEdgesFromBoundaryLines(collection) {
  return {
    ...collection,
    features: (collection.features || []).flatMap(feature => {
      const { geometry } = feature;
      if (geometry?.type !== "LineString" && geometry?.type !== "MultiLineString") return [feature];
      const lines = geometry.type === "LineString" ? [geometry.coordinates] : geometry.coordinates;
      const coordinates = lines.flatMap(getLandCoastlineRuns);
      return coordinates.length
        ? [{ ...feature, geometry: { type: "MultiLineString", coordinates } }]
        : [];
    }),
  };
}

function getMapLibrePilotLandDataset(detail = "start") {
  if (detail === "regional") {
    const surface = window.GlobusRegionalLandSurface;
    return surface?.features?.length ? {
      label: MAPLIBRE_REGIONAL_LAND_SOURCE,
      geojson: surface,
      featureCount: surface.features.length,
    } : null;
  }
  if (detail === "full") {
    if (!mapLibreEngineState.fullLandGeoJson?.features?.length) return null;
    return {
      label: "natural-earth-10m-land",
      geojson: cloneGeoJsonForMapLibre(mapLibreEngineState.fullLandGeoJson),
      featureCount: mapLibreEngineState.fullLandGeoJson.features.length,
    };
  }
  const start = window.EarthMapNaturalEarthTileData?.["10m-land-hierarchy-global-start-surface"]
    || window.EarthMapNaturalEarthTileData?.["10m-land-hierarchy-global-start"]
    || null;
  if (start?.features?.length) {
    return {
      label: start.name || "natural-earth-global-start-surface",
      geojson: cloneGeoJsonForMapLibre(start),
      featureCount: start.features.length,
    };
  }
  return null;
}

function loadMapLibrePilotFullLandGeoJson() {
  if (mapLibreEngineState.fullLandGeoJson?.features?.length) {
    return Promise.resolve(mapLibreEngineState.fullLandGeoJson);
  }
  if (mapLibreEngineState.fullLandPromise) return mapLibreEngineState.fullLandPromise;
  const url = "../assets/geojson/natural-earth/10m/ne_10m_land.geojson?v=20260712a";
  mapLibreEngineState.fullLandLoadMode = "fetch";
  mapLibreEngineState.fullLandPromise = fetch(url, { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .catch(async (error) => {
      console.warn("Natural-Earth-10m-Land per GeoJSON-URL nicht geladen, versuche Script-Fallback.", error);
      mapLibreEngineState.fullLandLoadMode = "script";
      const loaded = await loadEarthMapScriptAsset(
        "natural-earth-10m-land-script",
        "../assets/geojson/natural-earth/10m/ne_10m_land.js?v=20260712a",
        () => Boolean(window.EarthMapNaturalEarthData?.land10m?.features?.length),
      );
      if (!loaded) throw new Error("Natural-Earth-10m-Land-Script nicht geladen");
      return window.EarthMapNaturalEarthData.land10m;
    })
    .then((geojson) => {
      mapLibreEngineState.fullLandGeoJson = geojson?.features?.length ? geojson : null;
      return mapLibreEngineState.fullLandGeoJson;
    })
    .finally(() => {
      mapLibreEngineState.fullLandPromise = null;
    });
  return mapLibreEngineState.fullLandPromise;
}

function removeMapLibrePilotLandLayer() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  try {
    if (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID)) map.removeLayer(MAPLIBRE_COASTLINE_LAYER_ID);
    if (map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) map.removeLayer(MAPLIBRE_LAND_FILL_LAYER_ID);
    if (map.getSource(MAPLIBRE_LAND_SOURCE_ID)) map.removeSource(MAPLIBRE_LAND_SOURCE_ID);
    if (map.getSource(MAPLIBRE_COASTLINE_SOURCE_ID)) map.removeSource(MAPLIBRE_COASTLINE_SOURCE_ID);
  } catch (error) {
    mapLibreEngineState.status = "land-remove-error";
    mapLibreEngineState.error = error?.message || String(error);
  }
}

function removeMapLibrePilotWaterLayer() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  try {
    if (map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID)) map.removeLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID);
    if (map.getLayer(MAPLIBRE_WATER_FILL_LAYER_ID)) map.removeLayer(MAPLIBRE_WATER_FILL_LAYER_ID);
    if (map.getSource(MAPLIBRE_WATER_SOURCE_ID)) map.removeSource(MAPLIBRE_WATER_SOURCE_ID);
  } catch (error) {
    mapLibreEngineState.status = "water-remove-error";
    mapLibreEngineState.error = error?.message || String(error);
  }
}

function removeMapLibrePilotAdmin0Layer() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  try {
    if (map.getLayer(MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID);
    if (map.getLayer(MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID);
    if (map.getLayer(MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID);
    if (map.getLayer(MAPLIBRE_ADMIN0_FILL_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN0_FILL_LAYER_ID);
    if (map.getSource(MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_SOURCE_ID)) map.removeSource(MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_SOURCE_ID);
    if (map.getSource(MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID)) map.removeSource(MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID);
    if (map.getSource(MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID)) map.removeSource(MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID);
    if (map.getSource(MAPLIBRE_ADMIN0_SOURCE_ID)) map.removeSource(MAPLIBRE_ADMIN0_SOURCE_ID);
  } catch (error) {
    mapLibreEngineState.status = "admin0-remove-error";
    mapLibreEngineState.error = error?.message || String(error);
  }
}

function removeMapLibrePilotAdmin1Layer() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  try {
    if (map.getLayer(MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID);
    if (map.getLayer(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID)) map.removeLayer(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID);
    if (map.getSource(MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID)) map.removeSource(MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID);
  } catch (error) {
    mapLibreEngineState.status = "admin1-remove-error";
    mapLibreEngineState.error = error?.message || String(error);
  }
  mapLibreEngineState.admin1Iso3 = [];
  mapLibreEngineState.admin1ViewportIso3 = [];
  mapLibreEngineState.admin1DemandMode = "none";
  mapLibreEngineState.admin1LineFeatureCount = 0;
  mapLibreEngineState.admin1SourceReady = false;
  mapLibreEngineState.admin1LayerVisible = false;
}

function upsertMapLibreGeoJsonSource(sourceId, geojson) {
  const map = mapLibreEngineState.map;
  if (!map || !sourceId || !geojson) return false;
  const data = cloneGeoJsonForMapLibre(geojson);
  const source = map.getSource?.(sourceId);
  if (source?.setData) {
    source.setData(data);
    return true;
  }
  map.addSource(sourceId, {
    type: "geojson",
    data,
  });
  return true;
}

function addMapLibreLayerIfMissing(layerDefinition, beforeLayerId = undefined) {
  const map = mapLibreEngineState.map;
  if (!map || !layerDefinition?.id) return false;
  if (map.getLayer?.(layerDefinition.id)) return false;
  map.addLayer(layerDefinition, beforeLayerId);
  return true;
}

const GERMAN_OUTLINE_SOURCE = "globus-german-outline";
const GERMAN_OUTLINE_BOUNDS = [5.85, 47.26, 15.06, 55.11];
const germanOutline = new Map();
const germanOutlineRequests = new Map();
const germanOutlineRetryAt = new Map();
let germanOutlineLevel;

const CASPIAN_COAST_SOURCE = "globus-caspian-coast";
const BLACK_SEA_COAST_SOURCE = "globus-black-sea-coast";
const REGIONAL_COASTS = [
  { source: BLACK_SEA_COAST_SOURCE, bounds: [26.5, 40.3, 42.7, 48.5],
    prefix: "black-sea-coast", assetVersion: 3, minZoom: 4.4, regionalZoom: 7.5, detailZoom: 9.5 },
  { source: "globus-venice-coast", bounds: [11.98, 45.1791, 12.9073, 45.71],
    prefix: "venice-coast", detailFile: "venice-coast.geojson" },
  { source: "globus-thames-estuary", bounds: [0.35, 50.85, 1.94, 52.15],
    prefix: "thames-estuary", minZoom: MAPLIBRE_ADMIN_A2_ZOOM, regionalZoom: Infinity, detailZoom: Infinity },
  { source: "globus-scheldt-coast", bounds: [3.12, 51.16, 4.55, 51.94],
    prefix: "scheldt-coast" },
  { source: CASPIAN_COAST_SOURCE, bounds: [46.65, 36.5, 54.22, 47.2],
    prefix: "caspian-coast", minZoom: 0, regionalZoom: Infinity, detailZoom: 6.5,
    maskProvinceLines: true },
].map(region => ({ ...region, data: new Map(), requests: new Map(), retryAt: new Map(), level: null }));

function regionalCoastLayers(role) {
  return REGIONAL_COASTS.filter(region => role !== "water" || !region.maskProvinceLines)
    .map(region => region.source + "-" + role);
}

function paintCoastalOutline(map, source, style) {
  for (const [role, property, color] of [
    ["land", "fill-color", style.land],
    ["water", "fill-color", style.sea],
    ["coast", "line-color", style.outline],
  ]) {
    const id = source + "-" + role;
    if (map.getLayer(id)) map.setPaintProperty(id, property, color);
  }
  const coastline = source + "-coast";
  if (map.getLayer(coastline)) {
    map.setPaintProperty(coastline, "line-width", isEarthMapDarkMode() ? 1.25 : 1);
  }
}

function isCurrentVorpommernRuegen(feature) {
  return String(feature?.properties?.officialCode) === "13073" && !feature.properties.historicalDate;
}

const COASTAL_DETAIL_RETRY_MS = 15000;

function requestCoastalDetail(url, level, data, requests, retryAt) {
  if (requests.has(level) || Date.now() < (retryAt.get(level) || 0)) return;
  const request = fetch(url)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(detail => {
      data.set(level, detail);
      retryAt.delete(level);
      scheduleMapLibreAdmin1ViewportSync(0);
    })
    .catch(error => {
      retryAt.set(level, Date.now() + COASTAL_DETAIL_RETRY_MS);
      console.warn("Kartendetails konnten nicht geladen werden.", url, error);
      window.setTimeout(() => scheduleMapLibreAdmin1ViewportSync(0), COASTAL_DETAIL_RETRY_MS);
    })
    .finally(() => requests.delete(level));
  requests.set(level, request);
}

const MAPLIBRE_RIVER_SOURCE_ID = "globus-natural-earth-rivers";
const MAPLIBRE_RIVER_LAYER_ID = "globus-natural-earth-river-lines";
const MAPLIBRE_RIVER_TILE_SOURCE_ID = "globus-river-tiles";
const MAPLIBRE_DETAIL_RIVER_LINE_ID = "globus-detail-river-lines";
const MAPLIBRE_RIVER_SURFACE_ID = "globus-river-surfaces";
const MAPLIBRE_RIVER_BANKS_ID = "globus-river-banks";
const MAPLIBRE_RIVER_SURFACE_MIN_ZOOM = MAPLIBRE_ADMIN_A2_ZOOM;
const MAPLIBRE_RIVER_TILE_URL = "https://tiles.openfreemap.org/planet";

const riverData = new Map();
const riverRequests = new Map();
const riverRetryAt = new Map();
let displayedRiverLevel;
let riverSurfaceOrderActive = false;

function syncMapLibreRiverFallback(map) {
  const highZoom = map.getZoom() >= MAPLIBRE_RIVER_SURFACE_MIN_ZOOM;
  const hasTiles = highZoom && map.getSource(MAPLIBRE_RIVER_TILE_SOURCE_ID)
    && map.isSourceLoaded(MAPLIBRE_RIVER_TILE_SOURCE_ID);
  const detail = hasTiles ? map.queryRenderedFeatures({
    layers: [MAPLIBRE_DETAIL_RIVER_LINE_ID, MAPLIBRE_RIVER_SURFACE_ID],
  }) : [];
  if (ui.riverAttribution) ui.riverAttribution.hidden = !detail.length;
  if (map.getLayer(MAPLIBRE_RIVER_LAYER_ID)) {
    const hasDetailedLines = detail.some(feature => feature.layer.id === MAPLIBRE_DETAIL_RIVER_LINE_ID);
    const visibility = hasDetailedLines ? "none" : "visible";
    if (map.getLayoutProperty(MAPLIBRE_RIVER_LAYER_ID, "visibility") !== visibility) {
      map.setLayoutProperty(MAPLIBRE_RIVER_LAYER_ID, "visibility", visibility);
    }
  }
}

function installMapLibreRiverSurfaces(map) {
  if (map.getSource(MAPLIBRE_RIVER_TILE_SOURCE_ID)) return;
  const minzoom = MAPLIBRE_RIVER_SURFACE_MIN_ZOOM;
  map.addSource(MAPLIBRE_RIVER_TILE_SOURCE_ID, { type: "vector", url: MAPLIBRE_RIVER_TILE_URL });
  // At A2 (5.65), use zoom-6 tiles: the zoom-5 tiles omit river polygons.
  map.getSource(MAPLIBRE_RIVER_TILE_SOURCE_ID).roundZoom = true;
  map.addLayer({
    id: MAPLIBRE_DETAIL_RIVER_LINE_ID,
    source: MAPLIBRE_RIVER_TILE_SOURCE_ID,
    "source-layer": "waterway",
    type: "line",
    minzoom,
    filter: ["all", ["in", ["get", "class"], ["literal", ["river", "stream"]]],
      ["!=", ["get", "brunnel"], "tunnel"]],
    paint: {
      "line-color": isEarthMapDarkMode() ? "#72b7e5" : "#4386b5",
      "line-width": ["interpolate", ["linear"], ["zoom"], minzoom, 0.8, 14, 1.4],
    },
  });
  map.addLayer({
    id: MAPLIBRE_RIVER_SURFACE_ID,
    source: MAPLIBRE_RIVER_TILE_SOURCE_ID,
    "source-layer": "water",
    type: "fill",
    minzoom,
    filter: ["==", ["get", "class"], "river"],
    paint: { "fill-color": getContinentalRenderStyle().sea, "fill-antialias": false },
  });
  map.addLayer({
    id: MAPLIBRE_RIVER_BANKS_ID,
    source: MAPLIBRE_RIVER_TILE_SOURCE_ID,
    "source-layer": "water",
    type: "line",
    minzoom,
    filter: ["==", ["get", "class"], "river"],
    paint: {
      "line-color": getContinentalRenderStyle().outline,
      "line-width": isEarthMapDarkMode() ? 1.25 : 1,
    },
  });
  orderMapLibreReadableBoundaryLayers();
}

function syncMapLibreRivers(map, zoom) {
  if (zoom >= MAPLIBRE_RIVER_SURFACE_MIN_ZOOM) installMapLibreRiverSurfaces(map);
  if (riverSurfaceOrderActive !== (zoom >= MAPLIBRE_RIVER_SURFACE_MIN_ZOOM
    && Boolean(map.getLayer(MAPLIBRE_RIVER_SURFACE_ID)))) {
    orderMapLibreReadableBoundaryLayers();
  }
  if (zoom < MAPLIBRE_RIVER_SURFACE_MIN_ZOOM) syncMapLibreRiverFallback(map);
  if (zoom < MAPLIBRE_ADMIN_A2_ZOOM) return;
  const wanted = zoom >= MAPLIBRE_ADMIN_A3_ZOOM ? "detail" : "overview";
  const request = level => {
    if (!riverData.has(level)) {
      requestCoastalDetail(`../assets/geojson/natural-earth/rivers/rivers-${level}.geojson?v=1`,
        level, riverData, riverRequests, riverRetryAt);
    }
  };
  request(wanted);
  if (!riverData.has(wanted)) request("overview");
  const level = riverData.has(wanted) ? wanted : "overview";
  const data = riverData.get(level);
  if (!data) return;
  const source = map.getSource(MAPLIBRE_RIVER_SOURCE_ID);
  if (source) {
    if (displayedRiverLevel !== level) source.setData(data);
  } else {
    map.addSource(MAPLIBRE_RIVER_SOURCE_ID, { type: "geojson", data });
    map.addLayer({
      id: MAPLIBRE_RIVER_LAYER_ID,
      type: "line",
      source: MAPLIBRE_RIVER_SOURCE_ID,
      minzoom: MAPLIBRE_ADMIN_A2_ZOOM,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: {
        "line-color": isEarthMapDarkMode() ? "#72b7e5" : "#4386b5",
        "line-opacity": 0.88,
        "line-width": ["interpolate", ["linear"], ["zoom"],
          MAPLIBRE_ADMIN_A2_ZOOM, ["case", ["<=", ["get", "rank"], 3], 1.05, 0.65],
          10, ["case", ["<=", ["get", "rank"], 3], 1.85, 1.0]],
      },
    });
    orderMapLibreReadableBoundaryLayers();
  }
  displayedRiverLevel = level;
}

function syncGermanOutline(map, zoom) {
  const visible = doesBboxIntersectMapLibreBounds(GERMAN_OUTLINE_BOUNDS, getMapLibreExpandedBounds(0));
  const selected = [...(state.mapSearchHighlight?.selectedFeatures || []),
    ...(state.mapSearchHighlight?.focusFeatures || [])].some(isCurrentVorpommernRuegen);
  const level = visible && (zoom >= 4.4 || selected) ? (zoom >= 6 ? "detail" : "overview") : null;
  if (level && !germanOutline.has(level)) {
    requestCoastalDetail(`../assets/geojson/bkg/vg250/deu-outline-${level}.json?v=2`,
      level, germanOutline, germanOutlineRequests, germanOutlineRetryAt);
    return;
  }
  const source = map.getSource(GERMAN_OUTLINE_SOURCE);
  if (!level && !source) return;
  if (source && level === germanOutlineLevel) return;
  const data = level ? germanOutline.get(level).surface : { type: "FeatureCollection", features: [] };
  if (source) {
    source.setData(data);
  } else {
    installCoastalOutline(map, GERMAN_OUTLINE_SOURCE, data);
  }
  germanOutlineLevel = level;
  syncMapLibreSearchHighlight({ syncAdmin1: false });
}

function installCoastalOutline(map, source, data) {
  map.addSource(source, { type: "geojson", data, tolerance: 0 });
  for (const [role, type] of [["land", "fill"], ["water", "fill"], ["coast", "line"]]) {
    map.addLayer({ id: source + "-" + role, source, type,
      filter: ["==", ["get", "role"], role],
      paint: type === "fill" ? { "fill-antialias": false } : { "line-width": 1 } });
  }
  paintCoastalOutline(map, source, getContinentalRenderStyle());
}

function syncRegionalCoasts(map, zoom) {
  const view = getMapLibreExpandedBounds(0);
  let changed = false;
  for (const region of REGIONAL_COASTS) {
    const wanted = zoom >= (region.minZoom ?? 5.5) && doesBboxIntersectMapLibreBounds(region.bounds, view);
    const level = wanted ? (zoom >= (region.detailZoom ?? 10.5) ? "detail"
      : zoom >= (region.regionalZoom ?? 8.5) ? "regional" : "overview") : null;
    const source = map.getSource(region.source);
    if (level && !region.data.has(level)) {
      const name = level === "detail" && region.detailFile ? region.detailFile : `${region.prefix}-${level}.geojson`;
      requestCoastalDetail(`../assets/geojson/openstreetmap/${name}?v=${region.assetVersion ?? 2}`,
        level, region.data, region.requests, region.retryAt);
      continue;
    }
    if ((source && level === region.level) || (!source && !level)) continue;
    if (source) {
      if (level) source.setData(region.data.get(level));
      for (const role of ["land", "water", "coast"]) {
        map.setLayoutProperty(region.source + "-" + role, "visibility", level ? "visible" : "none");
      }
    } else {
      installCoastalOutline(map, region.source, region.data.get(level));
    }
    region.level = level;
    changed = true;
  }
  if (changed) orderMapLibreReadableBoundaryLayers();
}

const EUROPE_COAST_SOURCE = "globus-europe-coast";
const EUROPE_COAST_URL = "../assets/geojson/openstreetmap/europe-coasts/";
const EUROPE_COAST_BOUNDS = [-32, 26.5, 68, 83];
const europeCoastCache = new Map();
const europeCoastRequests = new Map();
const europeCoastRetryAt = new Map();
let europeCoastIndex;
let europeCoastSignature = "";

function loadEuropeCoastAsset(filename) {
  europeCoastRequests.set(filename, fetch(EUROPE_COAST_URL + filename + "?v=6")
    .then(response => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).then(data => {
      if (filename === "index.json") europeCoastIndex = data.tiles;
      else europeCoastCache.set(filename, data.features);
      europeCoastRetryAt.delete(filename);
    }).catch(error => {
      europeCoastRetryAt.set(filename, Date.now() + 15000);
      console.warn("Europäische Küstendetails konnten nicht geladen werden.", error);
    }).finally(() => {
      europeCoastRequests.delete(filename);
      scheduleMapLibreAdmin1ViewportSync(0);
    }));
}

function syncEuropeCoast(map, zoom) {
  const view = zoom >= 6.5 ? getMapLibreExpandedBounds(0) : null;
  const canLoad = filename => !europeCoastRequests.has(filename)
    && Date.now() >= (europeCoastRetryAt.get(filename) || 0);
  if (!europeCoastIndex && doesBboxIntersectMapLibreBounds(EUROPE_COAST_BOUNDS, view)
      && canLoad("index.json")) {
    loadEuropeCoastAsset("index.json");
  }
  const visible = (europeCoastIndex || []).filter(([, bounds]) =>
    doesBboxIntersectMapLibreBounds(bounds, view));
  const paddedView = visible.length ? getMapLibreExpandedBounds(0.35) : null;
  const padding = (europeCoastIndex || []).filter(([, bounds]) =>
    doesBboxIntersectMapLibreBounds(bounds, paddedView));
  const wanted = [...new Set([...visible, ...padding].map(([file]) => file))];
  const pending = wanted.filter(file => !europeCoastCache.has(file) && canLoad(file));
  pending.slice(0, Math.max(0, 4 - europeCoastRequests.size)).forEach(loadEuropeCoastAsset);
  // Keep the previous coverage until every tile in the view is available.
  // Never publish part of a newly visible set of adjoining tiles.
  if (visible.some(([file]) => !europeCoastCache.has(file))) return;
  const available = wanted.filter(file => europeCoastCache.has(file)).sort();
  const signature = available.join("|");
  const source = map.getSource(EUROPE_COAST_SOURCE);
  if (signature === europeCoastSignature && (source || !signature)) return;
  const data = { type: "FeatureCollection", features: available.flatMap(file => europeCoastCache.get(file)) };
  if (source) source.setData(data);
  else installCoastalOutline(map, EUROPE_COAST_SOURCE, data);
  europeCoastSignature = signature;
  const retained = new Set(wanted);
  for (const file of europeCoastCache.keys()) {
    if (europeCoastCache.size <= 36) break;
    if (!retained.has(file)) europeCoastCache.delete(file);
  }
  orderMapLibreReadableBoundaryLayers();
}

function refreshMapLibrePilotLandPaint() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  const renderStyle = getContinentalRenderStyle();
  const coastlineWidth = isEarthMapDarkMode() ? 1.25 : 1;
  if (map.getLayer?.(MAPLIBRE_LAND_FILL_LAYER_ID)) {
    map.setPaintProperty?.(MAPLIBRE_LAND_FILL_LAYER_ID, "fill-color", renderStyle.land);
    map.setPaintProperty?.(MAPLIBRE_LAND_FILL_LAYER_ID, "fill-opacity", 1);
  }
  if (map.getLayer?.(MAPLIBRE_COASTLINE_LAYER_ID)) {
    map.setPaintProperty?.(MAPLIBRE_COASTLINE_LAYER_ID, "line-color", renderStyle.outline);
    map.setPaintProperty?.(MAPLIBRE_COASTLINE_LAYER_ID, "line-width", coastlineWidth);
    map.setPaintProperty?.(MAPLIBRE_COASTLINE_LAYER_ID, "line-opacity", 1);
  }
  if (map.getLayer(MAPLIBRE_RIVER_SURFACE_ID)) {
    map.setPaintProperty(MAPLIBRE_RIVER_SURFACE_ID, "fill-color", renderStyle.sea);
  }
  if (map.getLayer(MAPLIBRE_RIVER_BANKS_ID)) {
    map.setPaintProperty(MAPLIBRE_RIVER_BANKS_ID, "line-color", renderStyle.outline);
    map.setPaintProperty(MAPLIBRE_RIVER_BANKS_ID, "line-width", coastlineWidth);
  }
  paintCoastalOutline(map, GERMAN_OUTLINE_SOURCE, renderStyle);
  for (const region of REGIONAL_COASTS) paintCoastalOutline(map, region.source, renderStyle);
  paintCoastalOutline(map, EUROPE_COAST_SOURCE, renderStyle);
  mapLibreEngineState.coastlineColor = renderStyle.outline;
  mapLibreEngineState.coastlineWidth = coastlineWidth;
}

function commitMapLibrePilotLandCollection(geojson, label = "natural-earth-10m-land-committed") {
  // Fill and coastline are updated from the same detail level.
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded || !geojson?.features?.length) return false;
  const source = map.getSource?.(MAPLIBRE_LAND_SOURCE_ID);
  const coastline = map.getSource?.(MAPLIBRE_COASTLINE_SOURCE_ID);
  const hasLandLayers = Boolean(map.getLayer?.(MAPLIBRE_LAND_FILL_LAYER_ID))
    && Boolean(map.getLayer?.(MAPLIBRE_COASTLINE_LAYER_ID));
  if (!source?.setData || !coastline?.setData || !hasLandLayers) return false;
  const startedAt = performance.now();
  const land = cloneGeoJsonForMapLibre(geojson);
  source.setData(land);
  coastline.setData(createLandCoastlineCollection(land));
  refreshMapLibrePilotLandPaint();
  mapLibreEngineState.landSource = label;
  mapLibreEngineState.landFeatureCount = geojson.features.length;
  mapLibreEngineState.landLoadMs = performance.now() - startedAt;
  mapLibreEngineState.status = "ready";
  mapLibreEngineState.error = "";
  orderMapLibreReadableBoundaryLayers();
  updateMapLibreDiagnosticsFrame();
  return true;
}

const WATER_DETAIL_REGIONS = [
  { bounds: [8.85, 47.47, 9.76, 47.83], file: "bodensee-1156846.geojson",
    replaces: [1159114259, 1159115487] },
  { bounds: [9.25, 47.55, 14.5, 54.45], file: "german-lakes.geojson" },
];
let activeWaterDetailRegions = [];

function getActiveWaterDetailRegions() {
  const map = mapLibreEngineState.map;
  if (map?.getZoom() < 5.5 || mapLibreEngineState.waterDetail !== "full") return [];
  const bounds = getMapLibreExpandedBounds(0);
  return WATER_DETAIL_REGIONS.filter(region => region.data && doesBboxIntersectMapLibreBounds(region.bounds, bounds));
}

function syncWaterDetails() {
  const map = mapLibreEngineState.map;
  const bounds = map?.getZoom() >= 5.5 ? getMapLibreExpandedBounds(0) : null;
  for (const region of WATER_DETAIL_REGIONS) {
    if (region.data || region.request || Date.now() < (region.retryAt || 0)
        || !doesBboxIntersectMapLibreBounds(region.bounds, bounds)) continue;
    region.request = fetch(`../assets/geojson/openstreetmap/${region.file}?v=1`)
      .then(response => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      }).then(data => {
        region.data = data.type === "Feature" ? [data] : data.features;
        region.replaces = data.replaces || region.replaces;
        syncWaterDetails();
      }).catch(error => {
        region.retryAt = Date.now() + 15000;
        console.warn("Detaillierte Seeufer konnten nicht geladen werden.", error);
      }).finally(() => { region.request = null; });
  }
  const source = map?.getSource(MAPLIBRE_WATER_SOURCE_ID);
  const active = getActiveWaterDetailRegions();
  if (source && (active.length !== activeWaterDetailRegions.length
      || active.some((region, index) => region !== activeWaterDetailRegions[index]))) {
    activeWaterDetailRegions = active;
    source.setData(getMapLibrePilotWaterGeoJson());
  }
}

function getMapLibrePilotWaterGeoJson() {
  const original = mapLibreEngineState.waterGeoJson;
  if (!original?.features?.length) return null;
  if (!activeWaterDetailRegions.length) return cloneGeoJsonForMapLibre(original);
  const replaces = new Set(activeWaterDetailRegions.flatMap(region => region.replaces));
  const overview = original.features.filter(feature => !replaces.has(Number(feature.properties?.ne_id)));
  return cloneGeoJsonForMapLibre({
    ...original,
    features: [...overview, ...activeWaterDetailRegions.flatMap(region => region.data)],
  });
}

function loadMapLibrePilotWaterGeoJson(detail = "full") {
  if (mapLibreEngineState.waterGeoJson?.features?.length && mapLibreEngineState.waterDetail === detail) {
    return Promise.resolve(mapLibreEngineState.waterGeoJson);
  }
  if (mapLibreEngineState.waterPromise) return mapLibreEngineState.waterPromise;
  mapLibreEngineState.waterLoadMode = detail === "major" ? "script-major" : "script";
  const startedAt = performance.now();
  const loaders = [
    loadEarthMapScriptAsset(
      "natural-earth-enclosed-seas-10m",
      "../assets/geojson/natural-earth/10m/ne_10m_enclosed_seas.js?v=20260709a",
      () => Boolean(window.EarthMapNaturalEarthEnclosedSeas10m?.features?.length),
    ),
  ];
  if (detail !== "major") {
    loaders.unshift(loadEarthMapScriptAsset(
      "natural-earth-lakes-10m",
      "../assets/geojson/natural-earth/10m/ne_10m_lakes.js?v=20260709a",
      () => Boolean(window.EarthMapNaturalEarthLakes10m?.features?.length),
    ));
  }
  mapLibreEngineState.waterPromise = Promise.all(loaders)
    .then(() => {
      const features = [
        ...(detail === "major" ? [] : (window.EarthMapNaturalEarthLakes10m?.features || [])),
        ...(window.EarthMapNaturalEarthEnclosedSeas10m?.features || []),
      ];
      mapLibreEngineState.waterGeoJson = {
        type: "FeatureCollection",
        name: detail === "major" ? "natural-earth-10m-major-water" : "natural-earth-10m-water",
        features,
      };
      mapLibreEngineState.waterDetail = detail;
      mapLibreEngineState.waterFeatureCount = features.length;
      mapLibreEngineState.waterLoadMs = performance.now() - startedAt;
      return mapLibreEngineState.waterGeoJson;
    })
    .finally(() => {
      mapLibreEngineState.waterPromise = null;
    });
  return mapLibreEngineState.waterPromise;
}

async function loadMapLibrePilotAdmin0GeoJson() {
  if (mapLibreEngineState.admin0GeoJson?.features?.length) return mapLibreEngineState.admin0GeoJson;
  if (mapLibreEngineState.admin0Promise) return mapLibreEngineState.admin0Promise;
  const startedAt = performance.now();
  mapLibreEngineState.admin0Promise = (async () => {
    const index = await loadNaturalEarthAdmin0EngineIndex();
    const chunks = index?.chunks || [];
    mapLibreEngineState.admin0TotalChunks = chunks.length;
    mapLibreEngineState.admin0LoadedChunks = 0;
    const features = [];
    // Pilotregel: Admin-0 wird hier noch als Gesamt-Source installiert. Das
    // bestätigt Layer-Reihenfolge, Styling und Boundary-Set-Datenfluss. Die
    // produktive Stufe ersetzt diese Source durch MVT/PMTiles-Kacheln.
    for (let indexOffset = 0; indexOffset < chunks.length; indexOffset += 12) {
      const batch = chunks.slice(indexOffset, indexOffset + 12);
      const loaded = await Promise.all(batch.map((entry) => loadNaturalEarthAdmin0EngineFeature(entry)));
      features.push(...loaded.filter(Boolean));
      mapLibreEngineState.admin0LoadedChunks = Math.min(indexOffset + batch.length, chunks.length);
      mapLibreEngineState.admin0FeatureCount = features.length;
      renderMapEngineDiagnostics();
      await waitForNextFrame();
    }
    mapLibreEngineState.admin0GeoJson = {
      type: "FeatureCollection",
      name: "natural-earth-10m-admin0-boundary-set",
      features,
    };
    mapLibreEngineState.admin0FeatureCount = features.length;
    mapLibreEngineState.admin0LoadMs = performance.now() - startedAt;
    return mapLibreEngineState.admin0GeoJson;
  })().finally(() => {
    mapLibreEngineState.admin0Promise = null;
  });
  return mapLibreEngineState.admin0Promise;
}

function loadMapLibrePilotAdmin0BoundaryGeoJson() {
  if (mapLibreEngineState.admin0BoundaryGeoJson?.features?.length) {
    return Promise.resolve(mapLibreEngineState.admin0BoundaryGeoJson);
  }
  if (mapLibreEngineState.admin0BoundaryPromise) return mapLibreEngineState.admin0BoundaryPromise;
  mapLibreEngineState.admin0BoundaryPromise = (async () => {
      // Load the tagged shared geometry used by the close-zoom border filters.
      await loadNaturalEarthAdmin0BoundaryLayer();
      const overviewLines = window.EarthMapNaturalEarthAdmin0Boundaries10m;
      const pipelineLines = overviewLines?.features?.length ? overviewLines
        : await loadNaturalEarthAdmin0EngineBoundaryLines().catch(error => {
          console.warn("Globus-Staatsgrenzen konnten nicht geladen werden.", error);
          return null;
        });
      const baikonurFeature = await loadMapLibreBaikonurAdmin0Feature();
      mapLibreEngineState.admin0SpecialBoundaryGeoJson = baikonurFeature
        ? { type: "FeatureCollection", features: [baikonurFeature] }
        : null;
      let source = pipelineLines?.features?.length ? pipelineLines : null;
      if (!source?.features?.length) {
        const admin0GeoJson = await loadMapLibrePilotAdmin0GeoJson();
        source = admin0GeoJson?.features?.length
          ? createAdmin0PolygonRingBoundaryLineCollection(admin0GeoJson)
          : null;
      }
      mapLibreEngineState.admin0BoundaryGeoJson = source?.features?.length
        ? removeWorldEdgesFromBoundaryLines(removeBaikonurSegmentsFromAdmin0Boundaries(source))
        : null;
      mapLibreEngineState.admin0BoundaryFeatureCount = mapLibreEngineState.admin0BoundaryGeoJson?.features?.length || 0;
      return mapLibreEngineState.admin0BoundaryGeoJson;
    })()
    .finally(() => {
      mapLibreEngineState.admin0BoundaryPromise = null;
    });
  return mapLibreEngineState.admin0BoundaryPromise;
}

async function loadMapLibreBaikonurAdmin0Feature() {
  try {
    await loadNaturalEarthAdmin0EngineIndex();
    const entry = getNaturalEarthAdmin0EngineEntryByIso3("KAB");
    if (!entry) return null;
    return await loadNaturalEarthAdmin0EngineFeature(entry);
  } catch (error) {
    console.warn("EarthMap-Baikonur-Sondergrenze konnte nicht geladen werden.", error);
    return null;
  }
}

function isCoordinateInsideBbox(coordinate, bbox) {
  if (!Array.isArray(coordinate) || coordinate.length < 2) return false;
  const lon = Number(coordinate[0]);
  const lat = Number(coordinate[1]);
  return Number.isFinite(lon)
    && Number.isFinite(lat)
    && lon >= bbox[0]
    && lon <= bbox[2]
    && lat >= bbox[1]
    && lat <= bbox[3];
}

function shouldRemoveBaikonurAdmin0Line(line) {
  if (!Array.isArray(line) || line.length < 2) return false;
  const points = line.filter((point) => Array.isArray(point) && point.length >= 2);
  if (!points.length) return false;
  const midpoint = points.reduce((acc, point) => [acc[0] + Number(point[0] || 0), acc[1] + Number(point[1] || 0)], [0, 0])
    .map((sum) => sum / points.length);
  return points.every((point) => isCoordinateInsideBbox(point, MAPLIBRE_BAIKONUR_BBOX))
    || isCoordinateInsideBbox(midpoint, MAPLIBRE_BAIKONUR_BBOX);
}

function removeBaikonurSegmentsFromAdmin0Boundaries(source) {
  // Baikonur (KAB) ist ein lease/Sondergebiet und soll nicht wie eine normale
  // Staatsgrenze erscheinen. Die ADM-0-Grenzen werden aus referenzierbaren
  // Länderpolygonen abgeleitet; hier schneiden wir nur dessen kompakten Ring
  // heraus und zeichnen ihn anschließend als Sondergrenze separat.
  return {
    ...source,
    features: (source.features || []).map((feature) => {
      const geometry = feature?.geometry || {};
      if (geometry.type === "MultiLineString") {
        return {
          ...feature,
          geometry: {
            ...geometry,
            coordinates: (geometry.coordinates || []).filter((line) => !shouldRemoveBaikonurAdmin0Line(line)),
          },
        };
      }
      if (geometry.type === "LineString" && shouldRemoveBaikonurAdmin0Line(geometry.coordinates || [])) {
        return null;
      }
      return feature;
    }).filter(Boolean),
  };
}

function installMapLibrePilotLandLayer(detail = "start") {
  const map = mapLibreEngineState.map;
  if (!map) return false;
  if (!map.isStyleLoaded?.()) {
    mapLibreEngineState.status = "land-waiting-for-style";
    map.once("idle", () => {
      const zoom = getMapLibreZoomFromGlobeZoom();
      installMapLibrePilotLandLayer(zoom < MAPLIBRE_FULL_LAND_LOAD_ZOOM ? "start" : detail);
    });
    renderMapEngineDiagnostics();
    return false;
  }
  const startedAt = performance.now();
  const dataset = getMapLibrePilotLandDataset(detail);
  const land = dataset?.geojson || null;
  if (!dataset?.geojsonUrl && !land?.features?.length) {
    mapLibreEngineState.landSource = "missing";
    mapLibreEngineState.landFeatureCount = 0;
    renderMapEngineDiagnostics();
    return false;
  }
  try {
    const renderStyle = getContinentalRenderStyle();
    const coastlineWidth = isEarthMapDarkMode() ? 1.25 : 1;
    removeMapLibrePilotLandLayer();
    map.addSource(MAPLIBRE_LAND_SOURCE_ID, { type: "geojson", data: land });
    map.addSource(MAPLIBRE_COASTLINE_SOURCE_ID, {
      type: "geojson",
      data: createLandCoastlineCollection(land),
    });
    const landBeforeId = getFirstExistingMapLibreLayerId([
      MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID,
      MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID,
      MAPLIBRE_WATER_FILL_LAYER_ID,
      MAPLIBRE_COASTLINE_LAYER_ID,
      MAPLIBRE_WATER_OUTLINE_LAYER_ID,
      MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID,
      MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
    ]);
    map.addLayer({
      id: MAPLIBRE_LAND_FILL_LAYER_ID,
      type: "fill",
      source: MAPLIBRE_LAND_SOURCE_ID,
      paint: {
        "fill-color": renderStyle.land,
        "fill-opacity": 1,
      },
    }, landBeforeId);
    map.addLayer({
      id: MAPLIBRE_COASTLINE_LAYER_ID,
      type: "line",
      source: MAPLIBRE_COASTLINE_SOURCE_ID,
      paint: {
        "line-color": renderStyle.outline,
        "line-width": coastlineWidth,
        "line-opacity": 1,
      },
    });
    mapLibreEngineState.landSource = dataset.label;
    mapLibreEngineState.landFeatureCount = dataset.featureCount || land.features.length;
    mapLibreEngineState.landLoadMs = performance.now() - startedAt;
    mapLibreEngineState.coastlineColor = renderStyle.outline;
    mapLibreEngineState.coastlineWidth = coastlineWidth;
    mapLibreEngineState.status = "ready";
    mapLibreEngineState.error = "";
    map.resize?.();
    orderMapLibreReadableBoundaryLayers();
    syncRegionalCoasts(map, map.getZoom());
    updateMapLibreDiagnosticsFrame();
    return true;
  } catch (error) {
    mapLibreEngineState.status = "land-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
    return false;
  }
}

function installMapLibrePilotWaterLayer() {
  const map = mapLibreEngineState.map;
  if (!map) return false;
  if (!map.isStyleLoaded?.()) {
    mapLibreEngineState.status = "water-waiting-for-style";
    map.once("idle", installMapLibrePilotWaterLayer);
    renderMapEngineDiagnostics();
    return false;
  }
  activeWaterDetailRegions = getActiveWaterDetailRegions();
  const water = getMapLibrePilotWaterGeoJson();
  if (!water?.features?.length) {
    mapLibreEngineState.waterFeatureCount = 0;
    renderMapEngineDiagnostics();
    return false;
  }
  try {
    const renderStyle = getContinentalRenderStyle();
    const outline = isEarthMapDarkMode()
      ? DARK_MAP_COASTLINE_COLOR
      : getThemeMapColor("--water-outline", "rgba(92,96,94,.28)");
    removeMapLibrePilotWaterLayer();
    map.addSource(MAPLIBRE_WATER_SOURCE_ID, {
      type: "geojson",
      data: water,
    });
    map.addLayer({
      id: MAPLIBRE_WATER_FILL_LAYER_ID,
      type: "fill",
      source: MAPLIBRE_WATER_SOURCE_ID,
      paint: {
        "fill-color": renderStyle.sea,
        "fill-opacity": 1,
      },
    }, map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID) ? MAPLIBRE_COASTLINE_LAYER_ID : undefined);
    map.addLayer({
      id: MAPLIBRE_WATER_OUTLINE_LAYER_ID,
      type: "line",
      source: MAPLIBRE_WATER_SOURCE_ID,
      filter: ["!=", ["get", "name"], "Caspian Sea"],
      paint: {
        "line-color": outline,
        "line-width": isEarthMapDarkMode() ? 1.05 : 0.85,
        "line-opacity": 1,
      },
    });
    mapLibreEngineState.waterFeatureCount = water.features.length;
    mapLibreEngineState.status = "ready";
    mapLibreEngineState.error = "";
    syncMapLibreSearchHighlight();
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
    orderMapLibreReadableBoundaryLayers();
    updateMapLibreDiagnosticsFrame();
    return true;
  } catch (error) {
    mapLibreEngineState.status = "water-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
    return false;
  }
}

function installMapLibrePilotAdmin0Layer() {
  const map = mapLibreEngineState.map;
  if (!map) return false;
  if (!map.isStyleLoaded?.()) {
    mapLibreEngineState.status = "admin0-waiting-for-style";
    map.once("idle", installMapLibrePilotAdmin0Layer);
    renderMapEngineDiagnostics();
    return false;
  }
  const admin0Boundaries = mapLibreEngineState.admin0BoundaryGeoJson;
  const overview = window.GlobusAdmin0Overview;
  if (!admin0Boundaries?.features?.length && !overview?.features?.length) {
    renderMapEngineDiagnostics();
    return false;
  }
  try {
    const boundaryColor = isEarthMapDarkMode()
      ? "rgba(74,82,80,.96)"
      : "rgba(66,72,68,.86)";
    const admin0LowBoundaries = overview || createLowZoomBoundaryLineCollection(admin0Boundaries, {
      // Low-Zoom darf beruhigen, aber keine politischen Linien verschlucken:
      // Die erste Version war zu grob und ließ z.B. in Afrika ganze
      // Grenzabschnitte verschwinden. Diese Werte halten Kleinstfragmente
      // zurück, bleiben aber nah genug an der 10m-Geometrie, damit Markierung
      // und Boundary-Linie kartografisch zusammenfallen.
      tolerance: 0.045,
    });
    removeMapLibrePilotAdmin0Layer();
    if (admin0LowBoundaries.features.length) {
      map.addSource(MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID, {
        type: "geojson",
        data: cloneGeoJsonForMapLibre(admin0LowBoundaries),
      });
      map.addLayer({
        id: MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID,
        type: "line",
        source: MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID,
        maxzoom: 3.45,
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": boundaryColor,
          "line-width": [
            "interpolate", ["linear"], ["zoom"],
            0, 1.05,
            2.5, 1.12,
            3.45, 1.18,
          ],
          "line-opacity": [
            "interpolate", ["linear"], ["zoom"],
            0, 0.88,
            2.8, 0.94,
            3.45, 0.78,
          ],
        },
      }, map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID)
        ? MAPLIBRE_WATER_OUTLINE_LAYER_ID
        : (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID) ? MAPLIBRE_COASTLINE_LAYER_ID : undefined));
    }
    if (admin0Boundaries?.features?.length) {
      map.addSource(MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID, {
      type: "geojson",
      data: cloneGeoJsonForMapLibre(admin0Boundaries),
    });
    map.addLayer({
      id: MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID,
      type: "line",
      source: MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID,
      minzoom: MAPLIBRE_ADMIN0_DETAIL_LOAD_ZOOM,
      layout: {
        "line-cap": "round",
        "line-join": "round",
      },
      paint: {
        "line-color": boundaryColor,
        "line-width": [
          "interpolate", ["linear"], ["zoom"],
          2.25, 0.86,
          2.5, 1.22,
          5.5, 1.34,
          9, 1.46,
        ],
        "line-opacity": [
          "interpolate", ["linear"], ["zoom"],
          2.25, 0.22,
          3.15, 0.58,
          4.2, 0.88,
          6, 1,
        ],
      },
    }, map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID)
      ? MAPLIBRE_WATER_OUTLINE_LAYER_ID
      : (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID) ? MAPLIBRE_COASTLINE_LAYER_ID : undefined));
    }
    if (mapLibreEngineState.admin0SpecialBoundaryGeoJson?.features?.length) {
      map.addSource(MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_SOURCE_ID, {
        type: "geojson",
        data: cloneGeoJsonForMapLibre(mapLibreEngineState.admin0SpecialBoundaryGeoJson),
      });
      map.addLayer({
        id: MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID,
        type: "line",
        source: MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_SOURCE_ID,
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": isEarthMapDarkMode() ? "rgba(74,82,80,.98)" : "rgba(64,70,67,.78)",
          "line-width": [
            "interpolate", ["linear"], ["zoom"],
            0, 0.96,
            3, 1.02,
            6, 0.94,
            10, 1.08,
          ],
          "line-opacity": [
            "interpolate", ["linear"], ["zoom"],
            0, 0.9,
            3, 0.92,
            6, 0.94,
          ],
        },
      }, map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID)
        ? MAPLIBRE_WATER_OUTLINE_LAYER_ID
        : (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID) ? MAPLIBRE_COASTLINE_LAYER_ID : undefined));
    }
    mapLibreEngineState.status = "ready";
    mapLibreEngineState.error = "";
    syncMapLibreSearchHighlight();
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
    orderMapLibreReadableBoundaryLayers();
    updateMapLibreDiagnosticsFrame();
    return true;
  } catch (error) {
    mapLibreEngineState.status = "admin0-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
    return false;
  }
}

function requestMapLibrePilotAdmin0Layer() {
  if (getMapLibreZoomFromGlobeZoom() < MAPLIBRE_ADMIN0_DETAIL_LOAD_ZOOM && window.GlobusAdmin0Overview) {
    if (!mapLibreEngineState.map?.getSource(MAPLIBRE_ADMIN0_BOUNDARY_LOW_SOURCE_ID)) {
      installMapLibrePilotAdmin0Layer();
    }
    return;
  }
  if (mapLibreEngineState.admin0BoundaryGeoJson?.features?.length || mapLibreEngineState.admin0BoundaryPromise) return;
  mapLibreEngineState.status = "loading-admin0";
  mapLibreEngineState.error = "Natural-Earth-10m-Admin-0-Grenzen werden geladen";
  renderMapEngineDiagnostics();
  runWhenIdle(() => {
    loadMapLibrePilotAdmin0BoundaryGeoJson()
      .then((geojson) => {
        if (!geojson?.features?.length) {
          mapLibreEngineState.status = "admin0-missing";
          mapLibreEngineState.error = "Admin-0-Grenzen enthalten keine Features";
          renderMapEngineDiagnostics();
          return;
        }
        mapLibreEngineState.admin0FeatureCount = geojson.features.length;
        mapLibreEngineState.admin0LoadedChunks = 1;
        mapLibreEngineState.admin0TotalChunks = 1;
        installMapLibrePilotAdmin0Layer();
        syncMapLibreCamera();
      })
      .catch((error) => {
        mapLibreEngineState.status = "admin0-error";
        mapLibreEngineState.error = error?.message || String(error);
        renderMapEngineDiagnostics();
      });
  }, 120);
}

function collectMapLibreSearchFeatures(input, output = []) {
  if (!input) return output;
  if (Array.isArray(input)) {
    input.forEach((entry) => collectMapLibreSearchFeatures(entry, output));
    return output;
  }
  if (input.type === "FeatureCollection") {
    (input.features || []).forEach((feature) => collectMapLibreSearchFeatures(feature, output));
    return output;
  }
  if (input.type === "Feature") output.push(input);
  return output;
}

function isNaturalEarthAdmin1Feature(feature) {
  const props = feature?.properties || {};
  return !isNaturalEarthAdmin2Feature(feature) && Boolean(props.iso_3166_2 || props.ISO3166_2 || props.adm1_code);
}

function isNaturalEarthAdmin2Feature(feature) {
  const props = feature?.properties || {};
  return Boolean(
    props.adm2_code
    || props.ADM2_CODE
    || /^natural-earth:10m:admin2:/i.test(String(feature?.stable_id || feature?.id || "")),
  );
}

function getFeaturePolygonCoordinates(feature) {
  const geometry = feature?.geometry || {};
  if (geometry.type === "Polygon") return [geometry.coordinates || []];
  if (geometry.type === "MultiPolygon") return geometry.coordinates || [];
  return [];
}

function getBoundarySegmentCoordKey(point) {
  const lon = Number(point?.[0]);
  const lat = Number(point?.[1]);
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return "";
  return `${lon.toFixed(5)},${lat.toFixed(5)}`;
}

function getBoundarySegmentKey(a, b) {
  const aKey = getBoundarySegmentCoordKey(a);
  const bKey = getBoundarySegmentCoordKey(b);
  if (!aKey || !bKey || aKey === bKey) return "";
  return aKey < bKey ? `${aKey}|${bKey}` : `${bKey}|${aKey}`;
}

function simplifyLineStringCoordinates(coordinates = [], tolerance = 0.18) {
  const points = coordinates
    .filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]))
    .map((point) => [Number(point[0]), Number(point[1])]);
  if (points.length <= 2 || tolerance <= 0) return points;
  const first = points[0];
  const last = points[points.length - 1];
  const isClosed = first && last
    && Math.abs(first[0] - last[0]) < 1e-9
    && Math.abs(first[1] - last[1]) < 1e-9;
  if (isClosed) {
    const simplifiedRing = simplifyClosedRing(points, tolerance);
    return simplifiedRing.length >= 4 ? simplifiedRing : points;
  }
  const keep = simplifyOpenLine(points, tolerance * tolerance);
  return [...keep].sort((a, b) => a - b).map((index) => points[index]);
}

function createLowZoomBoundaryLineCollection(geojson, options = {}) {
  const tolerance = Number.isFinite(options.tolerance) ? options.tolerance : 0.22;
  const features = [];
  (geojson?.features || []).forEach((feature, index) => {
    const geometry = feature?.geometry || {};
    const lines = geometry.type === "LineString"
      ? [geometry.coordinates || []]
      : geometry.type === "MultiLineString"
        ? (geometry.coordinates || [])
        : [];
    lines.forEach((line) => {
      const simplified = simplifyLineStringCoordinates(line, tolerance);
      if (simplified.length < 2) return;
      features.push({
        type: "Feature",
        id: `admin0-low-${features.length}-${index}`,
        properties: { ...(feature.properties || {}), _earthMapBoundaryDetail: "low" },
        geometry: { type: "LineString", coordinates: simplified },
      });
    });
  });
  return { type: "FeatureCollection", name: "earthmap-admin0-low-boundaries", features };
}

function getBoundarySegmentGroupKey(segment) {
  return `${segment.boundaryClass || "detail"}|${segment.countryIso3 || ""}`;
}

function getOtherBoundarySegmentPoint(segment, pointKey) {
  const startKey = getBoundarySegmentCoordKey(segment.coordinates[0]);
  return startKey === pointKey ? segment.coordinates[1] : segment.coordinates[0];
}

function stitchBoundarySegmentsToLineFeatures(segments) {
  const groups = new Map();
  segments.forEach((segment) => {
    const key = getBoundarySegmentGroupKey(segment);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(segment);
  });
  const features = [];
  groups.forEach((groupSegments, groupKey) => {
    const adjacency = new Map();
    const used = new Set();
    groupSegments.forEach((segment, index) => {
      segment._stitchId = `${groupKey}:${index}`;
      const startKey = getBoundarySegmentCoordKey(segment.coordinates[0]);
      const endKey = getBoundarySegmentCoordKey(segment.coordinates[1]);
      if (!adjacency.has(startKey)) adjacency.set(startKey, []);
      if (!adjacency.has(endKey)) adjacency.set(endKey, []);
      adjacency.get(startKey).push(segment);
      adjacency.get(endKey).push(segment);
    });

    const findNext = (pointKey) => (adjacency.get(pointKey) || []).find((segment) => !used.has(segment._stitchId));
    const starts = [...adjacency.entries()]
      .filter(([, connected]) => connected.length !== 2)
      .map(([pointKey]) => pointKey);

    const consumePath = (startSegment, startPointKey) => {
      const coordinates = [];
      let currentSegment = startSegment;
      let currentPointKey = startPointKey;
      while (currentSegment && !used.has(currentSegment._stitchId)) {
        used.add(currentSegment._stitchId);
        const otherPoint = getOtherBoundarySegmentPoint(currentSegment, currentPointKey);
        const currentPoint = currentSegment.coordinates.find((point) => getBoundarySegmentCoordKey(point) === currentPointKey);
        if (!coordinates.length && currentPoint) coordinates.push(currentPoint);
        coordinates.push(otherPoint);
        currentPointKey = getBoundarySegmentCoordKey(otherPoint);
        currentSegment = findNext(currentPointKey);
      }
      return coordinates;
    };

    starts.forEach((startPointKey) => {
      let segment = findNext(startPointKey);
      while (segment) {
        const coordinates = consumePath(segment, startPointKey);
        if (coordinates.length > 1) {
          features.push({
            type: "Feature",
            id: `admin1-boundary-${features.length}`,
            properties: {
              _earthMapAdmin1BoundaryClass: segment.boundaryClass,
              _earthMapAdmin1CountryIso3: segment.countryIso3 || "",
              _earthMapSharedBoundaryCount: segment.count,
            },
            geometry: { type: "LineString", coordinates },
          });
        }
        segment = findNext(startPointKey);
      }
    });

    groupSegments.forEach((segment) => {
      if (used.has(segment._stitchId)) return;
      const startKey = getBoundarySegmentCoordKey(segment.coordinates[0]);
      const coordinates = consumePath(segment, startKey);
      if (coordinates.length > 1) {
        features.push({
          type: "Feature",
          id: `admin1-boundary-${features.length}`,
          properties: {
            _earthMapAdmin1BoundaryClass: segment.boundaryClass,
            _earthMapAdmin1CountryIso3: segment.countryIso3 || "",
            _earthMapSharedBoundaryCount: segment.count,
          },
          geometry: { type: "LineString", coordinates },
        });
      }
    });
  });
  return features;
}

function createUniqueAdmin1BoundaryLineCollection(geojson) {
  const segments = new Map();
  (geojson?.features || []).forEach((feature, featureIndex) => {
    const polygons = getFeaturePolygonCoordinates(feature);
    const props = feature.properties || {};
    const isPermanent = props._earthMapAdmin1BoundaryClass === "permanent";
    const countryIso3 = props._earthMapAdmin1CountryIso3 || getNaturalEarthAdmin1CountryIso3(feature);
    polygons.forEach((polygon) => {
      (polygon || []).forEach((ring) => {
        if (!Array.isArray(ring) || ring.length < 2) return;
        for (let index = 0; index < ring.length - 1; index += 1) {
          const start = ring[index];
          const end = ring[index + 1];
          const key = getBoundarySegmentKey(start, end);
          if (!key) continue;
          const existing = segments.get(key);
          if (existing) {
            existing.count += 1;
            if (isPermanent && existing.boundaryClass !== "permanent") {
              existing.boundaryClass = "permanent";
              existing.countryIso3 = countryIso3;
            }
            return;
          }
          segments.set(key, {
            count: 1,
            coordinates: [[Number(start[0]), Number(start[1])], [Number(end[0]), Number(end[1])]],
            boundaryClass: isPermanent ? "permanent" : "detail",
            countryIso3,
            featureIndex,
          });
        }
      });
    });
  });
  // Kartografische Regel: Admin-1-Linien werden segmentweise dedupliziert.
  // Exakt identische Kanten zweier Nachbarflächen werden nur einmal gezeichnet,
  // aber einseitige Segmente bleiben erhalten. Natural-Earth-Grenzen sind nicht
  // überall perfekt als Gegenkante modelliert; eine reine "count > 1"-Regel
  // erzeugt darum fragmentarische Binnenlinien.
  return {
    type: "FeatureCollection",
    name: "earthmap-admin1-unique-boundaries",
    features: stitchBoundarySegmentsToLineFeatures([...segments.values()]),
  };
}

function createAdmin0PolygonRingBoundaryLineCollection(geojson) {
  const features = [];
  (geojson?.features || []).forEach((feature, featureIndex) => {
    const polygons = getFeaturePolygonCoordinates(feature);
    const countryIso3 = getNaturalEarthIso3(feature).toUpperCase();
    const props = feature.properties || {};
    polygons.forEach((polygon, polygonIndex) => {
      (polygon || []).forEach((ring, ringIndex) => {
        if (!Array.isArray(ring) || ring.length < 2) return;
        const coordinates = ring
          .filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]))
          .map((point) => [Number(point[0]), Number(point[1])]);
        if (coordinates.length < 2) return;
        features.push({
          type: "Feature",
          id: `admin0-ring-${featureIndex}-${polygonIndex}-${ringIndex}`,
          properties: {
            ...props,
            _earthMapBoundaryDetail: "ring",
            _earthMapAdmin0CountryIso3: countryIso3,
            _earthMapAdmin0RingIndex: ringIndex,
          },
          geometry: { type: "LineString", coordinates },
        });
      });
    });
  });
  // Architekturregel: Die interaktive Engine darf an dieser Stelle keine
  // Topologie "erraten". Natural-Earth-ADM0-Ringe sind unsere referenzierbare
  // Wahrheit; fehlertolerante Deduplikation oder echte Shared-Boundary-
  // Generalisierung gehört später in die Build-Pipeline (MVT/PMTiles), nicht
  // in die Live-Darstellung. So gehen keine Staatsgrenzen wie in Afrika/Egypten
  // durch Segment-Stitching verloren.
  return {
    type: "FeatureCollection",
    name: "earthmap-admin0-polygon-ring-boundaries",
    features,
  };
}

function isPermanentAdmin1BoundaryFeature(feature) {
  const props = feature?.properties || {};
  const iso3 = getNaturalEarthAdmin1CountryIso3(feature);
  const type = String(props.type || "").toLowerCase();
  const typeEn = String(props.type_en || "").toLowerCase();
  const constitutionalStatus = String(
    feature?.constitutional_status
    || feature?.classification?.constitutional_status
    || props.constitutional_status
    || props.ziselin_constitutional_status
    || "",
  ).toLowerCase();
  if (constitutionalStatus === "ordinary") return false;
  if (["federal_subject", "autonomous_region", "constituent_country", "special_region"].includes(constitutionalStatus)) {
    return true;
  }
  const ownCategory = [
    feature?.classification?.sovereignty_status,
    feature?.classification?.relation_to_parent,
    feature?.classification?.boundary_type,
    feature?.boundary_type,
    feature?.sovereignty_status,
    feature?.relation_to_parent,
    props.ziselin_sovereignty_status,
    props.ziselin_relation_to_parent,
    props.ziselin_boundary_type,
  ].map((value) => String(value || "").toLowerCase()).join(" ");
  // Fachregel: Normale ADM1-Details bleiben abschaltbar. Dauerhaft sichtbar
  // sind Einheiten, die föderale, konstitutionelle oder autonome Subjekte
  // darstellen. Eigene Boundary-Set-v1-Kategorien haben Vorrang; Natural-
  // Earth-Typen werden danach länderspezifisch interpretiert, weil dieselben
  // Wörter ("province", "state", "region") je nach Staat Verschiedenes meinen.
  if (/\b(federal_subject|federated_subject|constituent_country|home_nation|autonomous_region|autonomous_subject)\b/.test(ownCategory)) {
    return true;
  }
  if (/\b(ordinary_administrative|district|borough|county|municipality|department)\b/.test(ownCategory)) {
    return false;
  }

  // Natural Earth führt Baikonur als eigenes Sonderkürzel KAB. Das Gebiet ist
  // politisch sichtbar, soll aber nicht wie eine gewöhnliche kasachische
  // Binnenverwaltung wirken; deshalb läuft es über die gestrichelte Sonderklasse.
  if (iso3 === "KAB") return true;

  if (iso3 === "DEU") return type === "land" || typeEn === "state";
  if (iso3 === "USA") return type === "state" || typeEn === "state";
  if (iso3 === "CAN") return type === "province" || typeEn === "province" || type === "territoire" || typeEn === "territory";
  if (iso3 === "AUS") return type === "state" || typeEn === "state" || typeEn === "territory";
  if (iso3 === "AUT") return type === "land" || typeEn === "state";
  if (iso3 === "CHE") return type === "canton" || typeEn === "canton";
  if (iso3 === "BRA") return type === "estado" || typeEn === "state";
  if (iso3 === "MEX") return type === "estado" || typeEn === "state";
  if (iso3 === "RUS") {
    return type === "respublika"
      || typeEn === "republic"
      || type.includes("avtonom")
      || typeEn.includes("autonomous");
  }
  // Natural Earth bildet die britischen Home Nations im Admin-1-Datensatz
  // nicht als saubere vier Gesamtflächen ab. Bis wir ein kuratiertes
  // Boundary-Set für Wales/Schottland/England/Nordirland haben, vermeiden wir
  // hier bewusst falsche Treffer wie London Boroughs oder Mid Ulster.
  if (iso3 === "GBR") return false;
  return false;
}

function getMapLibreLongitudeIntervals(west, east) {
  const normalizedWest = normalizeLongitude(west);
  const normalizedEast = normalizeLongitude(east);
  const rawSpan = Math.abs(Number(east) - Number(west));
  if (rawSpan >= 360) return [[-180, 180]];
  if (normalizedWest <= normalizedEast) return [[normalizedWest, normalizedEast]];
  return [[normalizedWest, 180], [-180, normalizedEast]];
}

function longitudeIntervalsIntersect(a, b) {
  return a.some(([aWest, aEast]) => b.some(([bWest, bEast]) => aWest <= bEast && aEast >= bWest));
}

function getMapLibreExpandedBounds(paddingFactor = 1) {
  const map = mapLibreEngineState.map;
  if (!map?.getBounds) return null;
  const bounds = map.getBounds();
  const west = bounds.getWest();
  const east = bounds.getEast();
  const south = bounds.getSouth();
  const north = bounds.getNorth();
  const zoom = map.getZoom?.() ?? getMapLibreZoomFromGlobeZoom();
  // Viewport-Regel: Admin-1 wird nicht exakt am Bildschirmrand geschnitten,
  // sondern mit einer kleinen Umgebung geladen. Die Umgebung schrumpft beim
  // Hineinzoomen, damit Bewegungen flüssig bleiben und nicht unnötig viele
  // Länder-Chunks angefordert werden.
  const lonPad = clamp(20 / Math.max(1.35, zoom), 2.8, 9) * paddingFactor;
  const latPad = clamp(14 / Math.max(1.35, zoom), 2.0, 6) * paddingFactor;
  return {
    west: west - lonPad,
    east: east + lonPad,
    south: clamp(south - latPad, -90, 90),
    north: clamp(north + latPad, -90, 90),
  };
}

function doesBboxIntersectMapLibreBounds(bbox, bounds) {
  if (!Array.isArray(bbox) || bbox.length < 4 || !bounds) return false;
  const [minLon, minLat, maxLon, maxLat] = bbox.map(Number);
  if (![minLon, minLat, maxLon, maxLat].every(Number.isFinite)) return false;
  if (maxLat < bounds.south || minLat > bounds.north) return false;
  return longitudeIntervalsIntersect(
    getMapLibreLongitudeIntervals(minLon, maxLon),
    getMapLibreLongitudeIntervals(bounds.west, bounds.east),
  );
}

function getMapLibreViewportAdmin0Iso3s(paddingFactor = 1) {
  const map = mapLibreEngineState.map;
  const zoom = map?.getZoom?.() ?? getMapLibreZoomFromGlobeZoom();
  if (zoom < MAPLIBRE_ADMIN_A1_ZOOM) return [];
  const index = getNaturalEarthAdmin0EngineIndex();
  const bounds = getMapLibreExpandedBounds(paddingFactor);
  if (!index?.chunks?.length || !bounds) return [];
  const center = map.getCenter?.();
  const centerLon = normalizeLongitude(center?.lng ?? rotation.lon);
  const centerLat = Number.isFinite(center?.lat) ? center.lat : rotation.lat;
  const getBboxCenterDistance = (entry) => {
    const bbox = entry.bbox || [];
    const midLon = normalizeLongitude((Number(bbox[0]) + Number(bbox[2])) / 2);
    const midLat = (Number(bbox[1]) + Number(bbox[3])) / 2;
    const lonDistance = Math.abs(normalizeLongitude(midLon - centerLon));
    const latDistance = Math.abs(midLat - centerLat);
    return lonDistance + latDistance * 1.35;
  };
  const visibleEntries = index.chunks
    .filter((entry) => doesBboxIntersectMapLibreBounds(entry.bbox, bounds))
    .sort((a, b) => getBboxCenterDistance(a) - getBboxCenterDistance(b));
  return visibleEntries
    .map((entry) => String(entry.country_iso3 || entry.provider_boundary_id || "").toUpperCase())
    .filter(Boolean);
}

const EUROPE_PILOT_URL = "https://ziselin-globus-grenzen.pages.dev/v2/";
const EUROPE_PILOT_BOUNDARY_ZOOM = 5;
const EUROPE_BOUNDARY_LAYER_PREFIX = "earthmap-europe-pilot-boundaries-";
const EUROPE_VIEWPORT_REQUEST_LIMIT = 3;
let europeBoundaryIndex;
let europeBoundaryIndexPromise;
const europePilotGeometry = new Map();
const europePilotRequests = new Map();
const europePilotRetryAfter = new Map();

function normalizeEuropeBoundaryName(value) {
  return String(value || "").toLowerCase().replace(/ß/g, "ss").normalize("NFD")
    .replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

let germanDistrictHistory;
let germanDistrictHistoryPromise;

function ensureGermanDistrictHistory() {
  if (!germanDistrictHistoryPromise) {
    germanDistrictHistoryPromise = loadEarthMapScriptAsset(
      "german-district-history",
      "config/german-district-history.js?v=1",
      () => Boolean(window.GlobusGermanDistrictHistory),
    ).then(() => {
      const index = window.GlobusGermanDistrictHistory;
      if (!index) {
        germanDistrictHistoryPromise = null;
        return null;
      }
      const names = new Map();
      const versions = new Map();
      for (const [sourceId, filename, name, code, classification, from, until] of index.entries) {
        const safeName = name.replace(/,/g, " –");
        const label = `${safeName} (${classification} ${code})`;
        const key = normalizeSearchText(sourceId);
        const record = { sourceId, filename, name, code, classification, from, until, label };
        const historicalVersions = versions.get(key) || [];
        historicalVersions.push(record);
        versions.set(key, historicalVersions);
        for (const alias of new Set([safeName, code, `${classification} ${safeName}`, `${safeName} (${classification})`, label]
          .map(normalizeEuropeBoundaryName).filter(Boolean))) {
          const matches = names.get(alias) || [];
          matches.push(record);
          names.set(alias, matches);
        }
      }
      germanDistrictHistory = { names, versions };
      delete window.GlobusGermanDistrictHistory;
      populateMapSearchOptions(ui.mapSearchInput?.value || "");
      return germanDistrictHistory;
    });
  }
  return germanDistrictHistoryPromise;
}

function getHistoricalDistrictMatches(entityQuery, year) {
  const name = normalizeEuropeBoundaryName(entityQuery);
  const candidates = germanDistrictHistory?.names.get(name) || [];
  const matches = candidates.filter(record => record.from <= year && record.until >= year);
  return { known: candidates.length > 0, matches };
}

async function resolveHistoricalDistrict(record, year) {
  await ensureEuropeBoundaryIndex();
  if (!europeBoundaryIndex) return null;
  const features = await loadEuropePilotGeometry("DEU", record.filename);
  const feature = features?.get(record.sourceId);
  if (!feature) return null;
  const id = record.sourceId.split("~")[0];
  return createEarthMapBoundaryEntry("provider", {
    ...feature,
    stable_id: `bkg:vg-hist:DEU:ADM3:${id}`,
    version_id: `bkg:vg-hist-archive:DEU:ADM3:${record.sourceId}:${year}`,
    properties: {
      ...feature.properties,
      name: record.name,
      officialCode: record.code,
      districtType: record.classification,
      ziselin_provider_boundary_id: id,
      historicalDate: `${year}-12-31`,
    },
  }, { label: record.name });
}

function getEuropeBoundaryStableId(iso3, level, id, filename) {
  return filename === "../v3/deu-bkg-2026.geojson" || filename.startsWith("../v4/deu/")
    ? `bkg:vg-hist:${iso3}:${level}:${id}`
    : `geoboundaries:europe-pilot-v1:${iso3}:${level}:${id}`;
}

const GEARBOX_EU_ADM2_COUNTRIES = new Set(
  "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split(" ")
);
const GEARBOX_EU_ADM2_PREFIX = "globus:eu-adm2:";
const GEARBOX_PUBLIC_REFERENCE = "https://ziselin.com/globus/gearbox/";
const GEARBOX_EU_ADM2_DATASETS = "../assets/geo-archive/datasets/";
let gearBoxEuAdm2OfficialKeys;

function loadGearBoxEuAdm2OfficialKeys() {
  gearBoxEuAdm2OfficialKeys ??= fetch(GEARBOX_EU_ADM2_DATASETS + "gearbox-eu-adm2-statistical-keys.json?v=2")
    .then(response => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).catch(error => {
      gearBoxEuAdm2OfficialKeys = null;
      throw error;
    });
  return gearBoxEuAdm2OfficialKeys;
}

function getGearBoxEuAdm2Metadata(row, officialKeys) {
  const match = officialKeys[row.boundary_key];
  if (!match || match[4] !== row.source_version) return row;
  const [official_code, official_code_system, official_edition, official_source_url] = match;
  return { ...row, official_code, official_code_system, official_edition, official_source_url };
}

let gearBoxEuAdm2HistoricalPromise;
let gearBoxEuAdm2HistoricalVersions = new Map();

function loadGearBoxEuAdm2HistoricalVersions() {
  gearBoxEuAdm2HistoricalPromise ??= fetch(GEARBOX_EU_ADM2_DATASETS + "gearbox-eu-adm2-historical-versions.json?v=6")
    .then(response => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).then(versions => {
      if (!Array.isArray(versions)) throw new Error("Ungültiges Verzeichnis historischer Grenzen");
      const byKey = new Map();
      for (const version of versions) {
        if (!byKey.has(version.boundary_key)) byKey.set(version.boundary_key, []);
        byKey.get(version.boundary_key).push(version);
      }
      gearBoxEuAdm2HistoricalVersions = byKey;
      return byKey;
    }).catch(error => {
      gearBoxEuAdm2HistoricalPromise = null;
      throw error;
    });
  return gearBoxEuAdm2HistoricalPromise;
}

function readGearBoxBoundaryDate(row) {
  return String(getGearBoxRowValue(row, "boundary_as_of") || "").trim();
}

function isGearBoxBoundaryDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function getGearBoxTemporalVersions(catalogRow) {
  const versions = (gearBoxEuAdm2HistoricalVersions.get(catalogRow.boundary_key) || [])
    .filter(version => version.source_version === catalogRow.source_version);
  // Use the documented interval instead of duplicating its snapshot.
  if (!catalogRow.boundary_as_of || versions.some(version =>
    version.official_code === catalogRow.official_code && version.confirmed_through === catalogRow.boundary_as_of)) return versions;
  return [...versions, { ...catalogRow, snapshot: catalogRow.boundary_as_of }];
}

function matchesGearBoxTemporalVersion(row, version, date) {
  if (version.snapshot ? date !== version.snapshot
    : date < version.valid_from || (version.valid_until ? date >= version.valid_until
      : date > version.confirmed_through || !version.confirmed_through)) return false;
  return ["official_code_system", "official_code", "official_edition", "source_version"].every(field => {
    const value = String(getGearBoxRowValue(row, field) || "").trim();
    return !value || value === version[field];
  });
}

function getGearBoxTemporalError(row) {
  const date = readGearBoxBoundaryDate(row);
  return isGearBoxBoundaryDate(date)
    ? `Keine bestätigte Grenzversion für den Gebietsstand ${date}.`
    : `Ungültiger Gebietsstand „${date}“. Bitte JJJJ-MM-TT verwenden.`;
}

async function resolveGearBoxEuAdm2DatedRows(parsed) {
  const rows = parsed.rows.filter(row => readGearBoxBoundaryDate(row)
    && (isGearBoxEuAdm2Row(row) || getGearBoxRowValue(row, "official_code")));
  if (!rows.length) return 0;
  const [index] = await Promise.all([ensureEuropeBoundaryIndex(), loadGearBoxEuAdm2HistoricalVersions()]);
  if (!index) throw new Error("Das EU-Gebietsverzeichnis fehlt.");
  const byCountry = new Map();
  for (const record of index.statisticalAdm2.values()) {
    if (!record) continue;
    const versions = getGearBoxTemporalVersions(record.row);
    if (!versions.length) continue;
    const country = record.row.iso3;
    if (!byCountry.has(country)) byCountry.set(country, []);
    byCountry.get(country).push(...versions);
  }
  const header = (name) => {
    const existing = parsed.headers.find(value => value.toLowerCase() === name);
    if (existing) return existing;
    parsed.headers.push(name);
    return name;
  };
  const keyHeader = header("boundary_key");
  const versionHeader = header("source_version");
  const statusHeader = header("boundary_match_status");
  let missing = 0;
  for (const row of rows) {
    const date = readGearBoxBoundaryDate(row);
    const inputKey = getGearBoxEuAdm2RowKey(row);
    const key = inputKey.startsWith(GEARBOX_EU_ADM2_PREFIX + "unresolved:") ? "" : inputKey;
    const country = String(getGearBoxRowValue(row, "iso3") || index.statisticalAdm2.get(key)?.row.iso3 || "").trim().toUpperCase();
    const candidates = isGearBoxBoundaryDate(date) && (key || getGearBoxRowValue(row, "official_code_system"))
      ? (byCountry.get(country) || []).filter(version =>
        (!key || key === version.boundary_key) && matchesGearBoxTemporalVersion(row, version, date))
      : [];
    if (candidates.length === 1) {
      row[keyHeader] = candidates[0].boundary_key;
      row[versionHeader] = candidates[0].source_version;
      row[statusHeader] = "";
    } else {
      missing += 1;
      row[keyHeader] = key || GEARBOX_EU_ADM2_PREFIX + "unresolved:" + country
        + ":" + String(getGearBoxRowValue(row, "official_code"));
      row[statusHeader] = getGearBoxTemporalError(row);
    }
  }
  return missing;
}

function getGearBoxEuAdm2OfficialJoinKey(iso3, system, code, edition) {
  return JSON.stringify([iso3.toUpperCase(), system, code, edition].map(value => value.trim()));
}

async function resolveGearBoxEuAdm2OfficialCodes(parsed) {
  const rows = parsed.rows.filter(row => !readGearBoxBoundaryDate(row)
    && !getGearBoxRowValue(row, "boundary_key") && getGearBoxRowValue(row, "official_code"));
  if (!rows.length) return;
  const [index, officialKeys] = await Promise.all([ensureEuropeBoundaryIndex(), loadGearBoxEuAdm2OfficialKeys()]);
  if (!index) throw new Error("Das EU-Gebietsverzeichnis fehlt.");
  const byOfficialCode = new Map();
  for (const record of index.statisticalAdm2.values()) {
    if (!record) continue;
    const row = getGearBoxEuAdm2Metadata(record.row, officialKeys);
    if (!row.official_code) continue;
    const joinKey = getGearBoxEuAdm2OfficialJoinKey(row.iso3, row.official_code_system,
      row.official_code, row.official_edition);
    byOfficialCode.set(joinKey, byOfficialCode.has(joinKey) ? null : row.boundary_key);
  }
  const boundaryHeader = parsed.headers.find(header => header.toLowerCase() === "boundary_key") || "boundary_key";
  if (!parsed.headers.includes(boundaryHeader)) parsed.headers.unshift(boundaryHeader);
  for (const row of rows) {
    const fields = ["iso3", "official_code_system", "official_code", "official_edition"]
      .map(field => String(getGearBoxRowValue(row, field) || ""));
    const joinKey = getGearBoxEuAdm2OfficialJoinKey(...fields);
    row[boundaryHeader] = byOfficialCode.get(joinKey)
      || GEARBOX_EU_ADM2_PREFIX + "unresolved:" + fields.join(":");
  }
}

function createGearBoxEuAdm2Record(entry, dataset, aliases, parts = [entry]) {
  // For the German BKG index, the first alias is the verified five-digit SKZ.
  const officialCode = entry.iso3 === "DEU" && /^\d{5}$/.test(aliases[0]) ? aliases[0] : "";
  return {
    parts,
    row: {
      boundary_key: GEARBOX_EU_ADM2_PREFIX + entry.iso3 + ":" + (officialCode || entry.ids[0]),
      boundary_label: entry.label,
      iso3: entry.iso3,
      country: dataset.country,
      territory_type: dataset.subdivision,
      source_level: dataset.level,
      official_code: officialCode,
      official_code_system: officialCode ? "BKG SKZ" : "",
      official_edition: officialCode ? "2026-01-01" : "",
      official_source_url: officialCode ? "https://gdz.bkg.bund.de/" : "",
      boundary_as_of: entry.filename === "../v3/deu-bkg-2026.geojson" ? "2026-01-01" : "",
      source_version: [...new Set(parts.map(part => part.filename))].join("|"),
      source_url: [...new Set(parts.map(part => new URL(part.filename, EUROPE_PILOT_URL).href))].join(" | "),
    },
  };
}

const GEARBOX_GERMAN_DISTRICT_PARENTS = [
  "DE-SH", "DE-HH", "DE-NI", "DE-HB", "DE-NW", "DE-HE", "DE-RP", "DE-BW",
  "DE-BY", "DE-SL", "DE-BE", "DE-BB", "DE-MV", "DE-SN", "DE-ST", "DE-TH",
];

function getGearBoxEuAdm2RowKey(row) {
  const key = String(getGearBoxRowValue(row, "boundary_key") || "").trim();
  if (key.startsWith(GEARBOX_EU_ADM2_PREFIX)) return key;
  if (!/^\d{5}$/.test(key)) return "";
  const parent = String(getGearBoxRowValue(row, "parent_key") || "").trim().toUpperCase();
  const country = String(getGearBoxRowValue(row, "iso3") || "").trim().toUpperCase();
  return parent && parent === GEARBOX_GERMAN_DISTRICT_PARENTS[Number(key.slice(0, 2)) - 1]
    && (!country || country === "DEU")
    ? GEARBOX_EU_ADM2_PREFIX + "DEU:" + key : "";
}

function isGearBoxEuAdm2Row(row) {
  return Boolean(getGearBoxEuAdm2RowKey(row));
}

async function resolveGearBoxEuAdm2Rows(rows, taskContext) {
  const resolved = new Map();
  if (!rows.length) return resolved;
  const [index] = await Promise.all([ensureEuropeBoundaryIndex(),
    rows.some(readGearBoxBoundaryDate) ? loadGearBoxEuAdm2HistoricalVersions() : null]);
  const catalog = index?.statisticalAdm2;
  const keys = new Set(rows.map(getGearBoxEuAdm2RowKey));
  const records = [...keys].map(key => catalog?.get(key)).filter(Boolean)
    .sort((a, b) => a.parts[0].filename.localeCompare(b.parts[0].filename));
  let batchStarted = performance.now();
  for (const record of records) {
    if (taskContext.shouldPause?.()) break;
    const key = record.row.boundary_key;
    const parts = await Promise.all(record.parts.map(part => resolveEuropePilotSearchRecord(part)));
    if (parts.every(part => hasDrawableBoundaryFeature(part?.feature))) {
      const first = parts[0];
      if (parts.length === 1) resolved.set(key, first);
      else {
        const coordinates = parts.flatMap(part => getFeaturePolygonCoordinates(part.feature));
        resolved.set(key, { ...first, feature: { ...first.feature, geometry: { type: "MultiPolygon", coordinates } } });
      }
    }
    if (performance.now() - batchStarted >= 8) {
      await taskContext.yield?.();
      batchStarted = performance.now();
    }
  }
  return resolved;
}

function matchGearBoxEuAdm2Row(row, entry) {
  const country = String(getGearBoxRowValue(row, "iso3") || "").trim().toUpperCase();
  const version = String(getGearBoxRowValue(row, "source_version") || "").trim();
  const key = getGearBoxEuAdm2RowKey(row);
  const catalogRow = europeBoundaryIndex?.statisticalAdm2.get(key)?.row;
  if (!catalogRow || (country && country !== catalogRow.iso3)
    || (version && version !== catalogRow.source_version)) return null;
  const date = readGearBoxBoundaryDate(row);
  if (!date) return entry;
  if (!isGearBoxBoundaryDate(date)) return null;
  const matches = getGearBoxTemporalVersions(catalogRow).filter(candidate =>
    matchesGearBoxTemporalVersion(row, candidate, date));
  return matches.length === 1 ? entry : null;
}

function createEuropeBoundaryIndex(countries) {
  const entries = [];
  const parts = [];
  const lookup = new Map();
  const stableIds = new Map();
  const countryNames = new Set();
  const statisticalAdm2 = new Map();
  for (const [iso3, dataset] of Object.entries(countries)) {
    countryNames.add(normalizeEuropeBoundaryName(dataset.country));
    const statisticalEntries = new Map();
    for (const [filename, bbox] of Object.entries(dataset.parts)) {
      const key = filename.startsWith("../") ? iso3.toLowerCase() : filename.replace(/\.geojson$/, "");
      parts.push({ iso3, filename, bbox, layerId: EUROPE_BOUNDARY_LAYER_PREFIX + key });
    }
    for (const [name, ids, filename] of dataset.legacyEntries || []) {
      const stableId = getEuropeBoundaryStableId(iso3, dataset.level, ids[0], filename);
      stableIds.set(normalizeSearchText(stableId), { iso3, ids, filename, label: name, stableId });
    }
    for (const [name, ids, filename, sourceAliases = [], location = ""] of dataset.entries) {
      const [place, classification] = name.split(", ");
      const safePlace = name.replace(/,/g, " –");
      const label = iso3 === "DEU"
        ? (classification ? `${place} (${classification})` : `${place} (Kreisgebiet)`)
        : iso3 === "FRA" ? `Département ${place}`
          : `${safePlace} (${dataset.subdivision} · ${dataset.country}${location ? ` · ${location}` : ""})`;
      const aliases = [label, safePlace, ...sourceAliases];
      if (classification) aliases.push(place, `${classification} ${place}`);
      if (iso3 === "DEU" && !classification && !/kreis/i.test(place)) aliases.push(`Landkreis ${place}`);
      if (!location) aliases.push(`${safePlace} ${dataset.country}`);
      if (iso3 !== "DEU" && !dataset.subdivision.includes(" oder ")) {
        aliases.push(`${dataset.subdivision} ${safePlace}`);
      }
      const tokens = [...new Set(aliases.map(normalizeEuropeBoundaryName))].filter(Boolean);
      const stableId = getEuropeBoundaryStableId(iso3, dataset.level, ids[0], filename);
      const entry = { iso3, ids, filename, label, tokens, stableId };
      entries.push(entry);
      stableIds.set(normalizeSearchText(stableId), entry);
      if (GEARBOX_EU_ADM2_COUNTRIES.has(iso3)) statisticalEntries.set(ids[0], { entry, sourceAliases });
      for (const token of tokens) {
        const matches = lookup.get(token) || [];
        matches.push(entry);
        lookup.set(token, matches);
      }
    }
    if (GEARBOX_EU_ADM2_COUNTRIES.has(iso3)) {
      for (const [name, ids, filename] of dataset.statisticalOnlyEntries || []) {
        statisticalEntries.set(ids[0], { entry: { iso3, ids, filename, label: name }, sourceAliases: [] });
      }
    }
    const groups = new Map((dataset.statisticalGroups || []).map(([id, ...members]) => [id, members]));
    const joined = new Set([...groups.values()].flat());
    for (const [id, { entry, sourceAliases }] of statisticalEntries) {
      if (joined.has(id)) continue;
      const parts = [entry, ...(groups.get(id) || []).map(member => statisticalEntries.get(member)?.entry)];
      if (parts.some(part => !part)) continue;
      const record = createGearBoxEuAdm2Record(entry, dataset, sourceAliases, parts);
      const key = record.row.boundary_key;
      statisticalAdm2.set(key, statisticalAdm2.has(key) ? null : record);
    }
  }
  for (const alias of [...MAP_SEARCH_COUNTRY_ALIASES, ...MAP_SEARCH_UNION_ALIASES]) {
    for (const name of alias.names) countryNames.add(normalizeEuropeBoundaryName(name));
  }
  return { countries, entries, parts, lookup, stableIds, countryNames, statisticalAdm2 };
}

function ensureEuropeBoundaryIndex() {
  if (!europeBoundaryIndexPromise) {
    europeBoundaryIndexPromise = loadEarthMapScriptAsset(
      "europe-boundary-search-index",
      "config/europe-pilot-index.js?v=6",
      () => Boolean(window.EarthMapEuropePilotIndex),
    ).then(() => {
      if (!window.EarthMapEuropePilotIndex) {
        europeBoundaryIndexPromise = null;
        return null;
      }
      europeBoundaryIndex = createEuropeBoundaryIndex(window.EarthMapEuropePilotIndex);
      delete window.EarthMapEuropePilotIndex;
      populateMapSearchOptions(ui.mapSearchInput?.value || "");
      scheduleMapLibreAdmin1ViewportSync(0);
      return europeBoundaryIndex;
    });
  }
  return europeBoundaryIndexPromise;
}

function findEuropePilotSearchRecord(term, contexts = []) {
  const token = normalizeEuropeBoundaryName(term);
  if (!europeBoundaryIndex || europeBoundaryIndex.countryNames.has(token)) return null;
  const matches = europeBoundaryIndex.lookup.get(token) || [];
  const allowed = new Set(contexts.flatMap(context => [...getMapSearchContextIso3Set(context)])
    .map(iso3 => iso3 === "KOS" ? "XKX" : iso3));
  const scoped = allowed.size ? matches.filter(record => allowed.has(record.iso3)) : matches;
  return scoped.length === 1 ? scoped[0] : null;
}

function getEuropeBoundarySuggestions(query) {
  if (!europeBoundaryIndex) return [];
  const start = Math.max(query.lastIndexOf(";"), query.lastIndexOf(",")) + 1;
  const prefix = query.slice(0, start);
  const temporal = parseTemporalMapSearchQuery(query.slice(start));
  if (temporal.year && !findExactMapSearchUnionAlias(temporal.entityQuery)) {
    if (!germanDistrictHistory && !germanDistrictHistoryPromise) void ensureGermanDistrictHistory();
    return getHistoricalDistrictMatches(temporal.entityQuery, temporal.year).matches.slice(0, 20)
      .map(record => ({ value: `${prefix ? `${prefix} ` : ""}${record.label} (${temporal.year})` }));
  }
  const token = normalizeEuropeBoundaryName(query.slice(start));
  if (token.length < 2 || europeBoundaryIndex.countryNames.has(token)) return [];
  const exact = [];
  const starts = [];
  const contains = [];
  for (const entry of europeBoundaryIndex.entries) {
    if (entry.tokens.includes(token)) exact.push(entry);
    else if (starts.length < 20 && entry.tokens.some(alias => alias.startsWith(token))) starts.push(entry);
    else if (contains.length < 12 && entry.tokens.some(alias => alias.includes(token))) contains.push(entry);
  }
  return [...exact, ...starts, ...contains].slice(0, 20)
    .map(({ label }) => ({ value: prefix ? `${prefix} ${label}` : label }));
}

function loadEuropePilotGeometry(iso3, filename) {
  if (europePilotGeometry.has(filename)) {
    const features = europePilotGeometry.get(filename);
    europePilotGeometry.delete(filename);
    europePilotGeometry.set(filename, features);
    return Promise.resolve(features);
  }
  if (europePilotRequests.has(filename)) return europePilotRequests.get(filename);
  const dataset = europeBoundaryIndex.countries[iso3];
  const request = fetch(new URL(filename, EUROPE_PILOT_URL))
    .then(response => {
      if (!response.ok) throw new Error(`Grenzdaten ${iso3}: HTTP ${response.status}`);
      return response.json();
    })
    .then(collection => {
      if (collection.type !== "FeatureCollection") throw new Error("Ungültige Grenzdaten");
      const features = new Map(collection.features.map(feature => {
        const { sourceId, name, validFrom, boundaryAsOf } = feature.properties;
        const isBkg = Boolean(boundaryAsOf);
        const stableId = getEuropeBoundaryStableId(iso3, dataset.level, sourceId, filename);
        return [sourceId, {
          ...feature,
          stable_id: stableId,
          ...(isBkg ? { valid_from: validFrom, version_id: createBoundaryVersionId(stableId, validFrom, "") } : {}),
          properties: {
            ...feature.properties,
            name,
            ziselin_provider: isBkg ? "bkg" : "geoboundaries",
            ziselin_admin_level: dataset.level,
            ziselin_country_iso3: iso3 === "XKX" ? "KOS" : iso3,
            ziselin_provider_boundary_id: sourceId,
          },
        }];
      }));
      europePilotGeometry.set(filename, features);
      if (europePilotGeometry.size > 32) europePilotGeometry.delete(europePilotGeometry.keys().next().value);
      europePilotRetryAfter.delete(filename);
      return features;
    })
    .catch(error => {
      europePilotRetryAfter.set(filename, Date.now() + 15000);
      console.warn("Europäische Verwaltungsgrenzen konnten nicht geladen werden.", error);
      return null;
    })
    .finally(() => {
      europePilotRequests.delete(filename);
      scheduleMapLibreAdmin1ViewportSync(0);
    });
  europePilotRequests.set(filename, request);
  return request;
}

async function resolveEuropePilotSearchRecord(record) {
  const features = await loadEuropePilotGeometry(record.iso3, record.filename);
  const feature = features?.get(record.ids[0]);
  if (!feature) return null;
  if (record.ids.length === 1) return createEarthMapBoundaryEntry("provider", feature, { label: record.label });
  const coordinates = record.ids.flatMap(id => getFeaturePolygonCoordinates(features.get(id)));
  return createEarthMapBoundaryEntry("provider", {
    ...feature,
    geometry: { type: "MultiPolygon", coordinates },
  }, { label: record.label });
}

const GERMAN_MAP_DETAIL_ZOOM = 5;
const GERMAN_MAP_DETAIL_SOURCE = "globus-vg250";
const GERMAN_MAP_DETAIL_ISLANDS = "globus-vg250-islands";
const GERMAN_MAP_DETAIL_COAST = "globus-vg250-island-coast";
const GERMAN_MAP_DETAIL_COUNTRY = "globus-vg250-country";
const GERMAN_MAP_DETAIL_STATES = "globus-vg250-states";
const GERMAN_MAP_DETAIL_PROVISIONAL = "globus-vg250-provisional-states";
const GERMAN_MAP_DETAIL_DISTRICTS = "globus-vg250-districts";
let germanMapDetailActive = false;
let germanMapDetailA1Ready = false;
let germanMapDetailPending = false;
let germanMapDetailRetryAfter = 0;

function getMapAdministrativeDisplayTier(zoom) {
  if (state.showAdmin1Boundaries !== true || isStatisticalMapActive() || zoom < MAPLIBRE_ADMIN_A1_ZOOM) return 0;
  if (zoom >= MAPLIBRE_ADMIN_A3_ZOOM) return 3;
  return zoom >= MAPLIBRE_ADMIN_A2_ZOOM ? 2 : 1;
}

function getAdministrativeA1LinePaint() {
  return {
    "line-color": isEarthMapDarkMode() ? "rgba(92,98,96,.9)" : "rgba(78,84,80,.62)",
    "line-width": 0.9,
    "line-opacity": 0.88,
  };
}

function syncGermanMapDetail(tier) {
  const map = mapLibreEngineState.map;
  const zoom = map.getZoom();
  const wanted = zoom >= GERMAN_MAP_DETAIL_ZOOM
    && doesBboxIntersectMapLibreBounds([5.8, 47.2, 15.2, 55.2], getMapLibreExpandedBounds(0.8));
  const data = window.GlobusGermanMapDetail;
  if (wanted && !data && !germanMapDetailPending && Date.now() >= germanMapDetailRetryAfter) {
    germanMapDetailPending = true;
    void loadEarthMapScriptAsset(
      "german-map-detail-vg250",
      "../assets/geojson/bkg/vg250/deu-detail-2026.js?v=2",
      () => Boolean(window.GlobusGermanMapDetail),
    ).then(() => {
      germanMapDetailPending = false;
      if (!window.GlobusGermanMapDetail) germanMapDetailRetryAfter = Date.now() + 15000;
      scheduleMapLibreAdmin1ViewportSync(0);
    });
  }
  if (!map.getSource(GERMAN_MAP_DETAIL_SOURCE)) germanMapDetailA1Ready = false;
  if (wanted && data && !map.getSource(GERMAN_MAP_DETAIL_SOURCE)) {
    const land = getContinentalRenderStyle();
    const isIsland = ["==", ["get", "land"], true];
    const countryColor = isEarthMapDarkMode() ? "rgba(74,82,80,.96)" : "rgba(66,72,68,.86)";
    const a1 = getAdministrativeA1LinePaint();
    map.addSource(GERMAN_MAP_DETAIL_SOURCE, { type: "geojson", data, tolerance: 0.1 });
    map.addLayer({
      id: GERMAN_MAP_DETAIL_ISLANDS, source: GERMAN_MAP_DETAIL_SOURCE, type: "fill",
      filter: isIsland, paint: { "fill-color": land.land },
    });
    map.addLayer({
      id: GERMAN_MAP_DETAIL_COAST, source: GERMAN_MAP_DETAIL_SOURCE, type: "line",
      filter: isIsland, paint: { "line-color": land.outline, "line-width": 0.8 },
    });
    for (const [id, filter, paint] of [
      [GERMAN_MAP_DETAIL_COUNTRY, ["==", ["get", "level"], 1], { "line-color": countryColor, "line-width": 1.35, "line-opacity": 0.88 }],
      [GERMAN_MAP_DETAIL_STATES, ["all", ["==", ["get", "level"], 2], ["!", ["has", "provisional"]]], a1],
      [GERMAN_MAP_DETAIL_PROVISIONAL, ["==", ["get", "provisional"], true], { ...a1, "line-dasharray": [3, 2] }],
      [GERMAN_MAP_DETAIL_DISTRICTS, ["in", ["get", "level"], ["literal", [3, 4]]], { "line-color": "#53626a", "line-width": 0.65, "line-opacity": 0.88 }],
    ]) {
      map.addLayer({
        id, source: GERMAN_MAP_DETAIL_SOURCE, type: "line", filter,
        layout: { "line-cap": "round", "line-join": "round" },
        paint,
      });
    }
    map.once("idle", () => scheduleMapLibreAdmin1ViewportSync(0));
    orderMapLibreReadableBoundaryLayers();
  }
  germanMapDetailActive = Boolean(wanted && map.getLayer(GERMAN_MAP_DETAIL_COUNTRY));
  if (germanMapDetailActive && map.isSourceLoaded(GERMAN_MAP_DETAIL_SOURCE)) germanMapDetailA1Ready = true;
  for (const [id, minimumTier] of [
    [GERMAN_MAP_DETAIL_COUNTRY, 0], [GERMAN_MAP_DETAIL_ISLANDS, 0], [GERMAN_MAP_DETAIL_COAST, 0],
    [GERMAN_MAP_DETAIL_STATES, 1], [GERMAN_MAP_DETAIL_PROVISIONAL, 1], [GERMAN_MAP_DETAIL_DISTRICTS, 2],
  ]) {
    if (!map.getLayer(id)) continue;
    const visible = germanMapDetailActive && tier >= minimumTier && (!minimumTier || germanMapDetailA1Ready);
    const visibility = visible ? "visible" : "none";
    if (map.getLayoutProperty(id, "visibility") !== visibility) map.setLayoutProperty(id, "visibility", visibility);
  }
  if (ui.germanMapDetailCredit) ui.germanMapDetailCredit.hidden = !germanMapDetailActive;
  if (germanMapDetailActive && ui.europePilotAttribution) ui.europePilotAttribution.hidden = false;
}

const EUROPE_MAP_DETAIL_URL = "https://ziselin-globus-grenzen.pages.dev/v5/";
const EUROPE_MAP_DETAIL_ZOOM = 5;
const EUROPE_ADMIN_OVERVIEW_BBOX = [-33, 25, 87, 82];
const europeMapDetailCache = new Map();
const europeMapDetailRequests = new Map();
const europeMapDetailRetry = new Map();
const europeMapDetailInstalled = new Map();
let europeMapDetailIndex;
let europeMapDetailLoading = false;
let europeMapDetailIndexRetryAt = 0;
let europeMapDetailVisible = false;

function loadEuropeMapDetailIndex() {
  if (europeMapDetailIndex || europeMapDetailLoading || Date.now() < europeMapDetailIndexRetryAt) return;
  europeMapDetailLoading = true;
  void loadEarthMapScriptAsset("europe-map-detail-index", "config/europe-map-detail-index.js?v=21",
    () => Boolean(window.GlobusEuropeMapDetailIndex)).then(() => {
    const index = window.GlobusEuropeMapDetailIndex;
    if (index) {
      const parts = [];
      if (index.a1Overview) {
        parts.push({ filename: index.a1Overview.filename, bbox: EUROPE_ADMIN_OVERVIEW_BBOX,
          kind: "province-overview", tier: 1 });
      }
      if (index.countryOverview) {
        parts.push({ filename: index.countryOverview.filename, bbox: EUROPE_ADMIN_OVERVIEW_BBOX,
          kind: "country-overview" });
      }
      for (const [iso3, country] of Object.entries(index.countries)) {
        const firstSubdivisionTier = NATIONAL_A1_COUNTRIES.has(iso3) ? 2 : 1;
        if (country.provinces) {
          const [filename, bbox] = country.provinces;
          parts.push({ filename, bbox, iso3, kind: "province", tier: firstSubdivisionTier });
        }
        const topLevel = SINGLE_TIER_DISTRICT_SOURCES.has(iso3);
        for (const [filename, bbox] of country.districts) {
          parts.push({ filename, bbox, iso3, kind: topLevel ? "province" : "district",
            tier: firstSubdivisionTier + (topLevel ? 0 : 1) });
        }
      }
      for (const [filename, bbox] of index.islands) parts.push({ filename, bbox, kind: "island" });
      for (const [pair, filename, bbox] of index.international || []) parts.push({ filename, bbox, pair, kind: "country" });
      const displayParts = parts.map(part => ({ ...part, layer: "globus-europe-detail-" + part.filename.split("/").at(-1).replace(/\.geojson$/, "") }));
      europeMapDetailIndex = {
        countries: new Set(parts.filter(part => part.iso3).map(part => part.iso3)),
        overview: displayParts.find(part => part.kind === "province-overview"),
        overviewCountries: index.a1Overview?.countries || [],
        overviewPairs: index.countryOverview?.pairs || [],
        parts: displayParts,
        provinces: new Map(displayParts.filter(part => part.kind === "province" && index.countries[part.iso3]?.provinces).map(part => [part.iso3, part])),
      };
    } else {
      europeMapDetailIndexRetryAt = Date.now() + 15000;
    }
    europeMapDetailLoading = false;
    scheduleMapLibreAdmin1ViewportSync(0);
  });
}

function requestEuropeMapDetail(part) {
  const { filename } = part;
  if (europeMapDetailRequests.has(filename)) return;
  const base = filename.startsWith("../assets/") ? document.baseURI : EUROPE_MAP_DETAIL_URL;
  const request = fetch(new URL(filename, base))
    .then(response => {
      if (!response.ok) throw new Error(`Detailgrenzen: HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (data.type !== "FeatureCollection") throw new Error("Ungültige Detailgrenzen");
      europeMapDetailCache.set(filename, data);
      europeMapDetailRetry.delete(filename);
      if (europeMapDetailCache.size > 64) {
        const old = [...europeMapDetailCache.keys()].find(key => !europeMapDetailInstalled.has(key));
        if (old) europeMapDetailCache.delete(old);
      }
    })
    .catch(error => {
      europeMapDetailRetry.set(filename, Date.now() + 15000);
      console.warn("Kartendetails für Europa konnten nicht geladen werden.", error);
    })
    .finally(() => {
      europeMapDetailRequests.delete(filename);
      scheduleMapLibreAdmin1ViewportSync(0);
    });
  europeMapDetailRequests.set(filename, request);
}

function installEuropeMapDetailPart(map, part, data) {
  const { layer, kind, tier } = part;
  map.addSource(layer, { type: "geojson", data, tolerance: 0.15 });
  part.sourceReady = false;
  if (kind === "province" || kind === "province-overview" || kind.startsWith("country")) {
    map.once("idle", () => scheduleMapLibreAdmin1ViewportSync(0));
  }
  if (kind === "island") {
    const land = getContinentalRenderStyle();
    map.addLayer({ id: layer, type: "fill", source: layer, paint: { "fill-color": land.land } });
    map.addLayer({ id: `${layer}-coast`, type: "line", source: layer, paint: { "line-color": land.outline, "line-width": 0.75 } });
    return;
  }
  const dark = isEarthMapDarkMode();
  const countryStroke = kind.startsWith("country");
  const color = countryStroke ? (dark ? "rgba(74,82,80,.96)" : "rgba(66,72,68,.86)")
    : "#53626a";
  const width = countryStroke ? 1.35 : tier === 3 ? 0.55 : 0.65;
  map.addLayer({
    id: layer, type: "line", source: layer,
    layout: { "line-join": "round", "line-cap": "round" },
    paint: tier === 1 ? getAdministrativeA1LinePaint()
      : { "line-color": color, "line-width": width, "line-opacity": tier === 3 ? 0.78 : 0.88 },
  });
}

function getEuropeDetailLayerIds(kind, coastline = false) {
  return [...europeMapDetailInstalled.values()].filter(part => part.kind === kind)
    .map(part => coastline ? `${part.layer}-coast` : part.layer);
}

function syncEuropeanLegacyBoundaryFilters(map, provinces, pairs) {
  const countryFilters = [
    ["!=", ["coalesce", ["get", "_ziselinGermanJunction"], ""], germanMapDetailActive ? "legacy" : "detail"],
  ];
  if (germanMapDetailActive) countryFilters.push(["!", ["has", "_ziselinReplaceInGermany"]]);
  if (pairs.length) countryFilters.push(["!", ["in", ["coalesce", ["get", "_ziselinEuropeDetailPair"], ""], ["literal", pairs.sort()]]]);
  const excluded = new Set([...INCOMPATIBLE_LEGACY_A1_COUNTRIES, ...provinces]);
  if (germanMapDetailActive && germanMapDetailA1Ready) excluded.add("DEU");
  const provinceFilter = ["!", ["in", ["coalesce", ["get", "_earthMapAdmin1CountryIso3"], ""],
    ["literal", [...excluded].sort()]]];
  for (const [id, filter] of [
    [MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID, countryFilters.length > 1 ? ["all", ...countryFilters] : countryFilters[0] || null],
    [MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID, ["!=", ["get", "_earthMapAdmin1BoundaryClass"], "permanent"]],
    [MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID, ["==", ["get", "_earthMapAdmin1BoundaryClass"], "permanent"]],
  ]) {
    if (!map.getLayer(id)) continue;
    const next = id !== MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID && provinceFilter ? ["all", filter, provinceFilter] : filter;
    if (JSON.stringify(map.getFilter(id) || null) !== JSON.stringify(next)) map.setFilter(id, next);
  }
}

function syncEuropeMapDetail(tier) {
  const map = mapLibreEngineState.map;
  const zoom = map.getZoom();
  const detailZoom = zoom >= EUROPE_MAP_DETAIL_ZOOM;
  const enabled = detailZoom || tier > 0;
  const bounds = enabled ? getMapLibreExpandedBounds(0.35) : null;
  const retained = enabled ? getMapLibreExpandedBounds(1.0) : null;
  if (enabled && doesBboxIntersectMapLibreBounds(EUROPE_ADMIN_OVERVIEW_BBOX, bounds)) loadEuropeMapDetailIndex();
  const sourceReady = part => {
    if (!map.getSource(part.layer)) return false;
    part.sourceReady ||= map.isSourceLoaded(part.layer);
    return part.sourceReady;
  };
  const shouldShow = part => part.kind.endsWith("-overview") ? tier > 0
    : detailZoom && (!part.tier || tier >= part.tier);
  const a1Candidates = (europeMapDetailIndex?.parts || []).filter(part =>
    part.kind === "province" && part.tier === 1 && shouldShow(part)
    && doesBboxIntersectMapLibreBounds(part.bbox, retained));
  const pendingA1 = new Set(a1Candidates.filter(part => !sourceReady(part)).map(part => part.iso3));
  const detailedA1 = new Set(a1Candidates.filter(part => !pendingA1.has(part.iso3)).map(part => part.iso3));
  if (germanMapDetailActive && germanMapDetailA1Ready) detailedA1.add("DEU");
  const pending = [];
  let installChanged = false;
  europeMapDetailVisible = false;
  const provinces = [];
  const detailedPairs = [];
  let countryOverviewLayer;
  for (const part of europeMapDetailIndex?.parts || []) {
    const { filename, layer, kind, iso3, pair, bbox } = part;
    // The audited district files omit strokes supplied by the province
    // layer. Install that layer first whenever it covers the same view.
    const parent = kind === "district" && europeMapDetailIndex.provinces.get(iso3);
    const parentReady = !parent || !doesBboxIntersectMapLibreBounds(parent.bbox, bounds) || sourceReady(parent);
    const needed = parentReady && shouldShow(part) && doesBboxIntersectMapLibreBounds(bbox, bounds);
    const keep = parentReady && shouldShow(part) && doesBboxIntersectMapLibreBounds(bbox, retained);
    if (!map.getLayer(layer)) europeMapDetailInstalled.delete(filename);
    if (map.getLayer(layer) && enabled && !keep && !doesBboxIntersectMapLibreBounds(bbox, retained)) {
      if (kind === "island") map.removeLayer(`${layer}-coast`);
      map.removeLayer(layer);
      map.removeSource(layer);
      europeMapDetailInstalled.delete(filename);
      continue;
    }
    if (!map.getLayer(layer) && needed) {
      const cached = europeMapDetailCache.get(filename);
      if (cached) {
        installEuropeMapDetailPart(map, part, cached);
        europeMapDetailInstalled.set(filename, part);
        installChanged = true;
      } else if (!europeMapDetailRequests.has(filename) && (europeMapDetailRetry.get(filename) || 0) <= Date.now()) {
        pending.push(part);
      }
    }
    if (!map.getLayer(layer)) continue;
    const waitingForStateBorder = kind.startsWith("country") && !sourceReady(part);
    const waitingForA1 = (kind === "province-overview" && !sourceReady(part))
      || (kind === "province" && part.tier === 1 && !detailedA1.has(iso3))
      || (kind === "district" && parent?.tier === 1 && pendingA1.has(iso3));
    const visible = keep && !waitingForA1 && !waitingForStateBorder;
    const visibility = visible ? "visible" : "none";
    for (const id of kind === "island" ? [layer, `${layer}-coast`] : [layer]) {
      if (map.getLayoutProperty(id, "visibility") !== visibility) map.setLayoutProperty(id, "visibility", visibility);
    }
    if (!visible) continue;
    europeMapDetailVisible = true;
    if (kind === "province") provinces.push(iso3 === "XKX" ? "KOS" : iso3);
    if (kind === "province-overview") {
      const excluded = [...detailedA1].sort();
      const filter = ["!", ["in", ["get", "iso3"], ["literal", excluded]]];
      if (JSON.stringify(map.getFilter(layer)) !== JSON.stringify(filter)) map.setFilter(layer, filter);
      provinces.push(...europeMapDetailIndex.overviewCountries.map(code => code === "XKX" ? "KOS" : code));
    }
    if (kind === "country") detailedPairs.push(pair);
    if (kind === "country-overview") countryOverviewLayer = layer;
  }
  const center = map.getCenter();
  const distance = ({ bbox: [w, s, e, n] }) =>
    Math.hypot(Math.max(w - center.lng, 0, center.lng - e) * 0.7, Math.max(s - center.lat, 0, center.lat - n));
  const budget = Math.max(0, 3 - europeMapDetailRequests.size);
  pending.sort((a, b) => distance(a) - distance(b)).slice(0, budget).forEach(requestEuropeMapDetail);
  if (countryOverviewLayer) {
    const filter = ["!", ["in", ["get", "pair"], ["literal", detailedPairs.sort()]]];
    if (JSON.stringify(map.getFilter(countryOverviewLayer)) !== JSON.stringify(filter)) {
      map.setFilter(countryOverviewLayer, filter);
    }
  }
  const pairs = countryOverviewLayer ? [...new Set([...europeMapDetailIndex.overviewPairs, ...detailedPairs])]
    : detailedPairs;
  syncEuropeanLegacyBoundaryFilters(map, provinces, pairs);
  if (installChanged) orderMapLibreReadableBoundaryLayers();
  if (ui.europeMapDetailCredit) ui.europeMapDetailCredit.hidden = !europeMapDetailVisible;
  if (europeMapDetailVisible && ui.europePilotAttribution) ui.europePilotAttribution.hidden = false;
}

function syncEuropePilotViewport(tier) {
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded || !map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) return;
  const visible = tier >= 2;
  if (!europeBoundaryIndex) {
    if (visible && !europeBoundaryIndexPromise) {
      void ensureEuropeBoundaryIndex();
    }
    return;
  }
  const bounds = visible ? getMapLibreExpandedBounds(1.05) : null;
  const retainedBounds = visible ? getMapLibreExpandedBounds(1.8) : null;
  const selected = getLiveSearchBoundaryFeatures();
  const germanSelection = selected.some(feature => feature.properties?.boundaryAsOf);
  const hasSelection = germanSelection || selected.some(feature => feature.stable_id?.startsWith("geoboundaries:europe-pilot-v1:"));
  let hasVisibleBoundaries = false;
  let hasGermanBoundaries = false;
  let available = EUROPE_VIEWPORT_REQUEST_LIMIT - europePilotRequests.size;
  let addedLayer = false;
  for (const { iso3, filename, bbox, layerId } of europeBoundaryIndex.parts) {
    const useExisting = iso3 === "DEU"
      ? !germanMapDetailActive && !germanMapDetailPending
      : !europeMapDetailLoading && !europeMapDetailIndex?.countries.has(iso3);
    const wanted = useExisting && doesBboxIntersectMapLibreBounds(bbox, bounds);
    if (map.getLayer(layerId)) {
      const retained = useExisting && doesBboxIntersectMapLibreBounds(bbox, retainedBounds);
      if (visible && !retained) {
        map.removeLayer(layerId);
        map.removeSource(layerId);
      } else {
        const visibility = retained ? "visible" : "none";
        if (map.getLayoutProperty(layerId, "visibility") !== visibility) map.setLayoutProperty(layerId, "visibility", visibility);
        hasVisibleBoundaries ||= wanted;
        hasGermanBoundaries ||= wanted && iso3 === "DEU";
      }
      continue;
    }
    if (!wanted) continue;
    const cached = europePilotGeometry.get(filename);
    if (!cached) {
      if (available > 0 && !europePilotRequests.has(filename) && (europePilotRetryAfter.get(filename) || 0) <= Date.now()) {
        available -= 1;
        void loadEuropePilotGeometry(iso3, filename);
      }
      continue;
    }
    map.addSource(layerId, { type: "geojson", data: { type: "FeatureCollection", features: [...cached.values()] } });
    map.addLayer({
      id: layerId, source: layerId, type: "line",
      layout: { visibility: "visible", "line-join": "round" },
      paint: { "line-color": "#53626a", "line-width": 0.65, "line-opacity": 0.72 },
    });
    addedLayer = true;
    hasVisibleBoundaries = true;
    hasGermanBoundaries ||= iso3 === "DEU";
  }
  if (addedLayer) orderMapLibreReadableBoundaryLayers();
  if (ui.europePilotAttribution) ui.europePilotAttribution.hidden = !(hasSelection || hasVisibleBoundaries || germanMapDetailActive || europeMapDetailVisible);
  if (ui.germanBoundaryCredit) ui.germanBoundaryCredit.hidden = !(germanSelection || hasGermanBoundaries);
}

function scheduleMapLibreAdmin1ViewportSync(delay = 180) {
  if (!mapLibreEngineState.active) return;
  if (mapLibreAdmin1ViewportTimer) return;
  mapLibreAdmin1ViewportTimer = window.setTimeout(() => {
    mapLibreAdmin1ViewportTimer = null;
    void syncMapLibreAdmin1LayerForSearch();
  }, delay);
}

function getMapLibreAdmin1Iso3DemandSet(includeViewport = false) {
  const highlight = state.mapSearchHighlight;
  const iso3s = new Set();
  const selectedFeatures = collectMapLibreSearchFeatures(Array.isArray(highlight?.selectedFeatures)
    ? highlight.selectedFeatures
    : [highlight?.countryFeature].filter(Boolean));
  const focusFeatures = collectMapLibreSearchFeatures(Array.isArray(highlight?.focusFeatures)
    ? highlight.focusFeatures
    : [highlight?.provinceFeature].filter(Boolean));

  focusFeatures.forEach((feature) => {
    if (!isNaturalEarthAdmin1Feature(feature)) return;
    const iso3 = getNaturalEarthAdmin1CountryIso3(feature);
    if (iso3) iso3s.add(iso3);
  });

  // On-demand-Regel: einzelne oder wenige Kontextstaaten dürfen ihre Admin-1-
  // Linien sofort zeigen. Große Verbände wie EU/NATO lösen dagegen nicht
  // automatisch dutzende Provinz-Chunks aus; dafür braucht es später Kacheln.
  if (selectedFeatures.length > 0 && selectedFeatures.length <= 3) {
    selectedFeatures.forEach((feature) => {
      if (isNaturalEarthAdmin1Feature(feature)) {
        const iso3 = getNaturalEarthAdmin1CountryIso3(feature);
        if (iso3) iso3s.add(iso3);
        return;
      }
      const iso3 = getNaturalEarthIso3(feature).toUpperCase();
      if (iso3) iso3s.add(iso3);
    });
  }

  if (includeViewport) {
    const zoom = mapLibreEngineState.map?.getZoom?.() ?? getMapLibreZoomFromGlobeZoom();
    const viewport = getMapLibreViewportAdmin0Iso3s();
    const loadArea = zoom < MAPLIBRE_ADMIN1_WIDE_VIEW_ZOOM
      ? viewport.filter(iso3 => getNaturalEarthAdmin1ChunkIndexEntry(iso3)).slice(0, MAPLIBRE_ADMIN1_WIDE_VIEW_LOAD_LIMIT)
      : viewport;
    loadArea.forEach(iso3 => iso3s.add(iso3));
  }

  // Baikonur wird von Natural Earth sowohl als Admin-0-Sondergebiet (KAB)
  // als auch als Admin-1-Chunk geführt. Gerendert wird es eindeutig über den
  // Admin-0-Sonderlayer; der Admin-1-Pfad würde sonst dieselbe Linie doppeln.
  iso3s.delete("KAB");
  INCOMPATIBLE_LEGACY_A1_COUNTRIES.forEach(iso3 => iso3s.delete(iso3));

  return iso3s;
}

function installMapLibrePilotAdmin1Layer(lineGeoJson, iso3s, tier) {
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded) return false;
  try {
    const paint = getAdministrativeA1LinePaint();
    const source = map.getSource(MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID);
    if (source?.updateData) {
      const previous = new Set(mapLibreEngineState.admin1Iso3);
      const next = new Set(iso3s);
      const cache = state.naturalEarthAdmin1LineChunkCache;
      source.updateData({
        add: iso3s.filter(iso3 => !previous.has(iso3)).flatMap(iso3 => cache.get(iso3).features),
        remove: [...previous].filter(iso3 => !next.has(iso3)).flatMap(iso3 => cache.get(iso3).features.map(feature => feature.id)),
      });
    } else if (source) {
      source.setData(lineGeoJson);
    } else {
      map.addSource(MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID, { type: "geojson", data: lineGeoJson });
    }
    addMapLibreLayerIfMissing({
      id: MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
      type: "line",
      source: MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID,
      filter: ["!=", ["get", "_earthMapAdmin1BoundaryClass"], "permanent"],
      layout: {
        "line-cap": "round",
        "line-join": "round",
        "visibility": tier > 0 ? "visible" : "none",
      },
      paint,
    }, map.getLayer(MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID)
      ? MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID
      : (map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID) ? MAPLIBRE_WATER_OUTLINE_LAYER_ID : undefined));
    addMapLibreLayerIfMissing({
      id: MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID,
      type: "line",
      source: MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID,
      filter: ["==", ["get", "_earthMapAdmin1BoundaryClass"], "permanent"],
      layout: {
        "line-cap": "round",
        "line-join": "round",
        "visibility": tier > 0 ? "visible" : "none",
      },
      paint,
    }, map.getLayer(MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID)
      ? MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID
      : (map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID) ? MAPLIBRE_WATER_OUTLINE_LAYER_ID : undefined));
    mapLibreEngineState.admin1Iso3 = iso3s;
    mapLibreEngineState.admin1LineFeatureCount = lineGeoJson.features.length;
    mapLibreEngineState.admin1SourceReady = true;
    mapLibreEngineState.admin1LayerVisible = true;
    orderMapLibreReadableBoundaryLayers();
    updateMapLibreDiagnosticsFrame();
    return true;
  } catch (error) {
    mapLibreEngineState.status = "admin1-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
    return false;
  }
}

function syncMapLibreAdmin1Visibility(tier) {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer?.(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID)) return;
  const visibility = (tier ?? getMapAdministrativeDisplayTier(map.getZoom())) > 0 ? "visible" : "none";
  try {
    [
      MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
      MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID,
    ].forEach((layerId) => {
      if (!map.getLayer(layerId) || map.getLayoutProperty(layerId, "visibility") === visibility) return;
      map.setLayoutProperty(layerId, "visibility", visibility);
    });
  } catch (error) {
    console.warn("EarthMap-Provinzgrenzen konnten nicht umgeschaltet werden.", error);
  }
}

function getFirstExistingMapLibreLayerId(layerIds = []) {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer) return undefined;
  return layerIds.find((layerId) => map.getLayer(layerId));
}

function raiseMapLibreLayersInOrder(layerIds = []) {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer || !map?.moveLayer) return;
  layerIds.forEach((layerId) => {
    if (!map.getLayer(layerId)) return;
    map.moveLayer(layerId);
  });
}

function orderMapLibreBaseLayers() {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer || !map?.moveLayer) return;
  try {
    // Basisregel: Landflächen sind die niedrigste Geo-Fläche über dem
    // Hintergrund. Sie dürfen bei nachgeladenen Detailstufen niemals über
    // Suche, Wasser, Küstenlinien oder politische Grenzen rutschen.
    if (map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) {
      const beforeLand = getFirstExistingMapLibreLayerId([
        MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID,
        MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID,
        MAPLIBRE_WATER_FILL_LAYER_ID,
        MAPLIBRE_COASTLINE_LAYER_ID,
        MAPLIBRE_WATER_OUTLINE_LAYER_ID,
        MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID,
        MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID,
        MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
      ]);
      if (beforeLand && beforeLand !== MAPLIBRE_LAND_FILL_LAYER_ID) {
        map.moveLayer(MAPLIBRE_LAND_FILL_LAYER_ID, beforeLand);
      }
    }
    if (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID)) {
      const beforeCoastline = getFirstExistingMapLibreLayerId([
        MAPLIBRE_WATER_OUTLINE_LAYER_ID,
        MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID,
        MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID,
        MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID,
        MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
        MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID,
      ]);
      if (beforeCoastline && beforeCoastline !== MAPLIBRE_COASTLINE_LAYER_ID) {
        map.moveLayer(MAPLIBRE_COASTLINE_LAYER_ID, beforeCoastline);
      }
    }
  } catch (error) {
    console.warn("EarthMap-Basislayerreihenfolge konnte nicht gesetzt werden.", error);
  }
}

function orderMapLibreReadableBoundaryLayers() {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer || !map?.moveLayer) return;
  try {
    orderMapLibreBaseLayers();
    const caspianActive = REGIONAL_COASTS.some(region => region.source === CASPIAN_COAST_SOURCE && region.level);
    const blackSeaActive = REGIONAL_COASTS.some(region => region.source === BLACK_SEA_COAST_SOURCE && region.level);
    const coastalIslandsCovered = europeCoastSignature || blackSeaActive;
    const refinedCoast = germanOutlineLevel || REGIONAL_COASTS.some(region => region.level) || europeCoastSignature;
    const shorelines = [
      ...(!refinedCoast ? [MAPLIBRE_COASTLINE_LAYER_ID] : []),
      ...(!coastalIslandsCovered ? getEuropeDetailLayerIds("island", true) : []),
      GERMAN_MAP_DETAIL_COAST,
      MAPLIBRE_WATER_OUTLINE_LAYER_ID,
      EUROPE_COAST_SOURCE + "-coast",
      GERMAN_OUTLINE_SOURCE + "-coast",
      ...regionalCoastLayers("coast"),
    ];
    riverSurfaceOrderActive = map.getZoom() >= MAPLIBRE_RIVER_SURFACE_MIN_ZOOM
      && Boolean(map.getLayer(MAPLIBRE_RIVER_SURFACE_ID));
    for (const id of [MAPLIBRE_WATER_FILL_LAYER_ID, MAPLIBRE_WATER_OUTLINE_LAYER_ID]) {
      if (!map.getLayer(id)) continue;
      const hidden = [
        ...(caspianActive || id === MAPLIBRE_WATER_OUTLINE_LAYER_ID ? ["Caspian Sea"] : []),
        ...(blackSeaActive ? ["Syvash"] : []),
      ];
      const filter = hidden.length ? ["!", ["in", ["get", "name"], ["literal", hidden]]] : null;
      if (JSON.stringify(map.getFilter(id) || null) !== JSON.stringify(filter)) map.setFilter(id, filter);
    }
    // Lesbarkeitsregel: MapLibre-Layer werden hier bewusst als explizite
    // Stapelung sortiert. Relative Einfügepunkte ("vor Wasser", "vor Outline")
    // waren zu fragil, sobald Suche, Statistik und nachgeladene Admin-Layer
    // gleichzeitig aktiv sind. Die Ordnung bleibt fachlich: Markierungsflächen
    // unten; Such-Outlines dürfen eine Auswahl akzentuieren, aber politische
    // Grenzen müssen darüber liegen, damit markierte Länder nicht zu roten
    // Flächen ohne kartografische Struktur werden. Küsten/Gewässer bleiben oben.
    raiseMapLibreLayersInOrder([
      MAPLIBRE_LAND_FILL_LAYER_ID,
      ...(refinedCoast ? [MAPLIBRE_COASTLINE_LAYER_ID] : []),
      ...getEuropeDetailLayerIds("island"),
      ...(coastalIslandsCovered ? getEuropeDetailLayerIds("island", true) : []),
      GERMAN_MAP_DETAIL_ISLANDS,
      EUROPE_COAST_SOURCE + "-land",
      GERMAN_OUTLINE_SOURCE + "-land",
      ...regionalCoastLayers("land"),
      MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID,
      MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID,
      MAPLIBRE_RELIEF_LAYER_ID,
      MAPLIBRE_RIVER_LAYER_ID,
      MAPLIBRE_DETAIL_RIVER_LINE_ID,
      // Water masks cover river-bank joins. Draw the coast above those masks
      // so they cannot cut its stroke in half, then cover obsolete coastline
      // crossings with the mapped river surface.
      ...(riverSurfaceOrderActive ? [MAPLIBRE_RIVER_BANKS_ID] : []),
      MAPLIBRE_WATER_FILL_LAYER_ID,
      EUROPE_COAST_SOURCE + "-water",
      GERMAN_OUTLINE_SOURCE + "-water",
      ...regionalCoastLayers("water"),
      ...(riverSurfaceOrderActive ? [...shorelines, MAPLIBRE_RIVER_SURFACE_ID] : []),
      ...(!caspianActive ? [MAPLIBRE_GRATICULE_ID] : []),
      MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID,
      MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID,
      ...(europeBoundaryIndex?.parts || []).map(part => part.layerId),
      ...getEuropeDetailLayerIds("district"),
      ...getEuropeDetailLayerIds("province-overview"),
      ...getEuropeDetailLayerIds("province"),
      GERMAN_MAP_DETAIL_DISTRICTS,
      GERMAN_MAP_DETAIL_STATES,
      GERMAN_MAP_DETAIL_PROVISIONAL,
      MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID,
      MAPLIBRE_ADMIN1_SPECIAL_BOUNDARY_LAYER_ID,
      CASPIAN_COAST_SOURCE + "-water",
      ...(caspianActive ? [MAPLIBRE_GRATICULE_ID] : []),
      MAPLIBRE_ADMIN0_SPECIAL_BOUNDARY_LAYER_ID,
      MAPLIBRE_ADMIN0_BOUNDARY_LOW_LAYER_ID,
      MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID,
      ...getEuropeDetailLayerIds("country-overview"),
      ...getEuropeDetailLayerIds("country"),
      GERMAN_MAP_DETAIL_COUNTRY,
      ...(!riverSurfaceOrderActive ? shorelines : []),
    ]);
  } catch (error) {
    console.warn("EarthMap-Layerreihenfolge konnte nicht nachgeschärft werden.", error);
  }
}

function createGraticule(maxLatitude = 85.051129) {
  const features = [];
  function addLine(coordinates, axis) {
    features.push({ type: "Feature", properties: { axis }, geometry: { type: "LineString", coordinates } });
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const points = [[lon, -maxLatitude]];
    for (let lat = -84; lat <= 84; lat += 2) points.push([lon, lat]);
    points.push([lon, maxLatitude]);
    addLine(points, lon === 0);
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 2) points.push([lon, lat]);
    addLine(points, lat === 0);
  }
  return { type: "FeatureCollection", features };
}

function syncMapLibreGraticule() {
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded || !map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) return;
  if (!state.showGraticule) {
    if (map.getLayer(MAPLIBRE_GRATICULE_ID)) map.removeLayer(MAPLIBRE_GRATICULE_ID);
    if (map.getSource(MAPLIBRE_GRATICULE_ID)) map.removeSource(MAPLIBRE_GRATICULE_ID);
    return;
  }
  if (map.getLayer(MAPLIBRE_GRATICULE_ID)) return;
  map.addSource(MAPLIBRE_GRATICULE_ID, { type: "geojson", data: createGraticule() });
  map.addLayer({
    id: MAPLIBRE_GRATICULE_ID,
    type: "line",
    source: MAPLIBRE_GRATICULE_ID,
    paint: {
      "line-color": isEarthMapDarkMode() ? "#28434d" : "#374b52",
      "line-opacity": ["case", ["get", "axis"], 0.6, 0.33],
      "line-width": ["case", ["get", "axis"], 1.15, 0.75],
    },
  });
  orderMapLibreReadableBoundaryLayers();
}

function syncMapLibreRelief(zoom = getMapLibreZoomFromGlobeZoom()) {
  const map = mapLibreEngineState.map;
  const visible = Boolean(mapLibreEngineState.styleLoaded && showTerrainRelief
    && zoom >= MAPLIBRE_RELIEF_MIN_ZOOM && map?.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID));
  if (ui.reliefAttribution) ui.reliefAttribution.hidden = !visible;
  if (!map || !mapLibreEngineState.styleLoaded) return;
  if (!visible) {
    if (map.getLayer(MAPLIBRE_RELIEF_LAYER_ID)) map.removeLayer(MAPLIBRE_RELIEF_LAYER_ID);
    if (map.getSource(MAPLIBRE_RELIEF_SOURCE_ID)) map.removeSource(MAPLIBRE_RELIEF_SOURCE_ID);
    return;
  }
  if (map.getLayer(MAPLIBRE_RELIEF_LAYER_ID)) return;
  if (!map.getSource(MAPLIBRE_RELIEF_SOURCE_ID)) {
    map.addSource(MAPLIBRE_RELIEF_SOURCE_ID, {
      type: "raster-dem",
      url: "https://tiles.mapterhorn.com/tilejson.json",
      encoding: "terrarium",
      tileSize: 512,
    });
  }
  map.addLayer({
    id: MAPLIBRE_RELIEF_LAYER_ID,
    type: "hillshade",
    source: MAPLIBRE_RELIEF_SOURCE_ID,
    minzoom: MAPLIBRE_RELIEF_MIN_ZOOM,
    paint: {
      "hillshade-exaggeration": 0.22,
      "hillshade-shadow-color": "rgba(35,40,36,.65)",
      "hillshade-highlight-color": "rgba(255,255,255,.55)",
      "hillshade-accent-color": "rgba(45,50,45,.28)",
    },
  });
  orderMapLibreReadableBoundaryLayers();
}

async function syncMapLibreAdmin1LayerForSearch() {
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded || !map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) return;
  const zoom = map.getZoom();
  const tier = getMapAdministrativeDisplayTier(zoom);
  syncGermanOutline(map, zoom);
  syncRegionalCoasts(map, zoom);
  syncEuropeCoast(map, zoom);
  syncMapLibreRivers(map, zoom);
  syncGermanMapDetail(tier);
  syncEuropeMapDetail(tier);
  syncEuropePilotViewport(tier);
  syncMapLibreAdmin1Visibility(tier);
  if (!tier || mapLibreAdmin1PendingSignature) return;

  if (zoom >= MAPLIBRE_ADMIN_A1_ZOOM && !getNaturalEarthAdmin0EngineIndex()?.chunks?.length) {
    mapLibreAdmin1PendingSignature = "index";
    try {
      await loadNaturalEarthAdmin0EngineIndex();
    } finally {
      mapLibreAdmin1PendingSignature = "";
    }
    if (getNaturalEarthAdmin0EngineIndex()?.chunks?.length) scheduleMapLibreAdmin1ViewportSync(0);
    return;
  }

  const viewport = getMapLibreViewportAdmin0Iso3s();
  const demand = [...getMapLibreAdmin1Iso3DemandSet(true)]
    .filter(iso3 => getNaturalEarthAdmin1ChunkIndexEntry(iso3));
  const retainedArea = new Set(getMapLibreViewportAdmin0Iso3s(2.5));
  const lineCache = state.naturalEarthAdmin1LineChunkCache;
  const installed = mapLibreEngineState.admin1Iso3;
  const next = [...new Set([...installed.filter(iso3 => retainedArea.has(iso3)), ...demand])]
    .filter(iso3 => lineCache.has(iso3))
    .sort();
  mapLibreEngineState.admin1ViewportIso3 = viewport;
  mapLibreEngineState.admin1DemandMode = viewport.length ? "viewport" : demand.length ? "search" : "none";
  if (next.length && (next.join(",") !== installed.join(",")
    || !map.getLayer(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID))) {
    installMapLibrePilotAdmin1Layer({
      type: "FeatureCollection",
      features: next.flatMap(iso3 => lineCache.get(iso3).features),
    }, next, tier);
    syncEuropeMapDetail(tier);
  } else if (!next.length && installed.length && !demand.length) {
    removeMapLibrePilotAdmin1Layer();
  }

  const batch = demand
    .filter(iso3 => !lineCache.has(iso3) && (mapLibreAdmin1RetryAfter.get(iso3) || 0) <= Date.now())
    .slice(0, MAPLIBRE_ADMIN1_LOAD_BATCH_SIZE);
  if (!batch.length) return;
  mapLibreAdmin1PendingSignature = batch.join(",");
  const startedAt = performance.now();
  try {
    await Promise.all(batch.map(async iso3 => {
      const dataset = await loadNaturalEarthAdmin1LineChunk(iso3);
      if (!dataset?.features?.length) mapLibreAdmin1RetryAfter.set(iso3, Date.now() + 15000);
      else mapLibreAdmin1RetryAfter.delete(iso3);
    }));
  } finally {
    mapLibreEngineState.admin1LoadMs = performance.now() - startedAt;
    mapLibreAdmin1PendingSignature = "";
    // Refresh against the current camera and commit this batch before loading more.
    scheduleMapLibreAdmin1ViewportSync(0);
  }
}

function getMapLibreSearchHighlightFeatureCollection() {
  const highlight = state.mapSearchHighlight;
  const liveSearchBlocked = isStatisticalMapActive();
  const selectedFeatures = liveSearchBlocked
    ? []
    : (Array.isArray(highlight?.selectedFeatures)
      ? highlight.selectedFeatures
      : [highlight?.countryFeature].filter(Boolean));
  const focusFeatures = liveSearchBlocked
    ? []
    : (Array.isArray(highlight?.focusFeatures)
      ? highlight.focusFeatures
      : [highlight?.provinceFeature].filter(Boolean));
  const contextColor = getMapSearchSelectedAreaColor();
  const contextOutline = getMapSearchSelectedOutlineColor();
  const focusColor = getMapSearchSpecialHighlightColor();
  const focusOutline = getMapSearchSpecialOutlineColor();
  const features = [];

  const appendThematicDisplayFeatures = (input, role, inputIndex, fill, outline, opacity, options = {}) => {
    const sourceFeatures = input?.type === "FeatureCollection"
      ? input.features || []
      : [input].filter(Boolean);
    sourceFeatures.forEach((feature, featureIndex) => {
      if (!feature?.geometry) return;
      // Thematischer Datenfluss: Suche, gespeicherte Suchkarten und Statistik
      // liefern bereits aufgelöste Boundary-Geometrien. Diese Funktion erzeugt
      // daraus ausschließlich Render-Features. Sie berechnet keine neuen
      // Flächen, sondern färbt vorhandene Boundary-Geometrien nach den Regeln
      // der jeweiligen Anzeigequelle ein.
      features.push({
        ...feature,
        ...(germanOutlineLevel && isCurrentVorpommernRuegen(feature)
          ? { geometry: germanOutline.get(germanOutlineLevel).district } : {}),
        id: `${options.source || "theme"}-${role}-${inputIndex}-${featureIndex}`,
        properties: {
          ...(feature.properties || {}),
          _earthMapSearchRole: role,
          _earthMapSearchOrder: inputIndex,
          _earthMapSearchMemberOrder: featureIndex,
          _earthMapSearchFill: fill,
          _earthMapSearchOutline: outline,
          _earthMapSearchOpacity: opacity,
          _earthMapDisplaySource: options.source || "theme",
          _earthMapDisplayLayerId: options.layerId || "",
          _earthMapDisplayBoundaryKey: options.boundaryKey || "",
        },
      });
    });
  };

  selectedFeatures.forEach((feature, index) => {
    appendThematicDisplayFeatures(
      feature,
      "context",
      index,
      contextColor,
      contextOutline,
      isEarthMapDarkMode() ? 0.78 : 0.52,
      { source: "live-search" },
    );
  });
  focusFeatures.forEach((feature, index) => {
    appendThematicDisplayFeatures(
      feature,
      "focus",
      index,
      focusColor,
      focusOutline,
      isEarthMapDarkMode() ? 0.82 : 0.68,
      { source: "live-search" },
    );
  });
  const displayLayers = (getActiveProject()?.dataLayers || [])
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false
      && (!liveSearchBlocked || layer.origin !== "search"));
  displayLayers.forEach((layer, layerIndex) => {
    layer._searchRenderSkipped = 0;
    layer._searchRenderSkippedExamples = [];
    const hasDrawableMatches = (layer.valueMatches || []).some((match) => hasDrawableBoundaryFeature(match?.feature));
    if (!hasDrawableMatches) {
      if (layer.origin === "search") scheduleSearchResultLayerHydration(layer);
      else scheduleGearBoxLayerGeometryHydration(layer);
      return;
    }
    (layer.valueMatches || []).forEach((match, matchIndex) => {
      if (!hasDrawableBoundaryFeature(match?.feature)) return;
      const savedRole = layer.origin === "search" ? (match.role || "context") : "focus";
      const renderRole = savedRole === "focus" ? "focus" : "context";
      const contextStyle = getGearBoxContextStyle(layer);
      const displayStyle = renderRole === "context"
        ? contextStyle
        : getDataLayerMatchDisplayStyle(layer, match);
      if (!displayStyle.fill) return;
      const before = features.length;
      appendThematicDisplayFeatures(
        match.feature,
        renderRole,
        1000 + layerIndex * 100 + matchIndex,
        displayStyle.fill || (renderRole === "focus" ? focusColor : contextColor),
        displayStyle.outline || (renderRole === "focus" ? focusOutline : contextOutline),
        layer.origin === "search"
          ? (renderRole === "focus"
            ? (isEarthMapDarkMode() ? 0.82 : 0.68)
            : (isEarthMapDarkMode() ? 0.78 : 0.52))
          : (isEarthMapDarkMode() ? 0.9 : 0.76),
        {
          source: layer.origin === "search" ? "saved-search" : "statistics",
          layerId: layer.id,
          boundaryKey: match.boundaryKey || match.stable_id || match.featureId || "",
        },
      );
      if (features.length === before) {
        layer._searchRenderSkipped = Number(layer._searchRenderSkipped || 0) + 1;
        layer._searchRenderSkippedExamples = [
          ...new Set([
            ...(Array.isArray(layer._searchRenderSkippedExamples) ? layer._searchRenderSkippedExamples : []),
            match.boundaryKey || match.stable_id || match.featureId || "—",
          ]),
        ].slice(0, 8);
      }
    });
  });

  return {
    type: "FeatureCollection",
    name: "earthmap-search-highlight",
    features,
  };
}

function removeMapLibreSearchHighlightLayer() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  clearMapLibreValueLabelOverlay();
  [
    MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID,
    MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID,
    MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID,
    MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID,
  ].forEach((layerId) => {
    if (map.getLayer(layerId)) map.removeLayer(layerId);
  });
  if (map.getSource(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID)) {
    map.removeSource(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID);
  }
  mapLibreEngineState.searchHighlightFeatures = 0;
  mapLibreEngineState.searchHighlightContextFeatures = 0;
  mapLibreEngineState.searchHighlightFocusFeatures = 0;
  mapLibreEngineState.searchHighlightSourceReady = false;
}

function hasCompleteMapLibreSearchHighlightLayers() {
  const map = mapLibreEngineState.map;
  return Boolean(map?.getSource?.(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID)
    && map.getLayer(MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID)
    && map.getLayer(MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID)
    && map.getLayer(MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID)
    && map.getLayer(MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID));
}

function setMapLibreSearchHighlightFeatureCounts(features = []) {
  mapLibreEngineState.searchHighlightFeatures = features.length;
  mapLibreEngineState.searchHighlightContextFeatures = features.filter((feature) => feature?.properties?._earthMapSearchRole !== "focus").length;
  mapLibreEngineState.searchHighlightFocusFeatures = features.filter((feature) => feature?.properties?._earthMapSearchRole === "focus").length;
}

function getMapLibreSearchContextOutlineFilter() {
  return ["!=", ["get", "_earthMapSearchRole"], "focus"];
}

function getMapLibreSearchFocusOutlineFilter() {
  return ["==", ["get", "_earthMapSearchRole"], "focus"];
}

function refreshMapLibreSearchOutlineFilters() {
  const map = mapLibreEngineState.map;
  if (!map?.getLayer || !map?.setFilter) return;
  if (map.getLayer(MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID)) {
    map.setFilter(MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID, getMapLibreSearchContextOutlineFilter());
  }
  if (map.getLayer(MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID)) {
    map.setFilter(MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID, getMapLibreSearchFocusOutlineFilter());
  }
}

function syncMapLibreSearchHighlight(options = {}) {
  const map = mapLibreEngineState.map;
  if (!map || !mapLibreEngineState.styleLoaded || !map.getLayer(MAPLIBRE_LAND_FILL_LAYER_ID)) return;
  if (options.forceReinstall === true) {
    removeMapLibreSearchHighlightLayer();
  }
  const collection = getMapLibreSearchHighlightFeatureCollection();
  const features = collection.features || [];
    if (!features.length) {
    removeMapLibreSearchHighlightLayer();
    orderMapLibreReadableBoundaryLayers();
    if (options.syncAdmin1 !== false) scheduleMapLibreAdmin1ViewportSync(0);
    updateMapLibreDiagnosticsFrame();
    return;
  }
  try {
    if (features.length && hasCompleteMapLibreSearchHighlightLayers()) {
      const source = map.getSource(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID);
      source?.setData?.(cloneGeoJsonForMapLibre(collection));
      refreshMapLibreSearchOutlineFilters();
      updateMapLibreValueLabelOverlay();
      setMapLibreSearchHighlightFeatureCounts(features);
      mapLibreEngineState.searchHighlightSourceReady = true;
      orderMapLibreReadableBoundaryLayers();
      if (options.syncAdmin1 !== false) {
        scheduleMapLibreAdmin1ViewportSync(MAP_SEARCH_ADMIN1_SYNC_DELAY_MS);
      }
      updateMapLibreDiagnosticsFrame();
      return;
    }
    removeMapLibreSearchHighlightLayer();
    const waterFillBeforeId = map.getLayer(MAPLIBRE_WATER_FILL_LAYER_ID)
      ? MAPLIBRE_WATER_FILL_LAYER_ID
      : (map.getLayer(MAPLIBRE_COASTLINE_LAYER_ID) ? MAPLIBRE_COASTLINE_LAYER_ID : undefined);
    const outlineBeforeId = map.getLayer(MAPLIBRE_WATER_OUTLINE_LAYER_ID)
      ? MAPLIBRE_WATER_OUTLINE_LAYER_ID
      : (map.getLayer(MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID) ? MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID : undefined);

    map.addSource(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID, {
      type: "geojson",
      data: cloneGeoJsonForMapLibre(collection),
      // Preserve small thematic areas in the overview tiles.
      tolerance: 0.1,
    });
    map.addLayer({
      id: MAPLIBRE_SEARCH_CONTEXT_FILL_LAYER_ID,
      type: "fill",
      source: MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID,
      filter: ["!=", ["get", "_earthMapSearchRole"], "focus"],
      paint: {
        "fill-color": ["coalesce", ["get", "_earthMapSearchFill"], getGearBoxContextStyle({}).fill],
        "fill-opacity": ["coalesce", ["get", "_earthMapSearchOpacity"], isEarthMapDarkMode() ? 0.78 : 0.52],
        "fill-antialias": false,
      },
    }, waterFillBeforeId);
    map.addLayer({
      id: MAPLIBRE_SEARCH_FOCUS_FILL_LAYER_ID,
      type: "fill",
      source: MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID,
      filter: ["==", ["get", "_earthMapSearchRole"], "focus"],
      paint: {
        "fill-color": ["coalesce", ["get", "_earthMapSearchFill"], getMapSearchSpecialHighlightColor()],
        "fill-opacity": ["coalesce", ["get", "_earthMapSearchOpacity"], isEarthMapDarkMode() ? 0.82 : 0.68],
        "fill-antialias": false,
      },
    }, waterFillBeforeId);
    map.addLayer({
      id: MAPLIBRE_SEARCH_CONTEXT_OUTLINE_LAYER_ID,
      type: "line",
      source: MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID,
      filter: getMapLibreSearchContextOutlineFilter(),
      layout: {
        "line-cap": "round",
        "line-join": "round",
      },
      paint: {
        "line-color": ["coalesce", ["get", "_earthMapSearchOutline"], getGearBoxContextStyle({}).outline],
        "line-width": [
          "interpolate", ["linear"], ["zoom"],
          0, isEarthMapDarkMode() ? 1.05 : 0.96,
          5, isEarthMapDarkMode() ? 1.22 : 1.08,
          9, isEarthMapDarkMode() ? 1.38 : 1.2,
        ],
        "line-opacity": isEarthMapDarkMode() ? 0.18 : 0.12,
      },
    }, outlineBeforeId);
    map.addLayer({
      id: MAPLIBRE_SEARCH_FOCUS_OUTLINE_LAYER_ID,
      type: "line",
      source: MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID,
      filter: getMapLibreSearchFocusOutlineFilter(),
      layout: {
        "line-cap": "round",
        "line-join": "round",
      },
      paint: {
        "line-color": ["coalesce", ["get", "_earthMapSearchOutline"], getMapSearchSpecialOutlineColor()],
        "line-width": [
          "interpolate", ["linear"], ["zoom"],
          0, isEarthMapDarkMode() ? 1.45 : 1.24,
          5, isEarthMapDarkMode() ? 1.68 : 1.42,
          9, isEarthMapDarkMode() ? 1.86 : 1.56,
        ],
        "line-opacity": isEarthMapDarkMode() ? 0.22 : 0.16,
      },
    }, outlineBeforeId);
    setMapLibreSearchHighlightFeatureCounts(features);
    mapLibreEngineState.searchHighlightSourceReady = true;
    updateMapLibreValueLabelOverlay();
    orderMapLibreReadableBoundaryLayers();
    if (options.syncAdmin1 !== false) {
      scheduleMapLibreAdmin1ViewportSync(MAP_SEARCH_ADMIN1_SYNC_DELAY_MS);
    }
    updateMapLibreDiagnosticsFrame();
  } catch (error) {
    mapLibreEngineState.status = "search-error";
    mapLibreEngineState.error = error?.message || String(error);
    mapLibreEngineState.searchHighlightFeatures = 0;
    mapLibreEngineState.searchHighlightSourceReady = false;
    renderMapEngineDiagnostics();
  }
}

function requestMapLibrePilotWaterLayer(detail = "full") {
  if (
    mapLibreEngineState.waterGeoJson?.features?.length
    && mapLibreEngineState.waterDetail === detail
    && mapLibreEngineState.waterSourceReady
  ) {
    if (!mapLibreEngineState.admin0BoundaryGeoJson?.features?.length) requestMapLibrePilotAdmin0Layer();
    return;
  }
  if (mapLibreEngineState.waterPromise) return;
  mapLibreEngineState.status = "loading-water";
  mapLibreEngineState.error = detail === "major"
    ? "große Natural-Earth-10m-Gewässer werden geladen"
    : "Natural-Earth-10m-Gewässer werden nachgeladen";
  renderMapEngineDiagnostics();
  runWhenIdle(() => {
    loadMapLibrePilotWaterGeoJson(detail)
      .then((geojson) => {
        if (!geojson?.features?.length) {
          mapLibreEngineState.status = "water-missing";
          mapLibreEngineState.error = "Gewässerdaten enthalten keine Features";
          renderMapEngineDiagnostics();
          return;
        }
        installMapLibrePilotWaterLayer();
        requestMapLibrePilotAdmin0Layer();
        syncMapLibreCamera();
      })
      .catch((error) => {
        mapLibreEngineState.status = "water-error";
        mapLibreEngineState.error = error?.message || String(error);
        renderMapEngineDiagnostics();
      });
  }, 650);
}

function maybeRequestMapLibrePilotWaterLayer(zoom = getMapLibreZoomFromGlobeZoom()) {
  if (zoom < MAPLIBRE_WATER_LOAD_ZOOM) return;
  requestMapLibrePilotWaterLayer("full");
}

function requestMapLibrePilotFullLandLayer() {
  if (mapLibreEngineState.fullLandPending) return;
  if (mapLibreEngineState.fullLandRequested && mapLibreEngineState.landSource === "natural-earth-10m-land") return;
  mapLibreEngineState.fullLandPending = true;
  runWhenIdle(() => {
    if (getMapLibreZoomFromGlobeZoom() < MAPLIBRE_FULL_LAND_LOAD_ZOOM) {
      mapLibreEngineState.fullLandPending = false;
      return;
    }
    mapLibreEngineState.status = "loading-full-land";
    mapLibreEngineState.error = "vollständige Natural-Earth-10m-Landfläche wird nachgeladen";
    renderMapEngineDiagnostics();
    loadMapLibrePilotFullLandGeoJson()
      .then((geojson) => {
        if (!geojson?.features?.length) {
          mapLibreEngineState.status = "full-land-missing";
          mapLibreEngineState.error = "vollständige 10m-Landfläche enthält keine Features";
          renderMapEngineDiagnostics();
          return;
        }
        if (getMapLibreZoomFromGlobeZoom() < MAPLIBRE_FULL_LAND_LOAD_ZOOM) return;
        const installed = commitMapLibrePilotLandCollection(geojson, "natural-earth-10m-land")
          || installMapLibrePilotLandLayer("full");
        mapLibreEngineState.fullLandRequested = installed;
        maybeRequestMapLibrePilotWaterLayer();
        syncMapLibreCamera();
      })
      .catch((error) => {
        mapLibreEngineState.status = "full-land-error";
        mapLibreEngineState.error = error?.message || String(error);
        renderMapEngineDiagnostics();
      })
      .finally(() => {
        mapLibreEngineState.fullLandPending = false;
      });
  }, 400);
}

function maybeRequestMapLibrePilotFullLandLayer(zoom = getMapLibreZoomFromGlobeZoom()) {
  if (!mapLibreEngineState.styleLoaded) return;
  if (zoom >= MAPLIBRE_FULL_LAND_LOAD_ZOOM && mapLibreEngineState.fullLandGeoJson?.features?.length) {
    if (mapLibreEngineState.landSource !== "natural-earth-10m-land") requestMapLibrePilotFullLandLayer();
    return;
  }
  if (zoom >= MAPLIBRE_REGIONAL_LAND_LOAD_ZOOM && window.GlobusRegionalLandSurface) {
    if (mapLibreEngineState.landSource !== MAPLIBRE_REGIONAL_LAND_SOURCE) {
      if (!commitMapLibrePilotLandCollection(window.GlobusRegionalLandSurface, MAPLIBRE_REGIONAL_LAND_SOURCE)) {
        installMapLibrePilotLandLayer("regional");
      }
    }
  } else if (zoom < MAPLIBRE_REGIONAL_LAND_LOAD_ZOOM && (
    mapLibreEngineState.landSource === "natural-earth-10m-land"
    || mapLibreEngineState.landSource === MAPLIBRE_REGIONAL_LAND_SOURCE
  )) {
    const start = getMapLibrePilotLandDataset("start");
    if (start) commitMapLibrePilotLandCollection(start.geojson, start.label);
  }
  if (zoom >= MAPLIBRE_FULL_LAND_LOAD_ZOOM) {
    requestMapLibrePilotFullLandLayer();
  } else if (zoom >= MAPLIBRE_REGIONAL_LAND_LOAD_ZOOM && !window.GlobusRegionalLandSurface && !mapLibreEngineState.regionalLandPending) {
    mapLibreEngineState.regionalLandPending = true;
    void loadEarthMapScriptAsset(
      "globus-regional-land-surface",
      `../assets/geojson/natural-earth/10m/tiles-vector-hierarchy/${MAPLIBRE_REGIONAL_LAND_SOURCE}.js?v=1`,
      () => Boolean(window.GlobusRegionalLandSurface),
    ).then((loaded) => {
      mapLibreEngineState.regionalLandPending = false;
      if (loaded) maybeRequestMapLibrePilotFullLandLayer();
    });
  }
}

function escapeDiagnosticText(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderDiagnosticsConsole(container, { title, kind, collapsed, bodyHtml }) {
  if (!container) return;
  container.classList.toggle("is-collapsed", collapsed);
  container.innerHTML = `
    <button type="button" class="diagnostics-console-header" data-diagnostics-toggle="${escapeDiagnosticText(kind)}" aria-expanded="${collapsed ? "false" : "true"}">
      <strong>${escapeDiagnosticText(title)}</strong>
      <span class="diagnostics-console-chevron" aria-hidden="true">${collapsed ? "▸" : "▾"}</span>
    </button>
    <div class="diagnostics-console-body" ${collapsed ? "hidden" : ""}>
      ${bodyHtml}
    </div>
  `;
}

function getSavedSearchDiagnosticLayers(project = getActiveProject()) {
  return (Array.isArray(project?.dataLayers) ? project.dataLayers : [])
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.origin === "search" && layer.visible !== false);
}

function getStatisticDiagnosticLayers(project = getActiveProject()) {
  return getEarthMapStatisticDebugInfo(project)
    .filter((layer) => layer.origin !== "search" && layer.visible);
}

function getSavedSearchDiagnosticSummary(project = getActiveProject()) {
  const layers = getSavedSearchDiagnosticLayers(project);
  const rows = layers.reduce((sum, layer) => sum + (Array.isArray(layer.table?.rows) ? layer.table.rows.length : 0), 0);
  const matches = layers.reduce((sum, layer) => sum + (Array.isArray(layer.valueMatches) ? layer.valueMatches.length : 0), 0);
  const drawable = layers.reduce((sum, layer) => sum + (Array.isArray(layer.valueMatches)
    ? layer.valueMatches.filter((match) => hasDrawableBoundaryFeature(match?.feature)).length
    : 0), 0);
  const hydrating = layers.some((layer) => layer._searchGeometryHydrationPending || layer._searchGeometryHydrationQueued);
  const skipped = layers.reduce((sum, layer) => sum + (Number(layer._searchRenderSkipped) || 0), 0);
  const skippedExamples = [...new Set(layers.flatMap((layer) => (
    Array.isArray(layer._searchRenderSkippedExamples) ? layer._searchRenderSkippedExamples : []
  )))].slice(0, 6);
  const last = layers
    .map((layer) => ({
      matched: Number(layer._searchHydrationLastMatched),
      missing: Number(layer._searchHydrationLastMissing),
      examples: Array.isArray(layer._searchHydrationLastMissingExamples) ? layer._searchHydrationLastMissingExamples : [],
      at: Number(layer._searchHydrationLastRunAt),
    }))
    .filter((entry) => Number.isFinite(entry.at))
    .sort((a, b) => b.at - a.at)[0] || null;
  return { layers, rows, matches, drawable, hydrating, skipped, skippedExamples, last };
}

function getStatisticDiagnosticSummary(project = getActiveProject()) {
  const layers = getStatisticDiagnosticLayers(project);
  const rows = layers.reduce((sum, layer) => sum + layer.rows, 0);
  const matches = layers.reduce((sum, layer) => sum + layer.matches, 0);
  const drawable = layers.reduce((sum, layer) => sum + layer.drawableMatches, 0);
  const hydrating = layers.some((layer) => layer.hydrationPending);
  const lastDraw = layers
    .map((layer) => layer.lastStatisticDraw || null)
    .find(Boolean);
  return { layers, rows, matches, drawable, hydrating, lastDraw };
}

function renderMapHarmonyDiagnostics() {
  if (!ui.mapHarmonyDiagnostics) return;
  const project = getActiveProject();
  const yesNo = (value) => value ? "ja" : "nein";
  const search = getSavedSearchDiagnosticSummary(project);
  const statistics = getStatisticDiagnosticSummary(project);
  const row = ({ label, type, layers, rows, matches, drawable, hydrating, note }) => `
    <tr>
      <th scope="row">${escapeDiagnosticText(label)}</th>
      <td>${escapeDiagnosticText(type)}</td>
      <td>${escapeDiagnosticText(layers)}</td>
      <td>${escapeDiagnosticText(rows)}</td>
      <td>${escapeDiagnosticText(`${drawable}/${matches}`)}</td>
      <td>${escapeDiagnosticText(yesNo(hydrating))}</td>
      <td>${escapeDiagnosticText(note || "—")}</td>
    </tr>
  `;
  const searchLastNote = search.last
    ? `letzter Lauf ${search.last.matched}/${search.last.matched + search.last.missing}${search.last.examples.length ? ` · fehlt ${search.last.examples.join(", ")}` : ""}`
    : "noch kein Hydrierungslauf";
  const searchSkipNote = search.skipped
    ? ` · Render-Skip ${search.skipped}${search.skippedExamples.length ? ` (${search.skippedExamples.join(", ")})` : ""}`
    : "";
  const statisticDrawNote = statistics.lastDraw
    ? `gezeichnet ${statistics.lastDraw.drawn}/${statistics.lastDraw.attempted}`
    : "noch kein Draw-Protokoll";
  const harmonyState = [
    search.layers.length ? "Suchkarten aktiv" : "",
    statistics.layers.length ? "Statistiken aktiv" : "",
    search.hydrating || statistics.hydrating ? "Hydrierung läuft" : "",
  ].filter(Boolean).join(" · ") || "keine gespeicherte Such-/Statistikkarte aktiv";
  renderDiagnosticsConsole(ui.mapHarmonyDiagnostics, {
    title: "Harmonisierung",
    kind: "harmony",
    collapsed: state.harmonyDiagnosticsCollapsed,
    bodyHtml: `
      <dl class="engine-diagnostics-summary">
        <dt>Projekt</dt><dd>${escapeDiagnosticText(project?.title || "—")}</dd>
        <dt>Status</dt><dd>${escapeDiagnosticText(harmonyState)}</dd>
      </dl>
      <table class="engine-diagnostics-layer-table harmony-diagnostics-table">
        <thead>
          <tr><th>Ebene</th><th>Typ</th><th>Layer</th><th>Zeilen</th><th>Drawable</th><th>Hydr.</th><th>Notiz</th></tr>
        </thead>
        <tbody>
          ${row({
            label: "Suche",
            type: "gespeichert",
            layers: search.layers.length,
            rows: search.rows,
            matches: search.matches,
            drawable: search.drawable,
            hydrating: search.hydrating,
            note: `${searchLastNote}${searchSkipNote}`,
          })}
          ${row({
            label: "Statistik",
            type: "Wertekarte",
            layers: statistics.layers.length,
            rows: statistics.rows,
            matches: statistics.matches,
            drawable: statistics.drawable,
            hydrating: statistics.hydrating,
            note: statisticDrawNote,
          })}
        </tbody>
      </table>
    `,
  });
}

function renderMapEngineDiagnostics() {
  if (!ui.mapEngineDiagnostics) {
    renderMapHarmonyDiagnostics();
    return;
  }
  const engineLabel = mapLibreEngineState.active ? "MapLibre Pilot" : "Legacy";
  const status = mapLibreEngineState.status || "unknown";
  const detail = mapLibreEngineState.error || (mapLibreEngineState.styleLoaded ? "style bereit" : "wartet");
  const movingFps = mapLibreEngineState.renderPhase === "active" ? mapLibreEngineState.movingFps.toFixed(0) : "idle";
  const movingFrame = mapLibreEngineState.renderPhase === "active" ? `${mapLibreEngineState.movingFrameMs.toFixed(1)} ms` : "—";
  const diagnosticZoom = mapLibreEngineState.map?.getZoom?.() ?? getMapLibreZoomFromGlobeZoom();
  // Diagnosekonvention: "Zoom" ist der exakte Schaltwert der Engine.
  // "Höhe" ist eine relative Kamerahöhe aus demselben Wert: groß = weit weg,
  // klein = nah. So können wir Schwellen präzise besprechen, ohne so zu tun,
  // als läge schon ein metrisches Höhenmodell vor.
  const diagnosticHeight = 1 / (2 ** diagnosticZoom);
  const statisticSummary = getStatisticDiagnosticSummary();
  const savedSearchSummary = getSavedSearchDiagnosticSummary();
  const yesNo = (value) => value ? "ja" : "nein";
  const savedSearchNote = `${savedSearchSummary.rows} gespeicherte Zeilen · ${savedSearchSummary.drawable}/${savedSearchSummary.matches} drawable · Hydrierung ${yesNo(savedSearchSummary.hydrating)}${
    savedSearchSummary.last
      ? ` · letzter Lauf ${savedSearchSummary.last.matched}/${savedSearchSummary.last.matched + savedSearchSummary.last.missing}${savedSearchSummary.last.examples.length ? ` · fehlt ${savedSearchSummary.last.examples.join(", ")}` : ""}`
      : ""
  }${savedSearchSummary.skipped ? ` · Render-Skip ${savedSearchSummary.skipped}${savedSearchSummary.skippedExamples.length ? ` (${savedSearchSummary.skippedExamples.join(", ")})` : ""}` : ""}`;
  const visibleText = (value) => value ? "sichtbar" : "aus";
  const loadText = (value) => Number.isFinite(value) && value > 0 ? `${value.toFixed(1)} ms` : "—";
  const sourceText = (value) => value ? "bereit" : "—";
  const layerRow = ({ label, source, visible, features, load, note = "" }) => `
    <tr>
      <th scope="row">${label}</th>
      <td>${source}</td>
      <td>${visible}</td>
      <td>${features}</td>
      <td>${load}</td>
      <td>${note}</td>
    </tr>
  `;
  ui.mapEngineDiagnostics.innerHTML = `
    <button type="button" class="diagnostics-console-header" data-diagnostics-toggle="engine" aria-expanded="${state.engineDiagnosticsCollapsed ? "false" : "true"}">
      <strong>Engine</strong>
      <span class="diagnostics-console-chevron" aria-hidden="true">${state.engineDiagnosticsCollapsed ? "▸" : "▾"}</span>
    </button>
    <div class="diagnostics-console-body" ${state.engineDiagnosticsCollapsed ? "hidden" : ""}>
      <dl class="engine-diagnostics-summary">
        <dt>Pfad</dt><dd>${engineLabel}</dd>
        <dt>Status</dt><dd>${status}</dd>
        <dt>Render</dt><dd>${mapLibreEngineState.renderPhase}</dd>
        <dt>Zoom</dt><dd>${diagnosticZoom.toFixed(2)}</dd>
        <dt>Höhe</dt><dd>${diagnosticHeight.toFixed(4)} rel.</dd>
        <dt>FPS</dt><dd>${movingFps}</dd>
        <dt>Frame</dt><dd>${movingFrame}</dd>
        <dt>Letzter</dt><dd>${mapLibreEngineState.lastRenderGapMs.toFixed(0)} ms</dd>
        <dt>Quellen</dt><dd>${mapLibreEngineState.sourceCount}</dd>
        <dt>Layer</dt><dd>${mapLibreEngineState.layerCount}</dd>
      </dl>
      <table class="engine-diagnostics-layer-table">
        <thead>
          <tr><th>Layer</th><th>Quelle</th><th>Sicht</th><th>Feat.</th><th>Laden</th><th>Notiz</th></tr>
        </thead>
        <tbody>
        ${layerRow({
          label: "Land",
          source: sourceText(mapLibreEngineState.landSourceReady),
          visible: visibleText(mapLibreEngineState.landLayerVisible),
          features: mapLibreEngineState.landFeatureCount,
          load: loadText(mapLibreEngineState.landLoadMs),
          note: mapLibreEngineState.fullLandLoadMode || mapLibreEngineState.landSource,
        })}
        ${layerRow({
          label: "Küste",
          source: sourceText(mapLibreEngineState.landSourceReady),
          visible: visibleText(mapLibreEngineState.coastlineLayerVisible),
          features: mapLibreEngineState.landFeatureCount,
          load: "—",
          note: `${mapLibreEngineState.coastlineWidth.toFixed(2)} · ${mapLibreEngineState.coastlineColor || "—"}`,
        })}
        ${layerRow({
          label: "Wasser",
          source: sourceText(mapLibreEngineState.waterSourceReady),
          visible: visibleText(mapLibreEngineState.waterLayerVisible),
          features: mapLibreEngineState.waterFeatureCount,
          load: loadText(mapLibreEngineState.waterLoadMs),
          note: mapLibreEngineState.waterLoadMode,
        })}
        ${layerRow({
          label: "Admin0",
          source: sourceText(mapLibreEngineState.admin0BoundarySourceReady),
          visible: visibleText(mapLibreEngineState.admin0LayerVisible),
          features: mapLibreEngineState.admin0FeatureCount,
          load: loadText(mapLibreEngineState.admin0LoadMs),
          note: `${mapLibreEngineState.admin0LoadedChunks}/${mapLibreEngineState.admin0TotalChunks} Chunks`,
        })}
        ${layerRow({
          label: "Admin1",
          source: sourceText(mapLibreEngineState.admin1SourceReady),
          visible: visibleText(mapLibreEngineState.admin1LayerVisible),
          features: String(mapLibreEngineState.admin1LineFeatureCount),
          load: loadText(mapLibreEngineState.admin1LoadMs),
          note: `${mapLibreEngineState.admin1DemandMode} · ${mapLibreEngineState.admin1Iso3.join(",") || "—"}`,
        })}
        ${layerRow({
          label: "Suche",
          source: sourceText(mapLibreEngineState.searchHighlightSourceReady),
          visible: mapLibreEngineState.searchHighlightSourceReady ? "aktiv" : "aus",
          features: mapLibreEngineState.searchHighlightFeatures,
          load: "—",
          note: isStatisticalMapActive() && !savedSearchSummary.rows
            ? "durch Statistik blockiert"
            : `${savedSearchNote} · Context ${mapLibreEngineState.searchHighlightContextFeatures} · Focus ${mapLibreEngineState.searchHighlightFocusFeatures} · Suche ${mapLibreEngineState.searchResolveMs ? `${mapLibreEngineState.searchResolveMs.toFixed(0)} ms` : "—"}`,
        })}
        ${layerRow({
          label: "Statistik",
          source: statisticSummary.layers.length ? "Projekt" : "—",
          visible: statisticSummary.layers.length ? "aktiv" : "aus",
          features: `${statisticSummary.drawable}/${statisticSummary.matches}`,
          load: "—",
          note: `${statisticSummary.rows} Werte · Hydrierung ${yesNo(statisticSummary.hydrating)}${statisticSummary.lastDraw ? ` · gezeichnet ${statisticSummary.lastDraw.drawn}/${statisticSummary.lastDraw.attempted}` : ""}`,
        })}
        </tbody>
      </table>
      <dl class="engine-diagnostics-summary engine-diagnostics-note">
        <dt>Hinweis</dt><dd>${detail}</dd>
      </dl>
    </div>
  `;
  ui.mapEngineDiagnostics.classList.toggle("is-collapsed", state.engineDiagnosticsCollapsed);
  renderMapHarmonyDiagnostics();
}

function updateMapLibreDiagnosticsFrame() {
  const now = performance.now();
  if (mapLibreEngineState.lastFrameAt) {
    const delta = now - mapLibreEngineState.lastFrameAt;
    mapLibreEngineState.lastRenderGapMs = delta;
    if (now - mapLibreEngineState.lastCameraSyncAt < 450 && delta < 220) {
      mapLibreEngineState.renderPhase = "active";
      mapLibreEngineState.movingFrameMs = delta;
      mapLibreEngineState.movingFps = delta > 0 ? 1000 / delta : 0;
    } else if (mapLibreEngineState.renderPhase !== "style") {
      mapLibreEngineState.renderPhase = "idle";
    }
  }
  mapLibreEngineState.lastFrameAt = now;
  mapLibreEngineState.frameCount += 1;
  if (now - mapLibreEngineState.lastDiagnosticsAt < 250) return;
  mapLibreEngineState.lastDiagnosticsAt = now;
  const style = mapLibreEngineState.map?.getStyle?.();
  mapLibreEngineState.sourceCount = style?.sources ? Object.keys(style.sources).length : 0;
  mapLibreEngineState.layerCount = style?.layers?.length || 0;
  mapLibreEngineState.landSourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_LAND_SOURCE_ID));
  const landLayer = mapLibreEngineState.map?.getLayer?.(MAPLIBRE_LAND_FILL_LAYER_ID);
  const landVisibility = landLayer ? mapLibreEngineState.map?.getLayoutProperty?.(MAPLIBRE_LAND_FILL_LAYER_ID, "visibility") : "none";
  mapLibreEngineState.landLayerVisible = Boolean(landLayer) && landVisibility !== "none";
  const coastlineLayer = mapLibreEngineState.map?.getLayer?.(MAPLIBRE_COASTLINE_LAYER_ID);
  const coastlineVisibility = coastlineLayer ? mapLibreEngineState.map?.getLayoutProperty?.(MAPLIBRE_COASTLINE_LAYER_ID, "visibility") : "none";
  mapLibreEngineState.coastlineLayerVisible = Boolean(coastlineLayer) && coastlineVisibility !== "none";
  mapLibreEngineState.waterSourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_WATER_SOURCE_ID));
  const waterLayer = mapLibreEngineState.map?.getLayer?.(MAPLIBRE_WATER_FILL_LAYER_ID);
  const waterVisibility = waterLayer ? mapLibreEngineState.map?.getLayoutProperty?.(MAPLIBRE_WATER_FILL_LAYER_ID, "visibility") : "none";
  mapLibreEngineState.waterLayerVisible = Boolean(waterLayer) && waterVisibility !== "none";
  mapLibreEngineState.admin0SourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_ADMIN0_SOURCE_ID));
  mapLibreEngineState.admin0BoundarySourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_ADMIN0_BOUNDARY_SOURCE_ID));
  const admin0Layer = mapLibreEngineState.map?.getLayer?.(MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID);
  const admin0Visibility = admin0Layer ? mapLibreEngineState.map?.getLayoutProperty?.(MAPLIBRE_ADMIN0_BOUNDARY_LAYER_ID, "visibility") : "none";
  mapLibreEngineState.admin0LayerVisible = Boolean(admin0Layer) && admin0Visibility !== "none";
  mapLibreEngineState.admin1SourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_ADMIN1_BOUNDARY_SOURCE_ID));
  const admin1Layer = mapLibreEngineState.map?.getLayer?.(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID);
  const admin1Visibility = admin1Layer ? mapLibreEngineState.map?.getLayoutProperty?.(MAPLIBRE_ADMIN1_BOUNDARY_LAYER_ID, "visibility") : "none";
  mapLibreEngineState.admin1LayerVisible = Boolean(admin1Layer) && admin1Visibility !== "none";
  mapLibreEngineState.searchHighlightSourceReady = Boolean(mapLibreEngineState.map?.getSource?.(MAPLIBRE_SEARCH_HIGHLIGHT_SOURCE_ID));
  if (!mapLibreEngineState.searchHighlightSourceReady) {
    mapLibreEngineState.searchHighlightFeatures = 0;
    mapLibreEngineState.searchHighlightContextFeatures = 0;
    mapLibreEngineState.searchHighlightFocusFeatures = 0;
  }
  renderMapEngineDiagnostics();
}

function syncMapLibreCamera() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  const center = [normalizeLongitude(rotation.lon), clamp(rotation.lat, -85, 85)];
  const zoom = getMapLibreZoomFromGlobeZoom();
  try {
    mapLibreEngineState.lastCameraSyncAt = performance.now();
    mapLibreEngineState.renderPhase = "active";
    map.jumpTo({
      center,
      zoom,
      bearing: 0,
      pitch: 0,
    });
    document.body.classList.toggle("earthmap-globe-outline-visible", false);
    maybeRequestMapLibrePilotFullLandLayer(zoom);
    if (zoom >= MAPLIBRE_ADMIN0_DETAIL_LOAD_ZOOM) requestMapLibrePilotAdmin0Layer();
    maybeRequestMapLibrePilotWaterLayer(zoom);
    syncWaterDetails();
    syncMapLibreRelief(zoom);
    syncMapLibreGraticule();
    scheduleMapLibreAdmin1ViewportSync();
    updateMapLibreValueLabelOverlay();
  } catch (error) {
    mapLibreEngineState.status = "camera-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
  }
}

function getMapLibreValueLabelOverlay() {
  if (!ui.mapLibreContainer) return null;
  let overlay = ui.mapLibreContainer.querySelector(`.${MAPLIBRE_VALUE_LABEL_OVERLAY_CLASS}`);
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = MAPLIBRE_VALUE_LABEL_OVERLAY_CLASS;
    overlay.setAttribute("aria-hidden", "true");
    ui.mapLibreContainer.append(overlay);
  }
  return overlay;
}

function clearMapLibreValueLabelOverlay() {
  const overlay = ui.mapLibreContainer?.querySelector?.(`.${MAPLIBRE_VALUE_LABEL_OVERLAY_CLASS}`);
  if (overlay) {
    overlay.dataset.signature = "";
    overlay.replaceChildren();
  }
}

function getRingPlanarArea(ring = []) {
  if (!Array.isArray(ring) || ring.length < 4) return 0;
  let area = 0;
  for (let index = 0; index < ring.length - 1; index += 1) {
    const current = ring[index];
    const next = ring[index + 1];
    if (!Array.isArray(current) || !Array.isArray(next)) continue;
    area += (Number(current[0]) || 0) * (Number(next[1]) || 0)
      - (Number(next[0]) || 0) * (Number(current[1]) || 0);
  }
  return Math.abs(area / 2);
}

function getRingCentroid(ring = []) {
  if (!Array.isArray(ring) || ring.length < 3) return null;
  let twiceArea = 0;
  let centroidX = 0;
  let centroidY = 0;
  const fallback = { x: 0, y: 0, count: 0 };
  for (let index = 0; index < ring.length - 1; index += 1) {
    const current = ring[index];
    const next = ring[index + 1];
    if (!Array.isArray(current) || !Array.isArray(next)) continue;
    const x0 = Number(current[0]);
    const y0 = Number(current[1]);
    const x1 = Number(next[0]);
    const y1 = Number(next[1]);
    if (![x0, y0, x1, y1].every(Number.isFinite)) continue;
    const cross = x0 * y1 - x1 * y0;
    twiceArea += cross;
    centroidX += (x0 + x1) * cross;
    centroidY += (y0 + y1) * cross;
    fallback.x += x0;
    fallback.y += y0;
    fallback.count += 1;
  }
  if (Math.abs(twiceArea) > 1e-9) {
    return [centroidX / (3 * twiceArea), centroidY / (3 * twiceArea)];
  }
  return fallback.count ? [fallback.x / fallback.count, fallback.y / fallback.count] : null;
}

function collectLargestExteriorRingFromGeometry(geometry, result = { ring: null, area: 0 }) {
  if (!geometry) return result;
  if (geometry.type === "Polygon") {
    const ring = geometry.coordinates?.[0];
    const area = getRingPlanarArea(ring);
    if (area > result.area) {
      result.ring = ring;
      result.area = area;
    }
    return result;
  }
  if (geometry.type === "MultiPolygon") {
    (geometry.coordinates || []).forEach((polygon) => {
      const ring = polygon?.[0];
      const area = getRingPlanarArea(ring);
      if (area > result.area) {
        result.ring = ring;
        result.area = area;
      }
    });
    return result;
  }
  if (geometry.type === "GeometryCollection") {
    (geometry.geometries || []).forEach((child) => collectLargestExteriorRingFromGeometry(child, result));
  }
  return result;
}

function getLargestBoundaryLabelPlacement(input) {
  const result = { ring: null, area: 0 };
  const collect = (featureLike) => {
    if (!featureLike) return;
    if (featureLike.type === "FeatureCollection") {
      (featureLike.features || []).forEach(collect);
      return;
    }
    if (featureLike.type === "Feature") collectLargestExteriorRingFromGeometry(featureLike.geometry, result);
    else collectLargestExteriorRingFromGeometry(featureLike, result);
  };
  collect(input);
  const coordinate = getRingCentroid(result.ring);
  return coordinate ? { coordinate, area: result.area || 0 } : null;
}

function shouldShowGearBoxValuesOnMap(layer) {
  const style = layer?.gearBox?.style || {};
  const activeValueKey = getActiveGearBoxValueKey(layer);
  const activeStyle = getActiveGearBoxValueStyle(style, activeValueKey);
  return activeStyle.show_values_on_map === true || style.show_values_on_map === true;
}

function formatGearBoxValueLabelForMap(layer, match) {
  const value = String(match?.value ?? "").trim();
  if (!value) return "";
  return value;
}

function getMapLibreValueLabelItems() {
  const project = getActiveProject();
  const labels = [];
  (project?.dataLayers || [])
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false && shouldShowGearBoxValuesOnMap(layer))
    .forEach((layer) => {
      (layer.valueMatches || []).forEach((match) => {
        if ((match?.role || "focus") !== "focus") return;
        if (isGearBoxValueBlank(match?.value) || !hasDrawableBoundaryFeature(match?.feature)) return;
        const placement = getLargestBoundaryLabelPlacement(match.feature);
        const label = formatGearBoxValueLabelForMap(layer, match);
        if (!placement || !label) return;
        labels.push({
          id: `${layer.id || "layer"}:${match.boundaryKey || match.stable_id || match.featureId || labels.length}`,
          coordinate: placement.coordinate,
          area: placement.area || 0,
          label,
        });
      });
    });
  return labels.sort((a, b) => (b.area || 0) - (a.area || 0));
}

function doMapLabelBoxesOverlap(a, b, padding = 8) {
  return !(
    a.right + padding < b.left
    || a.left - padding > b.right
    || a.bottom + padding < b.top
    || a.top - padding > b.bottom
  );
}

function updateMapLibreValueLabelOverlay() {
  const map = mapLibreEngineState.map;
  if (!map || !ui.mapLibreContainer || !isEarthMapPreviewMode()) {
    clearMapLibreValueLabelOverlay();
    return;
  }
  const labels = getMapLibreValueLabelItems();
  if (!labels.length) {
    clearMapLibreValueLabelOverlay();
    return;
  }
  const overlay = getMapLibreValueLabelOverlay();
  if (!overlay) return;
  const bounds = ui.mapLibreContainer.getBoundingClientRect();
  const signature = labels
    .map((item) => `${item.id}:${item.label}:${item.coordinate[0].toFixed(5)},${item.coordinate[1].toFixed(5)}`)
    .join("|");
  if (overlay.dataset.signature !== signature) {
    const fragment = document.createDocumentFragment();
    labels.forEach((item) => {
      const label = document.createElement("span");
      label.className = "earthmap-value-label";
      label.textContent = item.label;
      label.dataset.lon = String(item.coordinate[0]);
      label.dataset.lat = String(item.coordinate[1]);
      label.dataset.area = String(item.area || 0);
      fragment.append(label);
    });
    overlay.dataset.signature = signature;
    overlay.replaceChildren(fragment);
  }
  const occupiedBoxes = [];
  [...overlay.children].forEach((label) => {
    const lon = Number(label.dataset.lon);
    const lat = Number(label.dataset.lat);
    const projected = map.project([lon, lat]);
    const visible = projected
      && Number.isFinite(projected.x)
      && Number.isFinite(projected.y)
      && projected.x >= -80
      && projected.y >= -40
      && projected.x <= bounds.width + 80
      && projected.y <= bounds.height + 40;
    label.style.display = visible ? "inline-block" : "none";
    if (!visible) return;
    label.style.transform = `translate(${projected.x}px, ${projected.y}px) translate(-50%, -50%)`;
    const width = label.offsetWidth || 0;
    const height = label.offsetHeight || 0;
    const box = {
      left: projected.x - width / 2,
      right: projected.x + width / 2,
      top: projected.y - height / 2,
      bottom: projected.y + height / 2,
    };
    if (occupiedBoxes.some((occupied) => doMapLabelBoxesOverlap(box, occupied))) {
      label.style.display = "none";
      return;
    }
    occupiedBoxes.push(box);
  });
}

function syncMapLibreTheme() {
  const map = mapLibreEngineState.map;
  if (!map) return;
  const resyncThemeDependentLayers = () => {
    // Themewechsel setzen den MapLibre-Style neu. Alle projektbezogenen
    // Darstellungen müssen danach aus den aktuellen Theme-Farben rekonstruiert
    // werden; sonst bleiben gespeicherte Such- und Statistikflächen bis zum
    // Refresh in alten Paint-Werten hängen.
    syncMapLibreSearchHighlight({ forceReinstall: true });
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
    syncMapLibreCamera();
    scheduleMapLibreAdmin1ViewportSync(650);
  };
  try {
    map.setStyle(getEarthMapMapLibreStyle(), { diff: false });
    mapLibreEngineState.styleLoaded = false;
    mapLibreEngineState.status = "restyling";
    mapLibreEngineState.renderPhase = "style";
    map.once("styledata", () => {
      mapLibreEngineState.styleLoaded = true;
      applyMapLibreProjection();
      installMapLibrePilotLandLayer("start");
      if (mapLibreEngineState.waterGeoJson?.features?.length) installMapLibrePilotWaterLayer();
      if (mapLibreEngineState.admin0BoundaryGeoJson?.features?.length) installMapLibrePilotAdmin0Layer();
      resyncThemeDependentLayers();
      window.requestAnimationFrame?.(resyncThemeDependentLayers);
      window.setTimeout(resyncThemeDependentLayers, 180);
      scheduleNaturalEarthDetailUpdate(420);
    });
    renderMapEngineDiagnostics();
  } catch (error) {
    mapLibreEngineState.status = "style-error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
  }
}

function initializeMapLibreEnginePilot() {
  if (!ui.mapLibreContainer) return;
  if (!window.maplibregl?.Map) {
    mapLibreEngineState.status = "unavailable";
    mapLibreEngineState.error = "MapLibre nicht geladen";
    renderMapEngineDiagnostics();
    return;
  }
  if (mapLibreEngineState.map) return;
  try {
    mapLibreEngineState.map = new window.maplibregl.Map({
      container: ui.mapLibreContainer,
      style: getEarthMapMapLibreStyle(),
      interactive: false,
      attributionControl: false,
      center: [normalizeLongitude(rotation.lon), clamp(rotation.lat, -85, 85)],
      zoom: getMapLibreZoomFromGlobeZoom(),
      pitch: 0,
      bearing: 0,
    });
    mapLibreEngineState.active = true;
    mapLibreEngineState.status = "loading";
    ui.mapLibreContainer.classList.add("is-active");
    ui.globe?.classList.add("is-maplibre-pilot");
    document.documentElement.dataset.geoEngineV2 = EARTHMAP_RENDER_ENGINE_V2;
    mapLibreEngineState.map.on("load", () => {
      mapLibreEngineState.status = "ready";
      mapLibreEngineState.styleLoaded = true;
      applyMapLibreProjection();
      installMapLibrePilotLandLayer();
      requestMapLibrePilotWaterLayer("major");
      requestMapLibrePilotAdmin0Layer();
      syncMapLibreCamera();
      syncViewToolsControls();
      updateMapLibreDiagnosticsFrame();
    });
    mapLibreEngineState.map.on("render", updateMapLibreDiagnosticsFrame);
    mapLibreEngineState.map.on("idle", () => {
      mapLibreEngineState.renderPhase = "idle";
      updateMapLibreDiagnosticsFrame();
    });
    mapLibreEngineState.map.on("error", (event) => {
      mapLibreEngineState.status = "error";
      mapLibreEngineState.error = event?.error?.message || "MapLibre-Fehler";
      renderMapEngineDiagnostics();
    });
    mapLibreEngineState.map.on("idle", () => syncMapLibreRiverFallback(mapLibreEngineState.map));
    mapLibreEngineState.map.on("render", () => updateMapLibreValueLabelOverlay());
    mapLibreEngineState.map.on("resize", () => updateMapLibreValueLabelOverlay());
  } catch (error) {
    mapLibreEngineState.status = "error";
    mapLibreEngineState.error = error?.message || String(error);
    renderMapEngineDiagnostics();
  }
  renderMapEngineDiagnostics();
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("EarthMap WebGL shader error", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl) {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, `
    attribute vec3 a_position;
    attribute vec2 a_uv;
    uniform float u_lon;
    uniform float u_lat;
    uniform float u_scaleX;
    uniform float u_scaleY;
    uniform float u_depthScale;
    varying vec2 v_uv;
    varying float v_light;
    varying float v_rim;
    void main() {
      float lon = radians(u_lon);
      float lat = radians(-u_lat);
      float cosLon = cos(lon);
      float sinLon = sin(lon);
      vec3 p = vec3(
        a_position.x * cosLon + a_position.z * sinLon,
        a_position.y,
        -a_position.x * sinLon + a_position.z * cosLon
      );
      float cosLat = cos(lat);
      float sinLat = sin(lat);
      vec3 r = vec3(
        p.x,
        p.y * cosLat - p.z * sinLat,
        p.y * sinLat + p.z * cosLat
      );
      gl_Position = vec4(r.x * u_scaleX, r.y * u_scaleY, -r.z * u_depthScale, 1.0);
      v_uv = a_uv;
      v_light = clamp(0.98 + r.z * 0.035 + r.y * 0.012 - r.x * 0.008, 0.92, 1.03);
      v_rim = smoothstep(0.58, 1.0, 1.0 - max(0.0, r.z));
    }
  `);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform sampler2D u_map;
    uniform vec4 u_color;
    uniform int u_useTexture;
    varying vec2 v_uv;
    varying float v_light;
    varying float v_rim;
    void main() {
      vec4 base = u_useTexture == 1 ? texture2D(u_map, v_uv) : u_color;
      vec3 shaded = base.rgb * v_light;
      shaded = mix(shaded, vec3(0.90, 0.90, 0.87), v_rim * 0.055);
      gl_FragColor = vec4(shaded, base.a);
    }
  `);
  if (!vertexShader || !fragmentShader) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("EarthMap WebGL program error", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function lonLatToSpherePoint(lon, lat, radius = 1) {
  const lambda = lon * DEG;
  const phi = lat * DEG;
  const cosPhi = Math.cos(phi);
  return [
    radius * cosPhi * Math.sin(lambda),
    radius * Math.sin(phi),
    radius * cosPhi * Math.cos(lambda),
  ];
}

function createSphereVertices(segments = 96, rings = 48, radius = 1) {
  const vertices = [];
  const pushVertex = (lon, lat) => {
    vertices.push(
      ...lonLatToSpherePoint(lon, lat, radius),
      (lon + 180) / 360,
      (90 - lat) / 180,
    );
  };
  for (let latIndex = 0; latIndex < rings; latIndex += 1) {
    const latA = -90 + (latIndex / rings) * 180;
    const latB = -90 + ((latIndex + 1) / rings) * 180;
    for (let lonIndex = 0; lonIndex < segments; lonIndex += 1) {
      const lonA = -180 + (lonIndex / segments) * 360;
      const lonB = -180 + ((lonIndex + 1) / segments) * 360;
      pushVertex(lonA, latA);
      pushVertex(lonB, latA);
      pushVertex(lonB, latB);
      pushVertex(lonA, latA);
      pushVertex(lonB, latB);
      pushVertex(lonA, latB);
    }
  }
  return new Float32Array(vertices);
}

function getRingCentroid(ring) {
  const open = ring.slice(0, -1);
  const sum = open.reduce((acc, [lon, lat]) => ({ lon: acc.lon + lon, lat: acc.lat + lat }), { lon: 0, lat: 0 });
  const count = Math.max(1, open.length);
  return [sum.lon / count, sum.lat / count];
}

function ringToSphereFanVertices(ring, radius = 1.003) {
  const cleanRing = sanitizeRing(ring);
  if (cleanRing.length < 4) return [];
  const [centerLon, centerLat] = getRingCentroid(cleanRing);
  const centerPoint = lonLatToSpherePoint(centerLon, centerLat, radius);
  const vertices = [];
  for (let index = 0; index < cleanRing.length - 1; index += 1) {
    vertices.push(
      ...centerPoint,
      ...lonLatToSpherePoint(cleanRing[index][0], cleanRing[index][1], radius),
      ...lonLatToSpherePoint(cleanRing[index + 1][0], cleanRing[index + 1][1], radius),
    );
  }
  return vertices;
}

function geoJsonToSphereVertices(geojson, radius = 1.003) {
  const vertices = [];
  extractLandRings(geojson).forEach((ring) => {
    vertices.push(...ringToSphereFanVertices(densifyRing(ring, 0.85), radius));
  });
  return new Float32Array(vertices);
}

function geoJsonToSphereLineVertices(geojson, radius = 1.006) {
  const vertices = [];
  extractLandRings(geojson).flatMap(getLandCoastlineRuns).forEach((ring) => {
    const denseRing = densifyRing(ring, 0.85);
    for (let index = 0; index < denseRing.length - 1; index += 1) {
      vertices.push(
        ...lonLatToSpherePoint(denseRing[index][0], denseRing[index][1], radius),
        ...lonLatToSpherePoint(denseRing[index + 1][0], denseRing[index + 1][1], radius),
      );
    }
  });
  return new Float32Array(vertices);
}

function preparedSurfaceToSphereVertices(preparedSurface, radius = 1.003) {
  const vertices = [];
  (preparedSurface?.fillRings || []).forEach((ring) => {
    vertices.push(...ringToSphereFanVertices(ring, radius));
  });
  return new Float32Array(vertices);
}

function preparedSurfaceToSphereLineVertices(preparedSurface, radius = 1.006) {
  const vertices = [];
  (preparedSurface?.outlineRings || []).forEach((ring) => {
    for (let index = 0; index < ring.length - 1; index += 1) {
      vertices.push(
        ...lonLatToSpherePoint(ring[index][0], ring[index][1], radius),
        ...lonLatToSpherePoint(ring[index + 1][0], ring[index + 1][1], radius),
      );
    }
  });
  return new Float32Array(vertices);
}

function createWebglMesh(vertices) {
  const gl = webglState.gl;
  if (!gl || !vertices?.length) return null;
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  return { buffer, vertexCount: vertices.length / 3 };
}

function deleteWebglMesh(mesh) {
  if (mesh?.buffer && webglState.gl) webglState.gl.deleteBuffer(mesh.buffer);
}

function getWebglTextureSize() {
  return Math.min(webglState.maxTextureSize || 1024, 1024);
}

function createEarthMapTextureCanvas(textureWidth = getWebglTextureSize()) {
  const canvas = document.createElement("canvas");
  canvas.width = textureWidth;
  canvas.height = Math.floor(textureWidth / 2);
  const textureContext = canvas.getContext("2d");
  textureContext.fillStyle = getContinentalRenderStyle().sea;
  textureContext.fillRect(0, 0, canvas.width, canvas.height);
  return canvas;
}

function updateWebglMapTexture() {
  const gl = webglState.gl;
  const textureSize = getWebglTextureSize();
  const signature = `water-sphere|${textureSize}|${getActiveContinentalMapId()}|${document.body.classList.contains("earthmap-theme-dark") ? "dark" : "light"}`;
  if (signature === webglState.mapTextureSignature && webglState.mapTexture) return;
  const textureCanvas = createEarthMapTextureCanvas(textureSize);
  if (!webglState.mapTexture) webglState.mapTexture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, webglState.mapTexture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textureCanvas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  webglState.mapTextureSignature = signature;
  webglState.mapTextureSize = textureSize;
}

function initWebglRenderer() {
  const gl = webglState.canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) return false;
  webglState.gl = gl;
  webglState.maxTextureSize = Math.min(8192, gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096);
  webglState.program = createProgram(gl);
  if (!webglState.program) return false;
  webglState.positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, webglState.positionBuffer);
  const sphereVertices = createSphereVertices();
  gl.bufferData(gl.ARRAY_BUFFER, sphereVertices, gl.STATIC_DRAW);
  webglState.sphereVertexCount = sphereVertices.length / 5;
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  webglState.canvas.id = "globeWebglCanvas";
  webglState.canvas.className = "globe-webgl-canvas";
  webglState.canvas.setAttribute("aria-hidden", "true");
  ui.globe.appendChild(webglState.canvas);
  ui.globeCanvas.classList.add("is-webgl-hidden");
  webglState.ready = true;
  document.documentElement.dataset.geoEngine = "webgl-sphere";
  return true;
}

function getRenderableLandGeoJson() {
  return getRenderableNaturalEarthSource(getInteractiveNaturalEarthSource());
}

function updateWebglLandMesh() {
  const source = getRenderableLandGeoJson();
  const signature = `${activeNaturalEarthTileSignature}|${source?.features?.length || 0}|${Boolean(source?._earthMapWebglLandVertices)}|${Boolean(source?._earthMapWebglLineVertices)}`;
  if (!source || signature === webglState.landSignature) return;
  deleteWebglMesh(webglState.landMesh);
  deleteWebglMesh(webglState.landLineMesh);
  const landVertices = source._earthMapWebglLandVertices || geoJsonToSphereVertices(source, 1.003);
  const lineVertices = source._earthMapWebglLineVertices || geoJsonToSphereLineVertices(source, 1.006);
  webglState.landMesh = createWebglMesh(landVertices);
  webglState.landLineMesh = createWebglMesh(lineVertices);
  webglState.landSignature = signature;
}

function getLayerMeshSignature(items) {
  const dataset = getNaturalEarthCountryDataset();
  const threshold = dataset.detail === "10m" ? getNaturalEarth10mDetailThreshold().toFixed(5) : "fallback";
  return items.map((item) => `${item.id}:${item.iso3}:${item.boundarySet?.features?.length || 0}:${item.display?.color || ""}`).join("|") + `|${dataset.detail}|${threshold}`;
}

function updateWebglLayerMeshes() {
  const items = getVisibleProjectBoundaryItems();
  const signature = getLayerMeshSignature(items);
  if (signature === webglState.layerSignature) return;
  webglState.layerMeshes.forEach(deleteWebglMesh);
  webglState.layerMeshes.clear();
  items.forEach((item) => {
    const features = getRenderableBoundaryFeatures(item);
    if (!features.length) return;
    const mesh = createWebglMesh(geoJsonToSphereVertices({ type: "FeatureCollection", features }, 1.008));
    const color = getMapLayerFillColor(item.display?.color);
    if (mesh && color) webglState.layerMeshes.set(item.id, { mesh, color });
  });
  webglState.layerSignature = signature;
}

function hexToVectorColor(hex, alpha = 1) {
  const normalized = normalizeColorValue(hex, "#b8b8b4") || "#b8b8b4";
  const value = Number.parseInt(normalized.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255, alpha];
}

function styleColorToVectorColor(color, fallback = "#b8b8b4", alpha = 1) {
  return hexToVectorColor(normalizeColorValue(color, fallback) || fallback, alpha);
}

function drawWebglMesh(mesh, color, depthScale = 0.62, mode = null) {
  const gl = webglState.gl;
  const program = webglState.program;
  if (!mesh?.vertexCount) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
  const positionLocation = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);
  const uvLocation = gl.getAttribLocation(program, "a_uv");
  if (uvLocation >= 0) gl.disableVertexAttribArray(uvLocation);
  gl.uniform4fv(gl.getUniformLocation(program, "u_color"), color);
  gl.uniform1i(gl.getUniformLocation(program, "u_useTexture"), 0);
  gl.uniform1f(gl.getUniformLocation(program, "u_lon"), rotation.lon);
  gl.uniform1f(gl.getUniformLocation(program, "u_lat"), rotation.lat);
  const width = Math.max(1, webglState.canvas.width);
  const height = Math.max(1, webglState.canvas.height);
  const fit = Math.min(width, height);
  const zoomScale = 0.94 * globeZoom;
  gl.uniform1f(gl.getUniformLocation(program, "u_scaleX"), zoomScale * (fit / width));
  gl.uniform1f(gl.getUniformLocation(program, "u_scaleY"), zoomScale * (fit / height));
  gl.uniform1f(gl.getUniformLocation(program, "u_depthScale"), depthScale);
  gl.drawArrays(mode || gl.TRIANGLES, 0, mesh.vertexCount);
}

function drawWebglLandSurface() {
  if (!shouldRenderContinentalBaseMap()) return false;
  updateWebglLandMesh();
  const style = getContinentalRenderStyle();
  const gl = webglState.gl;
  const hasLandMesh = Boolean(webglState.landMesh?.vertexCount);
  const hasLineMesh = Boolean(webglState.landLineMesh?.vertexCount);
  if (hasLandMesh) {
    drawWebglMesh(webglState.landMesh, styleColorToVectorColor(style.land, "#c4c4c0", 1), 0.62, gl.TRIANGLES);
  }
  if (hasLineMesh && !isNavigatingGlobe) {
    drawWebglMesh(webglState.landLineMesh, styleColorToVectorColor(style.outline, "#5c605e", 1), 0.62, gl.LINES);
  }
  return hasLandMesh;
}

function drawWebglTexturedSphere() {
  const gl = webglState.gl;
  const program = webglState.program;
  gl.bindBuffer(gl.ARRAY_BUFFER, webglState.positionBuffer);
  const stride = 5 * Float32Array.BYTES_PER_ELEMENT;
  const positionLocation = gl.getAttribLocation(program, "a_position");
  const uvLocation = gl.getAttribLocation(program, "a_uv");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(uvLocation);
  gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, stride, 3 * Float32Array.BYTES_PER_ELEMENT);
  gl.uniform1i(gl.getUniformLocation(program, "u_useTexture"), 1);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, webglState.mapTexture);
  gl.uniform1i(gl.getUniformLocation(program, "u_map"), 0);
  gl.uniform1f(gl.getUniformLocation(program, "u_lon"), rotation.lon);
  gl.uniform1f(gl.getUniformLocation(program, "u_lat"), rotation.lat);
  const width = Math.max(1, webglState.canvas.width);
  const height = Math.max(1, webglState.canvas.height);
  const fit = Math.min(width, height);
  const zoomScale = 0.94 * globeZoom;
  gl.uniform1f(gl.getUniformLocation(program, "u_scaleX"), zoomScale * (fit / width));
  gl.uniform1f(gl.getUniformLocation(program, "u_scaleY"), zoomScale * (fit / height));
  gl.uniform1f(gl.getUniformLocation(program, "u_depthScale"), 0.62);
  gl.drawArrays(gl.TRIANGLES, 0, webglState.sphereVertexCount);
}

function drawProjectedOutlineRings(geojson, radius, center, strokeStyle, lineWidth, maxStep = 0.9) {
  const rings = extractLandRings(geojson);
  if (!rings.length) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.clip();
  rings.forEach((ring) => {
    drawProjectedLine(densifyRing(ring, maxStep), radius, center, strokeStyle, lineWidth);
  });
  ctx.restore();
}

function drawWebglMapOutlines(radius, center) {
  // Outlines sind optisch hilfreich, aber rechnerisch teuer, weil sie aus
  // vielen Lon/Lat-Ringen in Screen-Kurven übersetzt werden. Während aktiver
  // Bewegung verzichten wir darauf; die Vektorflächen liefern bereits eine
  // saubere Lesefassung, die feinen Linien erscheinen nach der Ruhephase.
  if (isNavigatingGlobe && globeZoom > 1.35) return;
  const source = shouldRenderContinentalBaseMap() ? getRenderableLandGeoJson() : null;
  if (source) {
    drawProjectedOutlineRings(source, radius, center, getContinentalRenderStyle().outline, 1.05, 0.85);
  }

  getVisibleProjectBoundaryItems().forEach((item) => {
    const features = getRenderableBoundaryFeatures(item);
    if (!features.length) return;
    const outlineColor = getMapBoundaryColor(item.display?.outlineColor);
    if (outlineColor) drawProjectedOutlineRings({ type: "FeatureCollection", features }, radius, center, hexToRgba(outlineColor, 0.95), 1.25, 0.65);
  });
}

function drawVectorMapSurface(radius, center) {
  if (!shouldRenderContinentalBaseMap()) return false;
  if (!hasD3Geo) return false;
  const source = getRenderableLandGeoJson();
  if (!source?.features?.length) return false;
  ctx.save();
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.clip();
  drawGeographicLayer(radius, center);
  ctx.restore();
  return true;
}

function drawWebglAtmosphereOverlay(width, height, dpr, usedWebglLandSurface = false) {
  const cssWidth = Math.max(1, Math.floor(width / dpr));
  const cssHeight = Math.max(1, Math.floor(height / dpr));
  const baseSize = Math.min(cssWidth, cssHeight);
  const radius = baseSize * 0.47 * globeZoom;
  const center = { x: cssWidth / 2, y: cssHeight / 2 };
  ui.globeCanvas.width = Math.floor(cssWidth * dpr);
  ui.globeCanvas.height = Math.floor(cssHeight * dpr);
  ui.globeCanvas.style.width = `${cssWidth}px`;
  ui.globeCanvas.style.height = `${cssHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);

  const rim = ctx.createRadialGradient(
    center.x - radius * 0.16,
    center.y - radius * 0.18,
    radius * 0.62,
    center.x,
    center.y,
    radius * 1.02,
  );
  rim.addColorStop(0, "rgba(255,255,255,0)");
  rim.addColorStop(0.72, "rgba(255,255,255,0)");
  rim.addColorStop(0.92, "rgba(170,176,171,.055)");
  rim.addColorStop(1, "rgba(108,116,111,.11)");
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(1.2, baseSize * 0.0032);
  ctx.strokeStyle = "rgba(118,126,121,.30)";
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(center.x, center.y, radius + Math.max(1, baseSize * 0.002), 0, Math.PI * 2);
  ctx.lineWidth = Math.max(0.8, baseSize * 0.0016);
  ctx.strokeStyle = "rgba(255,255,255,.48)";
  ctx.stroke();

  // Renderregel: Die Grundlandmasse wird im WebGL-Pfad nicht mehr über Canvas
  // gefüllt. Canvas bleibt hier für Atmosphäre, Markierungen und Annotationen.
  // Dadurch hängt die Interaktionsgeschwindigkeit nicht mehr an der Zahl der
  // Küstenvektoren, die in jedem Frame neu auf die Kugel projiziert würden.
  const usedVectorSurface = Boolean(usedWebglLandSurface);
  if (!usedVectorSurface) drawVectorMapSurface(radius, center);
  drawMapSearchHighlights(radius, center, { contextOnly: true });
  drawProjectBoundaryLayers(radius, center);
  drawStatisticalDataLayer(radius, center);
  drawMapSearchHighlights(radius, center, { focusOnly: true });
  // Layerregel: Gewässer schneiden thematische Länderflächen optisch aus. Eine
  // Länderhervorhebung darf Seen oder Binnenmeere nicht überdecken.
  if (shouldRenderContinentalBaseMap()) drawNaturalEarthLakeLayer(radius, center);
  if (shouldRenderContinentalBaseMap()) drawNaturalEarthAdmin0BoundaryLayer(radius, center);
  drawNaturalEarthAdmin1BoundaryLayer(radius, center);
  if (shouldRenderContinentalBaseMap() && !webglState.landLineMesh) drawNaturalEarthCoastlineOverlay(radius, center);
  if (state.showGraticule) drawGraticule(radius, center);
  if (!usedVectorSurface) drawWebglMapOutlines(radius, center);
}

function renderWebglGlobe() {
  if (!webglState.ready && !initWebglRenderer()) return false;
  const rect = ui.globe.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  webglState.canvas.width = Math.floor(width * dpr);
  webglState.canvas.height = Math.floor(height * dpr);
  webglState.canvas.style.width = `${width}px`;
  webglState.canvas.style.height = `${height}px`;

  updateWebglMapTexture();

  const gl = webglState.gl;
  gl.viewport(0, 0, webglState.canvas.width, webglState.canvas.height);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.useProgram(webglState.program);
  drawWebglTexturedSphere();
  const usedWebglLandSurface = drawWebglLandSurface();
  drawWebglAtmosphereOverlay(webglState.canvas.width, webglState.canvas.height, dpr, usedWebglLandSurface);
  return true;
}

function getLoadedNaturalEarthLand(level) {
  const config = NATURAL_EARTH_LAND_DETAILS[level];
  return config ? window.EarthMapNaturalEarthData?.[config.key] || null : null;
}

function getDesiredNaturalEarthDetailLevel() {
  // Architekturregel: Die moderne Küsten-/Landdarstellung hat nur eine
  // autoritative Quelle: Natural Earth 10m. Alle sichtbaren Detailstufen sind
  // automatisch generalisierte Ableitungen dieser Master-Geometrie.
  return "10m";
}

function normalizeLongitude(lon) {
  let value = lon;
  while (value < -180) value += 360;
  while (value > 180) value -= 360;
  return value;
}

function getBufferedViewportBounds() {
  const rect = ui.globe.getBoundingClientRect();
  const width = Math.max(1, rect.width);
  const height = Math.max(1, rect.height);
  const baseSize = Math.min(width, height);
  const radius = baseSize * 0.47 * globeZoom;
  const viewportHalfLon = Math.asin(clamp(width / (2 * radius), 0, 1)) / DEG;
  const viewportHalfLat = Math.asin(clamp(height / (2 * radius), 0, 1)) / DEG;
  const bufferedHalfLon = clamp(viewportHalfLon * 3, 8, 180);
  const bufferedHalfLat = clamp(viewportHalfLat * 3, 8, 90);
  const centerLon = normalizeLongitude(rotation.lon);
  const centerLat = clamp(rotation.lat, -90, 90);
  const minLat = clamp(centerLat - bufferedHalfLat, -90, 90);
  const maxLat = clamp(centerLat + bufferedHalfLat, -90, 90);
  const minLon = centerLon - bufferedHalfLon;
  const maxLon = centerLon + bufferedHalfLon;
  const lonSegments = minLon < -180
    ? [[minLon + 360, 180], [-180, maxLon]]
    : maxLon > 180
      ? [[minLon, 180], [-180, maxLon - 360]]
      : [[minLon, maxLon]];
  return { minLat, maxLat, lonSegments };
}

function tileIntersectsViewport(tile, bounds) {
  const latIntersects = tile.minLat <= bounds.maxLat && tile.maxLat >= bounds.minLat;
  if (!latIntersects) return false;
  return bounds.lonSegments.some(([minLon, maxLon]) => tile.minLon <= maxLon && tile.maxLon >= minLon);
}

function getNaturalEarth10mTileIndex() {
  return window.EarthMapNaturalEarthTileIndex?.[NATURAL_EARTH_LAND_DETAILS["10m"].key] || null;
}

function getNaturalEarth10mDetailThreshold() {
  const index = getNaturalEarth10mTileIndex();
  const thresholds = index?.thresholds || [];
  if (!thresholds.length) return 0.02;
  let current = thresholds[0].importance;
  for (const entry of thresholds) {
    if (globeZoom >= entry.zoom) current = entry.importance;
    else break;
  }
  return current;
}

function getNaturalEarthSurfaceDensity() {
  return globeZoom > 7 ? 0.45 : 0.9;
}

function resetNaturalEarthSurfaceCache() {
  naturalEarthSurfaceCache.signature = "";
  naturalEarthSurfaceCache.fillRings = [];
  naturalEarthSurfaceCache.outlineRings = [];
}

function createPreparedNaturalEarthSurface(source, density = getNaturalEarthSurfaceDensity()) {
  const rings = extractLandRings(source);
  return {
    density,
    fillRings: rings.map((ring) => densifyRing(ring, density)),
    outlineRings: rings.flatMap(getLandCoastlineRuns).map((ring) => densifyRing(ring, globeZoom > 7 ? 0.45 : 0.85)),
  };
}

async function createPreparedNaturalEarthSurfaceInBatches(source, taskContext = {}, density = getNaturalEarthSurfaceDensity()) {
  const rings = await extractLandRingsInBatches(source, taskContext);
  if (!rings) return null;
  const fillRings = [];
  const outlineRings = [];
  for (let index = 0; index < rings.length; index += 1) {
    if (taskContext.shouldPause?.()) return null;
    const ring = rings[index];
    fillRings.push(densifyRing(ring, density));
    for (const run of getLandCoastlineRuns(ring)) {
      outlineRings.push(densifyRing(run, globeZoom > 7 ? 0.45 : 0.85));
    }
    if (index % 24 === 0) await taskContext.yield?.();
  }
  return { density, fillRings, outlineRings };
}

function getSurfaceBudgetSignature() {
  if (globeZoom < 2.4) return "surface-xl";
  if (globeZoom < 4.2) return "surface-l";
  if (globeZoom < 7) return "surface-m";
  return "surface-s";
}

function getNaturalEarthSurfaceFeatureBudget() {
  const mobileFactor = window.matchMedia?.("(max-width: 760px)")?.matches ? 0.58 : 1;
  const base = globeZoom < 2.4 ? 900
    : globeZoom < 4.2 ? 760
      : globeZoom < 7 ? 1250
        : globeZoom < 12 ? 1900
          : 2800;
  return Math.max(260, Math.round(base * mobileFactor));
}

function getVisibleNaturalEarth10mTiles() {
  const index = getNaturalEarth10mTileIndex();
  if (!index?.tiles?.length) return [];
  const bounds = getBufferedViewportBounds();
  return index.tiles.filter((tile) => tileIntersectsViewport(tile, bounds));
}

function getNaturalEarth10mTileDataKey(tile) {
  return `10m-land-hierarchy-${tile.key}`;
}

function getNaturalEarthGlobalTile() {
  const index = getNaturalEarth10mTileIndex();
  if (window.EarthMapNaturalEarthTileData?.["10m-land-hierarchy-global-start-surface"]) {
    return { key: "global-start-surface", file: "ne_10m_land_hierarchy_global_start_surface.js", isGlobal: true };
  }
  if (window.EarthMapNaturalEarthTileData?.["10m-land-hierarchy-global-start"]) {
    return { key: "global-start", file: "ne_10m_land_hierarchy_global_start.js", isGlobal: true };
  }
  return index?.global ? { ...index.global, isGlobal: true } : null;
}

function getNaturalEarthTileLoadLimit() {
  return window.matchMedia?.("(max-width: 760px)")?.matches ? 1 : 2;
}

function queueNaturalEarthTileLoads(tiles) {
  let added = false;
  tiles.forEach((tile) => {
    const key = tile.isGlobal ? `10m-land-hierarchy-${tile.key}` : getNaturalEarth10mTileDataKey(tile);
    if (window.EarthMapNaturalEarthTileData?.[key]) return;
    if (pendingNaturalEarthTiles.has(key)) return;
    if (naturalEarthTileLoadQueue.some((entry) => entry.key === key)) return;
    naturalEarthTileLoadQueue.push({ key, tile });
    pendingNaturalEarthTiles.add(key);
    added = true;
  });
  if (added) runNaturalEarthTileLoadQueue();
}

function runNaturalEarthTileLoadQueue() {
  if (isNavigatingGlobe) {
    scheduleNaturalEarthDetailUpdate(520);
    return;
  }
  const limit = getNaturalEarthTileLoadLimit();
  while (naturalEarthTileLoadActiveCount < limit && naturalEarthTileLoadQueue.length) {
    const entry = naturalEarthTileLoadQueue.shift();
    if (!entry) return;
    const { key, tile } = entry;
    if (window.EarthMapNaturalEarthTileData?.[key]) {
      pendingNaturalEarthTiles.delete(key);
      continue;
    }
    naturalEarthTileLoadActiveCount += 1;
    const script = document.createElement("script");
    script.src = `${NATURAL_EARTH_LAND_DETAILS["10m"].tileBasePath}${tile.file}?v=20260628h`;
    script.async = true;
    script.onload = () => {
      naturalEarthTileLoadActiveCount = Math.max(0, naturalEarthTileLoadActiveCount - 1);
      pendingNaturalEarthTiles.delete(key);
      scheduleNaturalEarthDetailUpdate(180);
      if (!isNaturalEarthTileWorkPending()) runEarthMapBackgroundTaskQueue();
      runWhenIdle(runNaturalEarthTileLoadQueue, 420);
    };
    script.onerror = () => {
      naturalEarthTileLoadActiveCount = Math.max(0, naturalEarthTileLoadActiveCount - 1);
      pendingNaturalEarthTiles.delete(key);
      console.warn(`Natural-Earth-10m-Hierarchie-Tile ${key} konnte nicht geladen werden.`);
      if (!isNaturalEarthTileWorkPending()) runEarthMapBackgroundTaskQueue();
      runWhenIdle(runNaturalEarthTileLoadQueue, 700);
    };
    document.head.appendChild(script);
  }
}

function isNaturalEarthTileWorkPending() {
  return naturalEarthTileLoadActiveCount > 0
    || naturalEarthTileLoadQueue.length > 0
    || pendingNaturalEarthTiles.size > 0
    || Boolean(pendingNaturalEarthTileBuildSignature);
}

function decodeHierarchicalRing(ring, threshold) {
  const decoded = (ring || [])
    .filter((point, index) => index === 0 || index === ring.length - 1 || Number(point?.[2] || 0) >= threshold)
    .map(([lon, lat]) => [lon, lat]);
  if (decoded.length < 4) return [];
  const first = decoded[0];
  const last = decoded[decoded.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) decoded.push(first);
  return decoded;
}

function getRingPlanarArea(ring) {
  if (!Array.isArray(ring) || ring.length < 4) return 0;
  let area = 0;
  for (let index = 0; index < ring.length - 1; index += 1) {
    const current = ring[index];
    const next = ring[index + 1];
    area += (current[0] * next[1]) - (next[0] * current[1]);
  }
  return Math.abs(area / 2);
}

function getApproxFeaturePixelMetrics(feature) {
  const bbox = feature?.bbox;
  if (!Array.isArray(bbox) || bbox.length < 4) {
    return { width: Infinity, height: Infinity, area: Infinity };
  }
  const rect = ui.globe.getBoundingClientRect();
  const baseSize = Math.max(1, Math.min(rect.width || 1, rect.height || 1));
  const radius = baseSize * 0.47 * globeZoom;
  const midLat = ((bbox[1] || 0) + (bbox[3] || 0)) / 2;
  const lonScale = Math.max(0.18, Math.cos(midLat * DEG));
  const pxPerDegree = radius * DEG;
  const width = Math.abs(normalizeLonDelta((bbox[2] || 0) - (bbox[0] || 0))) * lonScale * pxPerDegree;
  const height = Math.abs((bbox[3] || 0) - (bbox[1] || 0)) * pxPerDegree;
  return { width, height, area: width * height };
}

function isRenderableSurfaceFeature(feature, outerRing) {
  const metrics = getApproxFeaturePixelMetrics(feature);
  const ringArea = getRingPlanarArea(outerRing);
  const pointCount = Math.max(0, (outerRing?.length || 0) - 1);

  // Oberflächenbudget: Küsten, Inseln, Atolle und Fluss-/Wasser-Ränder sind
  // keine gleichwertigen Punktewolken. Ein Objekt wird erst gezeichnet, wenn
  // seine sichtbare Fläche groß genug ist, um als Oberfläche lesbar zu sein.
  // Dadurch verschwinden winzige Inselgruppen auf niedrigen Zoomstufen, statt
  // mit Minimaldreiecken die Karte und den Hauptthread zu verstopfen.
  const minSide = globeZoom < 2.4 ? 2.4 : globeZoom < 4.2 ? 1.9 : globeZoom < 7 ? 1.35 : 0.75;
  const minArea = globeZoom < 2.4 ? 18 : globeZoom < 4.2 ? 11 : globeZoom < 7 ? 6 : 2.5;
  const maxTinyComplexity = globeZoom < 4.2 ? 14 : globeZoom < 7 ? 22 : 42;
  if (metrics.width < minSide && metrics.height < minSide) return false;
  if (metrics.area < minArea && pointCount <= maxTinyComplexity) return false;
  if (ringArea < 0.00012 && globeZoom < 5.8) return false;
  return true;
}

function decodeHierarchicalFeature(feature, threshold) {
  const polygon = feature?.geometry?.coordinates || [];
  const outer = decodeHierarchicalRing(polygon[0] || [], threshold);
  if (outer.length < 4) return null;
  if (!isRenderableSurfaceFeature(feature, outer)) return null;
  return {
    type: "Feature",
    properties: feature.properties || {},
    bbox: feature.bbox,
    geometry: { type: "Polygon", coordinates: [outer] },
  };
}

function buildNaturalEarth10mTileCollection(tiles) {
  const candidates = [];
  const seenFeatureIds = new Set();
  const collections = [];
  const index = getNaturalEarth10mTileIndex();
  const threshold = getNaturalEarth10mDetailThreshold();
  const globalKey = getNaturalEarthGlobalTile()?.key || index?.global?.key;
  const globalCollection = window.EarthMapNaturalEarthTileData?.[`10m-land-hierarchy-${globalKey}`];
  // Detailregel: Sichtbare Tiles haben Vorrang vor der globalen Grobfassung.
  // Beide können dieselben Feature-IDs enthalten; wenn die globale Fassung
  // zuerst käme, würden detaillierte Insel- und Küstenpolygone im Deduping
  // verworfen. Die globale Fassung ist deshalb nur Fallback für nicht geladene
  // Bereiche.
  tiles.forEach((tile) => {
    const collection = window.EarthMapNaturalEarthTileData?.[getNaturalEarth10mTileDataKey(tile)];
    if (collection?.features?.length) collections.push(collection);
  });
  if (globalCollection?.features?.length) collections.push(globalCollection);
  collections.forEach((collection) => {
    collection.features.forEach((feature) => {
      const id = feature.properties?._earthMapFeatureId || `${feature.bbox?.join(",")}-${candidates.length}`;
      if (seenFeatureIds.has(id)) return;
      const decodedFeature = decodeHierarchicalFeature(feature, threshold);
      if (!decodedFeature) return;
      seenFeatureIds.add(id);
      candidates.push({ feature: decodedFeature, area: getApproxFeaturePixelMetrics(feature).area });
    });
  });
  const features = candidates
    .sort((a, b) => b.area - a.area)
    .slice(0, getNaturalEarthSurfaceFeatureBudget())
    .map((candidate) => candidate.feature);
  const collection = {
    type: "FeatureCollection",
    name: `ne_10m_land_hierarchy_zoom_${globeZoom.toFixed(2)}`,
    features,
  };
  collection._earthMapPreparedSurface = createPreparedNaturalEarthSurface(collection);
  collection._earthMapWebglLandVertices = preparedSurfaceToSphereVertices(collection._earthMapPreparedSurface, 1.003);
  collection._earthMapWebglLineVertices = preparedSurfaceToSphereLineVertices(collection._earthMapPreparedSurface, 1.006);
  return collection;
}

async function buildNaturalEarth10mTileCollectionInBatches(tiles, taskContext = {}) {
  const candidates = [];
  const seenFeatureIds = new Set();
  const collections = [];
  const index = getNaturalEarth10mTileIndex();
  const threshold = getNaturalEarth10mDetailThreshold();
  const globalKey = getNaturalEarthGlobalTile()?.key || index?.global?.key;
  const globalCollection = window.EarthMapNaturalEarthTileData?.[`10m-land-hierarchy-${globalKey}`];
  // Detailregel wie im synchronen Pfad: Detail-Tiles müssen vor der globalen
  // Start-/Fallback-Geometrie dedupliziert werden, sonst bleiben Inseln und
  // feine Küsten zwar als Linien sichtbar, aber als Fläche auf dem groben
  // globalen Stand.
  tiles.forEach((tile) => {
    const collection = window.EarthMapNaturalEarthTileData?.[getNaturalEarth10mTileDataKey(tile)];
    if (collection?.features?.length) collections.push(collection);
  });
  if (globalCollection?.features?.length) collections.push(globalCollection);

  let processed = 0;
  for (const collection of collections) {
    for (const feature of collection.features || []) {
      if (taskContext.shouldPause?.()) return null;
      const id = feature.properties?._earthMapFeatureId || `${feature.bbox?.join(",")}-${candidates.length}`;
      if (!seenFeatureIds.has(id)) {
        const decodedFeature = decodeHierarchicalFeature(feature, threshold);
        if (decodedFeature) {
          seenFeatureIds.add(id);
          candidates.push({ feature: decodedFeature, area: getApproxFeaturePixelMetrics(feature).area });
        }
      }
      processed += 1;
      if (processed % 28 === 0) await taskContext.yield?.();
    }
  }
  const features = candidates
    .sort((a, b) => b.area - a.area)
    .slice(0, getNaturalEarthSurfaceFeatureBudget())
    .map((candidate) => candidate.feature);
  const collection = {
    type: "FeatureCollection",
    name: `ne_10m_land_hierarchy_zoom_${globeZoom.toFixed(2)}`,
    features,
  };
  await taskContext.yield?.();
  const preparedSurface = await createPreparedNaturalEarthSurfaceInBatches(collection, taskContext);
  if (!preparedSurface) return null;
  collection._earthMapPreparedSurface = preparedSurface;
  await taskContext.yield?.();
  collection._earthMapWebglLandVertices = preparedSurfaceToSphereVertices(preparedSurface, 1.003);
  await taskContext.yield?.();
  collection._earthMapWebglLineVertices = preparedSurfaceToSphereLineVertices(preparedSurface, 1.006);
  return collection;
}

function getPreparedNaturalEarthSurface(source) {
  if (!source?.features?.length) return null;
  const density = getNaturalEarthSurfaceDensity();
  const signature = [
    source._earthMapRenderSignature || activeNaturalEarthTileSignature || source.name || "natural-earth",
    source.features.length,
    density,
  ].join("|");
  if (naturalEarthSurfaceCache.signature === signature) return naturalEarthSurfaceCache;
  const prepared = source._earthMapPreparedSurface;
  naturalEarthSurfaceCache.signature = signature;
  if (prepared?.fillRings?.length || prepared?.outlineRings?.length) {
    naturalEarthSurfaceCache.fillRings = prepared.fillRings || [];
    naturalEarthSurfaceCache.outlineRings = prepared.outlineRings || [];
    return naturalEarthSurfaceCache;
  }
  const fallback = createPreparedNaturalEarthSurface(source, density);
  naturalEarthSurfaceCache.fillRings = fallback.fillRings;
  naturalEarthSurfaceCache.outlineRings = fallback.outlineRings;
  return naturalEarthSurfaceCache;
}

function featureBboxIntersectsViewport(feature, bounds) {
  const bbox = feature?.bbox || feature?.geometry?.bbox;
  if (!Array.isArray(bbox) || bbox.length < 4 || !bbox.every(Number.isFinite)) return true;
  const latIntersects = bbox[1] <= bounds.maxLat && bbox[3] >= bounds.minLat;
  if (!latIntersects) return false;
  return bounds.lonSegments.some(([minLon, maxLon]) => bbox[0] <= maxLon && bbox[2] >= minLon);
}

function getRenderableNaturalEarthSource(source) {
  if (geoState.detailLevel !== "10m" || source?.type !== "FeatureCollection") return source;
  // Performance-Regel: Die 10m-FeatureCollection ist bereits aus Startfläche
  // plus sichtbaren/bepufferten Tiles gebaut. Eine zweite BBox-Filterung im
  // Renderframe erzeugt neue Objekte, invalidiert vorbereitete Ringe und zwingt
  // den Hauptthread zur erneuten Küstenarbeit. Darum rendert die Anzeige genau
  // die zuletzt installierte, bereits vorbereitete Kollektion.
  return source;
}

function installNaturalEarthDetail(level, geojson) {
  if (!geojson) return;
  activeNaturalEarthSource = geojson;
  pendingNaturalEarthTileBuildSignature = "";
  resetNaturalEarthSurfaceCache();
  geoState.detailLevel = level;
  installLandGeoJson(geojson);
  buildLandSamplesDeferred();
}

function requestNaturalEarthDetailForZoom() {
  // MapLibre selects a complete surface for each zoom band. The old
  // viewport pipeline is only used by the Canvas/WebGL fallback.
  if (mapLibreEngineState.active) return;
  const desiredLevel = getDesiredNaturalEarthDetailLevel();
  if (desiredLevel === "10m" && isNavigatingGlobe) {
    scheduleNaturalEarthDetailUpdate(720);
    return;
  }

  if (desiredLevel === "10m") {
    const index = getNaturalEarth10mTileIndex();
    if (!index) return;
    const threshold = getNaturalEarth10mDetailThreshold();
    const startupGlobal = getMapLibreZoomFromGlobeZoom() < MAPLIBRE_FULL_LAND_LOAD_ZOOM
      ? getNaturalEarthGlobalTile()
      : null;
    const tiles = startupGlobal ? [] : getVisibleNaturalEarth10mTiles();
    const globalTile = getNaturalEarthGlobalTile();
    const required = [
      startupGlobal || globalTile,
      ...tiles,
    ].filter(Boolean);
    const loadedTiles = tiles.filter((tile) => {
      const key = getNaturalEarth10mTileDataKey(tile);
      return Boolean(window.EarthMapNaturalEarthTileData?.[key]);
    });
    const loadedRequired = [
      startupGlobal || globalTile,
      ...loadedTiles,
    ].filter((tile) => {
      const key = tile.isGlobal ? `10m-land-hierarchy-${tile.key}` : getNaturalEarth10mTileDataKey(tile);
      return Boolean(window.EarthMapNaturalEarthTileData?.[key]);
    });
    const signature = `hierarchy|${threshold}|${getSurfaceBudgetSignature()}|${loadedRequired.map((tile) => tile.key).sort().join("|")}`;
    if (signature === activeNaturalEarthTileSignature && geoState.detailLevel === "10m" && activeNaturalEarthSource) return;
    if (signature === pendingNaturalEarthTileBuildSignature) return;

    const missing = required.filter((tile) => {
      const key = tile.isGlobal ? `10m-land-hierarchy-${tile.key}` : getNaturalEarth10mTileDataKey(tile);
      return !window.EarthMapNaturalEarthTileData?.[key];
    });

    if (missing.length) {
      queueNaturalEarthTileLoads(missing);
      if (!startupGlobal && !loadedTiles.length) return;
    }

    if (startupGlobal) {
      activeNaturalEarthTileSignature = signature;
      installNaturalEarthDetail("10m", buildNaturalEarth10mTileCollection(tiles));
      scheduleGlobeRender();
      return;
    }
    pendingNaturalEarthTileBuildSignature = signature;
    queueEarthMapBackgroundTask("Natural-Earth-10m-Detailflächen vorbereiten", async (taskContext) => {
      if (taskContext.shouldPause?.()) return;
      const collection = await buildNaturalEarth10mTileCollectionInBatches(loadedTiles, taskContext);
      if (!collection) {
        pendingNaturalEarthTileBuildSignature = "";
        scheduleNaturalEarthDetailUpdate(900);
        return;
      }
      if (taskContext.shouldPause?.()) {
        pendingNaturalEarthTileBuildSignature = "";
        scheduleNaturalEarthDetailUpdate(900);
        return;
      }
      activeNaturalEarthTileSignature = signature;
      pendingNaturalEarthTileBuildSignature = "";
      installNaturalEarthDetail("10m", collection);
      scheduleGlobeRender();
    }, {
      key: `natural-earth-detail-${signature}`,
      priority: 20,
    });
    scheduleGlobeRender();
    return;
  }
  activeNaturalEarthTileSignature = "";
  pendingNaturalEarthTileBuildSignature = "";
  if (desiredLevel === geoState.detailLevel && activeNaturalEarthSource) return;

  const loaded = getLoadedNaturalEarthLand(desiredLevel);
  if (loaded) {
    installNaturalEarthDetail(desiredLevel, loaded);
    return;
  }

  const config = NATURAL_EARTH_LAND_DETAILS[desiredLevel];
  if (!config || pendingNaturalEarthDetail === desiredLevel) return;
  pendingNaturalEarthDetail = desiredLevel;
  const script = document.createElement("script");
  script.src = config.scriptPath;
  script.async = true;
  script.onload = () => {
    pendingNaturalEarthDetail = "";
    const loadedAfterScript = getLoadedNaturalEarthLand(desiredLevel);
    if (loadedAfterScript && getDesiredNaturalEarthDetailLevel() === desiredLevel) {
      installNaturalEarthDetail(desiredLevel, loadedAfterScript);
      scheduleGlobeRender();
    }
  };
  script.onerror = () => {
    pendingNaturalEarthDetail = "";
    console.warn(`Natural-Earth-Detailstufe ${desiredLevel} konnte nicht geladen werden.`);
  };

  const appendScript = () => {
    if (getDesiredNaturalEarthDetailLevel() !== desiredLevel || (desiredLevel === "10m" && isNavigatingGlobe)) {
      pendingNaturalEarthDetail = "";
      scheduleNaturalEarthDetailUpdate(720);
      return;
    }
    document.head.appendChild(script);
  };

  // Performance-Regel: 10m ist ein großer Datensatz und darf nicht während
  // aktiver Navigation in den Hauptthread fallen. Wir starten den Download
  // deshalb erst in einer Ruhephase; niedrigere Detailstufen bleiben direkt.
  if (desiredLevel === "10m") {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(appendScript, { timeout: 1800 });
    } else {
      window.setTimeout(appendScript, 900);
    }
  } else {
    appendScript();
  }
}

function scheduleGlobeRender() {
  if (renderFrameId) return;
  renderFrameId = window.requestAnimationFrame(() => {
    renderFrameId = 0;
    syncMapLibreCamera();
    if (!mapLibreEngineState.active) renderGlobe();
  });
}

function scheduleNaturalEarthDetailUpdate(delay = 220) {
  window.clearTimeout(detailLoadTimer);
  detailLoadTimer = window.setTimeout(() => {
    detailLoadTimer = 0;
    requestNaturalEarthDetailForZoom();
  }, delay);
}

function markGlobeNavigationActive() {
  isNavigatingGlobe = true;
  pauseEarthMapBackgroundTasks();
  window.clearTimeout(detailLoadTimer);
  window.clearTimeout(navigationSettledTimer);
  navigationSettledTimer = window.setTimeout(() => {
    isNavigatingGlobe = false;
    runNaturalEarthTileLoadQueue();
    runEarthMapBackgroundTaskQueue();
    scheduleNaturalEarthDetailUpdate(680);
    scheduleGlobeRender();
  }, 360);
}

function getInteractiveNaturalEarthSource() {
  // Interaktionsregel: Während Bewegung bleibt die zuletzt geladene
  // 10m-Ableitung sichtbar. Wir weichen nicht auf fremde 110m/50m-Quellen aus,
  // damit die Reduktion der 10m-Masterdaten prüfbar bleibt.
  const desiredLevel = getDesiredNaturalEarthDetailLevel();
  if (desiredLevel === "10m") {
    return geoState.detailLevel === "10m" ? activeNaturalEarthSource : null;
  }
  return null;
}

function sanitizeRing(coordinates) {
  return coordinates
    .filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]))
    .map(([lon, lat]) => [lon, lat]);
}

function getSignedRingArea(ring) {
  let area = 0;
  for (let index = 0; index < ring.length - 1; index += 1) {
    const current = ring[index];
    const next = ring[index + 1];
    area += (current[0] * next[1]) - (next[0] * current[1]);
  }
  return area / 2;
}

function orientRingForD3(ring, shouldBeClockwise) {
  const cleanRing = sanitizeRing(ring);
  if (cleanRing.length < 4) return cleanRing;
  const isClockwise = getSignedRingArea(cleanRing) < 0;
  return isClockwise === shouldBeClockwise ? cleanRing : [...cleanRing].reverse();
}

function orientPolygonForD3(polygon) {
  if (!Array.isArray(polygon) || !polygon.length) return [];
  // D3s sphärische Polygonfüllung nutzt eine andere Winding-Konvention als
  // RFC-GeoJSON. Außenringe laufen für die sichtbaren Landflächen clockwise,
  // Innenringe gegenläufig. Diese Regel darf nicht global umgedreht werden:
  // sonst füllt D3 das sphärische Komplement, also den Ozean.
  return polygon.map((ring, index) => orientRingForD3(ring, index === 0));
}

function orientGeometryForD3(geometry) {
  if (!geometry) return null;
  if (geometry.type === "Polygon") {
    return { ...geometry, coordinates: orientPolygonForD3(geometry.coordinates || []) };
  }
  if (geometry.type === "MultiPolygon") {
    return { ...geometry, coordinates: (geometry.coordinates || []).map(orientPolygonForD3) };
  }
  if (geometry.type === "GeometryCollection") {
    return { ...geometry, geometries: (geometry.geometries || []).map(orientGeometryForD3).filter(Boolean) };
  }
  return geometry;
}

function orientGeoJsonForD3(geojson) {
  if (!geojson) return geojson;
  if (geojson.type === "FeatureCollection") {
    return {
      ...geojson,
      features: (geojson.features || []).map((feature) => ({
        ...feature,
        geometry: orientGeometryForD3(feature.geometry),
      })),
    };
  }
  if (geojson.type === "Feature") {
    return { ...geojson, geometry: orientGeometryForD3(geojson.geometry) };
  }
  return orientGeometryForD3(geojson);
}

function extractLandRings(geojson) {
  const rings = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  features.forEach((feature) => {
    const geometry = feature?.geometry;
    if (!geometry) return;
    if (geometry.type === "Polygon") {
      const outerRing = sanitizeRing(geometry.coordinates?.[0] || []);
      if (outerRing.length > 2) rings.push(outerRing);
    }
    if (geometry.type === "MultiPolygon") {
      geometry.coordinates?.forEach((polygon) => {
        const outerRing = sanitizeRing(polygon?.[0] || []);
        if (outerRing.length > 2) rings.push(outerRing);
      });
    }
  });
  return rings;
}

async function extractLandRingsInBatches(geojson, taskContext = {}) {
  const rings = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  let processed = 0;
  for (const feature of features) {
    if (taskContext.shouldPause?.()) return null;
    const geometry = feature?.geometry;
    if (geometry?.type === "Polygon") {
      const outerRing = sanitizeRing(geometry.coordinates?.[0] || []);
      if (outerRing.length > 2) rings.push(outerRing);
    }
    if (geometry?.type === "MultiPolygon") {
      geometry.coordinates?.forEach((polygon) => {
        const outerRing = sanitizeRing(polygon?.[0] || []);
        if (outerRing.length > 2) rings.push(outerRing);
      });
    }
    processed += 1;
    if (processed % 48 === 0) await taskContext.yield?.();
  }
  return rings;
}

function extractLandPolygons(geojson) {
  const polygons = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  features.forEach((feature) => {
    const geometry = feature?.geometry;
    if (!geometry) return;
    if (geometry.type === "Polygon") {
      const rings = (geometry.coordinates || [])
        .map(sanitizeRing)
        .filter((ring) => ring.length > 2);
      if (rings.length) polygons.push(rings);
    }
    if (geometry.type === "MultiPolygon") {
      geometry.coordinates?.forEach((polygon) => {
        const rings = (polygon || [])
          .map(sanitizeRing)
          .filter((ring) => ring.length > 2);
        if (rings.length) polygons.push(rings);
      });
    }
  });
  return polygons;
}

async function extractLandPolygonsInBatches(geojson, taskContext = {}) {
  const polygons = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  let processed = 0;
  const addGeometryPolygons = (geometry) => {
    if (!geometry) return;
    if (geometry.type === "Polygon") {
      const rings = (geometry.coordinates || [])
        .map(sanitizeRing)
        .filter((ring) => ring.length > 2);
      if (rings.length) polygons.push(rings);
    }
    if (geometry.type === "MultiPolygon") {
      geometry.coordinates?.forEach((polygon) => {
        const rings = (polygon || [])
          .map(sanitizeRing)
          .filter((ring) => ring.length > 2);
        if (rings.length) polygons.push(rings);
      });
    }
  };
  for (const feature of features) {
    if (taskContext.shouldPause?.()) return null;
    addGeometryPolygons(feature?.geometry);
    processed += 1;
    if (processed % 80 === 0) await taskContext.yield?.();
  }
  return polygons;
}

function extractBoundaryLineStrings(geojson) {
  const lines = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  features.forEach((feature) => {
    const geometry = feature?.geometry;
    if (!geometry) return;
    if (geometry.type === "LineString") {
      const line = sanitizeRing(geometry.coordinates || []);
      if (line.length > 1) lines.push(line);
    }
    if (geometry.type === "MultiLineString") {
      (geometry.coordinates || []).forEach((rawLine) => {
        const line = sanitizeRing(rawLine || []);
        if (line.length > 1) lines.push(line);
      });
    }
    if (geometry.type === "Polygon") {
      (geometry.coordinates || []).forEach((rawRing) => {
        const line = sanitizeRing(rawRing || []);
        if (line.length > 1) lines.push(line);
      });
    }
    if (geometry.type === "MultiPolygon") {
      (geometry.coordinates || []).forEach((polygon) => {
        (polygon || []).forEach((rawRing) => {
          const line = sanitizeRing(rawRing || []);
          if (line.length > 1) lines.push(line);
        });
      });
    }
  });
  return lines;
}

async function extractBoundaryLineStringsInBatches(geojson, taskContext = {}) {
  const lines = [];
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  let processed = 0;
  const addGeometryLines = (geometry) => {
    if (!geometry) return;
    if (geometry.type === "LineString") {
      const line = sanitizeRing(geometry.coordinates || []);
      if (line.length > 1) lines.push(line);
    }
    if (geometry.type === "MultiLineString") {
      (geometry.coordinates || []).forEach((rawLine) => {
        const line = sanitizeRing(rawLine || []);
        if (line.length > 1) lines.push(line);
      });
    }
    if (geometry.type === "Polygon") {
      (geometry.coordinates || []).forEach((rawRing) => {
        const line = sanitizeRing(rawRing || []);
        if (line.length > 1) lines.push(line);
      });
    }
    if (geometry.type === "MultiPolygon") {
      (geometry.coordinates || []).forEach((polygon) => {
        (polygon || []).forEach((rawRing) => {
          const line = sanitizeRing(rawRing || []);
          if (line.length > 1) lines.push(line);
        });
      });
    }
  };
  for (const feature of features) {
    if (taskContext.shouldPause?.()) return null;
    addGeometryLines(feature?.geometry);
    processed += 1;
    if (processed % 120 === 0) await taskContext.yield?.();
  }
  return lines;
}

function getRingBounds(ring) {
  const lons = ring.map(([lon]) => lon);
  const lats = ring.map(([, lat]) => lat);
  return {
    minLon: Math.max(-180, Math.min(...lons)),
    maxLon: Math.min(180, Math.max(...lons)),
    minLat: Math.max(-88, Math.min(...lats)),
    maxLat: Math.min(88, Math.max(...lats)),
  };
}

function pointInPolygon(lon, lat, polygon) {
  let inside = false;
  for (let index = 0, previousIndex = polygon.length - 1; index < polygon.length; previousIndex = index, index += 1) {
    const [lonA, latA] = polygon[index];
    const [lonB, latB] = polygon[previousIndex];
    const crosses = (latA > lat) !== (latB > lat);
    const atLon = ((lonB - lonA) * (lat - latA)) / ((latB - latA) || 1) + lonA;
    if (crosses && lon < atLon) inside = !inside;
  }
  return inside;
}

function createLandSamples(rings, step = 1.35) {
  const samples = [];
  rings.forEach((ring) => {
    const bounds = getRingBounds(ring);
    const minLon = Math.floor(bounds.minLon / step) * step;
    const maxLon = Math.ceil(bounds.maxLon / step) * step;
    const minLat = Math.floor(bounds.minLat / step) * step;
    const maxLat = Math.ceil(bounds.maxLat / step) * step;
    for (let lon = minLon; lon <= maxLon; lon += step) {
      for (let lat = minLat; lat <= maxLat; lat += step) {
        const sampleLon = lon + step / 2;
        const sampleLat = lat + step / 2;
        if (!pointInPolygon(sampleLon, sampleLat, ring)) continue;
        samples.push({ lon: sampleLon, lat: sampleLat });
      }
    }
  });
  return samples;
}

function installLandGeoJson(geojson) {
  if (hasD3Geo) {
    geoState.sampleGeneration += 1;
    geoState.landRings = [];
    geoState.landSamples = [];
    geoState.samplesReady = true;
    geoState.status = geojson?.features?.length ? "ready" : "empty";
    return;
  }
  const landRings = extractLandRings(geojson);
  geoState.sampleGeneration += 1;
  geoState.landRings = landRings;
  geoState.landSamples = [];
  geoState.samplesReady = false;
  geoState.status = landRings.length ? "ready" : "empty";
}

geoState.status = "loading";

function buildLandSamplesDeferred() {
  if (webglState.ready) {
    geoState.samplesReady = true;
    geoState.landSamples = [];
    return;
  }
  if (geoState.status !== "ready" || geoState.samplesReady) return;
  const rings = [...geoState.landRings];
  const generation = geoState.sampleGeneration;
  let processedRings = 0;
  geoState.landSamples = [];
  geoState.samplesReady = true;
  const processNextRing = () => {
    if (generation !== geoState.sampleGeneration) return;
    const ring = rings.shift();
    if (!ring) {
      renderGlobe();
      return;
    }
    geoState.landSamples.push(...createLandSamples([ring], 1.05));
    processedRings += 1;
    if (processedRings % 10 === 0) renderGlobe();
    window.setTimeout(processNextRing, 0);
  };
  window.setTimeout(processNextRing, 80);
}

let dragState = null;
const activeGlobePointers = new Map();
let pinchState = null;
let rotation = { lon: -18, lat: -8 };
let globeZoom = 1;
const MIN_GLOBE_ZOOM = 1;
const MAX_GLOBE_ZOOM = 180;
let renderFrameId = 0;
let detailLoadTimer = 0;
let navigationSettledTimer = 0;
let isNavigatingGlobe = false;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getLatitudeNavigationLimit() {
  // Navigationsregel: In der vollständig sichtbaren Startkugel verhindert eine
  // moderate Kippgrenze, dass die Erde unnatürlich auf den Kopf fällt. Beim
  // Hineinzoomen wird diese Grenze aber zu einer künstlichen Kartensperre:
  // Skandinavien, Arktis oder Antarktis müssen dann bis fast an den Polrand
  // verschiebbar sein. Deshalb wächst der erlaubte Breitengrad mit dem Zoom.
  const t = clamp((globeZoom - 1) / 5, 0, 1);
  const eased = 1 - ((1 - t) ** 2);
  return 58 + eased * 31.2;
}

function getActiveGlobePointerList() {
  return [...activeGlobePointers.values()];
}

function getPointerDistance(pointerA, pointerB) {
  return Math.hypot(pointerA.x - pointerB.x, pointerA.y - pointerB.y);
}

function beginPinchZoomIfReady() {
  const pointers = getActiveGlobePointerList();
  if (pointers.length < 2) {
    pinchState = null;
    return false;
  }
  const distance = Math.max(1, getPointerDistance(pointers[0], pointers[1]));
  pinchState = {
    startDistance: distance,
    startZoom: globeZoom,
  };
  dragState = null;
  return true;
}

function resetSinglePointerDragFrom(pointer) {
  if (!pointer) {
    dragState = null;
    return;
  }
  dragState = {
    pointerId: pointer.id,
    startX: pointer.x,
    startY: pointer.y,
    startRotation: { ...rotation },
  };
}

function normalizeLonDelta(delta) {
  if (delta > 180) return delta - 360;
  if (delta < -180) return delta + 360;
  return delta;
}

function densifyRing(points, maxStep = 4) {
  const result = [];
  points.forEach(([lon, lat], index) => {
    const [nextLon, nextLat] = points[(index + 1) % points.length];
    const lonDelta = normalizeLonDelta(nextLon - lon);
    const latDelta = nextLat - lat;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(lonDelta), Math.abs(latDelta)) / maxStep));
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      result.push([lon + lonDelta * t, lat + latDelta * t]);
    }
  });
  return result;
}

function densifyLine(points, maxStep = 4) {
  if (!Array.isArray(points) || points.length < 2) return Array.isArray(points) ? points : [];
  const result = [];
  for (let index = 0; index < points.length - 1; index += 1) {
    const [lon, lat] = points[index];
    const [nextLon, nextLat] = points[index + 1];
    const lonDelta = normalizeLonDelta(nextLon - lon);
    const latDelta = nextLat - lat;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(lonDelta), Math.abs(latDelta)) / maxStep));
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      result.push([lon + lonDelta * t, lat + latDelta * t]);
    }
  }
  result.push(points[points.length - 1]);
  return result;
}

function toRotatedUnit(lon, lat) {
  const lambda = (lon + rotation.lon) * DEG;
  const phi = lat * DEG;
  // Projektionsregel: Die eigene Canvas-Projektion muss dieselbe vertikale
  // Rotationsrichtung verwenden wie d3.geoOrthographic(). Sonst kleben
  // Projektlayer korrekt an der Maus, während die Basislandmasse gegenläufig
  // kippt.
  const tilt = -rotation.lat * DEG;
  const cosPhi = Math.cos(phi);
  const x0 = cosPhi * Math.sin(lambda);
  const y0 = Math.sin(phi);
  const z0 = cosPhi * Math.cos(lambda);
  const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
  const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
  return { x: x0, y, z };
}

function projectVector(vector, radius, centerX, centerY) {
  return { x: centerX + radius * vector.x, y: centerY - radius * vector.y, z: vector.z };
}

function project(lon, lat, radius, centerX, centerY) {
  return projectVector(toRotatedUnit(lon, lat), radius, centerX, centerY);
}

function getStableGlobeStrokeWidth(radius, factor, minWidth) {
  // Darstellungsregel: Linien sind Annotationen auf der Karte, keine
  // geografischen Flächen. Ihre Stärke folgt deshalb der Startansicht des
  // aktuellen Fensters und nicht der gezoomten Projektionsskala.
  const fittedRadius = radius / Math.max(1, globeZoom);
  return Math.max(minWidth, fittedRadius * factor);
}

function getThemeMapColor(name, fallback) {
  const value = getComputedStyle(document.body).getPropertyValue(name).trim();
  return value || fallback;
}

function drawSphere(size, radius, center) {
  // Darstellungsregel: Wasser ist die stabile helle Grundfläche. Frühere
  // Radialverläufe wurden beim tiefen Zoom zu grauen Kartenflächen und ließen
  // Ozean und Kontinente optisch ineinanderlaufen.
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.fillStyle = getContinentalRenderStyle().sea;
  ctx.fill();
  ctx.lineWidth = Math.max(2, size * 0.006);
  ctx.strokeStyle = getThemeMapColor("--sphere-outline", "rgba(154,158,154,.42)");
  ctx.stroke();
}

function createOrthographicProjection(radius, center) {
  return window.d3.geoOrthographic()
    .translate([center.x, center.y])
    .scale(radius)
    .rotate([rotation.lon, rotation.lat])
    .clipAngle(90)
    .precision(0.25);
}

function drawGeographicLayer(radius, center) {
  const renderSource = getRenderableNaturalEarthSource(getInteractiveNaturalEarthSource());
  if (!hasD3Geo || !renderSource) return false;
  const preparedSurface = getPreparedNaturalEarthSurface(renderSource);
  if (!preparedSurface?.fillRings?.length) return false;
  const style = getContinentalRenderStyle();

  // Renderregel: Die Basislandmasse wird nicht mehr mit D3s sphärischer
  // Polygonfüllung gefüllt. Wasser ist die unveränderliche Basis; Land wird
  // mit unserer eigenen Projektion gefüllt. Horizontgeschnittene Polygone
  // schließen wir über den Globusrand, statt sie ganz weiß zu lassen oder D3
  // wieder das sphärische Komplement füllen zu lassen.
  preparedSurface.fillRings.forEach((ring) => {
    drawVisibleHemisphereFill(ring, radius, center, style.land);
  });

  if (isOsmTopographicBaseMap()) {
    drawTopographicReliefOverlay(preparedSurface.fillRings, radius, center, style);
  }

  drawNaturalEarthLakeLayer(radius, center);

  preparedSurface.outlineRings.forEach((ring) => {
    drawProjectedLine(
      ring,
      radius,
      center,
      style.outline,
      getStableGlobeStrokeWidth(radius, 0.0018, 0.7),
    );
  });

  return true;
}

function scheduleNaturalEarthBoundaryRingPreparation(kind, source) {
  const isAdmin1 = kind === "admin1";
  const ringsKey = isAdmin1 ? "naturalEarthAdmin1BoundaryRings" : "naturalEarthAdmin0BoundaryRings";
  const preparingKey = isAdmin1 ? "naturalEarthAdmin1BoundaryPreparing" : "naturalEarthAdmin0BoundaryPreparing";
  if (state[ringsKey] || state[preparingKey] || !source?.features?.length) return;

  state[preparingKey] = true;
  queueEarthMapBackgroundTask(`Natural-Earth-${isAdmin1 ? "Admin-1" : "Admin-0"}-Grenzlinien vorbereiten`, async (taskContext) => {
    const rings = await extractBoundaryLineStringsInBatches(source, taskContext);
    if (!rings) {
      state[preparingKey] = false;
      if (!taskContext.shouldPause?.()) scheduleNaturalEarthBoundaryRingPreparation(kind, source);
      return;
    }
    state[ringsKey] = rings;
    state[preparingKey] = false;
    scheduleGlobeRender();
  }, {
    key: `natural-earth-boundaries-${kind}`,
    priority: isAdmin1 ? 16 : 18,
  });
}

function getNaturalEarthAdmin1BoundaryRings() {
  if (state.naturalEarthAdmin1BoundaryRings) return state.naturalEarthAdmin1BoundaryRings;
  const source = window.EarthMapNaturalEarthAdmin1Boundaries10m;
  if (!source?.features?.length) return [];
  // Hintergrundregel: Admin-1 ist ein Standard-Grenzlayer, kein Projektobjekt.
  // Für die Anzeige halten wir nur die Linienringe im Speicher; Flächenfüllung
  // bleibt transparent. Die vollständige Geometrie/Metadatenlogik bleibt vom
  // späteren Archiv- und Importpfad getrennt.
  scheduleNaturalEarthBoundaryRingPreparation("admin1", source);
  return [];
}

function getNaturalEarthAdmin0BoundaryRings() {
  if (state.naturalEarthAdmin0BoundaryRings) return state.naturalEarthAdmin0BoundaryRings;
  const boundarySource = window.EarthMapNaturalEarthAdmin0Boundaries10m;
  if (boundarySource?.features?.length) {
    scheduleNaturalEarthBoundaryRingPreparation("admin0", boundarySource);
    return [];
  }
  // Hintergrundregel: Staatsgrenzen sind eine Standard-Annotation auf der
  // Grundkarte. Wenn das vorbereitete Grenzskript noch nicht da ist, zeichnen
  // wir lieber einen Frame ohne diese Annotation, statt synchron aus den
  // Länderpolygonen Ringe zu extrahieren und dadurch die Interaktion zu sperren.
  return [];
}

function scheduleNaturalEarthWaterPreparation(kind, source) {
  const isLake = kind === "lake";
  const polygonsKey = isLake ? "naturalEarthLakePolygons" : "naturalEarthEnclosedSeaPolygons";
  const ringsKey = isLake ? "naturalEarthLakeRings" : "naturalEarthEnclosedSeaRings";
  const preparingKey = isLake ? "naturalEarthLakePreparing" : "naturalEarthEnclosedSeaPreparing";
  if (state[polygonsKey] || state[preparingKey] || !source?.features?.length) return;

  state[preparingKey] = true;
  queueEarthMapBackgroundTask(`Natural-Earth-${isLake ? "Gewässerflächen" : "Binnenmeere"} vorbereiten`, async (taskContext) => {
    const polygons = await extractLandPolygonsInBatches(source, taskContext);
    if (!polygons) {
      state[preparingKey] = false;
      if (!taskContext.shouldPause?.()) scheduleNaturalEarthWaterPreparation(kind, source);
      return;
    }
    state[polygonsKey] = polygons;
    state[ringsKey] = polygons.flat();
    state[preparingKey] = false;
    scheduleGlobeRender();
  }, {
    key: `natural-earth-water-${kind}`,
    priority: isLake ? 17 : 14,
  });
}

function getNaturalEarthLakePolygons() {
  if (state.naturalEarthLakePolygons) return state.naturalEarthLakePolygons;
  const source = window.EarthMapNaturalEarthLakes10m;
  if (!source?.features?.length) return [];
  // Hintergrundregel: Seen sind Teil der physischen Grundkarte. Sie bleiben
  // deshalb strikt von Projektlayern getrennt und übernehmen die Wasserfarbe
  // der aktuell gewählten Grundkarte.
  scheduleNaturalEarthWaterPreparation("lake", source);
  return [];
}

function getNaturalEarthLakeRings() {
  if (state.naturalEarthLakeRings) return state.naturalEarthLakeRings;
  getNaturalEarthLakePolygons();
  return [];
}

function getNaturalEarthEnclosedSeaPolygons() {
  if (state.naturalEarthEnclosedSeaPolygons) return state.naturalEarthEnclosedSeaPolygons;
  const source = window.EarthMapNaturalEarthEnclosedSeas10m;
  if (!source?.features?.length) return [];
  // Datenregel: Natural Earth führt das Kaspische Meer nicht in den Lakes,
  // sondern in geography_marine_polys. Für die Grundkarte behandeln wir solche
  // landumschlossenen Meeresflächen dennoch wie Wasserflächen.
  scheduleNaturalEarthWaterPreparation("enclosed-sea", source);
  return [];
}

function getNaturalEarthEnclosedSeaRings() {
  if (state.naturalEarthEnclosedSeaRings) return state.naturalEarthEnclosedSeaRings;
  getNaturalEarthEnclosedSeaPolygons();
  return [];
}

function getNaturalEarthWaterPolygons() {
  return [
    ...getNaturalEarthLakePolygons(),
    ...getNaturalEarthEnclosedSeaPolygons(),
  ];
}

function getNaturalEarthWaterRings() {
  return [
    ...getNaturalEarthLakeRings(),
    ...getNaturalEarthEnclosedSeaRings(),
  ];
}

function drawNaturalEarthLakeLayer(radius, center) {
  const polygons = getNaturalEarthWaterPolygons();
  if (!polygons.length) return false;
  const style = getContinentalRenderStyle();
  const density = globeZoom > 7 ? 0.42 : globeZoom > 3 ? 0.75 : 1.15;
  const fill = style.sea;
  polygons.forEach((polygon) => {
    drawVisibleHemispherePolygonFill(
      polygon.map((ring) => densifyRing(ring, density)),
      radius,
      center,
      fill,
    );
  });

  const rings = getNaturalEarthWaterRings();
  const stroke = isEarthMapDarkMode()
    ? DARK_MAP_COASTLINE_COLOR
    : "rgba(92,96,94,.22)";
  const lineWidth = getStableGlobeStrokeWidth(radius, 0.001, 0.36);
  rings.forEach((ring) => {
    if (!ring?.length) return;
    drawProjectedLine(densifyLine(ring, density), radius, center, stroke, lineWidth);
  });
  return true;
}

function drawNaturalEarthAdmin0BoundaryLayer(radius, center) {
  const rings = getNaturalEarthAdmin0BoundaryRings();
  if (!rings.length) return false;
  const alpha = globeZoom < 1.35 ? 0.44 : globeZoom < 2.8 ? 0.5 : 0.58;
  const stroke = isEarthMapDarkMode()
    ? DARK_MAP_BOUNDARY_COLOR
    : `rgba(66,72,70,${alpha})`;
  const lineWidth = getStableGlobeStrokeWidth(radius, 0.00155, 0.68);
  const density = globeZoom > 7 ? 0.42 : globeZoom > 3 ? 0.7 : 1.05;
  rings.forEach((ring) => {
    if (!ring?.length) return;
    drawProjectedLine(densifyLine(ring, density), radius, center, stroke, lineWidth);
  });
  return true;
}

function drawNaturalEarthAdmin1BoundaryLayer(radius, center) {
  requestNaturalEarthAdmin1BoundaryLayerForZoom();
  if (globeZoom < NATURAL_EARTH_ADMIN1_BOUNDARY_LAYER_ZOOM || isStatisticalMapActive()) return false;
  if (!state.naturalEarthAdmin1BoundaryLoaded) return false;
  const rings = getNaturalEarthAdmin1BoundaryRings();
  if (!rings.length) return false;
  const alpha = clamp((globeZoom - NATURAL_EARTH_ADMIN1_BOUNDARY_LAYER_ZOOM) / 1.8, 0.18, 0.58);
  const stroke = isEarthMapDarkMode()
    ? DARK_MAP_BOUNDARY_COLOR
    : `rgba(82,88,86,${alpha})`;
  const lineWidth = getStableGlobeStrokeWidth(radius, 0.0012, 0.42);
  const density = globeZoom > 9 ? 0.35 : globeZoom > 5 ? 0.55 : 0.9;
  const maxRings = globeZoom < 4.2 ? 1800 : globeZoom < 6.4 ? 3200 : rings.length;
  const stride = rings.length > maxRings ? Math.ceil(rings.length / maxRings) : 1;
  for (let index = 0; index < rings.length; index += stride) {
    const ring = rings[index];
    if (!ring?.length) continue;
    drawProjectedLine(densifyLine(ring, density), radius, center, stroke, lineWidth);
  }
  return true;
}

function drawNaturalEarthCoastlineOverlay(radius, center) {
  const source = getRenderableNaturalEarthSource(getInteractiveNaturalEarthSource());
  if (!source?.features?.length) return false;
  const preparedSurface = getPreparedNaturalEarthSurface(source);
  const rings = preparedSurface?.outlineRings || [];
  if (!rings.length) return false;
  const style = getContinentalRenderStyle();
  const lineWidth = getStableGlobeStrokeWidth(radius, 0.0018, 0.7);
  rings.forEach((ring) => {
    drawProjectedLine(ring, radius, center, style.outline, lineWidth);
  });
  return true;
}

function drawTopographicReliefOverlay(rings, radius, center, style) {
  if (!rings.length) return;
  ctx.save();
  ctx.beginPath();
  let hasClip = false;
  rings.forEach((ring) => {
    if (addVisibleHemisphereRingPath(densifyRing(ring, globeZoom > 7 ? 0.75 : 1.15), radius, center)) hasClip = true;
  });
  if (!hasClip) {
    ctx.restore();
    return;
  }
  ctx.clip("evenodd");

  const shade = ctx.createLinearGradient(center.x - radius * 0.7, center.y - radius * 0.85, center.x + radius * 0.55, center.y + radius * 0.65);
  shade.addColorStop(0, "rgba(255,255,255,.12)");
  shade.addColorStop(0.45, "rgba(255,255,255,0)");
  shade.addColorStop(1, style.shade || "rgba(82,92,86,.07)");
  ctx.fillStyle = shade;
  ctx.fillRect(center.x - radius, center.y - radius, radius * 2, radius * 2);

  const contourStep = globeZoom > 7 ? 5 : globeZoom > 3.5 ? 7.5 : 10;
  const maxStep = globeZoom > 7 ? 1.6 : 2.8;
  ctx.strokeStyle = style.contour || "rgba(155,132,82,.22)";
  ctx.lineWidth = getStableGlobeStrokeWidth(radius, 0.0012, 0.42);
  for (let lat = -80; lat <= 80; lat += contourStep) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += maxStep) {
      const wave = Math.sin((lon * 1.7 + lat * 2.2) * DEG) * 0.65 + Math.sin((lon * 0.45 - lat * 3.1) * DEG) * 0.35;
      points.push([lon, clamp(lat + wave, -84, 84)]);
    }
    drawProjectedLine(points, radius, center, ctx.strokeStyle, ctx.lineWidth);
  }
  ctx.restore();
}

function drawProjectBoundaryLayers(radius, center) {
  const project = getActiveProject();
  const items = getVisibleProjectBoundaryItems();
  if (!items.length) return false;
  let drewLayer = false;

  items.forEach((item) => {
    const features = getRenderableBoundaryFeatures(item);
    if (!features.length) return;

    const color = getMapLayerFillColor(item.display?.color);
    const outlineStyle = getProjectBoundaryOutlineStyle(project, item);
    const outlineColor = outlineStyle && Object.prototype.hasOwnProperty.call(outlineStyle, "strokeColor")
      ? getMapBoundaryColor(outlineStyle.strokeColor)
      : getMapBoundaryColor(item.display?.outlineColor);
    if (drawBoundaryFeatureVector({ type: "FeatureCollection", features }, radius, center, color, outlineColor, outlineStyle)) {
      drewLayer = true;
    }
  });

  return drewLayer;
}

function hasDrawableBoundaryFeature(feature) {
  if (!feature) return false;
  if (feature.type === "FeatureCollection") {
    return Array.isArray(feature.features) && feature.features.some(hasDrawableBoundaryFeature);
  }
  if (feature.type === "Feature") return Boolean(feature.geometry);
  return feature.type === "Polygon" || feature.type === "MultiPolygon";
}

function canRunHeavyMapLayerWork() {
  return state.heavyMapLayerWorkEnabled === true
    && !isNavigatingGlobe
    && !isNaturalEarthTileWorkPending();
}

function scheduleHeavyMapLayerWorkActivation(delay = 2600) {
  window.clearTimeout(state.heavyMapLayerWorkTimer);
  state.heavyMapLayerWorkTimer = window.setTimeout(() => {
    const activate = () => {
      if (isNavigatingGlobe) {
        scheduleHeavyMapLayerWorkActivation(900);
        return;
      }
      state.heavyMapLayerWorkEnabled = true;
      scheduleGlobeRender();
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(activate, { timeout: 1800 });
    } else {
      activate();
    }
  }, delay);
}

function scheduleGearBoxLayerGeometryHydration(layer, options = {}) {
  const rows = Array.isArray(layer?.table?.rows) ? layer.table.rows : [];
  const force = options.force === true;
  if (!rows.length || layer._gearBoxGeometryHydrationPending) return;
  if (!force && !canRunHeavyMapLayerWork()) return;
  const now = Date.now();
  if (!force && layer._gearBoxGeometryHydrationLastAttemptAt && now - layer._gearBoxGeometryHydrationLastAttemptAt < 10000) return;
  const reloadSerial = Number(options.reloadSerial) || layer._projectDataLayerReloadSerial || 0;
  const hydrationRevision = (layer._gearBoxHydrationRevision || 0) + 1;
  layer._gearBoxHydrationRevision = hydrationRevision;
  const activeToken = `${reloadSerial || "gearbox"}-${hydrationRevision}-${Date.now()}`;
  layer._gearBoxHydrationActiveToken = activeToken;
  layer._gearBoxGeometryHydrationPending = true;
  layer._gearBoxGeometryHydrationLastAttemptAt = now;
  const hydrate = async (taskContext = {}) => {
    if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
    if (layer._gearBoxHydrationRevision !== hydrationRevision) return;
    if (!canRunHeavyMapLayerWork()) {
      if (layer._gearBoxHydrationActiveToken === activeToken) {
        layer._gearBoxGeometryHydrationPending = false;
        layer._gearBoxHydrationActiveToken = "";
      }
      scheduleHeavyMapLayerWorkActivation(900);
      window.setTimeout(() => scheduleGearBoxLayerGeometryHydration(layer, { force: true, reloadSerial }), 1100);
      return;
    }
    try {
      const catalogRows = rows.filter(isGearBoxEuAdm2Row);
      const otherRows = catalogRows.length ? rows.filter(row => !isGearBoxEuAdm2Row(row)) : rows;
      const completed = !otherRows.length || await ensureGearBoxBoundaryChunksForRowsInBatches(otherRows, taskContext);
      const catalogMatches = completed ? await resolveGearBoxEuAdm2Rows(catalogRows, taskContext) : null;
      if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
      if (layer._gearBoxHydrationRevision !== hydrationRevision) return;
      if (!completed || taskContext.shouldPause?.()) {
        if (layer._gearBoxHydrationActiveToken === activeToken) {
          layer._gearBoxGeometryHydrationPending = false;
          layer._gearBoxHydrationActiveToken = "";
        }
        layer._gearBoxGeometryHydrationLastAttemptAt = 0;
        scheduleGearBoxLayerGeometryHydration(layer, { reloadSerial });
        return;
      }
      await taskContext.yield?.();
      if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
      if (layer._gearBoxHydrationRevision !== hydrationRevision) return;
      rebuildGearBoxDataLayerMatches(layer, catalogMatches);
      persistProjects();
      syncMapLibreSearchHighlight({ syncAdmin1: false });
      if (!taskContext.shouldPause?.()) {
        renderProjectBrowser();
        renderGearBoxPanel();
        scheduleGlobeRender();
      }
    } catch (error) {
      console.warn("Statistik-Geometrien konnten nicht nachgeladen werden.", error);
    } finally {
      if (layer._gearBoxHydrationActiveToken === activeToken) {
        layer._gearBoxGeometryHydrationPending = false;
        layer._gearBoxHydrationActiveToken = "";
      }
    }
  };
  queueEarthMapBackgroundTask(`Statistik-Geometrien: ${layer.title || layer.id}`, hydrate, {
    key: `gearbox-hydrate-${layer.id}`,
    priority: 8,
  });
}

function getActiveStatisticalDataLayer(project = getActiveProject(), options = {}) {
  if (options.allowHeavyWork !== true && !canRunHeavyMapLayerWork()) {
    const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
    return [...layers].reverse()
      .find((candidate) => candidate?.kind === "gearbox-data-layer"
        && candidate.origin !== "search"
        && candidate.visible !== false
        && Array.isArray(candidate.valueMatches)
        && candidate.valueMatches.some((match) => hasDrawableBoundaryFeature(match?.feature) && match.fill && !isGearBoxValueBlank(match.value))) || null;
  }
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  const visibleLayers = [...layers].reverse()
    .filter((candidate) => candidate?.kind === "gearbox-data-layer" && candidate.origin !== "search" && candidate.visible !== false);
  for (const layer of visibleLayers) {
    let hasDrawableMatches = Array.isArray(layer.valueMatches)
      && layer.valueMatches.some((match) => hasDrawableBoundaryFeature(match?.feature) && match.fill && !isGearBoxValueBlank(match.value));
    const hasTableRows = Array.isArray(layer.table?.rows) && layer.table.rows.length;
    if (!hasDrawableMatches && hasTableRows) {
      if (layer._gearBoxGeometryHydrationPending) continue;
      const lastHydrationAttemptAt = Number(layer._gearBoxGeometryHydrationLastAttemptAt) || 0;
      if (lastHydrationAttemptAt && Date.now() - lastHydrationAttemptAt < 10000) continue;
      scheduleGearBoxLayerGeometryHydration(layer);
    }
    if (hasDrawableMatches) return layer;
  }
  return null;
}

function isStatisticalMapActive() {
  return Boolean(getActiveStatisticalDataLayer(getActiveProject(), { allowHeavyWork: false }));
}

function drawStatisticalDataLayer(radius, center) {
  // MapLibre ist ab jetzt die eine Renderwahrheit für Such- und Statistikflächen.
  // Der alte Canvas-Pfad bleibt nur als Fallback erhalten, falls die Engine nicht
  // läuft. So entstehen keine konkurrierenden Füllungen und keine doppelte
  // Geometriearbeit im Browser.
  if (mapLibreEngineState.map) return false;
  if (isNavigatingGlobe) return false;
  if (isNaturalEarthTileWorkPending()) return false;
  const layer = getActiveStatisticalDataLayer(getActiveProject(), { allowHeavyWork: true });
  if (!layer) return false;
  let drewLayer = false;
  let attempted = 0;
  let drawn = 0;
  const groupedByFill = new Map();
  layer.valueMatches.forEach((match) => {
    if (!hasDrawableBoundaryFeature(match?.feature) || !match.fill) return;
    attempted += 1;
    if (!groupedByFill.has(match.fill)) groupedByFill.set(match.fill, []);
    groupedByFill.get(match.fill).push(match.feature);
  });
  groupedByFill.forEach((features, fill) => {
    const featureCollection = { type: "FeatureCollection", features };
    const cacheKey = getBoundaryFeatureVectorCacheKey(featureCollection);
    const statisticCacheKey = cacheKey || `stat:${layer.id}:${fill}:${features.length}`;
    const preparedPaths = boundaryFeatureVectorPathCache.get(statisticCacheKey);
    if (!preparedPaths) {
      queueEarthMapBackgroundTask(`Statistik-Renderpfade: ${layer.title || layer.id}`, async (taskContext) => {
        const prepared = await prepareBoundaryFeatureVectorPathsInBatches(featureCollection, taskContext);
        if (prepared && !taskContext.shouldPause?.()) {
          if (boundaryFeatureVectorPathCache.size > 320) boundaryFeatureVectorPathCache.clear();
          boundaryFeatureVectorPathCache.set(statisticCacheKey, prepared);
        }
        if (!taskContext.shouldPause?.()) scheduleGlobeRender();
      }, {
        key: `gearbox-render-paths-${statisticCacheKey}`,
        priority: 9,
      });
      return;
    }
    const didDraw = drawPreparedBoundaryFeatureVectorPaths(
      preparedPaths,
      radius,
      center,
      fill,
      "transparent",
      {
        strokeWidth: 0,
        fillMode: "solid",
        fillAlpha: isEarthMapDarkMode() ? 0.9 : 0.76,
        // Statistikflächen können auf hohen Zoomstufen sehr detailreich sein.
        // Die Daten bleiben unverändert; nur die Interpolation des sichtbaren
        // Renderpfads wird für flüssige Bewegung reduziert.
        density: globeZoom > 7 ? 0.95 : globeZoom > 4 ? 1.25 : 1.65,
      },
    );
    if (didDraw) drawn += features.length;
    drewLayer = didDraw || drewLayer;
  });
  layer._lastStatisticDraw = {
    attempted,
    drawn,
    at: Date.now(),
  };
  return drewLayer;
}

function getEarthMapStatisticDebugInfo(project = getActiveProject()) {
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  return layers
    .filter((layer) => layer?.kind === "gearbox-data-layer")
    .map((layer) => {
      const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
      const matches = Array.isArray(layer.valueMatches) ? layer.valueMatches : [];
      const drawableMatches = matches.filter((match) => hasDrawableBoundaryFeature(match?.feature) && match.fill);
      return {
        id: layer.id,
        title: layer.title || layer.name || "Statistik",
        origin: layer.origin || "statistic",
        visible: layer.visible !== false,
        rows: rows.length,
        matches: matches.length,
        drawableMatches: drawableMatches.length,
        firstMatch: matches[0] ? {
          boundaryKey: matches[0].boundaryKey,
          value: matches[0].value,
          fill: matches[0].fill,
          hasGeometry: hasDrawableBoundaryFeature(matches[0].feature),
          stable_id: matches[0].stable_id,
        } : null,
        missing: layer.matchPreview?.missing || [],
        hydrationPending: Boolean(layer._gearBoxGeometryHydrationPending),
        lastStatisticDraw: layer._lastStatisticDraw || null,
      };
    });
}

window.getEarthMapStatisticDebugInfo = getEarthMapStatisticDebugInfo;

function drawMapSearchHighlights(radius, center, options = {}) {
  if (isStatisticalMapActive()) return false;
  const highlight = state.mapSearchHighlight;
  const selectedFeatures = Array.isArray(highlight?.selectedFeatures)
    ? highlight.selectedFeatures
    : [highlight?.countryFeature].filter(Boolean);
  const focusFeatures = Array.isArray(highlight?.focusFeatures)
    ? highlight.focusFeatures
    : [highlight?.provinceFeature].filter(Boolean);
  if (!selectedFeatures.length && !focusFeatures.length) return false;
  let drewLayer = false;
  const focusOnly = options.focusOnly === true;
  const contextOnly = options.contextOnly === true;

  // Suchregel: Bei "Region, Staat" ist der Staat der ausgewählte Kontext,
  // die Region ist die besondere Hervorhebung. Beide werden als normale
  // Vektorflächen gezeichnet. Der Kontext liegt unter Grenzen/Küsten, der
  // Fokus wird anschließend ein zweites Mal ganz oben gesetzt, damit er nicht
  // von der Kontextfüllung oder späteren Standardlayern verschluckt wird.
  if (!focusOnly) {
    selectedFeatures.forEach((feature, index) => {
      const color = getMapSearchSelectedAreaColor();
      const outlineColor = getMapSearchSelectedOutlineColor();
      const hatched = index > 0;
      drewLayer = drawBoundaryFeatureVector(
        feature,
        radius,
        center,
        color,
        outlineColor,
        {
          strokeWidth: isEarthMapDarkMode() ? (hatched ? 0.72 : 0) : 0.58,
          fillMode: hatched ? "diagonal-hatch" : "solid",
          fillAlpha: isEarthMapDarkMode() ? 0.84 : 0.66,
          strokeAlpha: isEarthMapDarkMode() ? 0.98 : 0.78,
          hatchAlpha: isEarthMapDarkMode() ? 0.86 : 0.62,
          hatchLineWidth: isEarthMapDarkMode() ? 2 : 1.25,
          hatchSize: isEarthMapDarkMode() ? 14 : 17,
        },
      ) || drewLayer;
    });
  }
  if (!contextOnly) {
    focusFeatures.forEach((feature) => {
      const color = getMapSearchSpecialHighlightColor();
      const outlineColor = getMapSearchSpecialOutlineColor();
      drewLayer = drawBoundaryFeatureVector(
        feature,
        radius,
        center,
        color,
        outlineColor,
        {
          strokeWidth: isEarthMapDarkMode() ? 1.15 : 0.82,
          fillMode: "solid",
          fillAlpha: isEarthMapDarkMode() ? 0.84 : 0.74,
          strokeAlpha: isEarthMapDarkMode() ? 0.98 : 0.9,
        },
      ) || drewLayer;
    });
  }

  return drewLayer;
}

function getProjectBoundaryOutlineStyle(project, item) {
  const boundarySet = item?.boundarySet || null;
  const rank = normalizeProjectRankKey(boundarySet?.rank ?? item?.classification?.rank ?? "");
  return (project?.displaySettings?.rankOutlineStyles || PROJECT_RANK_OUTLINE_DEFAULTS)[rank] || PROJECT_RANK_OUTLINE_DEFAULTS[rank];
}

function getLineDashForStrokeStyle(strokeStyle, lineWidth) {
  const width = Math.max(0.8, Number(lineWidth) || 1);
  if (strokeStyle === "dashed") return [width * 5, width * 3];
  if (strokeStyle === "dotted") return [width * 1.1, width * 2.4];
  if (strokeStyle === "dash_dot") return [width * 5, width * 2.6, width * 1.1, width * 2.6];
  return [];
}

function createDiagonalHatchPattern(color, alpha = 0.86, lineWidth = 2, size = 14) {
  const patternCanvas = document.createElement("canvas");
  patternCanvas.width = size;
  patternCanvas.height = size;
  const patternCtx = patternCanvas.getContext("2d");
  if (!patternCtx) return hexToRgba(color, 0.38);
  patternCtx.clearRect(0, 0, size, size);
  patternCtx.strokeStyle = hexToRgba(color, alpha);
  patternCtx.lineWidth = lineWidth;
  patternCtx.lineCap = "round";
  // Suchmarkierungsregel: Bei Aufzählungen bleibt das erste Objekt flächig.
  // Weitere Objekte bekommen eine transparente Schraffur, damit sie als
  // gleichartige, aber sekundäre Treffer lesbar bleiben und die Grundkarte
  // darunter nicht vollständig zugedeckt wird.
  [-size, 0, size].forEach((offset) => {
    patternCtx.beginPath();
    patternCtx.moveTo(offset, size);
    patternCtx.lineTo(offset + size, 0);
    patternCtx.stroke();
  });
  return ctx.createPattern(patternCanvas, "repeat") || hexToRgba(color, 0.38);
}

function getBoundaryFeatureVectorCacheKey(featureCollection) {
  const features = Array.isArray(featureCollection?.features) ? featureCollection.features : [];
  if (!features.length) return "";
  const keys = features.map((feature, index) => {
    const props = feature?.properties || {};
    return feature?.stable_id
      || feature?.id
      || props.stable_id
      || props.iso_3166_2
      || props.adm1_code
      || props.ISO_A3
      || props.ADM0_A3
      || props.wikidata_id
      || `anonymous:${index}`;
  });
  if (keys.some((key) => String(key).startsWith("anonymous:"))) return "";
  return `${features.length}:${keys.join("|")}`;
}

function getPreparedBoundaryFeatureVectorPaths(featureCollection) {
  const cacheKey = getBoundaryFeatureVectorCacheKey(featureCollection);
  if (cacheKey && boundaryFeatureVectorPathCache.has(cacheKey)) {
    return boundaryFeatureVectorPathCache.get(cacheKey);
  }
  const polygons = extractLandPolygons(featureCollection);
  const prepared = { polygons, rings: polygons.flat() };
  if (cacheKey) {
    if (boundaryFeatureVectorPathCache.size > 320) boundaryFeatureVectorPathCache.clear();
    boundaryFeatureVectorPathCache.set(cacheKey, prepared);
  }
  return prepared;
}

async function prepareBoundaryFeatureVectorPathsInBatches(featureCollection, taskContext = {}) {
  const cacheKey = getBoundaryFeatureVectorCacheKey(featureCollection);
  if (cacheKey && boundaryFeatureVectorPathCache.has(cacheKey)) {
    return boundaryFeatureVectorPathCache.get(cacheKey);
  }
  const polygons = await extractLandPolygonsInBatches(featureCollection, taskContext);
  if (!polygons) return null;
  const prepared = { polygons, rings: polygons.flat() };
  if (cacheKey) {
    if (boundaryFeatureVectorPathCache.size > 320) boundaryFeatureVectorPathCache.clear();
    boundaryFeatureVectorPathCache.set(cacheKey, prepared);
  }
  return prepared;
}

function drawPreparedBoundaryFeatureVectorPaths(preparedPaths, radius, center, color, outlineColor = DEFAULT_LAYER_OUTLINE_COLOR, outlineStyle = {}) {
  const { polygons = [], rings = [] } = preparedPaths || {};
  if (!polygons.length || !rings.length) return false;
  const fillAlpha = Number.isFinite(Number(outlineStyle.fillAlpha)) ? clamp(Number(outlineStyle.fillAlpha), 0, 1) : 0.84;
  const strokeAlpha = Number.isFinite(Number(outlineStyle.strokeAlpha)) ? clamp(Number(outlineStyle.strokeAlpha), 0, 1) : 0.98;
  const hatchAlpha = Number.isFinite(Number(outlineStyle.hatchAlpha)) ? clamp(Number(outlineStyle.hatchAlpha), 0, 1) : 0.86;
  const hatchLineWidth = Number.isFinite(Number(outlineStyle.hatchLineWidth)) ? Math.max(0.5, Number(outlineStyle.hatchLineWidth)) : 2;
  const hatchSize = Number.isFinite(Number(outlineStyle.hatchSize)) ? Math.max(8, Number(outlineStyle.hatchSize)) : 14;
  const fillStyle = color
    ? (outlineStyle.fillMode === "diagonal-hatch" ? createDiagonalHatchPattern(color, hatchAlpha, hatchLineWidth, hatchSize) : hexToRgba(color, fillAlpha))
    : "";
  const strokeStyle = outlineColor ? hexToRgba(outlineColor, strokeAlpha) : "";
  const configuredLineWidth = Number(outlineStyle.strokeWidth);
  const lineWidth = Number.isFinite(configuredLineWidth) ? Math.max(0, configuredLineWidth) : getStableGlobeStrokeWidth(radius, 0.0042, 1.15);
  const lineDash = getLineDashForStrokeStyle(normalizeProjectStrokeStyle(outlineStyle.strokeStyle), lineWidth);
  const configuredDensity = Number(outlineStyle.density);
  const density = Number.isFinite(configuredDensity) && configuredDensity > 0
    ? configuredDensity
    : (globeZoom > 7 ? 0.35 : 0.75);

  // Layer-Regel: importierte Länder/Regionen müssen denselben
  // horizontgeschnittenen Vektorpfad nutzen wie die Grundkarte. D3s
  // sphärische Füllung kann bei bestimmten Rotationen das Komplement füllen
  // (ganzer Planet farbig, eigentliche Fläche ausgespart). Diese Funktion
  // hält die Farbebene deshalb explizit an die sichtbare Hemisphäre gebunden.
  if (fillStyle) {
    polygons.forEach((polygon) => {
      drawVisibleHemispherePolygonFill(
        polygon.map((ring) => densifyRing(ring, density)),
        radius,
        center,
        fillStyle,
      );
    });
  }

  if (strokeStyle && lineWidth > 0) {
    rings.forEach((ring) => {
      drawProjectedLine(densifyRing(ring, density), radius, center, strokeStyle, lineWidth, lineDash);
    });
  }

  return Boolean(fillStyle || (strokeStyle && lineWidth > 0));
}

function drawBoundaryFeatureVector(feature, radius, center, color, outlineColor = DEFAULT_LAYER_OUTLINE_COLOR, outlineStyle = {}) {
  const featureCollection = feature?.type === "FeatureCollection" ? feature : { type: "FeatureCollection", features: [feature] };
  return drawPreparedBoundaryFeatureVectorPaths(
    getPreparedBoundaryFeatureVectorPaths(featureCollection),
    radius,
    center,
    color,
    outlineColor,
    outlineStyle,
  );
}

function drawProjectedLine(points, radius, center, strokeStyle, lineWidth, lineDash = []) {
  let drawing = false;
  ctx.beginPath();
  ctx.setLineDash(Array.isArray(lineDash) ? lineDash : []);
  points.forEach(([lon, lat]) => {
    const point = project(lon, lat, radius, center.x, center.y);
    if (point.z <= 0) {
      drawing = false;
      return;
    }
    if (!drawing) {
      ctx.moveTo(point.x, point.y);
      drawing = true;
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawProjectedFill(points, radius, center, fillStyle) {
  let drawing = false;
  let segmentPoints = 0;
  let filled = false;
  ctx.beginPath();
  points.forEach(([lon, lat]) => {
    const point = project(lon, lat, radius, center.x, center.y);
    if (point.z <= 0.006) {
      if (segmentPoints > 2) {
        ctx.closePath();
        filled = true;
      }
      drawing = false;
      segmentPoints = 0;
      return;
    }
    if (!drawing) {
      ctx.moveTo(point.x, point.y);
      drawing = true;
      segmentPoints = 1;
    } else {
      ctx.lineTo(point.x, point.y);
      segmentPoints += 1;
    }
  });
  if (segmentPoints > 2) {
    ctx.closePath();
    filled = true;
  }
  if (!filled) return;
  ctx.fillStyle = fillStyle;
  ctx.fill();
}

function normalizeVector(vector) {
  const length = Math.hypot(vector.x, vector.y, vector.z) || 1;
  return { x: vector.x / length, y: vector.y / length, z: vector.z / length };
}

function getHorizonIntersection(fromVector, toVector, horizon = 0.0008) {
  const denominator = toVector.z - fromVector.z;
  if (Math.abs(denominator) < 0.000001) return null;
  const t = clamp((horizon - fromVector.z) / denominator, 0, 1);
  const point = normalizeVector({
    x: fromVector.x + (toVector.x - fromVector.x) * t,
    y: fromVector.y + (toVector.y - fromVector.y) * t,
    z: horizon,
  });
  const xyLength = Math.hypot(point.x, point.y) || 1;
  return { x: point.x / xyLength, y: point.y / xyLength, z: 0, horizon: true };
}

function clipRingVectorsToVisibleHemisphere(points, horizon = 0.0008) {
  const source = points
    .slice(0, -1)
    .map(([lon, lat]) => toRotatedUnit(lon, lat));
  if (source.length < 3) return [];

  const clipped = [];
  for (let index = 0; index < source.length; index += 1) {
    const current = source[index];
    const next = source[(index + 1) % source.length];
    const currentInside = current.z >= horizon;
    const nextInside = next.z >= horizon;

    if (currentInside && nextInside) {
      clipped.push(next);
      continue;
    }

    const intersection = getHorizonIntersection(current, next, horizon);
    if (currentInside && !nextInside) {
      if (intersection) clipped.push(intersection);
    } else if (!currentInside && nextInside) {
      if (intersection) clipped.push(intersection);
      clipped.push(next);
    }
  }

  return clipped.filter((vector, index, vectors) => {
    const previous = vectors[index - 1];
    return !previous || Math.hypot(vector.x - previous.x, vector.y - previous.y, vector.z - previous.z) > 0.00001;
  });
}

function drawShortestHorizonArc(fromVector, toVector, radius, center) {
  const startAngle = getVectorCanvasAngle(fromVector);
  const endAngle = getVectorCanvasAngle(toVector);
  const clockwiseDistance = normalizeAngle(endAngle - startAngle);
  const counterClockwise = clockwiseDistance > Math.PI;
  ctx.arc(center.x, center.y, radius, startAngle, endAngle, counterClockwise);
}

function drawVisibleHemisphereFill(points, radius, center, fillStyle) {
  ctx.beginPath();
  if (!addVisibleHemisphereRingPath(points, radius, center)) return false;
  ctx.fillStyle = fillStyle;
  ctx.fill();
  return true;
}

function addVisibleHemisphereRingPath(points, radius, center) {
  const clipped = clipRingVectorsToVisibleHemisphere(points);
  if (clipped.length < 3) return false;
  clipped.forEach((vector, index) => {
    const previous = clipped[(index - 1 + clipped.length) % clipped.length];
    const point = projectVector(vector, radius, center.x, center.y);
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
      return;
    }
    if (previous?.horizon && vector.horizon) {
      drawShortestHorizonArc(previous, vector, radius, center);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });
  const first = clipped[0];
  const last = clipped[clipped.length - 1];
  if (last?.horizon && first?.horizon) {
    drawShortestHorizonArc(last, first, radius, center);
  } else {
    ctx.closePath();
  }
  return true;
}

function drawVisibleHemispherePolygonFill(rings, radius, center, fillStyle) {
  const usableRings = (rings || []).filter((ring) => ring?.length > 2);
  if (!usableRings.length) return false;
  ctx.beginPath();
  let drewPath = false;
  usableRings.forEach((ring) => {
    if (addVisibleHemisphereRingPath(ring, radius, center)) drewPath = true;
  });
  if (!drewPath) return false;
  ctx.fillStyle = fillStyle;
  // GeoJSON-Polygone können Innenringe enthalten. Die evenodd-Füllregel ist
  // hier die fachliche Geometrieregel: Außenring füllt, Innenringe schneiden
  // aus. Dadurch bleiben Enklaven/ausgesparte Territorien transparent und
  // zeigen die darunterliegende Karte.
  ctx.fill("evenodd");
  return true;
}

function getVectorCanvasAngle(vector) {
  return Math.atan2(-vector.y, vector.x);
}

function normalizeAngle(angle) {
  return (angle + Math.PI * 2) % (Math.PI * 2);
}

function drawLandSampleFill(radius, center, alphaBase = 0.56) {
  if (!geoState.samplesReady || !geoState.landSamples.length) return;
  const dotRadius = Math.max(1.6, getStableGlobeStrokeWidth(radius, 0.0085, 1.6));
  const landColor = getThemeMapColor("--land", "#c4c4c0");
  geoState.landSamples.forEach(({ lon, lat }) => {
    const vector = toRotatedUnit(lon, lat);
    if (vector.z <= 0.012) return;
    const point = projectVector(vector, radius, center.x, center.y);
    const alpha = clamp(alphaBase + vector.z * 0.18, 0.52, 0.78);
    ctx.beginPath();
    ctx.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(landColor, alpha);
    ctx.fill();
  });
}

function ringIsFullyVisible(points, horizonPadding = 0.018) {
  return points.every(([lon, lat]) => toRotatedUnit(lon, lat).z > horizonPadding);
}

function drawGraticule(radius, center) {
  for (const { geometry, properties } of fallbackGraticule.features) {
    const stroke = properties.axis ? "rgba(55,75,82,.6)" : "rgba(55,75,82,.33)";
    drawProjectedLine(geometry.coordinates, radius, center, stroke, properties.axis ? 1.15 : 0.75);
  }
}

const fallbackGraticule = createGraticule(90);

function drawLand(radius, center) {
  if (geoState.status !== "ready") {
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,248,.62)";
    ctx.font = `${Math.max(11, radius * 0.055)}px Source Sans 3, system-ui, sans-serif`;
    ctx.fillText("Geodaten werden vorbereitet", center.x, center.y);
    ctx.restore();
    return;
  }

  geoState.landRings.forEach((ring) => {
    const denseRing = densifyRing(ring, 1.4);
    if (ringIsFullyVisible(denseRing)) {
      drawProjectedFill(denseRing, radius, center, hexToRgba(getContinentalRenderStyle().land, .72));
    }
  });

  if (geoState.samplesReady) {
    const dotRadius = Math.max(1.85, radius * 0.011);
    const landColor = getContinentalRenderStyle().land;
    geoState.landSamples.forEach(({ lon, lat }) => {
      const vector = toRotatedUnit(lon, lat);
      if (vector.z <= 0.01) return;
      const point = projectVector(vector, radius, center.x, center.y);
      const alpha = clamp(0.48 + vector.z * 0.24, 0.44, 0.76);
      ctx.beginPath();
      ctx.arc(point.x, point.y, dotRadius, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(landColor, alpha);
      ctx.fill();
    });
  }

  geoState.landRings.flatMap(getLandCoastlineRuns).forEach((ring) => {
    drawProjectedLine(densifyRing(ring, 1.2), radius, center, getContinentalRenderStyle().outline, getStableGlobeStrokeWidth(radius, 0.002, 0.7));
  });
}

function drawAtmosphere(size, radius, center) {
  const intensity = Math.max(0, Math.min(1, (2.35 - globeZoom) / 1.35));
  if (intensity <= 0) return;
  const shade = ctx.createRadialGradient(center.x - radius * 0.34, center.y - radius * 0.36, radius * 0.05, center.x, center.y, radius);
  shade.addColorStop(0, `rgba(255,255,255,${0.18 * intensity})`);
  shade.addColorStop(0.38, `rgba(255,255,255,${0.03 * intensity})`);
  shade.addColorStop(0.76, "rgba(0,0,0,0)");
  shade.addColorStop(1, `rgba(80,84,82,${0.16 * intensity})`);
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.fillStyle = shade;
  ctx.fill();
  ctx.lineWidth = Math.max(1, size * 0.004);
  ctx.strokeStyle = getThemeMapColor("--sphere-outline", "rgba(92,96,94,.28)");
  ctx.stroke();
}

function renderGlobe() {
  // Engine-Regel: Sobald MapLibre aktiv ist, darf der alte Canvas-/WebGL-
  // Renderer nicht mehr parallel rechnen. Er ist dann visuell ausgeblendet,
  // würde aber sonst bei jeder Mausbewegung weiterhin Vektorpfade, Gewässer,
  // Statistikflächen und Atmosphäreneffekte vorbereiten — genau der doppelte
  // Renderweg, der die neue Engine trotz schneller Layer ruckelig machte.
  if (mapLibreEngineState.active) return;
  if (renderWebglGlobe()) return;
  const rect = ui.globe.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  const baseSize = Math.min(width, height);
  ui.globeCanvas.width = Math.floor(width * dpr);
  ui.globeCanvas.height = Math.floor(height * dpr);
  ui.globeCanvas.style.width = `${width}px`;
  ui.globeCanvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  // Darstellungsregel: Zoom 1 ist immer die vollständig sichtbare Startkugel.
  // Alle höheren Zoomstufen skalieren von diesem fensterabhängigen Fit-Radius
  // aus; dadurch bleibt die kleinste Ansicht auch bei Resize zuverlässig zentriert
  // und vollständig im verfügbaren Renderbereich.
  const radius = baseSize * 0.47 * globeZoom;
  const center = { x: width / 2, y: height / 2 };
  drawSphere(baseSize, radius, center);
  ctx.save();
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.clip();
  if (shouldRenderContinentalBaseMap()) {
    const usedGeographicProjection = drawGeographicLayer(radius, center);
    if (!usedGeographicProjection) {
      drawLand(radius, center);
    }
    drawMapSearchHighlights(radius, center, { contextOnly: true });
  }
  drawProjectBoundaryLayers(radius, center);
  drawStatisticalDataLayer(radius, center);
  drawMapSearchHighlights(radius, center, { focusOnly: true });
  // Layerregel: Gewässer gehören zur Grundkarte und bleiben sichtbar über
  // thematischen Füllungen; Grenzen/Küsten werden anschließend wieder lesbar
  // darüber gesetzt.
  if (shouldRenderContinentalBaseMap()) drawNaturalEarthLakeLayer(radius, center);
  if (shouldRenderContinentalBaseMap()) drawNaturalEarthAdmin0BoundaryLayer(radius, center);
  drawNaturalEarthAdmin1BoundaryLayer(radius, center);
  if (shouldRenderContinentalBaseMap()) drawNaturalEarthCoastlineOverlay(radius, center);
  if (state.showGraticule) drawGraticule(radius, center);
  drawAtmosphere(baseSize, radius, center);
  ctx.restore();
}

function resetProjectDeleteHold() {
  if (!projectDeleteHoldState) return;
  const { button, frame, pointerId } = projectDeleteHoldState;
  if (frame) cancelAnimationFrame(frame);
  if (button) {
    button.classList.remove("is-hold-active", "is-hold-ready");
    button.style.removeProperty("--hold-progress");
    if (Number.isFinite(pointerId) && button.hasPointerCapture?.(pointerId)) {
      try {
        button.releasePointerCapture(pointerId);
      } catch {
        // Pointer capture may already be released by the browser.
      }
    }
  }
  projectDeleteHoldState = null;
}

function tickProjectDeleteHold() {
  if (!projectDeleteHoldState) return;
  const elapsed = performance.now() - projectDeleteHoldState.startedAt;
  const progress = Math.max(0, Math.min(1, elapsed / PROJECT_DELETE_HOLD_MS));
  projectDeleteHoldState.button.style.setProperty("--hold-progress", `${progress * 100}%`);
  if (progress >= 1) {
    projectDeleteHoldState.armed = true;
    projectDeleteHoldState.button.classList.add("is-hold-ready");
    projectDeleteHoldState.frame = null;
    return;
  }
  projectDeleteHoldState.frame = requestAnimationFrame(tickProjectDeleteHold);
}

function deleteProjectById(projectId) {
  const index = state.projects.findIndex((project) => project.id === projectId);
  if (index < 0) return;
  state.projects.splice(index, 1);
  if (state.activeProjectId === projectId) {
    state.activeProjectId = "";
  }
  state.openProjectBrowserMenuId = null;
  persistProjects({ allowEmpty: true });
  renderWorkspace();
  requestProjectDataLayerSync({ forceNow: true });
}

function beginProjectDeleteHold(event) {
  const button = event.currentTarget;
  if (!(button instanceof HTMLButtonElement)) return;
  event.preventDefault();
  event.stopPropagation();
  resetProjectDeleteHold();
  const projectId = String(button.dataset.projectId || "").trim();
  if (!projectId) return;
  projectDeleteHoldState = {
    button,
    projectId,
    pointerId: Number.isFinite(event.pointerId) ? event.pointerId : null,
    startedAt: performance.now(),
    armed: false,
    frame: null,
  };
  button.setPointerCapture?.(event.pointerId);
  button.classList.add("is-hold-active");
  button.style.setProperty("--hold-progress", "0%");
  projectDeleteHoldState.frame = requestAnimationFrame(tickProjectDeleteHold);
}

function finishProjectDeleteHold(event) {
  if (!projectDeleteHoldState) return;
  event.preventDefault();
  event.stopPropagation();
  const { button, projectId } = projectDeleteHoldState;
  const releaseTarget = document.elementFromPoint(event.clientX, event.clientY);
  const releasedOnButton = Boolean(releaseTarget && button && (releaseTarget === button || button.contains(releaseTarget)));
  const shouldDelete = projectDeleteHoldState.armed === true && releasedOnButton;
  resetProjectDeleteHold();
  if (shouldDelete) deleteProjectById(projectId);
}

function cancelProjectDeleteHold(event) {
  if (!projectDeleteHoldState) return;
  event.preventDefault();
  event.stopPropagation();
  resetProjectDeleteHold();
}

function resetLayerDeleteHold() {
  if (!layerDeleteHoldState) return;
  const { button, frame, pointerId } = layerDeleteHoldState;
  if (frame) cancelAnimationFrame(frame);
  if (button) {
    button.classList.remove("is-hold-active", "is-hold-ready");
    button.style.removeProperty("--hold-progress");
    if (Number.isFinite(pointerId) && button.hasPointerCapture?.(pointerId)) {
      try {
        button.releasePointerCapture(pointerId);
      } catch {
        // Pointer capture may already be released by the browser.
      }
    }
  }
  layerDeleteHoldState = null;
}

function tickLayerDeleteHold() {
  if (!layerDeleteHoldState) return;
  const elapsed = performance.now() - layerDeleteHoldState.startedAt;
  const progress = Math.max(0, Math.min(1, elapsed / PROJECT_DELETE_HOLD_MS));
  layerDeleteHoldState.button.style.setProperty("--hold-progress", `${progress * 100}%`);
  if (progress >= 1) {
    layerDeleteHoldState.armed = true;
    layerDeleteHoldState.button.classList.add("is-hold-ready");
    layerDeleteHoldState.frame = null;
    return;
  }
  layerDeleteHoldState.frame = requestAnimationFrame(tickLayerDeleteHold);
}

function deleteLayerById(projectId, layerId) {
  const project = state.projects.find((candidate) => candidate.id === projectId);
  const location = findLibraryItemLocation(project, layerId);
  if (!location) return;
  if (location.item?.locked) return;
  location.items.splice(location.index, 1);
  if (project.activeLibraryItemId === layerId) {
    const siblingItems = location.items;
    project.activeLibraryItemId = siblingItems[Math.max(0, location.index - 1)]?.id || siblingItems[0]?.id || "";
  }
  state.openLayerBrowserMenuId = null;
  persistProjects();
  renderWorkspace();
  requestPreviewDataLayerSync();
  const layerKind = isStatisticLayerItem(layer) ? "Wertekarte" : layer.origin === "search" ? "Suchkarte" : "Karte";
  showEarthMapFeedback(`${layerKind} „${layer.title || layer.name || "Daten"}“ wurde aus dem Projekt „${project.title || "EarthMap"}“ entfernt.`);
}

function moveLibraryItem(projectId, layerId, targetSubfolderId = "") {
  const project = state.projects.find((candidate) => candidate.id === projectId);
  const location = findLibraryItemLocation(project, layerId);
  if (!project || !location || location.item?.locked) return;

  if (targetSubfolderId && !(location.folder.subfolders || []).some((subfolder) => subfolder.id === targetSubfolderId)) {
    const sharedTitle = getProjectSubfolderEntries(project).find((entry) => entry.id === targetSubfolderId)?.title || "Unterordner";
    location.folder.subfolders = Array.isArray(location.folder.subfolders) ? location.folder.subfolders : [];
    location.folder.subfolders.push(createLibrarySubfolder(sharedTitle, targetSubfolderId));
  }
  const targetItems = targetSubfolderId
    ? (location.folder.subfolders || []).find((subfolder) => subfolder.id === targetSubfolderId)?.items
    : location.folder.items;
  if (!targetItems || targetItems === location.items) return;

  const [item] = location.items.splice(location.index, 1);
  targetItems.push(item);
  project.activeLibraryItemId = item.id;
  state.openLayerBrowserMenuId = null;
  state.activeSubfolderRef = null;
  persistProjects();
  requestPreviewDataLayerSync();
  renderWorkspace();
  openLibraryItemEditor(item);
}

function getLibraryDropTargetFromElement(element) {
  const target = element instanceof Element
    ? element.closest("[data-library-drop-target='true']")
    : null;
  if (!target) return null;
  return {
    projectId: target.dataset.projectId || "",
    folderType: target.dataset.folderType || "",
    subfolderId: target.dataset.subfolderId || "",
  };
}

function isValidLibraryDropTarget(dragged, target) {
  if (!dragged || !target) return false;
  if (dragged.projectId !== target.projectId) return false;
  if (target.folderType && dragged.folderType !== target.folderType) return false;
  if (dragged.subfolderId === target.subfolderId) return false;
  return true;
}

function clearLibraryDropHighlights() {
  document.querySelectorAll(".is-drop-target, .is-drop-invalid").forEach((node) => {
    node.classList.remove("is-drop-target", "is-drop-invalid");
  });
}

function beginLibraryItemDrag(event) {
  const card = event.currentTarget;
  if (!(card instanceof HTMLElement)) return;
  const projectId = card.dataset.projectId || "";
  const layerId = card.dataset.libraryItemId || "";
  const folderType = card.dataset.folderType || "";
  const subfolderId = card.dataset.subfolderId || "";
  const project = state.projects.find((candidate) => candidate.id === projectId);
  const location = findLibraryItemLocation(project, layerId);
  if (!project || !location || location.item?.locked) {
    event.preventDefault();
    return;
  }
  state.draggedLibraryItem = { projectId, layerId, folderType, subfolderId };
  card.classList.add("is-dragging");
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", layerId);
}

function finishLibraryItemDrag(event) {
  if (event.currentTarget instanceof HTMLElement) {
    event.currentTarget.classList.remove("is-dragging");
  }
  state.draggedLibraryItem = null;
  clearLibraryDropHighlights();
}

function handleLibraryDropTargetDragOver(event) {
  const targetData = getLibraryDropTargetFromElement(event.target);
  const targetElement = event.target instanceof Element
    ? event.target.closest("[data-library-drop-target='true']")
    : null;
  if (!targetElement) return;
  const valid = isValidLibraryDropTarget(state.draggedLibraryItem, targetData);
  if (valid) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }
  clearLibraryDropHighlights();
  targetElement.classList.toggle("is-drop-target", valid);
  targetElement.classList.toggle("is-drop-invalid", Boolean(state.draggedLibraryItem) && !valid);
}

function handleLibraryDropTargetLeave(event) {
  const targetElement = event.currentTarget;
  if (!(targetElement instanceof HTMLElement)) return;
  if (event.relatedTarget instanceof Node && targetElement.contains(event.relatedTarget)) return;
  targetElement.classList.remove("is-drop-target", "is-drop-invalid");
}

function handleLibraryItemDrop(event) {
  const targetData = getLibraryDropTargetFromElement(event.target);
  if (!isValidLibraryDropTarget(state.draggedLibraryItem, targetData)) return;
  event.preventDefault();
  const dragged = state.draggedLibraryItem;
  state.draggedLibraryItem = null;
  clearLibraryDropHighlights();
  moveLibraryItem(dragged.projectId, dragged.layerId, targetData.subfolderId);
}

function setupLibraryDropTarget(element, project, folderType, subfolderId = "") {
  element.dataset.libraryDropTarget = "true";
  element.dataset.projectId = project.id;
  element.dataset.folderType = folderType;
  element.dataset.subfolderId = subfolderId;
  element.addEventListener("dragover", handleLibraryDropTargetDragOver);
  element.addEventListener("dragleave", handleLibraryDropTargetLeave);
  element.addEventListener("drop", handleLibraryItemDrop);
}

function beginLayerDeleteHold(event) {
  const button = event.currentTarget;
  if (!(button instanceof HTMLButtonElement)) return;
  event.preventDefault();
  event.stopPropagation();
  resetLayerDeleteHold();
  const projectId = String(button.dataset.projectId || "").trim();
  const layerId = String(button.dataset.layerId || "").trim();
  if (!projectId || !layerId) return;
  layerDeleteHoldState = {
    button,
    projectId,
    layerId,
    pointerId: Number.isFinite(event.pointerId) ? event.pointerId : null,
    startedAt: performance.now(),
    armed: false,
    frame: null,
  };
  button.setPointerCapture?.(event.pointerId);
  button.classList.add("is-hold-active");
  button.style.setProperty("--hold-progress", "0%");
  layerDeleteHoldState.frame = requestAnimationFrame(tickLayerDeleteHold);
}

function finishLayerDeleteHold(event) {
  if (!layerDeleteHoldState) return;
  event.preventDefault();
  event.stopPropagation();
  const { button, projectId, layerId } = layerDeleteHoldState;
  const releaseTarget = document.elementFromPoint(event.clientX, event.clientY);
  const releasedOnButton = Boolean(releaseTarget && button && (releaseTarget === button || button.contains(releaseTarget)));
  const shouldDelete = layerDeleteHoldState.armed === true && releasedOnButton;
  resetLayerDeleteHold();
  if (shouldDelete) deleteLayerById(projectId, layerId);
}

function cancelLayerDeleteHold(event) {
  if (!layerDeleteHoldState) return;
  event.preventDefault();
  event.stopPropagation();
  resetLayerDeleteHold();
}

function createProjectCardMenu(project) {
  const shell = document.createElement("div");
  shell.className = "project-card-menu-shell";

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "project-card-menu-trigger";
  trigger.setAttribute("aria-label", "Projektaktionen");
  trigger.setAttribute("aria-expanded", state.openProjectBrowserMenuId === project.id ? "true" : "false");
  trigger.innerHTML = "<span class=\"project-card-menu-dots\" aria-hidden=\"true\"></span>";
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetProjectDeleteHold();
    resetLayerDeleteHold();
    state.openLayerBrowserMenuId = null;
    state.openFolderBrowserMenuId = null;
    state.openProjectBrowserMenuId = state.openProjectBrowserMenuId === project.id ? null : project.id;
    renderProjectBrowser();
  });

  const menu = document.createElement("div");
  menu.className = "project-card-menu";
  menu.hidden = state.openProjectBrowserMenuId !== project.id;

  const propertiesButton = document.createElement("button");
  propertiesButton.type = "button";
  propertiesButton.className = "project-card-menu-action";
  propertiesButton.textContent = "Eigenschaften";
  propertiesButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    state.openProjectBrowserMenuId = null;
    setActiveProjectExclusive(project.id);
    persistProjects();
    requestProjectDataLayerSync({ forceNow: true });
    renderProjectBrowser();
    openProjectEditor(project);
  });

  const addSubfolderButton = document.createElement("button");
  addSubfolderButton.type = "button";
  addSubfolderButton.className = "project-card-menu-action";
  addSubfolderButton.textContent = "Unterordner erstellen";
  addSubfolderButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    state.openProjectBrowserMenuId = null;
    createProjectSubfolder(project);
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "project-card-menu-action project-card-menu-action-delete";
  deleteButton.textContent = "Löschen";
  deleteButton.dataset.projectId = project.id;
  deleteButton.addEventListener("pointerdown", beginProjectDeleteHold);
  deleteButton.addEventListener("pointerup", finishProjectDeleteHold);
  deleteButton.addEventListener("pointercancel", cancelProjectDeleteHold);
  deleteButton.addEventListener("lostpointercapture", cancelProjectDeleteHold);

  menu.append(propertiesButton, addSubfolderButton, deleteButton);
  shell.append(trigger, menu);
  return shell;
}

function renderProjectBrowser() {
  const browserNodes = [];
  if (!state.projects.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Noch kein Projekt angelegt. Die Erde oben ist die neutrale Startansicht.";
    browserNodes.push(empty);
  } else {
    browserNodes.push(...state.projects.map((project) => {
      const boundarySet = getActiveBoundarySet(project);
      const boundaryLayers = getLibraryFolderItems(getLibraryFolder(project, "boundary-maps"));
      const boundaryCollections = getLibraryFolderItems(getLibraryFolder(project, "boundary-collections"));
      const projectNodeId = `project:${project.id}`;
      const projectCollapsed = isBrowserNodeCollapsed(projectNodeId);
      const isActiveProject = project.id === state.activeProjectId;
      const card = document.createElement("article");
      card.className = "project-card";
      if (isActiveProject) card.classList.add("is-active");
      card.dataset.projectId = project.id;

      const row = document.createElement("div");
      row.className = "project-browser-row project-row";
      row.dataset.projectId = project.id;
      setupLibraryDropTarget(row, project, "", "");

      const visibility = document.createElement("input");
      visibility.type = "checkbox";
      visibility.className = "browser-visibility-checkbox";
      visibility.checked = isActiveProject;
      visibility.title = isActiveProject ? "Dieses Projekt deaktivieren" : "Dieses Projekt aktivieren";
      visibility.addEventListener("click", (event) => event.stopPropagation());
      visibility.addEventListener("change", () => {
        // Projektregel: Der Haken auf Projektebene ist kein Sichtbarkeitsschalter
        // für einen einzelnen Layer. Er wählt maximal ein aktives Earth-Map-
        // Projekt. Wird er entfernt, wird die gesamte darunterliegende
        // Browserstruktur deaktiviert, damit keine alten Haken unsichtbar im
        // Projekt weiterleben.
        if (!visibility.checked) {
          if (state.activeProjectId === project.id) state.activeProjectId = "";
          setProjectChildVisibility(project, false);
        } else if (visibility.checked) {
          setActiveProjectExclusive(project.id);
        }
        state.openProjectBrowserMenuId = null;
        state.openFolderBrowserMenuId = null;
        state.openLayerBrowserMenuId = null;
        resetProjectDeleteHold();
        resetLayerDeleteHold();
        persistProjects();
        requestProjectDataLayerSync({ forceNow: true });
        renderWorkspace();
      });

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "browser-tree-toggle";
      toggle.textContent = projectCollapsed ? "▸" : "▾";
      toggle.setAttribute("aria-label", `${project.title} ${projectCollapsed ? "aufklappen" : "zuklappen"}`);
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleBrowserNode(projectNodeId);
      });

      const icon = document.createElement("span");
      icon.className = "browser-row-icon browser-row-icon-project";
      icon.style.setProperty("--browser-row-icon-url", `url("${getIconifyPreviewUrl(project.iconName, project.iconColor || "#9a6419", 18)}")`);
      icon.style.color = normalizeColorValue(project.iconColor, "#9a6419") || "#9a6419";
      icon.setAttribute("aria-hidden", "true");

      const main = document.createElement("button");
      main.type = "button";
      main.className = "project-card-main";
      main.dataset.projectId = project.id;
      const title = document.createElement("strong");
      title.textContent = project.title;
      const meta = document.createElement("span");
      const totalMaps = boundaryLayers.length + boundaryCollections.length;
      const dataLayerCount = Array.isArray(project.dataLayers) ? project.dataLayers.length : 0;
      meta.textContent = [
        boundarySet?.label || "ohne Grenzgrundlage",
        `${totalMaps} Karten`,
        dataLayerCount ? `${dataLayerCount} Datenlayer` : "",
        project.status,
      ].filter(Boolean).join(" · ");
      main.append(title, meta);
      row.append(visibility, toggle, icon, main, createProjectCardMenu(project));
      card.append(row);
      if (!projectCollapsed) {
        card.append(createProjectMapTree(project));
      }
      return card;
    }));
  }
  browserNodes.push(createBrowserFooterSpacer(), createNaturalEarthArchiveCard(), createBrowserTrashRow());
  ui.projectBrowserList.replaceChildren(...browserNodes);
}

function getProjectMapFolders(project) {
  return [
    getLibraryFolder(project, "boundary-maps"),
    getLibraryFolder(project, "boundary-collections"),
  ].filter(Boolean);
}

function getProjectDirectMapItems(project) {
  const mapItems = getProjectMapFolders(project)
    .flatMap((folder) => (folder.items || []).map((item) => ({ item, folderType: folder.type })));
  const statisticItems = (project?.dataLayers || [])
    .map((item) => ({ item, folderType: "data-layers" }));
  return [...mapItems, ...statisticItems];
}

function getProjectSubfolderEntries(project) {
  const entries = new Map();
  getProjectMapFolders(project).forEach((folder) => {
    (folder.subfolders || []).forEach((subfolder) => {
      if (!entries.has(subfolder.id)) {
        entries.set(subfolder.id, { id: subfolder.id, title: subfolder.title || "Unterordner" });
      }
    });
  });
  return [...entries.values()];
}

function getProjectSubfolderItems(project, subfolderId) {
  return getProjectMapFolders(project).flatMap((folder) => {
    const subfolder = (folder.subfolders || []).find((candidate) => candidate.id === subfolderId);
    return (subfolder?.items || []).map((item) => ({ item, folderType: folder.type }));
  });
}

function setProjectChildVisibility(project, visible) {
  if (!project) return;
  // Browserregel: Wird ein Projekt deaktiviert, werden die Haken seiner
  // gesamten Baumstruktur ebenfalls entfernt. Das ist eine gespeicherte
  // Sichtbarkeitsentscheidung, kein bloßer UI-Zustand.
  getProjectMapFolders(project).forEach((folder) => {
    (folder.items || []).forEach((item) => setBrowserItemVisible(item, visible));
    (folder.subfolders || []).forEach((subfolder) => {
      (subfolder.items || []).forEach((item) => setBrowserItemVisible(item, visible));
    });
  });
  (project.dataLayers || []).forEach((layer) => setBrowserItemVisible(layer, visible));
}

function setActiveProjectExclusive(projectId = "") {
  // Browserregel: EarthMap stellt immer nur den Inhalt eines aktiven
  // Projektordners dar. Wird ein Projekt aktiviert, müssen alle Karten,
  // Unterordner und Datenlayer anderer Projekte deaktiviert werden; sonst
  // entstehen unsichtbare Konflikte zwischen Browser-Haken und Renderquelle.
  state.activeProjectId = projectId || "";
  if (!state.activeProjectId) return;
  state.projects.forEach((project) => {
    if (project.id !== state.activeProjectId) setProjectChildVisibility(project, false);
  });
}

function getNaturalEarthAdmin0ArchiveGroups() {
  const engineIndex = getNaturalEarthAdmin0EngineIndex();
  if (engineIndex?.chunks?.length) {
    const overrides = getActiveProject()?.naturalEarthOverrides || {};
    return engineIndex.chunks
      .map((entry) => {
        const archiveKey = entry.stable_id;
        const override = overrides[archiveKey] || {};
        const name = repairLegacyText(override.name || override.boundarySet?.title || entry.title || entry.provider_boundary_id || "Unbenannt");
        return {
          title: name,
          iso3: override.boundarySet?.country_iso3 || override.iso3 || entry.country_iso3 || entry.provider_boundary_id || "",
          items: [{
            archiveKey,
            name,
            type: repairLegacyText(override.boundarySet?.boundary_type || "Staat / abhängiges Gebiet"),
            iso3: override.boundarySet?.country_iso3 || override.iso3 || entry.country_iso3 || entry.provider_boundary_id || "",
            sovereign: "",
            wikidataId: override.boundarySet?.wikidata_id || override.wikidataId || entry.wikidata_id || "",
          }],
        };
      })
      .sort((a, b) => a.title.localeCompare(b.title, "de"));
  }
  const features = getNaturalEarthCountryDataset().features || [];
  const overrides = getActiveProject()?.naturalEarthOverrides || {};
  const groups = new Map();
  features.forEach((feature) => {
    const properties = feature.properties || {};
    const sovereign = repairLegacyText(properties.SOVEREIGNT || properties.ADMIN || "Unbestimmt");
    if (!groups.has(sovereign)) groups.set(sovereign, []);
    groups.get(sovereign).push(feature);
  });
  return [...groups.entries()]
    .map(([title, items]) => ({
      title,
      iso3: String(items[0]?.properties?.adm0_a3 || items[0]?.properties?.sov_a3 || "").toUpperCase(),
      items: items
        .map((feature) => {
          const properties = feature.properties || {};
          const archiveKey = getNaturalEarthAdmin0ArchiveKey(feature);
          const override = overrides[archiveKey] || {};
          return {
            archiveKey,
            name: repairLegacyText(override.name || override.boundarySet?.title || properties.NAME_EN || properties.NAME || properties.ADMIN || "Unbenannt"),
            type: repairLegacyText(override.boundarySet?.boundary_type || properties.TYPE || "Einheit"),
            iso3: override.boundarySet?.country_iso3 || override.iso3 || properties.ADM0_A3 || properties.ISO_A3 || "",
            sovereign: repairLegacyText(properties.SOVEREIGNT || ""),
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, "de")),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "de"));
}

function getNaturalEarthAdmin1ArchiveGroups() {
  const features = state.naturalEarthAdmin1Dataset?.features || [];
  const overrides = getActiveProject()?.naturalEarthOverrides || {};
  const groups = new Map();
  features.forEach((feature) => {
    const properties = feature.properties || {};
    const stateTitle = repairLegacyText(properties.admin || properties.geonunit || properties.adm0_a3 || "Unbestimmt");
    if (!groups.has(stateTitle)) groups.set(stateTitle, []);
    groups.get(stateTitle).push(feature);
  });
  return [...groups.entries()]
    .map(([title, items]) => ({
      title,
      items: items
        .map((feature) => {
          const properties = feature.properties || {};
          const archiveKey = getNaturalEarthAdmin1ArchiveKey(feature);
          const override = overrides[archiveKey] || {};
          return {
            archiveKey,
            name: repairLegacyText(override.name || override.boundarySet?.title || properties.name_de || properties.name || properties.name_en || properties.adm1_code || "Unbenannt"),
            type: repairLegacyText(override.boundarySet?.boundary_type || properties.type || properties.type_en || "Gliedstaat / Provinz"),
            iso3: override.boundarySet?.country_iso3 || override.iso3 || properties.adm0_a3 || properties.sov_a3 || "",
            code: properties.iso_3166_2 || properties.adm1_code || "",
            wikidataId: override.boundarySet?.wikidata_id || override.wikidataId || properties.wikidataid || "",
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, "de")),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "de"));
}

function getNaturalEarthAdmin1ArchiveItemsForState(stateTitle) {
  if (!state.naturalEarthAdmin1Dataset) return [];
  const stateIso3 = getNaturalEarthAdmin0EngineIndex()?.chunks
    ?.find((entry) => repairLegacyText(entry.title || "") === stateTitle)?.country_iso3 || "";
  const matchingGroup = getNaturalEarthAdmin1ArchiveGroups().find((group) => (
    group.title === stateTitle || (stateIso3 && group.iso3 === stateIso3)
  ));
  return matchingGroup?.items || [];
}

function getNaturalEarthAdmin2ArchiveGroups() {
  const features = state.naturalEarthAdmin2Dataset?.features || [];
  const overrides = getActiveProject()?.naturalEarthOverrides || {};
  const groups = new Map();
  features.forEach((feature) => {
    const properties = feature.properties || {};
    const stateTitle = repairLegacyText(properties.admin || properties.geonunit || properties.adm0_a3 || properties.ADM0_A3 || "Unbestimmt");
    if (!groups.has(stateTitle)) groups.set(stateTitle, []);
    groups.get(stateTitle).push(feature);
  });
  return [...groups.entries()]
    .map(([title, items]) => ({
      title,
      iso3: String(items[0]?.properties?.adm0_a3 || items[0]?.properties?.ADM0_A3 || "").toUpperCase(),
      items: items
        .map((feature) => {
          const properties = feature.properties || {};
          const archiveKey = getNaturalEarthAdmin2ArchiveKey(feature);
          const override = overrides[archiveKey] || {};
          return {
            archiveKey,
            name: repairLegacyText(override.name || override.boundarySet?.title || properties.name_de || properties.NAME_DE || properties.name || properties.NAME || properties.name_en || properties.NAME_EN || properties.adm2_code || properties.ADM2_CODE || "Unbenannt"),
            type: repairLegacyText(override.boundarySet?.boundary_type || properties.type || properties.TYPE || properties.type_en || properties.TYPE_EN || "County / Kreis"),
            iso3: override.boundarySet?.country_iso3 || override.iso3 || properties.adm0_a3 || properties.ADM0_A3 || "",
            code: properties.adm2_code || properties.ADM2_CODE || properties.fips || properties.FIPS || "",
            parentCode: properties.iso_3166_2 || properties.ISO_3166_2 || properties.ziselin_parent_admin1_code || "",
            wikidataId: override.boundarySet?.wikidata_id || override.wikidataId || properties.wikidataid || properties.WIKIDATAID || "",
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name, "de")),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "de"));
}

function getNaturalEarthAdmin2ArchiveItemsForState(stateTitle) {
  if (!state.naturalEarthAdmin2Dataset) return [];
  const stateIso3 = getNaturalEarthAdmin0EngineIndex()?.chunks
    ?.find((entry) => repairLegacyText(entry.title || "") === stateTitle)?.country_iso3 || "";
  const matchingGroup = getNaturalEarthAdmin2ArchiveGroups().find((group) => (
    group.title === stateTitle || (stateIso3 && group.iso3 === stateIso3)
  ));
  return matchingGroup?.items || [];
}

function getProviderArchiveDatasetId(provider, iso3, adm) {
  return `provider:${normalizeProviderBoundaryProvider(provider)}:${String(iso3 || "").toUpperCase()}:${String(adm || "").toUpperCase()}`;
}

function parseProviderArchiveDatasetId(datasetId = "") {
  const match = String(datasetId || "").match(/^provider:([^:]+):([A-Z]{3}):(ADM\d)$/i);
  if (!match) return null;
  return {
    provider: normalizeProviderBoundaryProvider(match[1]),
    iso3: match[2].toUpperCase(),
    adm: match[3].toUpperCase(),
  };
}

function getProviderArchiveFolderLabel(adm) {
  const normalizedAdm = String(adm || "").toUpperCase();
  if (normalizedAdm === "ADM2") return "Regierungsbezirke / Zwischenebene";
  if (normalizedAdm === "ADM3") return "Landkreise / kreisfreie Städte";
  if (normalizedAdm === "ADM4") return "Gemeinden / lokale Ebene";
  if (normalizedAdm === "ADM5") return "Ortsteile / feinste Ebene";
  return normalizedAdm || "Provider-Boundaries";
}

function getProviderArchiveDataset(provider, iso3, adm) {
  const cacheKey = getProviderBoundaryKey(provider, iso3, adm);
  return state.providerBoundaryDatasetCache.get(cacheKey) || null;
}

function getProviderArchiveItems(provider, iso3, adm) {
  const dataset = getProviderArchiveDataset(provider, iso3, adm);
  const overrides = getActiveProject()?.naturalEarthOverrides || {};
  return (dataset?.features || [])
    .map((feature) => {
      const properties = feature.properties || {};
      const archiveKey = getProviderBoundaryArchiveKey(feature);
      const override = overrides[archiveKey] || {};
      return {
        archiveKey,
        name: repairLegacyText(override.name || override.boundarySet?.title || getProviderBoundaryFeatureName(feature)),
        type: repairLegacyText(override.boundarySet?.boundary_type || properties.type || properties.type_en || getProviderBoundaryFeatureAdminLevel(feature)),
        iso3: override.boundarySet?.country_iso3 || override.iso3 || getProviderBoundaryFeatureCountryIso3(feature),
        code: properties.shapeISO || properties.ziselin_provider_boundary_id || properties.shapeID || "",
        parentCode: properties.ziselin_parent_id || "",
        wikidataId: override.boundarySet?.wikidata_id || override.wikidataId || properties.wikidataid || "",
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name, "de"));
}

function getProviderBoundaryArchiveKey(feature) {
  return String(feature?.stable_id || feature?.id || feature?.properties?.ziselin_boundary_set_stable_id || feature?.properties?.ziselin_provider_boundary_id || feature?.properties?.shapeID || "");
}

function providerBoundaryFeatureHasArchiveKey(feature, archiveKey) {
  const normalizedKey = String(archiveKey || "");
  if (!feature || !normalizedKey) return false;
  const properties = feature.properties || {};
  const directKeys = [
    getProviderBoundaryArchiveKey(feature),
    feature.stable_id,
    feature.id,
    feature.version_id,
    feature.provider_boundary_id,
    properties.ziselin_boundary_set_stable_id,
    properties.ziselin_provider_boundary_id,
    properties.shapeID,
  ];
  const mergedKeys = [
    ...(Array.isArray(properties.ziselin_merged_stable_ids) ? properties.ziselin_merged_stable_ids : []),
    ...(Array.isArray(properties.ziselin_merged_version_ids) ? properties.ziselin_merged_version_ids : []),
    ...(Array.isArray(properties.ziselin_merged_provider_boundary_ids) ? properties.ziselin_merged_provider_boundary_ids : []),
    ...(Array.isArray(feature.merged_stable_ids) ? feature.merged_stable_ids : []),
    ...(Array.isArray(feature.merged_provider_boundary_ids) ? feature.merged_provider_boundary_ids : []),
  ];
  return [...directKeys, ...mergedKeys].some((key) => String(key || "") === normalizedKey);
}

function findProviderBoundaryFeatureByArchiveKey(provider, iso3, adm, archiveKey) {
  const config = getProviderBoundaryConfig(provider, iso3, adm);
  const normalizedKey = String(archiveKey || "");
  if (!config || !normalizedKey) return null;
  const cacheKey = getProviderBoundaryKey(config.provider, config.iso3, config.adm);
  const chunk = state.providerBoundaryChunkCache.get(cacheKey);
  const chunkMatch = (chunk?.features || []).find((feature) => providerBoundaryFeatureHasArchiveKey(feature, normalizedKey));
  if (chunkMatch) return chunkMatch;
  const dataset = getProviderArchiveDataset(config.provider, config.iso3, config.adm);
  return (dataset?.features || []).find((feature) => providerBoundaryFeatureHasArchiveKey(feature, normalizedKey)) || null;
}

function createProviderArchiveItemDefaults(datasetId, feature) {
  const parsed = parseProviderArchiveDatasetId(datasetId);
  const properties = feature?.properties || {};
  const archiveKey = getProviderBoundaryArchiveKey(feature);
  const title = getProviderBoundaryFeatureName(feature);
  const iso3 = getProviderBoundaryFeatureCountryIso3(feature) || parsed?.iso3 || "";
  const adm = getProviderBoundaryFeatureAdminLevel(feature) || parsed?.adm || "";
  const provider = parsed?.provider || getProviderBoundaryFeatureProvider(feature) || "provider";
  const providerId = properties.ziselin_provider_boundary_id || properties.shapeID || archiveKey;
  const wikidataId = normalizeWikidataId(feature?.wikidata_id || properties.wikidataid || "");
  const versionId = feature?.version_id || `${archiveKey}@${provider}-current-reference`;
  const validFrom = feature?.valid_from || properties.valid_from || (properties.ziselin_boundary_year_represented ? `${properties.ziselin_boundary_year_represented}-01-01` : "");
  const sourceLabel = provider === "geoboundaries" ? "geoBoundaries / ursprüngliche Quelle" : provider;
  return normalizeLibraryItem({
    id: archiveKey,
    kind: "boundary-map",
    name: title,
    source: provider === "geoboundaries" ? "geoBoundaries" : provider,
    iso3,
    wikidataId,
    adminLevel: adm,
    detail: adm,
    license: provider === "geoboundaries" ? "quellspezifisch" : "",
    sourceUrl: getProviderBoundaryScriptBase(getProviderBoundaryConfig(provider, iso3, adm) || {}) + "index.json",
    importedAt: "system-archive",
    temporalCoverage: {
      label: validFrom ? `gültig ab ${validFrom}` : "gegenwärtiger Referenzdatensatz",
      from: validFrom,
      to: feature?.valid_to || properties.valid_to || "",
    },
    display: {
      visible: true,
      color: "",
      outlineColor: DEFAULT_LAYER_OUTLINE_COLOR,
    },
    geometryRef: {
      provider: "provider-boundary-archive",
      dataset: datasetId,
      archiveKey,
    },
    boundarySet: {
      id: archiveKey,
      stable_id: archiveKey,
      version_id: versionId,
      title,
      schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
      provider: provider === "geoboundaries" ? "geoBoundaries" : provider,
      provider_boundary_id: String(providerId || ""),
      boundary_type: "administrative",
      country_iso3: iso3,
      admin_level: adm,
      wikidata_id: wikidataId,
      review_status: "imported",
      year_represented: properties.ziselin_boundary_year_represented || "",
      valid_from: validFrom,
      valid_to: feature?.valid_to || properties.valid_to || null,
      valid_precision: validFrom ? "year" : "unknown",
      temporal_status: "current_reference",
      temporal_note: "Provider-Boundary aus normalisiertem EarthMap-Engine-Bestand. Fachliche Gültigkeit bleibt über Quelle und Metadaten prüfbar.",
      type: "administrative_unit",
      rank: Number(String(adm).replace("ADM", "")) + 1 || 3,
      sovereignty_status: "non_sovereign",
      relation_to_parent: "administrative_subdivision",
      parent_id: properties.ziselin_parent_id || iso3,
      geometry_scope: "core_territory",
      data_binding: createBoundaryDataBindingDefaults(),
      source: {
        label: sourceLabel,
        url: "",
        accessed_at: "",
        note: properties.ziselin_source_update_date || "",
      },
      license: {
        id: "source-specific",
        label: provider === "geoboundaries" ? "Quelle laut geoBoundaries-Metadaten" : "",
        url: "",
        detail: "",
        compatibility: {
          wikimedia: false,
          openstreetmap: false,
          attribution_required: true,
        },
      },
      features: feature?.geometry ? [{
        id: archiveKey,
        stable_id: archiveKey,
        version_id: versionId,
        name: title,
        wikidata_id: wikidataId,
        parent_id: properties.ziselin_parent_id || iso3,
        rank: Number(String(adm).replace("ADM", "")) + 1 || 3,
        valid_from: validFrom,
        valid_to: feature?.valid_to || properties.valid_to || null,
        valid_precision: validFrom ? "year" : "unknown",
        temporal_status: "current_reference",
        properties: { ...properties, ziselin_archive_type: adm },
        geometry: feature.geometry,
      }] : [],
    },
    locked: true,
  });
}

function getNaturalEarthAdmin0ArchiveKey(feature) {
  const properties = feature?.properties || {};
  const raw = properties.ADM0_A3 || properties.ISO_A3 || properties.ADM0_A3_US || properties.NAME || properties.ADMIN || "";
  return `natural-earth:10m:admin0:${slugifyBoundaryId(raw, "admin0")}`;
}

function getNaturalEarthAdmin1ArchiveKey(feature) {
  if (feature?.stable_id) return feature.stable_id;
  const properties = feature?.properties || {};
  const raw = properties.iso_3166_2 || properties.adm1_code || properties.name || properties.name_en || "";
  return `natural-earth:10m:admin1:${slugifyBoundaryId(raw, "admin1")}`;
}

function findNaturalEarthAdmin0FeatureByArchiveKey(archiveKey) {
  const loadedEngineFeature = getLoadedNaturalEarthAdmin0EngineFeatures()
    .find((feature) => getNaturalEarthAdmin0ArchiveKey(feature) === archiveKey);
  if (loadedEngineFeature) return loadedEngineFeature;
  return (getNaturalEarthCountryDataset().features || []).find((feature) => getNaturalEarthAdmin0ArchiveKey(feature) === archiveKey) || null;
}

function findNaturalEarthAdmin1FeatureByArchiveKey(archiveKey) {
  for (const dataset of state.naturalEarthAdmin1CountryChunkCache.values()) {
    const match = (dataset?.features || []).find((feature) => getNaturalEarthAdmin1ArchiveKey(feature) === archiveKey);
    if (match) return match;
  }
  const features = state.naturalEarthAdmin1Dataset?.features || window.EarthMapNaturalEarthAdmin1Metadata10m?.features || [];
  return features.find((feature) => getNaturalEarthAdmin1ArchiveKey(feature) === archiveKey) || null;
}

function getNaturalEarthAdmin2ArchiveKey(feature) {
  return String(feature?.stable_id || feature?.id || feature?.properties?.adm2_code || feature?.properties?.ADM2_CODE || "");
}

function findNaturalEarthAdmin2FeatureByArchiveKey(archiveKey) {
  for (const dataset of state.naturalEarthAdmin2CountryChunkCache.values()) {
    const match = (dataset?.features || []).find((feature) => getNaturalEarthAdmin2ArchiveKey(feature) === archiveKey);
    if (match) return match;
  }
  const features = state.naturalEarthAdmin2Dataset?.features || [];
  return features.find((feature) => getNaturalEarthAdmin2ArchiveKey(feature) === archiveKey) || null;
}

function getNaturalEarthArchiveFeature(datasetId, archiveKey) {
  const providerDataset = parseProviderArchiveDatasetId(datasetId);
  if (providerDataset) {
    return findProviderBoundaryFeatureByArchiveKey(providerDataset.provider, providerDataset.iso3, providerDataset.adm, archiveKey);
  }
  if (datasetId === "admin_2_counties") return findNaturalEarthAdmin2FeatureByArchiveKey(archiveKey);
  if (datasetId === "admin_1_states_provinces") return findNaturalEarthAdmin1FeatureByArchiveKey(archiveKey);
  return findNaturalEarthAdmin0FeatureByArchiveKey(archiveKey);
}

function createNaturalEarthArchiveItemDefaults(datasetId, feature) {
  if (parseProviderArchiveDatasetId(datasetId)) return createProviderArchiveItemDefaults(datasetId, feature);
  const properties = feature?.properties || {};
  const isAdmin2 = datasetId === "admin_2_counties";
  const isAdmin1 = datasetId === "admin_1_states_provinces";
  const archiveKey = isAdmin2 ? getNaturalEarthAdmin2ArchiveKey(feature) : isAdmin1 ? getNaturalEarthAdmin1ArchiveKey(feature) : getNaturalEarthAdmin0ArchiveKey(feature);
  const title = isAdmin2
    ? repairLegacyText(properties.name_de || properties.NAME_DE || properties.name || properties.NAME || properties.name_en || properties.NAME_EN || properties.adm2_code || properties.ADM2_CODE || "Unbenannt")
    : isAdmin1
    ? repairLegacyText(properties.name_de || properties.name || properties.name_en || properties.adm1_code || "Unbenannt")
    : repairLegacyText(properties.NAME_EN || properties.NAME || properties.ADMIN || "Unbenannt");
  const iso3 = isAdmin2
    ? String(properties.adm0_a3 || properties.ADM0_A3 || properties.sov_a3 || properties.SOV_A3 || "").toUpperCase()
    : isAdmin1
    ? String(properties.adm0_a3 || properties.sov_a3 || "").toUpperCase()
    : String(properties.ADM0_A3 || properties.ISO_A3 || "").toUpperCase();
  const providerId = isAdmin2
    ? properties.adm2_code || properties.ADM2_CODE || properties.fips || properties.FIPS || archiveKey
    : isAdmin1
    ? properties.iso_3166_2 || properties.adm1_code || archiveKey
    : properties.ADM0_A3 || properties.ISO_A3 || archiveKey;
  const wikidataId = normalizeWikidataId(isAdmin2 ? properties.wikidataid || properties.WIKIDATAID : isAdmin1 ? properties.wikidataid : properties.WIKIDATAID);
  const typeLabel = isAdmin2
    ? repairLegacyText(properties.type || properties.TYPE || properties.type_en || properties.TYPE_EN || "County / Kreis")
    : isAdmin1
    ? repairLegacyText(properties.type || properties.type_en || "Gliedstaat / Provinz")
    : repairLegacyText(properties.TYPE || "Staat / abhängiges Gebiet");
  const rank = isAdmin2 ? 3 : isAdmin1 ? 2 : 1;
  const versionId = `${archiveKey}@natural-earth-10m-reference`;
  return normalizeLibraryItem({
    id: archiveKey,
    kind: "boundary-map",
    name: title,
    source: "Natural Earth",
    iso3,
    wikidataId,
    adminLevel: isAdmin2 ? "ADM2" : isAdmin1 ? "ADM1" : "ADM0",
    detail: "10m",
    license: "Public Domain",
    sourceUrl: isAdmin1
      ? `${EARTHMAP_ENGINE_ADMIN1_BASE}index.json`
      : isAdmin2
        ? `${EARTHMAP_ENGINE_ADMIN2_BASE}index.json`
      : `${EARTHMAP_ENGINE_ADMIN0_BASE}index.json`,
    importedAt: "system-archive",
    temporalCoverage: {
      label: "gegenwärtiger Natural-Earth-Datensatz",
      from: "",
      to: "",
    },
    display: {
      visible: true,
      color: "",
      outlineColor: DEFAULT_LAYER_OUTLINE_COLOR,
    },
    geometryRef: {
      provider: "natural-earth-archive",
      dataset: datasetId,
      archiveKey,
    },
    boundarySet: {
      id: archiveKey,
      stable_id: archiveKey,
      version_id: versionId,
      title,
      schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
      provider: "Natural Earth",
      provider_boundary_id: String(providerId || ""),
      boundary_type: "administrative",
      country_iso3: iso3,
      admin_level: isAdmin2 ? "ADM2" : isAdmin1 ? "ADM1" : "ADM0",
      wikidata_id: wikidataId,
      review_status: "imported",
      year_represented: "",
      valid_from: "",
      valid_to: null,
      valid_precision: "unknown",
      temporal_status: "undated_reference",
      temporal_note: "Natural Earth wird hier als moderne Referenzgeometrie geführt. Die fachliche Gültigkeit muss bei Bedarf nach Quelle und Zeitraum präzisiert werden.",
      type: isAdmin2 ? "administrative_unit" : isAdmin1 ? "constituent_state" : "state",
      rank,
      sovereignty_status: (isAdmin1 || isAdmin2) ? "non_sovereign" : "",
      relation_to_parent: (isAdmin1 || isAdmin2) ? "administrative_subdivision" : "none",
      parent_id: isAdmin2 ? String(properties.iso_3166_2 || properties.ISO_3166_2 || properties.ziselin_parent_admin1_code || iso3 || "") : isAdmin1 ? iso3 : "",
      geometry_scope: "core_territory",
      data_binding: createBoundaryDataBindingDefaults(),
      source: {
        label: "Natural Earth",
        url: "https://www.naturalearthdata.com/",
        accessed_at: "",
      },
      license: {
        id: "public-domain",
        label: "Public Domain",
        url: "https://www.naturalearthdata.com/about/terms-of-use/",
        detail: "Natural Earth public domain map data.",
        compatibility: {
          wikimedia: true,
          openstreetmap: true,
          attribution_required: false,
        },
      },
      features: feature?.geometry ? [{
        id: archiveKey,
        stable_id: archiveKey,
        version_id: versionId,
        name: title,
        wikidata_id: wikidataId,
        parent_id: isAdmin2 ? String(properties.iso_3166_2 || properties.ISO_3166_2 || properties.ziselin_parent_admin1_code || iso3 || "") : isAdmin1 ? iso3 : "",
        rank,
        valid_from: "",
        valid_to: null,
        valid_precision: "unknown",
        temporal_status: "undated_reference",
        properties: { ...properties, ziselin_archive_type: typeLabel },
        geometry: feature.geometry,
      }] : [],
    },
    locked: true,
  });
}

function getEditableNaturalEarthArchiveItem(datasetId, archiveKey) {
  const project = getActiveProject();
  const feature = getNaturalEarthArchiveFeature(datasetId, archiveKey);
  if (!feature) return null;
  const defaults = createNaturalEarthArchiveItemDefaults(datasetId, feature);
  if (!project) return defaults;
  project.naturalEarthOverrides = project.naturalEarthOverrides || {};
  const existing = project.naturalEarthOverrides[archiveKey] || {};
  const merged = normalizeLibraryItem({
    ...defaults,
    ...existing,
    display: { ...(defaults.display || {}), ...(existing.display || {}) },
    temporalCoverage: { ...(defaults.temporalCoverage || {}), ...(existing.temporalCoverage || {}) },
    geometryRef: { ...(defaults.geometryRef || {}), ...(existing.geometryRef || {}) },
    boundarySet: {
      ...(defaults.boundarySet || {}),
      ...(existing.boundarySet || {}),
      source: { ...(defaults.boundarySet?.source || {}), ...(existing.boundarySet?.source || {}) },
      license: {
        ...(defaults.boundarySet?.license || {}),
        ...(existing.boundarySet?.license || {}),
        compatibility: {
          ...(defaults.boundarySet?.license?.compatibility || {}),
          ...(existing.boundarySet?.license?.compatibility || {}),
        },
      },
      features: defaults.boundarySet?.features || [],
    },
  });
  project.naturalEarthOverrides[archiveKey] = merged;
  return merged;
}

function getNaturalEarthArchiveGroups(datasetId) {
  if (datasetId === "admin_2_counties") return getNaturalEarthAdmin2ArchiveGroups();
  if (datasetId === "admin_1_states_provinces") return getNaturalEarthAdmin1ArchiveGroups();
  if (datasetId === "admin_0_countries") return getNaturalEarthAdmin0ArchiveGroups();
  return [];
}

function createProviderArchiveFolderNode({ groupNodeId, iso3, provider, adm }) {
  const config = getProviderBoundaryConfig(provider, iso3, adm);
  if (!config) return null;
  const datasetId = getProviderArchiveDatasetId(config.provider, config.iso3, config.adm);
  const nodeId = `${groupNodeId}:provider:${config.provider}:${config.iso3}:${config.adm}`;
  const collapsed = isArchiveBrowserNodeCollapsed(nodeId);
  const dataset = getProviderArchiveDataset(config.provider, config.iso3, config.adm);
  const items = getProviderArchiveItems(config.provider, config.iso3, config.adm);
  const fragment = document.createDocumentFragment();

  const folderRow = document.createElement("div");
  folderRow.className = "project-browser-row archive-state-folder-row archive-provider-folder-row";
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "browser-tree-toggle";
  toggle.textContent = collapsed ? "▸" : "▾";
  toggle.setAttribute("aria-label", `${getProviderArchiveFolderLabel(config.adm)} ${collapsed ? "aufklappen" : "zuklappen"}`);
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleArchiveBrowserNode(nodeId);
  });
  const icon = document.createElement("span");
  icon.className = "browser-row-icon browser-row-icon-subfolder";
  icon.setAttribute("aria-hidden", "true");
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "project-card-main";
  copy.addEventListener("click", (event) => {
    event.preventDefault();
    toggleArchiveBrowserNode(nodeId);
  });
  const title = document.createElement("strong");
  title.textContent = getProviderArchiveFolderLabel(config.adm);
  const meta = document.createElement("span");
  if (state.providerBoundaryIndexPromises.has(getProviderBoundaryKey(config.provider, config.iso3, config.adm)) && !dataset) {
    meta.textContent = `${config.provider} · wird geladen …`;
  } else if (dataset) {
    meta.textContent = `${config.provider} · ${config.adm} · ${items.length} Einheiten`;
  } else {
    meta.textContent = `${config.provider} · ${config.adm} · zum Laden öffnen`;
  }
  copy.append(title, meta);
  folderRow.append(document.createElement("span"), toggle, icon, copy);
  fragment.append(folderRow);

  if (!collapsed) {
    const itemList = document.createElement("div");
    itemList.className = "archive-state-item-list archive-provider-item-list";
    if (!dataset) {
      const loadingRow = document.createElement("div");
      loadingRow.className = "project-browser-row archive-state-item-row archive-loading-row";
      const loadingCopy = document.createElement("div");
      loadingCopy.className = "project-card-main";
      const progress = getProviderBoundaryLoadProgress(config.provider, config.iso3, config.adm);
      const loadingTitle = document.createElement("strong");
      loadingTitle.textContent = `${getProviderArchiveFolderLabel(config.adm)} werden geladen …`;
      const loadingMeta = document.createElement("span");
      loadingMeta.textContent = [
        config.provider,
        config.iso3,
        config.adm,
        progress?.label ? `${progress.label} · ${progress.value}%` : "Index wird vorbereitet",
      ].filter(Boolean).join(" · ");
      const progressBar = document.createElement("div");
      progressBar.className = "archive-load-progress";
      progressBar.setAttribute("role", "progressbar");
      progressBar.setAttribute("aria-valuemin", "0");
      progressBar.setAttribute("aria-valuemax", "100");
      progressBar.setAttribute("aria-valuenow", String(progress?.value || 12));
      const progressFill = document.createElement("span");
      progressFill.style.width = `${progress?.value || 12}%`;
      progressBar.append(progressFill);
      loadingCopy.append(loadingTitle, loadingMeta);
      loadingCopy.append(progressBar);
      loadingRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), loadingCopy);
      itemList.append(loadingRow);
    } else if (!items.length) {
      const emptyRow = document.createElement("div");
      emptyRow.className = "project-browser-row archive-state-item-row archive-loading-row";
      const emptyCopy = document.createElement("div");
      emptyCopy.className = "project-card-main";
      const emptyTitle = document.createElement("strong");
      emptyTitle.textContent = "Keine Einheiten hinterlegt";
      const emptyMeta = document.createElement("span");
      emptyMeta.textContent = `${config.provider} · ${config.iso3} · ${config.adm}`;
      emptyCopy.append(emptyTitle, emptyMeta);
      emptyRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), emptyCopy);
      itemList.append(emptyRow);
    } else {
      items.forEach((item) => {
        const itemRow = document.createElement("div");
        itemRow.className = "project-browser-row archive-state-item-row";
        itemRow.classList.toggle("is-active", state.editorMode === "archive-object" && state.activeEditorItemId === item.archiveKey);
        const itemIcon = document.createElement("span");
        itemIcon.className = "browser-row-icon browser-row-icon-layers";
        itemIcon.setAttribute("aria-hidden", "true");
        const itemCopy = document.createElement("button");
        itemCopy.type = "button";
        itemCopy.className = "project-card-main";
        itemCopy.addEventListener("click", async (event) => {
          event.preventDefault();
          await openNaturalEarthArchiveItemEditor(datasetId, item.archiveKey);
        });
        const itemTitle = document.createElement("strong");
        itemTitle.textContent = item.name;
        const itemMeta = document.createElement("span");
        itemMeta.textContent = [item.type, item.code, item.iso3, item.wikidataId].filter(Boolean).join(" · ");
        itemCopy.append(itemTitle, itemMeta);
        itemRow.append(document.createElement("span"), document.createElement("span"), itemIcon, itemCopy);
        itemList.append(itemRow);
      });
    }
    fragment.append(itemList);
  }

  return fragment;
}

function createNaturalEarthArchiveCard() {
  const archiveNodeId = `archive:${NATURAL_EARTH_ARCHIVE_ID}`;
  const archiveCollapsed = isArchiveBrowserNodeCollapsed(archiveNodeId);
  const groups = getNaturalEarthArchiveGroups("admin_0_countries");
  const featureCount = groups.reduce((sum, group) => sum + group.items.length, 0);

  const card = document.createElement("article");
  card.className = "project-card archive-browser-card";

  const row = document.createElement("div");
  row.className = "project-browser-row archive-browser-row";

  const checkboxSpacer = document.createElement("span");
  checkboxSpacer.className = "browser-visibility-checkbox browser-visibility-spacer";
  checkboxSpacer.setAttribute("aria-hidden", "true");

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "browser-tree-toggle";
  toggle.textContent = archiveCollapsed ? "▸" : "▾";
  toggle.setAttribute("aria-label", `Natural-Earth-Archiv ${archiveCollapsed ? "aufklappen" : "zuklappen"}`);
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleArchiveBrowserNode(archiveNodeId);
  });

  const icon = document.createElement("span");
  icon.className = "browser-row-icon browser-row-icon-archive";
  icon.setAttribute("aria-hidden", "true");

  const main = document.createElement("button");
  main.type = "button";
  main.className = "project-card-main";
  main.addEventListener("click", (event) => {
    event.preventDefault();
    toggleArchiveBrowserNode(archiveNodeId);
  });
  const title = document.createElement("strong");
  title.textContent = "Archiv";
  const meta = document.createElement("span");
  meta.textContent = `Natural Earth · ${NATURAL_EARTH_ARCHIVE_DATASETS.length} Datensätze · ${groups.length} Staatsordner · ${featureCount} Einheiten`;
  main.append(title, meta);
  row.append(checkboxSpacer, toggle, icon, main);
  card.append(row);

  if (!archiveCollapsed) {
    const tree = document.createElement("div");
    tree.className = "project-layer-tree archive-browser-tree";

    const datasetList = document.createElement("div");
    datasetList.className = "archive-dataset-list";
    NATURAL_EARTH_ARCHIVE_DATASETS
      .filter((dataset) => !["admin_1_states_provinces", "admin_2_counties"].includes(dataset.id))
      .forEach((dataset) => {
      const datasetNodeId = `archive:${NATURAL_EARTH_ARCHIVE_ID}:dataset:${dataset.id}`;
      const isGroupedUnitDataset = dataset.id === "admin_0_countries";
      const datasetCollapsed = isArchiveBrowserNodeCollapsed(datasetNodeId);
      const datasetGroups = getNaturalEarthArchiveGroups(dataset.id);
      const datasetFeatureCount = datasetGroups.reduce((sum, group) => sum + group.items.length, 0);
      const datasetRow = document.createElement("div");
      datasetRow.className = "project-browser-row archive-dataset-row";
      if (isGroupedUnitDataset) datasetRow.classList.add("archive-dataset-row-folder");

      const datasetToggle = document.createElement("button");
      datasetToggle.type = "button";
      datasetToggle.className = "browser-tree-toggle";
      datasetToggle.textContent = isGroupedUnitDataset ? (datasetCollapsed ? "▸" : "▾") : "";
      datasetToggle.disabled = !isGroupedUnitDataset;
      datasetToggle.setAttribute("aria-label", `${dataset.label} ${datasetCollapsed ? "aufklappen" : "zuklappen"}`);
      datasetToggle.addEventListener("click", (event) => {
        if (!isGroupedUnitDataset) return;
        event.preventDefault();
        event.stopPropagation();
        toggleArchiveBrowserNode(datasetNodeId);
      });

      const datasetIcon = document.createElement("span");
      datasetIcon.className = "browser-row-icon browser-row-icon-dataset";
      datasetIcon.setAttribute("aria-hidden", "true");
      const copy = isGroupedUnitDataset ? document.createElement("button") : document.createElement("div");
      copy.className = "project-card-main";
      if (isGroupedUnitDataset) {
        copy.type = "button";
        copy.addEventListener("click", (event) => {
          event.preventDefault();
          toggleArchiveBrowserNode(datasetNodeId);
        });
      }
      const datasetTitle = document.createElement("strong");
      datasetTitle.textContent = dataset.label;
      const datasetMeta = document.createElement("span");
      datasetMeta.textContent = isGroupedUnitDataset && (datasetFeatureCount || dataset.id === "admin_0_countries")
        ? [dataset.detail, `${datasetGroups.length} Staatsordner`, `${datasetFeatureCount} Einheiten`, dataset.status].join(" · ")
        : [dataset.detail, dataset.status].join(" · ");
      copy.append(datasetTitle, datasetMeta);
      datasetRow.append(document.createElement("span"), datasetToggle, datasetIcon, copy);
      datasetList.append(datasetRow);

      if (isGroupedUnitDataset && !datasetCollapsed) {
        const groupList = document.createElement("div");
        groupList.className = "archive-state-folder-list";
        datasetGroups.forEach((group) => {
          const groupNodeId = `archive:${NATURAL_EARTH_ARCHIVE_ID}:dataset:${dataset.id}:state:${group.title}`;
          const admin1NodeId = `${groupNodeId}:admin1:${group.title}`;
          const groupCollapsed = isArchiveBrowserNodeCollapsed(groupNodeId);
          const groupRow = document.createElement("div");
          groupRow.className = "project-browser-row archive-state-folder-row";
          const groupToggle = document.createElement("button");
          groupToggle.type = "button";
          groupToggle.className = "browser-tree-toggle";
          groupToggle.textContent = groupCollapsed ? "▸" : "▾";
          groupToggle.setAttribute("aria-label", `${group.title} ${groupCollapsed ? "aufklappen" : "zuklappen"}`);
          groupToggle.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            toggleArchiveBrowserNode(groupNodeId);
          });
          const groupIcon = document.createElement("span");
          groupIcon.className = "browser-row-icon browser-row-icon-subfolder";
          groupIcon.setAttribute("aria-hidden", "true");
          const groupCopy = document.createElement("button");
          groupCopy.type = "button";
          groupCopy.className = "project-card-main";
          groupCopy.addEventListener("click", (event) => {
            event.preventDefault();
            toggleArchiveBrowserNode(groupNodeId);
          });
          const groupTitle = document.createElement("strong");
          groupTitle.textContent = group.title;
          const groupMeta = document.createElement("span");
          groupMeta.textContent = `${group.items.length} Einheiten`;
          groupCopy.append(groupTitle, groupMeta);
          groupRow.append(document.createElement("span"), groupToggle, groupIcon, groupCopy);
          groupList.append(groupRow);

          if (!groupCollapsed) {
            const itemList = document.createElement("div");
            itemList.className = "archive-state-item-list";
            group.items.forEach((item) => {
              const itemRow = document.createElement("div");
              itemRow.className = "project-browser-row archive-state-item-row";
              itemRow.classList.toggle("is-active", state.editorMode === "archive-object" && state.activeEditorItemId === item.archiveKey);
              const itemIcon = document.createElement("span");
              itemIcon.className = "browser-row-icon browser-row-icon-layers";
              itemIcon.setAttribute("aria-hidden", "true");
              const itemCopy = document.createElement("button");
              itemCopy.type = "button";
              itemCopy.className = "project-card-main";
              itemCopy.addEventListener("click", (event) => {
                event.preventDefault();
                openNaturalEarthArchiveItemEditor("admin_0_countries", item.archiveKey);
              });
              const itemTitle = document.createElement("strong");
              itemTitle.textContent = item.name;
              const itemMeta = document.createElement("span");
              itemMeta.textContent = [item.type, item.code, item.iso3, item.wikidataId].filter(Boolean).join(" · ");
              itemCopy.append(itemTitle, itemMeta);
              itemRow.append(document.createElement("span"), document.createElement("span"), itemIcon, itemCopy);
              itemList.append(itemRow);
            });
            groupList.append(itemList);

            const admin1Items = getNaturalEarthAdmin1ArchiveItemsForState(group.title);
            const admin1Collapsed = isArchiveBrowserNodeCollapsed(admin1NodeId);
            const admin1FolderRow = document.createElement("div");
            admin1FolderRow.className = "project-browser-row archive-state-folder-row archive-admin1-folder-row";
            const admin1Toggle = document.createElement("button");
            admin1Toggle.type = "button";
            admin1Toggle.className = "browser-tree-toggle";
            admin1Toggle.textContent = admin1Collapsed ? "▸" : "▾";
            admin1Toggle.setAttribute("aria-label", `Gliedstaaten / Provinzen ${admin1Collapsed ? "aufklappen" : "zuklappen"}`);
            admin1Toggle.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              toggleArchiveBrowserNode(admin1NodeId);
            });
            const admin1Icon = document.createElement("span");
            admin1Icon.className = "browser-row-icon browser-row-icon-subfolder";
            admin1Icon.setAttribute("aria-hidden", "true");
            const admin1Copy = document.createElement("button");
            admin1Copy.type = "button";
            admin1Copy.className = "project-card-main";
            admin1Copy.addEventListener("click", (event) => {
              event.preventDefault();
              toggleArchiveBrowserNode(admin1NodeId);
            });
            const admin1Title = document.createElement("strong");
            admin1Title.textContent = "Gliedstaaten / Provinzen";
            const admin1Meta = document.createElement("span");
            if (state.naturalEarthAdmin1Loading && !state.naturalEarthAdmin1Dataset) {
              admin1Meta.textContent = "Natural Earth 10m · wird geladen …";
            } else if (state.naturalEarthAdmin1Error) {
              admin1Meta.textContent = state.naturalEarthAdmin1Error;
            } else if (state.naturalEarthAdmin1Dataset) {
              admin1Meta.textContent = `Natural Earth 10m · ${admin1Items.length} Einheiten`;
            } else {
              admin1Meta.textContent = "Natural Earth 10m · zum Laden öffnen";
            }
            admin1Copy.append(admin1Title, admin1Meta);
            admin1FolderRow.append(document.createElement("span"), admin1Toggle, admin1Icon, admin1Copy);
            groupList.append(admin1FolderRow);

            if (!admin1Collapsed) {
              const admin1ItemList = document.createElement("div");
              admin1ItemList.className = "archive-state-item-list archive-admin1-item-list";
              if (state.naturalEarthAdmin1Loading && !state.naturalEarthAdmin1Dataset) {
                const loadingRow = document.createElement("div");
                loadingRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const loadingCopy = document.createElement("div");
                loadingCopy.className = "project-card-main";
                const loadingTitle = document.createElement("strong");
                loadingTitle.textContent = "Gliedstaaten und Provinzen werden geladen …";
                const loadingMeta = document.createElement("span");
                loadingMeta.textContent = "Natural Earth 10m · Admin-1";
                loadingCopy.append(loadingTitle, loadingMeta);
                loadingRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), loadingCopy);
                admin1ItemList.append(loadingRow);
              } else if (state.naturalEarthAdmin1Error) {
                const errorRow = document.createElement("div");
                errorRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const errorCopy = document.createElement("div");
                errorCopy.className = "project-card-main";
                const errorTitle = document.createElement("strong");
                errorTitle.textContent = state.naturalEarthAdmin1Error;
                const errorMeta = document.createElement("span");
                errorMeta.textContent = "Bitte später erneut öffnen.";
                errorCopy.append(errorTitle, errorMeta);
                errorRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), errorCopy);
                admin1ItemList.append(errorRow);
              } else if (!admin1Items.length) {
                const emptyRow = document.createElement("div");
                emptyRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const emptyCopy = document.createElement("div");
                emptyCopy.className = "project-card-main";
                const emptyTitle = document.createElement("strong");
                emptyTitle.textContent = "Keine Gliedstaaten / Provinzen hinterlegt";
                const emptyMeta = document.createElement("span");
                emptyMeta.textContent = "Natural Earth 10m · Admin-1";
                emptyCopy.append(emptyTitle, emptyMeta);
                emptyRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), emptyCopy);
                admin1ItemList.append(emptyRow);
              } else {
                admin1Items.forEach((item) => {
                  const itemRow = document.createElement("div");
                  itemRow.className = "project-browser-row archive-state-item-row";
                  itemRow.classList.toggle("is-active", state.editorMode === "archive-object" && state.activeEditorItemId === item.archiveKey);
                  const itemIcon = document.createElement("span");
                  itemIcon.className = "browser-row-icon browser-row-icon-layers";
                  itemIcon.setAttribute("aria-hidden", "true");
                  const itemCopy = document.createElement("button");
                  itemCopy.type = "button";
                  itemCopy.className = "project-card-main";
                  itemCopy.addEventListener("click", (event) => {
                    event.preventDefault();
                    openNaturalEarthArchiveItemEditor("admin_1_states_provinces", item.archiveKey);
                  });
                  const itemTitle = document.createElement("strong");
                  itemTitle.textContent = item.name;
                  const itemMeta = document.createElement("span");
                  itemMeta.textContent = [item.type, item.code, item.iso3, item.wikidataId].filter(Boolean).join(" · ");
                  itemCopy.append(itemTitle, itemMeta);
                  itemRow.append(document.createElement("span"), document.createElement("span"), itemIcon, itemCopy);
                  admin1ItemList.append(itemRow);
                });
              }
              groupList.append(admin1ItemList);
            }

            const admin2NodeId = `${groupNodeId}:admin2:${group.title}`;
            const admin2Items = getNaturalEarthAdmin2ArchiveItemsForState(group.title);
            const admin2Collapsed = isArchiveBrowserNodeCollapsed(admin2NodeId);
            const admin2FolderRow = document.createElement("div");
            admin2FolderRow.className = "project-browser-row archive-state-folder-row archive-admin2-folder-row";
            const admin2Toggle = document.createElement("button");
            admin2Toggle.type = "button";
            admin2Toggle.className = "browser-tree-toggle";
            admin2Toggle.textContent = admin2Collapsed ? "▸" : "▾";
            admin2Toggle.setAttribute("aria-label", `Counties / Kreise ${admin2Collapsed ? "aufklappen" : "zuklappen"}`);
            admin2Toggle.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              toggleArchiveBrowserNode(admin2NodeId);
            });
            const admin2Icon = document.createElement("span");
            admin2Icon.className = "browser-row-icon browser-row-icon-subfolder";
            admin2Icon.setAttribute("aria-hidden", "true");
            const admin2Copy = document.createElement("button");
            admin2Copy.type = "button";
            admin2Copy.className = "project-card-main";
            admin2Copy.addEventListener("click", (event) => {
              event.preventDefault();
              toggleArchiveBrowserNode(admin2NodeId);
            });
            const admin2Title = document.createElement("strong");
            admin2Title.textContent = "Counties / Kreise";
            const admin2Meta = document.createElement("span");
            if (state.naturalEarthAdmin2Loading && !state.naturalEarthAdmin2Dataset) {
              admin2Meta.textContent = "Natural Earth 10m · wird geladen …";
            } else if (state.naturalEarthAdmin2Error) {
              admin2Meta.textContent = state.naturalEarthAdmin2Error;
            } else if (state.naturalEarthAdmin2Dataset) {
              admin2Meta.textContent = `Natural Earth 10m · ${admin2Items.length} Einheiten`;
            } else {
              admin2Meta.textContent = "Natural Earth 10m · zum Laden öffnen";
            }
            admin2Copy.append(admin2Title, admin2Meta);
            admin2FolderRow.append(document.createElement("span"), admin2Toggle, admin2Icon, admin2Copy);
            groupList.append(admin2FolderRow);

            if (!admin2Collapsed) {
              const admin2ItemList = document.createElement("div");
              admin2ItemList.className = "archive-state-item-list archive-admin2-item-list";
              if (state.naturalEarthAdmin2Loading && !state.naturalEarthAdmin2Dataset) {
                const loadingRow = document.createElement("div");
                loadingRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const loadingCopy = document.createElement("div");
                loadingCopy.className = "project-card-main";
                const loadingTitle = document.createElement("strong");
                loadingTitle.textContent = "Counties / Kreise werden geladen …";
                const loadingMeta = document.createElement("span");
                loadingMeta.textContent = "Natural Earth 10m · Admin-2";
                loadingCopy.append(loadingTitle, loadingMeta);
                loadingRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), loadingCopy);
                admin2ItemList.append(loadingRow);
              } else if (state.naturalEarthAdmin2Error) {
                const errorRow = document.createElement("div");
                errorRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const errorCopy = document.createElement("div");
                errorCopy.className = "project-card-main";
                const errorTitle = document.createElement("strong");
                errorTitle.textContent = state.naturalEarthAdmin2Error;
                const errorMeta = document.createElement("span");
                errorMeta.textContent = "Natural Earth stellt ADM2 hier nur als Pilot bereit; weitere Ebenen folgen über OSM/Archiv.";
                errorCopy.append(errorTitle, errorMeta);
                errorRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), errorCopy);
                admin2ItemList.append(errorRow);
              } else if (!admin2Items.length) {
                const emptyRow = document.createElement("div");
                emptyRow.className = "project-browser-row archive-state-item-row archive-loading-row";
                const emptyCopy = document.createElement("div");
                emptyCopy.className = "project-card-main";
                const emptyTitle = document.createElement("strong");
                emptyTitle.textContent = "Keine Counties / Kreise hinterlegt";
                const emptyMeta = document.createElement("span");
                emptyMeta.textContent = "Natural Earth 10m · Admin-2";
                emptyCopy.append(emptyTitle, emptyMeta);
                emptyRow.append(document.createElement("span"), document.createElement("span"), document.createElement("span"), emptyCopy);
                admin2ItemList.append(emptyRow);
              } else {
                admin2Items.forEach((item) => {
                  const itemRow = document.createElement("div");
                  itemRow.className = "project-browser-row archive-state-item-row";
                  itemRow.classList.toggle("is-active", state.editorMode === "archive-object" && state.activeEditorItemId === item.archiveKey);
                  const itemIcon = document.createElement("span");
                  itemIcon.className = "browser-row-icon browser-row-icon-layers";
                  itemIcon.setAttribute("aria-hidden", "true");
                  const itemCopy = document.createElement("button");
                  itemCopy.type = "button";
                  itemCopy.className = "project-card-main";
                  itemCopy.addEventListener("click", (event) => {
                    event.preventDefault();
                    openNaturalEarthArchiveItemEditor("admin_2_counties", item.archiveKey);
                  });
                  const itemTitle = document.createElement("strong");
                  itemTitle.textContent = item.name;
                  const itemMeta = document.createElement("span");
                  itemMeta.textContent = [item.type, item.code, item.parentCode, item.wikidataId].filter(Boolean).join(" · ");
                  itemCopy.append(itemTitle, itemMeta);
                  itemRow.append(document.createElement("span"), document.createElement("span"), itemIcon, itemCopy);
                  admin2ItemList.append(itemRow);
                });
              }
              groupList.append(admin2ItemList);
            }

            const groupIso3 = String(group.iso3 || group.items?.[0]?.iso3 || "").toUpperCase();
            EARTHMAP_ENGINE_PROVIDER_BOUNDARY_LEVELS
              .filter((config) => String(config.iso3 || "").toUpperCase() === groupIso3)
              .forEach((config) => {
                const providerFolder = createProviderArchiveFolderNode({
                  groupNodeId,
                  iso3: config.iso3,
                  provider: config.provider,
                  adm: config.adm,
                });
                if (providerFolder) groupList.append(providerFolder);
              });
          }
        });
        datasetList.append(groupList);
      }
    });
    tree.append(datasetList);
    card.append(tree);
  }

  return card;
}

function createBrowserTrashRow() {
  const row = document.createElement("div");
  row.className = "project-browser-row z-browser-trash-row browser-trash-row";
  const checkboxSpacer = document.createElement("span");
  checkboxSpacer.className = "browser-visibility-checkbox browser-visibility-spacer";
  checkboxSpacer.setAttribute("aria-hidden", "true");
  const toggleSpacer = document.createElement("span");
  toggleSpacer.className = "browser-tree-toggle browser-tree-toggle-spacer";
  toggleSpacer.setAttribute("aria-hidden", "true");
  const icon = document.createElement("span");
  icon.className = "browser-row-icon browser-row-icon-trash";
  icon.setAttribute("aria-hidden", "true");
  const copy = document.createElement("div");
  copy.className = "project-card-main";
  const title = document.createElement("strong");
  title.textContent = "Papierkorb";
  const meta = document.createElement("span");
  meta.textContent = "0 Elemente";
  copy.append(title, meta);
  row.append(checkboxSpacer, toggleSpacer, icon, copy);
  return row;
}

function createBrowserFooterSpacer() {
  const spacer = document.createElement("div");
  spacer.className = "browser-footer-spacer";
  spacer.setAttribute("aria-hidden", "true");
  return spacer;
}

function createProjectSubfolder(project) {
  const folders = getProjectMapFolders(project);
  if (!folders.length) return;
  const existingCount = getProjectSubfolderEntries(project).length;
  const subfolder = createLibrarySubfolder(`Unterordner ${existingCount + 1}`);
  folders.forEach((folder) => {
    folder.subfolders = Array.isArray(folder.subfolders) ? folder.subfolders : [];
    folder.subfolders.push(createLibrarySubfolder(subfolder.title, subfolder.id));
  });
  state.collapsedBrowserNodeIds = [
    ...new Set([
      ...state.collapsedBrowserNodeIds,
      `subfolder:${project.id}:project-layers:${subfolder.id}`,
      ...folders.map((folder) => `subfolder:${project.id}:${folder.type}:${subfolder.id}`),
    ]),
  ];
  persistProjects();
  requestPreviewDataLayerSync();
  renderWorkspace();
}

function createProjectMapTree(project) {
  // Browserregel: Einfache und komplexe Karten bleiben intern getrennte
  // Datenzweige, weil Import, Rendern und Eigenschaften unterschiedliche
  // Metadaten brauchen. Sichtbar bildet der Browser aber eine gemeinsame
  // Projektablage ab; den Kartentyp zeigt ausschließlich das Icon der Karte.
  const tree = document.createElement("div");
  tree.className = "project-layer-tree project-map-tree";
  setupLibraryDropTarget(tree, project, "", "");

  const subfolders = getProjectSubfolderEntries(project);
  const directItems = getProjectDirectMapItems(project);

  if (!subfolders.length && !directItems.length) {
    const empty = document.createElement("p");
    empty.className = "library-empty";
    empty.textContent = "Noch keine Karten oder Statistiken hinzugefügt.";
    tree.append(empty);
    return tree;
  }

  if (subfolders.length) {
    const subfolderList = document.createElement("div");
    subfolderList.className = "library-subfolder-list";
    subfolders.forEach((subfolder) => {
      const nodeId = `subfolder:${project.id}:project-layers:${subfolder.id}`;
      const collapsed = isBrowserNodeCollapsed(nodeId);
      const items = getProjectSubfolderItems(project, subfolder.id);
      subfolderList.append(createLibrarySubfolderRow(subfolder, project, "project-layers"));
      if (!collapsed && items.length) {
        const nestedList = document.createElement("div");
        nestedList.className = "library-subfolder-items";
        items.forEach(({ item, folderType }) => {
          nestedList.append(createLibraryItemButton(item, project, folderType, subfolder.id));
        });
        subfolderList.append(nestedList);
      }
    });
    tree.append(subfolderList);
  }

  if (directItems.length) {
    const list = document.createElement("div");
    list.className = "library-item-list";
    directItems.forEach(({ item, folderType }) => {
      list.append(createLibraryItemButton(item, project, folderType, ""));
    });
    tree.append(list);
  }
  return tree;
}

function createProjectLayerTree(project, folderType, options = {}) {
  const folder = getLibraryFolder(project, folderType);
  if (!folder) return document.createDocumentFragment();
  const items = folder.items || [];
  const subfolders = Array.isArray(folder.subfolders) ? folder.subfolders : [];
  const allItems = getLibraryFolderItems(folder);
  const canCreateSubfolders = folderType === "boundary-maps" || folderType === "boundary-collections";
  const nodeId = `${folderType}:${project.id}`;
  const isCollapsed = isBrowserNodeCollapsed(nodeId);
  const layerTree = document.createElement("div");
  layerTree.className = "project-layer-tree";
  const visibleLayerCount = allItems.filter((item) => isBrowserItemVisible(item)).length;
  const row = document.createElement("div");
  row.className = "project-browser-row layer-folder-row";
  row.classList.toggle("has-folder-action", canCreateSubfolders);
  setupLibraryDropTarget(row, project, folderType, "");

  const visibility = document.createElement("input");
  visibility.type = "checkbox";
  visibility.className = "browser-visibility-checkbox";
  visibility.checked = !allItems.length || visibleLayerCount === allItems.length;
  visibility.indeterminate = visibleLayerCount > 0 && visibleLayerCount < allItems.length;
  visibility.title = `Alle ${folder.title} ein-/ausblenden`;
  visibility.addEventListener("click", (event) => event.stopPropagation());
  visibility.addEventListener("change", () => {
    allItems.forEach((item) => {
      setBrowserItemVisible(item, visibility.checked);
    });
    persistProjects();
    requestPreviewDataLayerSync();
    renderWorkspace();
  });

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "browser-tree-toggle";
  toggle.textContent = isCollapsed ? "▸" : "▾";
  toggle.setAttribute("aria-label", `${folder.title} ${isCollapsed ? "aufklappen" : "zuklappen"}`);
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleBrowserNode(nodeId);
  });

  const icon = document.createElement("span");
  icon.className = `browser-row-icon ${options.iconClass || "browser-row-icon-layers"}`;
  icon.setAttribute("aria-hidden", "true");

  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "project-card-main layer-folder-main";
  const folderMeta = [
    `${allItems.length} hinzugefügt`,
    `${visibleLayerCount} sichtbar`,
    subfolders.length ? `${subfolders.length} Unterordner` : "",
  ].filter(Boolean).join(", ");
  copy.innerHTML = `<strong>${folder.title}</strong><span>${folderMeta}</span>`;
  copy.addEventListener("click", (event) => {
    event.preventDefault();
    toggleBrowserNode(nodeId);
  });

  const addSubfolderButton = document.createElement("button");
  addSubfolderButton.type = "button";
  addSubfolderButton.className = "browser-row-action is-add-folder";
  addSubfolderButton.title = `Unterordner in ${folder.title} erstellen`;
  addSubfolderButton.setAttribute("aria-label", `Unterordner in ${folder.title} erstellen`);
  addSubfolderButton.innerHTML = "<span class=\"browser-row-action-glyph\" aria-hidden=\"true\"></span>";
  addSubfolderButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    createProjectLayerSubfolder(project, folderType);
  });

  const menuId = `${project.id}:${folderType}`;
  const menuShell = document.createElement("div");
  menuShell.className = "project-card-menu-shell";

  const menuButton = document.createElement("button");
  menuButton.type = "button";
  menuButton.className = "project-card-menu-trigger layer-folder-menu-trigger";
  menuButton.setAttribute("aria-label", `${folder.title}-Aktionen`);
  menuButton.setAttribute("aria-expanded", state.openFolderBrowserMenuId === menuId ? "true" : "false");
  menuButton.innerHTML = "<span class=\"project-card-menu-dots\" aria-hidden=\"true\"></span>";
  menuButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetProjectDeleteHold();
    resetLayerDeleteHold();
    state.openProjectBrowserMenuId = null;
    state.openLayerBrowserMenuId = null;
    state.openFolderBrowserMenuId = state.openFolderBrowserMenuId === menuId ? null : menuId;
    renderProjectBrowser();
  });

  const menu = document.createElement("div");
  menu.className = "project-card-menu";
  menu.hidden = state.openFolderBrowserMenuId !== menuId;

  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "project-card-menu-action";
  addButton.textContent = "Hinzufügen";
  addButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    state.openFolderBrowserMenuId = null;
    renderProjectBrowser();
    setEditorTab(folderType === "boundary-collections" ? "collections" : "gearbox");
    if (folderType !== "boundary-collections") ui.boundarySearchInput?.focus();
  });
  menu.append(addButton);
  menuShell.append(menuButton, menu);

  if (canCreateSubfolders) {
    row.append(visibility, toggle, icon, copy, addSubfolderButton, menuShell);
  } else {
    row.append(visibility, toggle, icon, copy, menuShell);
  }
  layerTree.append(row);

  if (isCollapsed) return layerTree;

  if (subfolders.length) {
    const subfolderList = document.createElement("div");
    subfolderList.className = "library-subfolder-list";
    subfolders.forEach((subfolder) => {
      const subfolderNodeId = `subfolder:${project.id}:${folderType}:${subfolder.id}`;
      const subfolderCollapsed = isBrowserNodeCollapsed(subfolderNodeId);
      subfolderList.append(createLibrarySubfolderRow(subfolder, project, folderType));
      if (!subfolderCollapsed && Array.isArray(subfolder.items) && subfolder.items.length) {
        const nestedList = document.createElement("div");
        nestedList.className = "library-subfolder-items";
        subfolder.items.forEach((item) => {
          nestedList.append(createLibraryItemButton(item, project, folderType, subfolder.id));
        });
        subfolderList.append(nestedList);
      }
    });
    layerTree.append(subfolderList);
  }

  if (!allItems.length) {
    const empty = document.createElement("p");
    empty.className = "library-empty";
    empty.textContent = options.emptyText || "Noch keine Karten hinzugefügt.";
    layerTree.append(empty);
    return layerTree;
  }

  const list = document.createElement("div");
  list.className = "library-item-list";
  items.forEach((item) => {
    list.append(createLibraryItemButton(item, project, folderType, ""));
  });
  layerTree.append(list);
  return layerTree;
}

function createProjectLayerSubfolder(project, folderType) {
  const folder = getLibraryFolder(project, folderType);
  if (!folder) return;
  const existingCount = Array.isArray(folder.subfolders) ? folder.subfolders.length : 0;
  const title = `${folder.title} ${existingCount + 1}`;
  folder.subfolders = Array.isArray(folder.subfolders) ? folder.subfolders : [];
  folder.subfolders.push(createLibrarySubfolder(title));
  persistProjects();
  renderWorkspace();
}

function createLibrarySubfolderRow(subfolder, project, folderType) {
  const nodeId = `subfolder:${project.id}:${folderType}:${subfolder.id}`;
  const isCollapsed = isBrowserNodeCollapsed(nodeId);
  const row = document.createElement("div");
  row.className = "project-browser-row library-subfolder-row";
  row.dataset.projectId = project.id;
  row.dataset.folderType = folderType;
  row.dataset.subfolderId = subfolder.id;
  setupLibraryDropTarget(row, project, folderType === "project-layers" ? "" : folderType, subfolder.id);
  row.setAttribute("role", "button");
  row.tabIndex = 0;
  const isActive = state.editorMode === "subfolder"
    && state.activeSubfolderRef?.projectId === project.id
    && state.activeSubfolderRef?.folderType === folderType
    && state.activeSubfolderRef?.subfolderId === subfolder.id;
  row.classList.toggle("is-active", isActive);

  const subfolderItems = folderType === "project-layers"
    ? getProjectSubfolderItems(project, subfolder.id).map((entry) => entry.item)
    : (Array.isArray(subfolder.items) ? subfolder.items : []);
  const visibleItemCount = subfolderItems.filter((item) => isBrowserItemVisible(item)).length;

  const visibility = document.createElement("input");
  visibility.type = "checkbox";
  visibility.className = "browser-visibility-checkbox";
  visibility.checked = !subfolderItems.length || visibleItemCount === subfolderItems.length;
  visibility.indeterminate = visibleItemCount > 0 && visibleItemCount < subfolderItems.length;
  visibility.title = `${subfolder.title} ein-/ausblenden`;
  visibility.addEventListener("click", (event) => event.stopPropagation());
  visibility.addEventListener("change", () => {
    subfolderItems.forEach((item) => {
      setBrowserItemVisible(item, visibility.checked);
    });
    persistProjects();
    requestPreviewDataLayerSync();
    renderWorkspace();
  });

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "browser-tree-toggle";
  toggle.textContent = isCollapsed ? "▸" : "▾";
  toggle.setAttribute("aria-label", `${subfolder.title} ${isCollapsed ? "aufklappen" : "zuklappen"}`);
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleBrowserNode(nodeId);
  });

  const icon = document.createElement("span");
  icon.className = "browser-row-icon browser-row-icon-subfolder";
  icon.setAttribute("aria-hidden", "true");

  const copy = document.createElement("div");
  copy.className = "project-card-main";
  const title = document.createElement("strong");
  title.textContent = subfolder.title;
  const meta = document.createElement("span");
  meta.textContent = `${subfolderItems.length} Karten`;
  copy.append(title, meta);

  const menuId = `subfolder:${project.id}:${folderType}:${subfolder.id}`;
  const menuShell = document.createElement("div");
  menuShell.className = "project-card-menu-shell";

  const menuButton = document.createElement("button");
  menuButton.type = "button";
  menuButton.className = "project-card-menu-trigger";
  menuButton.setAttribute("aria-label", `${subfolder.title}-Aktionen`);
  menuButton.setAttribute("aria-expanded", state.openFolderBrowserMenuId === menuId ? "true" : "false");
  menuButton.innerHTML = "<span class=\"project-card-menu-dots\" aria-hidden=\"true\"></span>";
  menuButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetProjectDeleteHold();
    resetLayerDeleteHold();
    state.openProjectBrowserMenuId = null;
    state.openLayerBrowserMenuId = null;
    state.openFolderBrowserMenuId = state.openFolderBrowserMenuId === menuId ? null : menuId;
    renderProjectBrowser();
  });

  const menu = document.createElement("div");
  menu.className = "project-card-menu";
  menu.hidden = state.openFolderBrowserMenuId !== menuId;

  const exportButton = document.createElement("button");
  exportButton.type = "button";
  exportButton.className = "project-card-menu-action";
  exportButton.textContent = "Exportieren";
  exportButton.disabled = !subfolderItems.length;
  exportButton.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    state.openFolderBrowserMenuId = null;
    renderProjectBrowser();
    try {
      await exportLibrarySubfolder(project, folderType, subfolder);
    } catch (error) {
      console.error("Unterordner-Export fehlgeschlagen.", error);
      window.alert(`Unterordner-Export fehlgeschlagen: ${error?.message || "unbekannter Fehler"}`);
    }
  });

  menu.append(exportButton);
  menuShell.append(menuButton, menu);

  row.append(visibility, toggle, icon, copy, menuShell);
  return row;
}

function getLayerBrowserDetailLabel(item) {
  const raw = [item?.detail, item?.adminLevel].filter(Boolean).join(" · ");
  const match = raw.match(/\b(?:10m|50m|110m)\b/i);
  return match ? match[0].toLowerCase() : repairLegacyText(item?.detail || "");
}

function getLibraryItemFeatureCount(item) {
  if (Array.isArray(item?.boundarySet?.features)) return item.boundarySet.features.length;
  if (Number.isFinite(item?.boundarySet?.geometryStorage?.featureCount)) return item.boundarySet.geometryStorage.featureCount;
  const features = getRenderableBoundaryFeatures(item);
  return features.length || 1;
}

function isComplexLibraryItem(item) {
  return getLibraryItemFeatureCount(item) > 1;
}

function isStatisticLayerItem(item) {
  return item?.kind === "gearbox-data-layer";
}

function getStatisticLayerDisplayColor(layer) {
  const firstClass = layer?.gearBox?.style?.classes?.[0]?.fill;
  const firstMatch = layer?.valueMatches?.[0]?.fill;
  return normalizeColorValue(firstClass || firstMatch, "#d6ecff") || "#d6ecff";
}

function getDataLayerBrowserTypeLabel(layer) {
  return layer?.origin === "search" ? "Suchkarte" : "Statistik";
}

function isBrowserItemVisible(item) {
  return isStatisticLayerItem(item) ? item.visible !== false : item.display?.visible !== false;
}

function setBrowserItemVisible(item, visible) {
  if (isStatisticLayerItem(item)) {
    item.visible = visible;
    return;
  }
  item.display = item.display || {};
  item.display.visible = visible;
}

function createLibraryItemButton(item, project, folderType = "", currentSubfolderId = "") {
  const button = document.createElement("div");
  button.setAttribute("role", "button");
  button.tabIndex = 0;
  button.className = "library-item-card";
  button.draggable = !item.locked && !isStatisticLayerItem(item);
  button.dataset.projectId = project.id;
  button.dataset.libraryItemId = item.id;
  button.dataset.folderType = folderType;
  button.dataset.subfolderId = currentSubfolderId;
  button.classList.toggle("is-active", item.id === project.activeLibraryItemId);
  button.classList.toggle("is-hidden-layer", !isBrowserItemVisible(item));
  button.style.setProperty("--layer-color", isStatisticLayerItem(item)
    ? getStatisticLayerDisplayColor(item)
    : (normalizeColorValue(item.display?.color, "") || "transparent"));
  button.addEventListener("dragstart", beginLibraryItemDrag);
  button.addEventListener("dragend", finishLibraryItemDrag);

  const visibility = document.createElement("input");
  visibility.type = "checkbox";
  visibility.className = "browser-visibility-checkbox";
  visibility.checked = isBrowserItemVisible(item);
  visibility.title = `${item.name} ein-/ausblenden`;
  visibility.addEventListener("click", (event) => event.stopPropagation());
  visibility.addEventListener("change", () => {
    setBrowserItemVisible(item, visibility.checked);
    persistProjects();
    requestPreviewDataLayerSync();
    renderWorkspace();
  });

  const typeIcon = document.createElement("span");
  typeIcon.className = isStatisticLayerItem(item)
    ? "browser-row-icon library-item-type-icon browser-row-icon-statistics"
    : isComplexLibraryItem(item)
    ? "browser-row-icon library-item-type-icon browser-row-icon-collections"
    : "library-item-type-spacer";
  typeIcon.setAttribute("aria-hidden", "true");

  const glyph = document.createElement("span");
  glyph.className = "library-item-glyph";
  glyph.setAttribute("aria-hidden", "true");

  const itemTitle = document.createElement("strong");
  itemTitle.textContent = item.name || item.title || "Statistik";
  const itemMeta = document.createElement("span");
  itemMeta.textContent = isStatisticLayerItem(item)
    ? [
        getDataLayerBrowserTypeLabel(item),
        `${item.table?.rows?.length || 0} Werte`,
        `${item.valueMatches?.length || 0} gematcht`,
      ].filter(Boolean).join(" · ")
    : [item.source, getLayerBrowserDetailLabel(item)].filter(Boolean).join(" · ");
  const copy = document.createElement("span");
  copy.className = "library-item-copy";
  copy.append(itemTitle, itemMeta);
  const menuShell = document.createElement("div");
  menuShell.className = "layer-row-menu-shell";
  menuShell.draggable = false;
  menuShell.addEventListener("dragstart", (event) => {
    event.preventDefault();
    event.stopPropagation();
  });

  const menuButton = document.createElement("button");
  menuButton.type = "button";
  menuButton.className = "layer-row-menu-trigger";
  menuButton.setAttribute("aria-label", `${item.name || item.title || "Statistik"}: Aktionen`);
  menuButton.setAttribute("aria-expanded", state.openLayerBrowserMenuId === item.id ? "true" : "false");
  menuButton.innerHTML = "<span class=\"layer-row-menu-dots\" aria-hidden=\"true\"></span>";
  menuButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    resetLayerDeleteHold();
    state.openProjectBrowserMenuId = null;
    state.openFolderBrowserMenuId = null;
    state.openLayerBrowserMenuId = state.openLayerBrowserMenuId === item.id ? null : item.id;
    renderProjectBrowser();
  });

  const menu = document.createElement("div");
  menu.className = "layer-row-menu";
  menu.hidden = state.openLayerBrowserMenuId !== item.id;

  if (item.locked) {
    const lockedNote = document.createElement("button");
    lockedNote.type = "button";
    lockedNote.className = "project-card-menu-action layer-row-menu-action-disabled";
    lockedNote.textContent = "Standardkarte";
    lockedNote.disabled = true;
    menu.append(lockedNote);
  } else {
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "project-card-menu-action project-card-menu-action-delete";
    deleteButton.textContent = "Löschen";
    deleteButton.dataset.projectId = project.id;
    deleteButton.dataset.layerId = item.id;
    deleteButton.addEventListener("pointerdown", beginLayerDeleteHold);
    deleteButton.addEventListener("pointerup", finishLayerDeleteHold);
    deleteButton.addEventListener("pointercancel", cancelLayerDeleteHold);
    deleteButton.addEventListener("lostpointercapture", cancelLayerDeleteHold);
    menu.append(deleteButton);
  }
  menuShell.append(menuButton, menu);
  button.append(visibility, typeIcon, glyph, copy, menuShell);
  return button;
}

function renderLibraryBrowser() {
  if (!ui.libraryBrowserList) return;
  ui.libraryBrowserList.replaceChildren();
}

function renderBoundaryEditor() {
  if (!ui.boundarySummary || !ui.boundaryLevelList) return;
  const project = getActiveProject();
  const boundarySet = getActiveBoundarySet(project);
  if (!project || !boundarySet) {
    ui.boundarySummary.textContent = "Noch kein Earth-Map-Projekt ausgewählt.";
    ui.boundaryLevelList.replaceChildren();
    return;
  }
  ui.boundarySummary.textContent = `${boundarySet.label} ist als Grenzgrundlage dieses Projekts angelegt. Die Detailstufen werden später je nach Zoom automatisch geladen. Das Boundary-Set kann perspektivisch durch andere Geometriebasen ersetzt werden, etwa paläogeografische Rekonstruktionen.`;
  ui.boundaryLevelList.replaceChildren(...(boundarySet.detailStrategy || []).map((level) => {
    const item = document.createElement("div");
    item.className = "boundary-level-item";
    const title = document.createElement("strong");
    title.textContent = level.label;
    const detail = document.createElement("span");
    detail.textContent = `${level.use} · ab Zoom ${level.minZoom} · ${level.path}`;
    item.append(title, detail);
    return item;
  }));
}

function renderBackgroundMapList() {
  ui.backgroundMapList = document.getElementById("backgroundMapList");
  if (!ui.backgroundMapList) return;
  const project = getActiveProject();
  if (!project) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Noch kein Earth-Map-Projekt ausgewählt.";
    ui.backgroundMapList.replaceChildren(empty);
    return;
  }

  const selectedId = normalizeContinentalMapId(project.displaySettings?.continentalMapId || DEFAULT_CONTINENTAL_MAP_ID);
  const cards = getContinentalMapItems(project).map((item) => {
    const card = document.createElement("div");
    card.className = "background-map-card";
    card.classList.toggle("is-active", selectedId === item.id);
    card.dataset.libraryItemId = item.id;

    const copy = document.createElement("span");
    copy.className = "background-map-card-copy";
    const status = item.id === DEFAULT_CONTINENTAL_MAP_ID ? "renderbar" : "vorbereitet";
    copy.innerHTML = `<strong>${item.name}</strong><span>${[item.source, item.detail, status].filter(Boolean).join(" · ")}</span>`;

    const settingsButton = document.createElement("button");
    settingsButton.type = "button";
    settingsButton.className = "background-map-settings-button";
    settingsButton.setAttribute("aria-label", `${item.name}: Eigenschaften öffnen`);
    settingsButton.innerHTML = "<span aria-hidden=\"true\"></span>";
    settingsButton.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      project.activeLibraryItemId = item.id;
      persistProjects();
      openLibraryItemEditor(item);
    });
    card.append(copy, settingsButton);
    return card;
  });

  ui.backgroundMapList.replaceChildren(...cards);
}

function renderObjectEditor() {
  if (state.editorMode === "project") {
    renderProjectEditor();
    return;
  }
  if (state.editorMode === "subfolder") {
    renderSubfolderEditor();
    return;
  }
  renderLayerEditor();
}

function getActiveSubfolderContext() {
  const ref = state.activeSubfolderRef;
  if (!ref) return null;
  const project = state.projects.find((candidate) => candidate.id === ref.projectId) || null;
  const folder = ref.folderType === "project-layers"
    ? { type: "project-layers", title: "Projektkarten", subfolders: getProjectSubfolderEntries(project) }
    : getLibraryFolder(project, ref.folderType);
  const subfolder = (folder?.subfolders || []).find((candidate) => candidate.id === ref.subfolderId) || null;
  return project && folder && subfolder ? { project, folder, subfolder } : null;
}

function renderProjectEditor() {
  const project = getActiveProject();
  if (!ui.layerEditorTitle || !ui.layerEditorSummary || !ui.layerEditorContent || !ui.layerMetaList) return;
  if (!project) {
    ui.layerEditorTitle.textContent = "Kein Projekt ausgewählt";
    ui.layerEditorSummary.textContent = "Lege links ein Earth-Map-Projekt an oder wähle ein vorhandenes Projekt aus.";
    ui.layerEditorContent.hidden = true;
    ui.layerMetaList.replaceChildren();
    return;
  }

  const projectEditorId = `project:${project.id}`;
  if (state.activeEditorItemId !== projectEditorId) {
    state.activeEditorItemId = projectEditorId;
    state.activeEditorChapterKey = "";
  }

  ui.layerEditorTitle.textContent = project.title || "Earth-Map-Projekt";
  ui.layerEditorSummary.textContent = "Projektordner mit Name und Icon. Einfache Karten, komplexe Karten und Grenzgrundlagen bleiben eigene Datenebenen.";
  ui.layerEditorContent.hidden = false;
  ui.layerMetaList.className = "structured-editor";
  ui.layerMetaList.replaceChildren(...createProjectEditorSections(project));
  renderBackgroundMapList();
}

function renderSubfolderEditor() {
  const context = getActiveSubfolderContext();
  if (!ui.layerEditorTitle || !ui.layerEditorSummary || !ui.layerEditorContent || !ui.layerMetaList) return;
  if (!context) {
    ui.layerEditorTitle.textContent = "Kein Unterordner ausgewählt";
    ui.layerEditorSummary.textContent = "Wähle links im Browser einen Unterordner aus.";
    ui.layerEditorContent.hidden = true;
    ui.layerMetaList.replaceChildren();
    return;
  }

  const { project, folder, subfolder } = context;
  const editorId = `subfolder:${project.id}:${folder.type}:${subfolder.id}`;
  if (state.activeEditorItemId !== editorId) {
    state.activeEditorItemId = editorId;
    state.activeEditorChapterKey = "";
  }

  ui.layerEditorTitle.textContent = subfolder.title || "Unterordner";
  ui.layerEditorSummary.textContent = `Unterordner in „${folder.title}“. Hier verwalten wir zunächst den Ordnernamen; Kartenzuordnung folgt als eigener Arbeitsschritt.`;
  ui.layerEditorContent.hidden = false;
  ui.layerMetaList.className = "structured-editor";
  ui.layerMetaList.replaceChildren(...createSubfolderEditorSections(project, folder, subfolder));
}

function renderLayerEditor() {
  const project = getActiveProject();
  const item = getActiveLibraryItem(project);
  if (!ui.layerEditorTitle || !ui.layerEditorSummary || !ui.layerEditorContent || !ui.layerMetaList) return;
  if (!item) {
    ui.layerEditorTitle.textContent = "Keine Karte ausgewählt";
    ui.layerEditorSummary.textContent = "Wähle links in der Projektbibliothek eine Karte aus.";
    ui.layerEditorContent.hidden = true;
    ui.layerMetaList.replaceChildren();
    return;
  }

  if (state.activeEditorItemId !== item.id) {
    state.activeEditorItemId = item.id;
    state.activeEditorChapterKey = "";
  }

  ui.layerEditorTitle.textContent = item.name || item.title || "Statistik";
  ui.layerEditorSummary.textContent = getLayerEditorSummary(item);
  ui.layerEditorContent.hidden = false;
  ui.layerMetaList.className = "structured-editor";
  if (isStatisticLayerItem(item)) {
    const activeStatisticTab = state.statisticLayerActiveTab || "properties";
    if (activeStatisticTab === "values") {
      ui.layerMetaList.replaceChildren(createGearBoxValuesTable(item));
    } else if (activeStatisticTab === "csv") {
      ui.layerMetaList.replaceChildren(createStatisticLayerCsvEditor(item));
    } else {
      ui.layerMetaList.replaceChildren(...createStatisticLayerEditorSections(item, project));
    }
    return;
  }
  ui.layerMetaList.replaceChildren(...createLayerEditorSections(item, project));
}

function getLayerEditorSummary(item) {
  if (isStatisticLayerItem(item)) {
    return "Statistikobjekt mit CSV-Werten, Quellen, Matching-Regeln und Kartendarstellung.";
  }
  if (item?.kind === "boundary-collection") {
    return "Komplexe Karte mit referenzierbaren Einzelflächen, Quellen-, Lizenz- und Gültigkeitsdaten.";
  }
  if (item?.kind === "continental-map") {
    return "Hintergrund- und Kontinentalkarte des aktiven Projekts.";
  }
  return "Einfache Karte mit Anzeigeoptionen, Herkunftsdaten und Referenzen.";
}

function createBoundaryVersionId(stableId, validFrom, validTo) {
  const safeStableId = stableId || `boundary:${Date.now()}`;
  const from = validFrom || "undated";
  const to = validTo || "open";
  return `${safeStableId}@${from}..${to}`;
}

function ensureBoundarySetShape(item) {
  if (!item.boundarySet) return null;
  const boundarySet = item.boundarySet;
  boundarySet.schema = boundarySet.schema || EARTHMAP_BOUNDARY_SET_SCHEMA;
  boundarySet.stable_id = boundarySet.stable_id || boundarySet.id || item.id || slugifyBoundaryId(boundarySet.title || item.name || "boundary", "boundary");
  boundarySet.valid_from = boundarySet.valid_from || "";
  boundarySet.valid_to = boundarySet.valid_to || null;
  boundarySet.valid_precision = boundarySet.valid_precision || "unknown";
  boundarySet.temporal_status = boundarySet.temporal_status || (boundarySet.valid_from || boundarySet.valid_to ? "historical" : "undated_reference");
  boundarySet.version_id = boundarySet.version_id || createBoundaryVersionId(boundarySet.stable_id, boundarySet.valid_from, boundarySet.valid_to);
  boundarySet.data_binding = {
    ...createBoundaryDataBindingDefaults(),
    ...(boundarySet.data_binding || {}),
  };
  item.boundarySet.source = item.boundarySet.source || {};
  item.boundarySet.license = item.boundarySet.license || createInternalLicenseMetadata();
  item.boundarySet.license.compatibility = item.boundarySet.license.compatibility || {};
  item.boundarySet.features = Array.isArray(item.boundarySet.features) ? item.boundarySet.features : [];
  item.boundarySet.wikidata_id = normalizeWikidataId(item.boundarySet.wikidata_id || item.wikidataId || "");
  item.boundarySet.type = item.boundarySet.type || item.boundarySet.boundary_type || "";
  item.boundarySet.rank = item.boundarySet.rank == null ? "" : String(item.boundarySet.rank);
  item.boundarySet.sovereignty_status = item.boundarySet.sovereignty_status || "";
  item.boundarySet.constitutional_status = item.boundarySet.constitutional_status || "";
  item.boundarySet.relation_to_parent = item.boundarySet.relation_to_parent || "";
  item.boundarySet.parent_id = item.boundarySet.parent_id || "";
  item.boundarySet.geometry_scope = item.boundarySet.geometry_scope || "";
  item.boundarySet.features.forEach((feature, index) => {
    const featureStableId = feature.stable_id || feature.id || `${boundarySet.stable_id}:feature:${index + 1}`;
    feature.id = feature.id || featureStableId;
    feature.stable_id = featureStableId;
    feature.version_id = feature.version_id || boundarySet.version_id;
    feature.parent_id = feature.parent_id || boundarySet.parent_id || "";
    feature.rank = feature.rank == null || feature.rank === "" ? boundarySet.rank : String(feature.rank);
    feature.sovereignty_status = feature.sovereignty_status || boundarySet.sovereignty_status || "";
    feature.constitutional_status = feature.constitutional_status || boundarySet.constitutional_status || "";
    feature.relation_to_parent = feature.relation_to_parent || boundarySet.relation_to_parent || "";
    feature.valid_from = feature.valid_from || boundarySet.valid_from || "";
    feature.valid_to = feature.valid_to || boundarySet.valid_to || null;
    feature.valid_precision = feature.valid_precision || boundarySet.valid_precision || "unknown";
    feature.temporal_status = feature.temporal_status || boundarySet.temporal_status || "undated_reference";
  });
  return item.boundarySet;
}

function setObjectValue(target, path, value) {
  const parts = path.split(".");
  let cursor = target;
  parts.slice(0, -1).forEach((part) => {
    cursor[part] = cursor[part] && typeof cursor[part] === "object" ? cursor[part] : {};
    cursor = cursor[part];
  });
  cursor[parts.at(-1)] = value;
}

function syncItemFromBoundarySet(item) {
  const boundarySet = item.boundarySet;
  if (!boundarySet) return;
  const featureCount = getLibraryItemFeatureCount(item);
  item.name = repairLegacyText(boundarySet.title || item.name);
  item.source = repairLegacyText(boundarySet.source?.label || item.source);
  item.iso3 = boundarySet.country_iso3 || item.iso3 || "";
  item.wikidataId = normalizeWikidataId(boundarySet.wikidata_id || item.wikidataId || "");
  item.adminLevel = repairLegacyText(boundarySet.admin_level || boundarySet.boundary_type || item.adminLevel || "");
  item.detail = `${featureCount || 0} Einheiten`;
  item.license = repairLegacyText(boundarySet.license?.label || item.license || "");
  item.sourceUrl = boundarySet.source?.url || item.sourceUrl || "";
  item.temporalCoverage = {
    ...(item.temporalCoverage || {}),
    label: [boundarySet.valid_from ? `seit ${boundarySet.valid_from}` : "", boundarySet.valid_to ? `bis ${boundarySet.valid_to}` : ""].filter(Boolean).join(" · ") || boundarySet.year_represented || item.temporalCoverage?.label || "Gültigkeit nicht geprüft",
    from: boundarySet.valid_from || "",
    to: boundarySet.valid_to || "",
  };
}

function getMapClassificationTarget(item, boundarySet) {
  if (boundarySet) return boundarySet;
  item.classification = item.classification || {};
  return item.classification;
}

function persistEditorMutation(item, options = {}) {
  if (item.boundarySet) syncItemFromBoundarySet(item);
  persistProjects();
  if (options.renderBrowser) renderProjectBrowser();
  if (options.renderGlobe) renderGlobe();
  if (ui.layerEditorTitle) ui.layerEditorTitle.textContent = item.name || "Karte";
  if (ui.layerEditorSummary) ui.layerEditorSummary.textContent = getLayerEditorSummary(item);
}

function persistProjectMutation(project, options = {}) {
  project.title = repairLegacyText(project.title || "Earth-Map-Projekt");
  project.iconName = normalizeProjectIconName(project.iconName);
  project.iconColor = normalizeColorValue(project.iconColor, "#9a6419") || "#9a6419";
  project.displaySettings = project.displaySettings || {};
  project.displaySettings = normalizeProjectDisplaySettings(project);
  persistProjects();
  if (options.renderBrowser !== false) renderProjectBrowser();
  if (options.renderGlobe) renderGlobe();
  if (ui.layerEditorTitle) ui.layerEditorTitle.textContent = project.title;
}

function persistSubfolderMutation(project, folder, subfolder, options = {}) {
  subfolder.title = repairLegacyText(subfolder.title || "Unterordner");
  if (folder.type === "project-layers") {
    getProjectMapFolders(project).forEach((mapFolder) => {
      const matching = (mapFolder.subfolders || []).find((candidate) => candidate.id === subfolder.id);
      if (matching) matching.title = subfolder.title;
    });
  }
  persistProjects();
  if (options.renderBrowser !== false) renderProjectBrowser();
  if (ui.layerEditorTitle) ui.layerEditorTitle.textContent = subfolder.title;
  if (ui.layerEditorSummary) {
    ui.layerEditorSummary.textContent = `Unterordner in „${folder.title}“. Hier verwalten wir zunächst den Ordnernamen; Kartenzuordnung folgt als eigener Arbeitsschritt.`;
  }
}

function createEditorSection(title, description = "", options = {}) {
  const key = options.key || slugifyBoundaryId(title);
  const section = document.createElement("section");
  const isOpen = state.activeEditorChapterKey === key;
  section.className = "structured-editor-section";
  section.classList.toggle("is-open", isOpen);
  section.dataset.editorChapter = key;

  const header = document.createElement("button");
  header.type = "button";
  header.className = "structured-editor-section-header";
  header.setAttribute("aria-expanded", String(isOpen));
  header.addEventListener("click", () => {
    state.activeEditorChapterKey = state.activeEditorChapterKey === key ? "" : key;
    renderObjectEditor();
    updateEditorModeView();
  });

  const icon = document.createElement("span");
  icon.className = "structured-editor-section-icon";
  icon.style.setProperty("--section-icon", `url("${new URL(options.icon || "../assets/icons/globus/mdi/form-select.svg", document.baseURI).href}")`);
  icon.setAttribute("aria-hidden", "true");

  const copy = document.createElement("span");
  copy.className = "structured-editor-section-copy";
  const heading = document.createElement("strong");
  heading.textContent = title;
  copy.append(heading);

  const chevron = document.createElement("span");
  chevron.className = "structured-editor-section-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = isOpen ? "▾" : "▸";
  header.append(icon, copy, chevron);

  const body = document.createElement("div");
  body.className = "structured-editor-section-body";
  body.hidden = !isOpen;
  if (description) {
    const descriptionNode = document.createElement("p");
    descriptionNode.className = "structured-editor-section-description";
    descriptionNode.textContent = description;
    body.append(descriptionNode);
  }

  section.append(header, body);
  section.append = (...nodes) => {
    body.append(...nodes);
    return section;
  };
  return section;
}

function createTextInputField(label, value, onChange, options = {}) {
  const field = document.createElement("label");
  field.className = "structured-editor-field";
  const caption = document.createElement("span");
  caption.textContent = label;
  const input = document.createElement(options.multiline ? "textarea" : "input");
  if (!options.multiline) input.type = options.type || "text";
  if (!options.multiline && options.min != null) input.min = String(options.min);
  if (!options.multiline && options.max != null) input.max = String(options.max);
  if (!options.multiline && options.step != null) input.step = String(options.step);
  input.value = value ?? "";
  input.placeholder = options.placeholder || "";
  input.readOnly = options.readonly === true;
  input.addEventListener("change", () => onChange(input.value));
  field.append(caption, input);
  return field;
}

function createProjectIconField(project) {
  const body = document.createElement("div");
  body.className = "project-icon-field-body";

  const topRow = document.createElement("div");
  topRow.className = "project-icon-field-top-row";

  const preview = document.createElement("div");
  preview.className = "project-icon-field-preview";
  const icon = document.createElement("img");
  icon.alt = "";
  icon.width = 22;
  icon.height = 22;
  icon.decoding = "async";
  icon.loading = "eager";
  icon.src = getIconifyPreviewUrl(project.iconName, project.iconColor, 24);
  preview.appendChild(icon);

  const actionButton = document.createElement("button");
  actionButton.type = "button";
  actionButton.className = "secondary-button";
  actionButton.textContent = project.iconName ? "Icon ändern" : "Icon hinzufügen";
  actionButton.addEventListener("click", () => {
    const nextIcon = window.prompt("Iconify-Icon eingeben, z. B. mdi:folder oder fluent:globe-24-filled", project.iconName || "mdi:folder");
    if (nextIcon == null) return;
    project.iconName = normalizeProjectIconName(nextIcon);
    persistProjectMutation(project);
    renderObjectEditor();
  });

  topRow.append(preview, actionButton);

  const meta = document.createElement("div");
  meta.className = "project-icon-field-meta";
  const [iconSet = "", ...iconNameParts] = normalizeProjectIconName(project.iconName).split(":");
  meta.textContent = `Quelle: Iconify · Set: ${iconSet || "—"} · Icon: ${iconNameParts.join(":") || project.iconName}`;

  const colorField = createColorPickerField("Iconfarbe", project.iconColor || "#9a6419", (value) => {
    project.iconColor = normalizeColorValue(value, "#9a6419") || "#9a6419";
    persistProjectMutation(project);
    // Farbauswahl-Regel: Der native Color-Picker sendet fortlaufend input-
    // Events. Hier darf der Editor nicht neu gerendert werden, sonst klappt
    // der Picker nach dem ersten Klick zu; aktualisiert werden nur Daten,
    // Browserkarte und die lokale Iconvorschau.
    icon.src = getIconifyPreviewUrl(project.iconName, project.iconColor, 24);
  }, { fallback: "#9a6419" });

  body.append(topRow, meta, colorField);
  return body;
}

function createProjectEditorSections(project) {
  const general = createEditorSection("Allgemein", "Diese Angaben beschreiben den Projektordner im Browser. Einfache und komplexe Karten bleiben davon getrennte Datenebenen.", {
    key: "general",
    icon: "../assets/icons/globus/mdi/folder-outline.svg",
  });
  general.append(
    createTextInputField("Bezeichnung", project.title || "", (value) => {
      project.title = repairLegacyText(value.trim() || "Earth-Map-Projekt");
      persistProjectMutation(project, { renderBrowser: true });
    }),
    createProjectIconField(project),
  );

  const background = createEditorSection("Hintergrund", "Hintergrundkarten bestimmen die geografische Grunddarstellung des Projekts. Sie sind Projekt-Eigenschaften und keine verschiebbaren Browserobjekte.", {
    key: "background",
    icon: "../assets/icons/globus/mdi/earth.svg",
  });
  const selectedOption = getSelectedContinentalMapOption(project);
  const optionNote = document.createElement("p");
  optionNote.className = "structured-editor-section-description";
  optionNote.textContent = selectedOption?.detail || "";
  const backgroundMapList = document.createElement("div");
  backgroundMapList.id = "backgroundMapList";
  backgroundMapList.className = "background-map-list";
  background.append(
    createSelectField("Kontinentalkarte", normalizeContinentalMapId(project.displaySettings?.continentalMapId || DEFAULT_CONTINENTAL_MAP_ID), getContinentalMapChoices(project), (value) => {
      project.displaySettings = project.displaySettings || {};
      project.displaySettings.continentalMapId = normalizeContinentalMapId(value);
      persistProjectMutation(project, { renderBrowser: true, renderGlobe: true });
      renderObjectEditor();
    }),
    optionNote,
    backgroundMapList,
  );

  const display = createEditorSection("Darstellung", "Diese Werte steuern die Liniengestaltung der Kartenebenen im aktiven Projekt. Bibliografie, Quelle und Boundary-Metadaten bleiben davon getrennt.", {
    key: "display",
    icon: "../assets/icons/globus/mdi/map-legend.svg",
  });
  const rankStyleList = document.createElement("div");
  rankStyleList.className = "project-rank-style-list";
  const rankStyleHint = document.createElement("p");
  rankStyleHint.className = "structured-editor-field-help";
  rankStyleHint.textContent = "Diese Projektregel bestimmt die Outline aller Kartenobjekte nach ihrem kategorialen Rang. Die Einzelkarte behält ihre eigene Farbe; Dicke und Art der Linie kommen aus dem Projektordner.";
  rankStyleList.append(rankStyleHint);
  project.displaySettings = project.displaySettings || {};
  project.displaySettings.rankOutlineStyles = createDefaultRankOutlineStyles(project.displaySettings.rankOutlineStyles);
  MAP_RANK_CHOICES.filter((choice) => choice.value !== "").forEach((choice) => {
    const rank = choice.value;
    const style = project.displaySettings.rankOutlineStyles[rank] || PROJECT_RANK_OUTLINE_DEFAULTS[rank];
    const row = document.createElement("div");
    row.className = "project-rank-style-row";

    const label = document.createElement("div");
    label.className = "project-rank-style-label";
    const title = document.createElement("strong");
    title.textContent = choice.label;
    const description = document.createElement("span");
    description.textContent = choice.description;
    label.append(title, description);

    row.append(
      label,
      createColorPickerField("Strichfarbe", style.strokeColor, (value) => {
        project.displaySettings = project.displaySettings || {};
        project.displaySettings.rankOutlineStyles = createDefaultRankOutlineStyles(project.displaySettings.rankOutlineStyles);
        project.displaySettings.rankOutlineStyles[rank].strokeColor = value ? normalizeColorValue(value, DEFAULT_LAYER_OUTLINE_COLOR) : "";
        persistProjectMutation(project, { renderGlobe: true });
      }, { fallback: DEFAULT_LAYER_OUTLINE_COLOR }),
      createTextInputField("Strichdicke", style.strokeWidth, (value) => {
        const parsed = Number(value);
        project.displaySettings = project.displaySettings || {};
        project.displaySettings.rankOutlineStyles = createDefaultRankOutlineStyles(project.displaySettings.rankOutlineStyles);
        project.displaySettings.rankOutlineStyles[rank].strokeWidth = Number.isFinite(parsed) && parsed >= 0 ? parsed : PROJECT_RANK_OUTLINE_DEFAULTS[rank].strokeWidth;
        persistProjectMutation(project, { renderGlobe: true });
      }, { type: "number", min: 0, step: 0.1 }),
      createSelectField("Strichart", style.strokeStyle, PROJECT_STROKE_STYLE_CHOICES, (value) => {
        project.displaySettings = project.displaySettings || {};
        project.displaySettings.rankOutlineStyles = createDefaultRankOutlineStyles(project.displaySettings.rankOutlineStyles);
        project.displaySettings.rankOutlineStyles[rank].strokeStyle = normalizeProjectStrokeStyle(value);
        persistProjectMutation(project, { renderGlobe: true });
      }),
    );
    rankStyleList.append(row);
  });
  display.append(
    rankStyleList,
  );
  return [general, background, display];
}

function createSubfolderEditorSections(project, folder, subfolder) {
  const general = createEditorSection("Allgemein", "Diese Angaben beschreiben nur diesen Unterordner. Der Hauptordner und die enthaltenen Karten bleiben eigene Objekte.", {
    key: "general",
    icon: "../assets/icons/globus/mdi/folder-outline.svg",
  });
  general.append(
    createTextInputField("Ordnername", subfolder.title || "", (value) => {
      subfolder.title = repairLegacyText(value.trim() || "Unterordner");
      persistSubfolderMutation(project, folder, subfolder, { renderBrowser: true });
    }),
    createTextInputField("Übergeordneter Ordner", folder.title || "", () => {}, { readonly: true }),
  );
  return [general];
}

function createColorPickerField(label, value, onChange, options = {}) {
  const field = document.createElement("label");
  field.className = "z-color-choice-field structured-editor-color-field";
  const caption = document.createElement("span");
  caption.className = "z-color-choice-label";
  caption.textContent = label;

  const controls = document.createElement("div");
  controls.className = "z-color-choice-surface layer-color-controls";
  const input = document.createElement("input");
  input.type = "color";
  input.className = "z-color-choice-native";
  const initialColor = normalizeColorValue(value, "");
  const fallbackColor = normalizeColorValue(options.fallback || DEFAULT_LAYER_FILL_COLOR, DEFAULT_LAYER_FILL_COLOR);
  let lastColor = initialColor || fallbackColor;
  input.value = initialColor || fallbackColor;
  input.setAttribute("aria-label", `${label}: freie Farbe wählen`);
  controls.style.setProperty("--z-color-current", lastColor);

  const codeInput = document.createElement("input");
  codeInput.type = "text";
  codeInput.className = "z-color-choice-code";
  codeInput.value = initialColor;
  codeInput.placeholder = options.fallback || DEFAULT_LAYER_FILL_COLOR;
  codeInput.autocomplete = "off";
  codeInput.spellcheck = false;
  codeInput.setAttribute("aria-label", `${label}: Farbcode`);

  const setEmptyState = (active) => {
    resetButton?.classList.toggle("is-active", active);
    resetButton?.setAttribute("aria-pressed", String(active));
    customButton?.classList.toggle("is-empty", active);
    codeInput.placeholder = active ? "transparent" : options.fallback || DEFAULT_LAYER_FILL_COLOR;
  };

  const applyColorValue = (rawValue, { normalizeOnInvalid = false } = {}) => {
    const normalized = normalizeColorValue(rawValue, "");
    if (!normalized) {
      if (normalizeOnInvalid) codeInput.value = "";
      return false;
    }
    lastColor = normalized;
    input.value = normalized;
    codeInput.value = normalized;
    controls.style.setProperty("--z-color-current", normalized);
    setEmptyState(false);
    onChange(normalized);
    return true;
  };

  const applyEmptyValue = () => {
    codeInput.value = "";
    controls.style.setProperty("--z-color-current", lastColor || fallbackColor);
    setEmptyState(true);
    onChange("");
  };

  const resetButton = document.createElement("button");
  resetButton.type = "button";
  resetButton.className = "z-color-choice-button z-color-choice-reset-button";
  resetButton.setAttribute("aria-label", `${label}: Farbe entfernen`);
  resetButton.setAttribute("aria-pressed", initialColor ? "false" : "true");
  const resetIcon = document.createElement("span");
  resetIcon.className = "z-color-choice-button-icon";
  resetIcon.setAttribute("aria-hidden", "true");
  resetButton.append(resetIcon);
  resetButton.addEventListener("click", (event) => {
    event.preventDefault();
    if (codeInput.value.trim()) applyEmptyValue();
    else applyColorValue(lastColor || fallbackColor);
  });

  const customButton = document.createElement("button");
  customButton.type = "button";
  customButton.className = "z-color-choice-button z-color-choice-custom-button";
  customButton.setAttribute("aria-label", `${label}: individuelle Farbe wählen`);
  const customIcon = document.createElement("span");
  customIcon.className = "z-color-choice-button-icon";
  customIcon.setAttribute("aria-hidden", "true");
  customButton.append(customIcon);
  customButton.addEventListener("click", (event) => {
    event.preventDefault();
    input.click();
  });

  input.addEventListener("input", () => {
    applyColorValue(input.value);
  });
  codeInput.addEventListener("input", () => {
    applyColorValue(codeInput.value);
  });
  codeInput.addEventListener("change", () => {
    applyColorValue(codeInput.value, { normalizeOnInvalid: true });
  });

  const paletteButton = document.createElement("button");
  paletteButton.type = "button";
  paletteButton.className = "z-color-choice-button z-color-choice-palette-button color-picker-button";
  paletteButton.setAttribute("aria-label", `${label}: Projektfarben wählen`);
  const paletteIcon = document.createElement("span");
  paletteIcon.className = "z-color-choice-button-icon color-picker-icon";
  paletteIcon.setAttribute("aria-hidden", "true");
  paletteButton.append(paletteIcon);

  const palette = document.createElement("div");
  palette.className = "z-color-choice-palette color-palette layer-color-palette";
  palette.hidden = true;

  const closePalette = () => {
    if (palette.hidden) return;
    palette.hidden = true;
    paletteButton.setAttribute("aria-expanded", "false");
    document.removeEventListener("mousedown", handleDocumentPointerDown, true);
  };

  function handleDocumentPointerDown(event) {
    if (controls.contains(event.target)) return;
    closePalette();
  }

  const renderPalette = () => {
    const colors = collectProjectPaletteColors(getActiveProject(), [input.value, options.fallback]);
    if (!colors.length) {
      const note = document.createElement("p");
      note.className = "z-color-choice-empty palette-empty";
      note.textContent = "Noch keine Projektfarben.";
      palette.replaceChildren(note);
      return;
    }
    palette.replaceChildren(...colors.map((color) => {
      const swatch = document.createElement("button");
      swatch.type = "button";
      swatch.className = "z-color-choice-swatch color-swatch";
      swatch.style.setProperty("--z-color-swatch", color);
      swatch.setAttribute("aria-label", `Farbe ${color}`);
      swatch.classList.toggle("is-active", normalizeColorValue(input.value) === color);
      swatch.addEventListener("click", (event) => {
        event.preventDefault();
        applyColorValue(color);
        closePalette();
      });
      return swatch;
    }));
  };

  paletteButton.addEventListener("click", (event) => {
    event.preventDefault();
    if (palette.hidden) {
      renderPalette();
      palette.hidden = false;
      paletteButton.setAttribute("aria-expanded", "true");
      document.addEventListener("mousedown", handleDocumentPointerDown, true);
    } else {
      closePalette();
    }
  });

  setEmptyState(!initialColor);
  controls.append(caption, codeInput, input, resetButton, customButton, paletteButton, palette);
  field.append(controls);
  return field;
}

function createSelectField(label, value, choices, onChange, options = {}) {
  const field = document.createElement("label");
  field.className = "structured-editor-field";
  const caption = document.createElement("span");
  caption.textContent = label;
  const select = document.createElement("select");
  const normalizedChoices = [...choices];
  if (value && !normalizedChoices.some((choice) => choice.value === value)) {
    normalizedChoices.push({ value, label: `Importierter Wert · ${value}` });
  }
  normalizedChoices.forEach((choice) => {
    const option = document.createElement("option");
    option.value = choice.value;
    option.textContent = choice.label;
    select.append(option);
  });
  select.value = value || choices[0]?.value || "";
  const help = document.createElement("p");
  help.className = "structured-editor-field-help";
  const updateHelp = () => {
    const choice = normalizedChoices.find((candidate) => candidate.value === select.value);
    help.textContent = choice?.description || options.help || "";
    help.hidden = !help.textContent;
  };
  select.addEventListener("change", () => {
    updateHelp();
    onChange(select.value);
  });
  updateHelp();
  field.append(caption, select, help);
  return field;
}

function getIso3CountryChoices() {
  const features = getNaturalEarthCountryDataset()?.features || [];
  const choices = features
    .map((feature) => ({
      value: getNaturalEarthIso3(feature),
      label: `${getNaturalEarthIso3(feature)} · ${getNaturalEarthCountryName(feature)}`,
    }))
    .filter((choice) => choice.value)
    .sort((a, b) => a.label.localeCompare(b.label, "de"));
  return [{ value: "", label: "—" }, ...choices];
}

function createSearchableSelectField(label, value, choices, onChange) {
  const field = document.createElement("label");
  field.className = "structured-editor-field";
  const caption = document.createElement("span");
  caption.textContent = label;
  const input = document.createElement("input");
  const list = document.createElement("datalist");
  const listId = `list-${slugifyBoundaryId(label)}-${Math.random().toString(36).slice(2, 8)}`;
  list.id = listId;
  input.setAttribute("list", listId);
  input.value = value || "";
  choices.forEach((choice) => {
    const option = document.createElement("option");
    option.value = choice.value;
    option.label = choice.label;
    option.textContent = choice.label;
    list.append(option);
  });
  input.addEventListener("change", () => onChange(input.value.trim()));
  field.append(caption, input, list);
  return field;
}

function getBoundaryLevelChoices() {
  return [
    { value: "", label: "—" },
    { value: "ADM0", label: "ADM0 · Staat / Land" },
    { value: "ADM1", label: "ADM1 · Bundesland / Region" },
    { value: "ADM2", label: "ADM2 · Kreis / Bezirk" },
    { value: "ADM3", label: "ADM3 · Gemeindeebene / Unterbezirk" },
    { value: "ADM4", label: "ADM4 · lokale Verwaltungsebene" },
    { value: "ADM5", label: "ADM5 · feinste Verwaltungsebene" },
    { value: "electoral_district", label: "Wahlkreis" },
    { value: "municipality", label: "Gemeinde" },
    { value: "continent", label: "Kontinent / Landfläche" },
    { value: "coastline", label: "Küstenlinie" },
    { value: "custom", label: "Benutzerdefiniert" },
  ];
}

function createCheckboxField(label, checked, onChange) {
  const field = document.createElement("label");
  field.className = "structured-editor-check";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = checked === true;
  input.addEventListener("change", () => onChange(input.checked));
  const caption = document.createElement("span");
  caption.textContent = label;
  field.append(input, caption);
  return field;
}

function createLayerEditorSections(item) {
  const boundarySet = ensureBoundarySetShape(item);
  const classificationTarget = getMapClassificationTarget(item, boundarySet);
  const sections = [];
  const availableChapterKeys = new Set(["display", "identity", "classification", "source", "time"]);
  if (boundarySet) availableChapterKeys.add("features");
  if (state.activeEditorChapterKey && !availableChapterKeys.has(state.activeEditorChapterKey)) {
    state.activeEditorChapterKey = "";
  }

  const display = createEditorSection("Anzeige", "Diese Werte steuern, wie die Karte im aktiven Projekt erscheint.", {
    key: "display",
    icon: "../assets/icons/globus/mdi/eye-outline.svg",
  });
  display.append(
    createColorPickerField("Anzeigefarbe", item.display && Object.prototype.hasOwnProperty.call(item.display, "color") ? item.display.color : DEFAULT_LAYER_FILL_COLOR, (value) => {
      item.display = item.display || {};
      item.display.color = value ? normalizeColorValue(value, DEFAULT_LAYER_FILL_COLOR) : "";
      persistEditorMutation(item, { renderBrowser: true, renderGlobe: true });
    }, { fallback: DEFAULT_LAYER_FILL_COLOR }),
    createColorPickerField("Outline-Farbe", item.display && Object.prototype.hasOwnProperty.call(item.display, "outlineColor") ? item.display.outlineColor : DEFAULT_LAYER_OUTLINE_COLOR, (value) => {
      item.display = item.display || {};
      item.display.outlineColor = value ? normalizeColorValue(value, DEFAULT_LAYER_OUTLINE_COLOR) : "";
      persistEditorMutation(item, { renderGlobe: true });
    }, { fallback: DEFAULT_LAYER_OUTLINE_COLOR }),
    createTextInputField("Titel im Browser", item.name || "", (value) => {
      item.name = repairLegacyText(value);
      if (boundarySet) boundarySet.title = item.name;
      persistEditorMutation(item, { renderBrowser: true });
    }),
    createCheckboxField("Sichtbar", item.display?.visible !== false, (checked) => {
      item.display = item.display || {};
      item.display.visible = checked;
      persistEditorMutation(item, { renderBrowser: true, renderGlobe: true });
    }),
  );
  sections.push(display);

  const identity = createEditorSection("Identität", "Stabile IDs, Typen und Codes. Diese Werte sind wichtig für spätere Tabellenzuordnung.", {
    key: "identity",
    icon: "../assets/icons/globus/mdi/identifier.svg",
  });
  if (boundarySet) {
    identity.append(
      createTextInputField("Boundary-Set-ID", boundarySet.id || "", (value) => {
        boundarySet.id = slugifyBoundaryId(value, boundarySet.id || "boundary-set");
        item.geometryRef = { ...(item.geometryRef || {}), boundarySetId: boundarySet.id };
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Stable-ID", boundarySet.stable_id || "", (value) => {
        boundarySet.stable_id = slugifyBoundaryId(value, boundarySet.stable_id || boundarySet.id || "boundary");
        boundarySet.version_id = boundarySet.version_id || createBoundaryVersionId(boundarySet.stable_id, boundarySet.valid_from, boundarySet.valid_to);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Version-ID", boundarySet.version_id || "", (value) => {
        boundarySet.version_id = repairLegacyText(value.trim());
        persistEditorMutation(item);
      }),
      createTextInputField("Wikidata-ID", boundarySet.wikidata_id || "", (value) => {
        boundarySet.wikidata_id = normalizeWikidataId(value);
        item.wikidataId = boundarySet.wikidata_id;
        persistEditorMutation(item, { renderBrowser: true });
      }, { placeholder: "Q…" }),
      createSelectField("Kartentyp", boundarySet.boundary_type || "unknown", [
        { value: "unknown", label: "Unbestimmt" },
        { value: "administrative", label: "Administrative Grenzen" },
        { value: "electoral_districts", label: "Wahlkreise" },
        { value: "municipalities", label: "Gemeinden" },
        { value: "historical_boundaries", label: "Historische Grenzen" },
        { value: "other", label: "Andere" },
      ], (value) => {
        boundarySet.boundary_type = value;
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createSearchableSelectField("Land ISO-3", boundarySet.country_iso3 || "", getIso3CountryChoices(), (value) => {
        boundarySet.country_iso3 = value.trim().toUpperCase();
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createSelectField("Ebene", boundarySet.admin_level || "", getBoundaryLevelChoices(), (value) => {
        boundarySet.admin_level = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Provider", boundarySet.provider || "", (value) => {
        boundarySet.provider = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Provider-ID", boundarySet.provider_boundary_id || "", (value) => {
        boundarySet.provider_boundary_id = repairLegacyText(value);
        persistEditorMutation(item);
      }),
      createSelectField("Review-Status", boundarySet.review_status || "imported", [
        { value: "imported", label: "Importiert" },
        { value: "normalized", label: "Normalisiert" },
        { value: "reviewed", label: "Geprüft" },
        { value: "canonical", label: "Kanonisch" },
        { value: "blocked", label: "Gesperrt" },
      ], (value) => {
        boundarySet.review_status = value;
        persistEditorMutation(item);
      }),
    );
  } else {
    identity.append(
      createTextInputField("Layer-ID", item.id || "", () => {}, { readonly: true }),
      createTextInputField("Typ", item.kind || "", () => {}, { readonly: true }),
      createTextInputField("Wikidata-ID", item.wikidataId || "", (value) => {
        item.wikidataId = normalizeWikidataId(value);
        persistEditorMutation(item, { renderBrowser: true });
      }, { placeholder: "Q…" }),
      createSearchableSelectField("ISO-3", item.iso3 || "", getIso3CountryChoices(), (value) => {
        item.iso3 = value.trim().toUpperCase();
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createSelectField("Ebene", item.adminLevel || "", getBoundaryLevelChoices(), (value) => {
        item.adminLevel = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Detail", item.detail || "", (value) => {
        item.detail = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
    );
  }
  sections.push(identity);

  const classification = createEditorSection("Kategorisierung", "Diese Werte beschreiben die Rolle der Geometrie im politischen, rechtlichen oder historischen Ordnungsmodell. Sie helfen später bei Suche, Filterung, Tabellenzuordnung und Darstellung.", {
    key: "classification",
    icon: "../assets/icons/globus/mdi/shape-outline.svg",
  });
  const classificationAssistantHint = document.createElement("p");
  classificationAssistantHint.className = "structured-editor-field-help structured-editor-assistant-hint";
  classificationAssistantHint.innerHTML = `Zur Einordnung kann der <a href="https://chatgpt.com/g/g-6a4781e83c5c8191be9ad53cead4f189-earthmap-gebietsklassifizierer" target="_blank" rel="noopener noreferrer">EarthMap-Gebietsklassifizierer</a> helfen.`;
  const relationToParent = classificationTarget.relation_to_parent || "";
  const parentIdField = relationToParent && relationToParent !== "none"
    ? createTextInputField("Parent-ID", classificationTarget.parent_id || "", (value) => {
      classificationTarget.parent_id = value.trim();
      persistEditorMutation(item, { renderBrowser: true });
    }, { placeholder: "z. B. boundary-set-id oder Objekt-ID" })
    : null;
  classification.append(
    classificationAssistantHint,
    createSelectField("Typ", classificationTarget.type || "", MAP_TYPE_CHOICES, (value) => {
      classificationTarget.type = value;
      if (boundarySet) boundarySet.boundary_type = value || boundarySet.boundary_type || "unknown";
      persistEditorMutation(item, { renderBrowser: true });
    }),
    createSelectField("Rang", classificationTarget.rank == null ? "" : String(classificationTarget.rank), MAP_RANK_CHOICES, (value) => {
      classificationTarget.rank = value === "" ? "" : Number(value);
      persistEditorMutation(item, { renderBrowser: true });
    }),
    createSelectField("Souveränitätsstatus", classificationTarget.sovereignty_status || "", SOVEREIGNTY_STATUS_CHOICES, (value) => {
      classificationTarget.sovereignty_status = value;
      persistEditorMutation(item, { renderBrowser: true });
    }),
    createSelectField("Konstitutioneller Status", classificationTarget.constitutional_status || "", CONSTITUTIONAL_STATUS_CHOICES, (value) => {
      classificationTarget.constitutional_status = value;
      persistEditorMutation(item, { renderBrowser: true, renderGlobe: true });
    }),
    createSelectField("Beziehung zum Parent", classificationTarget.relation_to_parent || "", RELATION_TO_PARENT_CHOICES, (value) => {
      classificationTarget.relation_to_parent = value;
      if (!value || value === "none") classificationTarget.parent_id = "";
      persistEditorMutation(item, { renderBrowser: true });
      renderObjectEditor();
    }),
    ...(parentIdField ? [parentIdField] : []),
    createSelectField("Geometrischer Geltungsbereich", classificationTarget.geometry_scope || "", GEOMETRY_SCOPE_CHOICES, (value) => {
      classificationTarget.geometry_scope = value;
      persistEditorMutation(item, { renderBrowser: true });
    }),
  );
  sections.push(classification);

  const source = createEditorSection("Quelle und Lizenz", "Diese Felder entscheiden später, ob eine Karte nur intern nutzbar oder veröffentlichungsfähig ist.", {
    key: "source",
    icon: "../assets/icons/globus/material-symbols/source-notes-outline.svg",
  });
  if (boundarySet) {
    source.append(
      createTextInputField("Quelle", boundarySet.source.label || "", (value) => {
        boundarySet.source.label = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Quell-URL", boundarySet.source.url || "", (value) => {
        boundarySet.source.url = value.trim();
        persistEditorMutation(item);
      }),
      createTextInputField("Abrufdatum", boundarySet.source.accessed_at || "", (value) => {
        boundarySet.source.accessed_at = value.trim();
        persistEditorMutation(item);
      }, { type: "date" }),
      createTextInputField("Lizenz-ID", boundarySet.license.id || "", (value) => {
        boundarySet.license.id = repairLegacyText(value);
        persistEditorMutation(item);
      }),
      createTextInputField("Lizenz", boundarySet.license.label || "", (value) => {
        boundarySet.license.label = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Lizenz-URL", boundarySet.license.url || "", (value) => {
        boundarySet.license.url = value.trim();
        persistEditorMutation(item);
      }),
      createTextInputField("Lizenzhinweis", boundarySet.license.detail || "", (value) => {
        boundarySet.license.detail = repairLegacyText(value);
        persistEditorMutation(item);
      }, { multiline: true }),
      createCheckboxField("Wikimedia-kompatibel", boundarySet.license.compatibility.wikimedia === true, (checked) => {
        boundarySet.license.compatibility.wikimedia = checked;
        persistEditorMutation(item);
      }),
      createCheckboxField("OpenStreetMap-kompatibel", boundarySet.license.compatibility.openstreetmap === true, (checked) => {
        boundarySet.license.compatibility.openstreetmap = checked;
        persistEditorMutation(item);
      }),
      createCheckboxField("Namensnennung erforderlich", boundarySet.license.compatibility.attribution_required === true, (checked) => {
        boundarySet.license.compatibility.attribution_required = checked;
        persistEditorMutation(item);
      }),
    );
  } else {
    source.append(
      createTextInputField("Quelle", item.source || "", (value) => {
        item.source = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Referenz", item.sourceUrl || "", (value) => {
        item.sourceUrl = value.trim();
        persistEditorMutation(item);
      }),
      createTextInputField("Lizenz", item.license || "", (value) => {
        item.license = repairLegacyText(value);
        persistEditorMutation(item, { renderBrowser: true });
      }),
    );
  }
  sections.push(source);

  const time = createEditorSection("Zeit und Gültigkeit", "Gültigkeiten helfen später, historische oder politische Boundary-Sets korrekt zu wählen.", {
    key: "time",
    icon: "../assets/icons/globus/mdi/calendar-clock-outline.svg",
  });
  if (boundarySet) {
    time.append(
      createTextInputField("Repräsentiertes Jahr", boundarySet.year_represented || "", (value) => {
        boundarySet.year_represented = value.trim();
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Gültig seit", boundarySet.valid_from || "", (value) => {
        boundarySet.valid_from = value.trim();
        persistEditorMutation(item, { renderBrowser: true });
      }, { type: "date" }),
      createTextInputField("Gültig bis", boundarySet.valid_to || "", (value) => {
        boundarySet.valid_to = value.trim() || null;
        persistEditorMutation(item, { renderBrowser: true });
      }, { type: "date" }),
      createSelectField("Genauigkeit", boundarySet.valid_precision || "unknown", [
        { value: "day", label: "Tag" },
        { value: "month", label: "Monat" },
        { value: "year", label: "Jahr" },
        { value: "range", label: "Zeitraum" },
        { value: "unknown", label: "Unbekannt" },
      ], (value) => {
        boundarySet.valid_precision = value;
        persistEditorMutation(item);
      }),
      createSelectField("Zeitstatus", boundarySet.temporal_status || "undated_reference", [
        { value: "current", label: "Aktuell" },
        { value: "historical", label: "Historisch" },
        { value: "undated_reference", label: "Undatierte Referenz" },
        { value: "working", label: "Arbeitsfassung" },
        { value: "unknown", label: "Unbekannt" },
      ], (value) => {
        boundarySet.temporal_status = value;
        persistEditorMutation(item, { renderBrowser: true });
      }),
      createTextInputField("Zeitnotiz", boundarySet.temporal_note || "", (value) => {
        boundarySet.temporal_note = repairLegacyText(value);
        persistEditorMutation(item);
      }),
    );
  } else {
    time.append(
      createTextInputField("Zeitspanne", item.temporalCoverage?.label || "", (value) => {
        item.temporalCoverage = { ...(item.temporalCoverage || {}), label: repairLegacyText(value) };
        persistEditorMutation(item, { renderBrowser: true });
      }),
    );
  }
  sections.push(time);

  if (boundarySet) {
    const content = createEditorSection("Einzelflächen", "Die Geometrien bleiben erhalten; hier prüfen wir zunächst Identität, Namen und Wikidata-Bezüge.", {
      key: "features",
      icon: "../assets/icons/globus/mdi/vector-polygon.svg",
    });
    const unitList = document.createElement("div");
    unitList.className = "boundary-feature-list";
    const featureCount = getLibraryItemFeatureCount(item);
    const listedFeatures = boundarySet.features?.length
      ? boundarySet.features
      : (state.boundarySetFeatureCache.get(boundarySet.geometryStorage?.key) || []);
    if (!listedFeatures.length && boundarySet.geometryStorage?.provider === "indexeddb") {
      requestArchivedBoundarySetFeatures(item);
      const note = document.createElement("p");
      note.className = "empty-state";
      note.textContent = `${featureCount} Einheiten sind im EarthMap-Archiv gespeichert und werden geladen.`;
      unitList.append(note);
    }
    listedFeatures.slice(0, 80).forEach((feature) => {
      const row = document.createElement("div");
      row.className = "boundary-feature-row";
      const title = document.createElement("strong");
      title.textContent = feature.name || feature.id;
      const meta = document.createElement("span");
      meta.textContent = [feature.id, feature.wikidata_id].filter(Boolean).join(" · ") || "ohne ID";
      row.append(title, meta);
      unitList.append(row);
    });
    if (featureCount > 80) {
      const note = document.createElement("p");
      note.className = "empty-state";
      note.textContent = `Weitere ${featureCount - 80} Einheiten sind importiert, werden hier aber aus Performancegründen nicht vollständig gelistet.`;
      unitList.append(note);
    }
    content.append(unitList);
    sections.push(content);
  }

  return sections;
}

function persistStatisticLayerMutation(layer, options = {}) {
  layer.title = repairLegacyText(layer.title || layer.name || "Statistik");
  layer.name = layer.title;
  if (options.deferMapRender !== true) {
    if (layer.origin === "search") rebuildSearchResultDataLayerMatches(layer);
    else rebuildGearBoxDataLayerMatches(layer);
  }
  persistProjects();
  if (options.renderBrowser !== false) renderProjectBrowser();
  if (options.deferMapRender === true) {
    markDisplayLayerPending(layer);
  } else if (layer.origin === "search") {
    syncMapLibreSearchHighlight({ syncAdmin1: false, forceReinstall: true });
    window.requestAnimationFrame?.(() => syncMapLibreSearchHighlight({ syncAdmin1: false, forceReinstall: true }));
  }
  if (options.renderGlobe !== false && options.deferMapRender !== true) renderGlobe();
  if (ui.layerEditorTitle) ui.layerEditorTitle.textContent = layer.title;
  if (ui.layerEditorSummary) ui.layerEditorSummary.textContent = getLayerEditorSummary(layer);
}

function createStatisticStyleDraftFromLayer(layer) {
  const style = layer?.gearBox?.style || {};
  const activeValueKey = getActiveGearBoxValueKey(layer);
  const activeStyle = getActiveGearBoxValueStyle(style, activeValueKey);
  const contextStyle = style.context || {};
  const isSearchLayer = layer?.origin === "search";
  const usesSearchResultMode = isSearchLayer
    && activeStyle.search_result_mode !== false
    && (activeStyle.auto_color_mode === "search_result" || activeStyle.search_result_mode === true);
  return {
    activeValueKey,
    valueStyles: style.value_styles || {},
    styleMode: usesSearchResultMode ? "automatic" : (activeStyle.mode || "manual"),
    autoColorMode: usesSearchResultMode ? "search_result" : (activeStyle.auto_color_mode === "palette" ? "value_range" : (activeStyle.auto_color_mode || "value_range")),
    baseColor: activeStyle.base_color || "#2166ac",
    lightnessMin: activeStyle.lightness_min ?? 32,
    lightnessMax: activeStyle.lightness_max ?? 84,
    valueRangeStart: activeStyle.value_range_start ?? activeStyle.value_range?.start ?? 0,
    valueRangeEnd: activeStyle.value_range_end ?? activeStyle.value_range?.end ?? 100,
    valueRangeStartColor: activeStyle.value_range_start_color || activeStyle.value_range?.start_color || "#c12737",
    valueRangeEndColor: activeStyle.value_range_end_color || activeStyle.value_range?.end_color || "#5aa469",
    valueRangeSteps: activeStyle.value_range_steps ?? activeStyle.value_range?.steps ?? 5,
    showValuesOnMap: activeStyle.show_values_on_map === true,
    contextFill: contextStyle.fill || style.context_fill || getMapSearchSelectedAreaColor(),
    contextOutline: contextStyle.outline || style.context_outline || getMapSearchSelectedOutlineColor(),
    classes: Array.isArray(activeStyle.classes) && activeStyle.classes.length
      ? activeStyle.classes.map((entry) => ({
        from: entry.from == null ? "" : String(entry.from),
        to: entry.to == null ? "" : String(entry.to),
        fill: entry.fill || "#d6ecff",
      }))
      : [{ from: "0", to: "100", fill: "#d6ecff" }],
  };
}

function syncStatisticStyleDraftToLayer(layer, styleDraft) {
  const toStoredBoundary = (value) => {
    const parsed = parseGearBoxNumber(value);
    return parsed == null ? null : parsed;
  };
  layer.gearBox = layer.gearBox || {};
  const activeValueKey = styleDraft.activeValueKey || getActiveGearBoxValueKey(layer);
  const renderAsSearchResult = layer.origin === "search"
    && styleDraft.styleMode === "automatic"
    && styleDraft.autoColorMode === "search_result";
  const previousStyle = layer.gearBox.style || {};
  const activeValueStyle = {
    mode: styleDraft.styleMode || "manual",
    auto_color_mode: styleDraft.autoColorMode || "value_range",
    search_result_mode: renderAsSearchResult,
    base_color: styleDraft.baseColor || "#2166ac",
    lightness_min: Number(styleDraft.lightnessMin) || 32,
    lightness_max: Number(styleDraft.lightnessMax) || 84,
    value_range_start: Number.isFinite(Number(styleDraft.valueRangeStart)) ? Number(styleDraft.valueRangeStart) : 0,
    value_range_end: Number.isFinite(Number(styleDraft.valueRangeEnd)) ? Number(styleDraft.valueRangeEnd) : 100,
    value_range_start_color: normalizeColorValue(styleDraft.valueRangeStartColor, "#c12737") || "#c12737",
    value_range_end_color: normalizeColorValue(styleDraft.valueRangeEndColor, "#5aa469") || "#5aa469",
    value_range_steps: clamp(Math.round(Number(styleDraft.valueRangeSteps) || 5), 2, 24),
    show_values_on_map: styleDraft.showValuesOnMap === true,
    context: {
      fill: normalizeColorValue(styleDraft.contextFill, getMapSearchSelectedAreaColor()) || getMapSearchSelectedAreaColor(),
      outline: normalizeColorValue(styleDraft.contextOutline, getMapSearchSelectedOutlineColor()) || getMapSearchSelectedOutlineColor(),
    },
    classes: getGearBoxClassesForDraft(styleDraft).map((entry) => ({
      from: toStoredBoundary(entry.from),
      to: toStoredBoundary(entry.to),
      fill: normalizeColorValue(entry.fill, "#d6ecff") || "#d6ecff",
    })),
  };
  layer.gearBox.style = {
    ...previousStyle,
    active_value_key: activeValueKey,
    value_id: slugifyBoundaryId(activeValueKey, activeValueKey),
    value_styles: {
      ...(previousStyle.value_styles || {}),
      [activeValueKey]: activeValueStyle,
    },
    // Kompatibilitätsbrücke für ältere Render-/Exportpfade: Die aktive
    // Wertereihe spiegelt ihre Darstellung zusätzlich auf der bisherigen
    // flachen style-Ebene.
    ...activeValueStyle,
  };
}

function createStatisticPropertySections(target, mode = "draft") {
  const isLayer = mode === "layer";
  const draft = isLayer ? createStatisticStyleDraftFromLayer(target) : target;
  const headers = isLayer
    ? (target.table?.headers || [])
    : (target.matchPreview?.headers || []);
  const gearBox = isLayer ? (target.gearBox || {}) : null;
  if (isLayer) {
    gearBox.join = gearBox.join || {};
    gearBox.values = Array.isArray(gearBox.values) && gearBox.values.length ? gearBox.values : [{}];
    target.gearBox = gearBox;
  }
  const rerenderLayerEditor = () => {
    persistStatisticLayerMutation(target);
    renderObjectEditor();
  };
  const availableChapterKeys = new Set(["statistic-general", "statistic-matching", "statistic-display"]);
  if (state.activeEditorChapterKey && !availableChapterKeys.has(state.activeEditorChapterKey)) {
    state.activeEditorChapterKey = "";
  }
  const objectLabel = isLayer && target.origin === "search" ? "Suchkarte" : "Statistik";

  const general = createEditorSection("Allgemein", `Diese ${objectLabel} ist ein eigenes Browserobjekt. Sie speichert Werte, Quellen, Join-Regeln und Darstellung, aber keine eigene Geometriewahrheit.`, {
    key: "statistic-general",
    icon: "../assets/icons/globus/mdi/chart-box-outline.svg",
  });
  general.append(
    createTextInputField("Titel im Browser", isLayer ? (target.title || target.name || "") : target.title, (value) => {
      if (isLayer) {
        target.title = repairLegacyText(value || "Statistik");
        rerenderLayerEditor();
      } else {
        target.title = repairLegacyText(value || "Statistik");
      }
    }),
    ...(isLayer ? [
      createTextInputField("Herkunftstyp", target.origin === "search" ? "Suche" : "Statistik", () => {}, { readonly: true }),
    ] : []),
    createTextInputField("Boundary-Set-Version", isLayer ? (gearBox.target_boundary_set?.version_id || "") : target.targetBoundarySetVersionId, (value) => {
      if (isLayer) {
        gearBox.target_boundary_set = gearBox.target_boundary_set || {};
        gearBox.target_boundary_set.version_id = repairLegacyText(value);
        rerenderLayerEditor();
      } else {
        target.targetBoundarySetVersionId = repairLegacyText(value);
      }
    }),
    ...(isLayer ? [
      createCheckboxField("Sichtbar", target.visible !== false, (checked) => {
        target.visible = checked;
        rerenderLayerEditor();
      }),
      createTextInputField("Layer-ID", target.id || "", () => {}, { readonly: true }),
      createTextInputField("Zeilen", String(target.table?.rows?.length || 0), () => {}, { readonly: true }),
      createTextInputField("Gematcht", String(target.valueMatches?.length || 0), () => {}, { readonly: true }),
    ] : []),
  );

  const matching = createEditorSection("Matching", "Diese Angaben erklären EarthMap, wie CSV-Zeilen an Boundaries andocken.", {
    key: "statistic-matching",
    icon: "../assets/icons/globus/mdi/link-variant.svg",
  });
  const matchingActions = document.createElement("div");
  matchingActions.className = "gearbox-actions";
  if (isLayer) {
    const hydrateButton = document.createElement("button");
    hydrateButton.type = "button";
    hydrateButton.className = "secondary-button";
    hydrateButton.textContent = "Geometrien laden und neu matchen";
    hydrateButton.addEventListener("click", async () => {
      hydrateButton.disabled = true;
      hydrateButton.setAttribute("aria-busy", "true");
      try {
        await ensureGearBoxBoundaryChunksForRows(target.table?.rows || []);
        rebuildGearBoxDataLayerMatches(target);
        persistProjects();
        renderProjectBrowser();
        renderObjectEditor();
        renderGlobe();
      } finally {
        hydrateButton.disabled = false;
        hydrateButton.removeAttribute("aria-busy");
      }
    });
    matchingActions.append(hydrateButton);
  }
  matching.append(
    ...(isLayer ? [matchingActions] : []),
    createSelectField("Tabellenschlüssel", isLayer ? (gearBox.join.table_key || "") : target.tableKey, headers.map((header) => ({ value: header, label: header })), (value) => {
      if (isLayer) {
        gearBox.join.table_key = value;
        rerenderLayerEditor();
      } else {
        target.tableKey = value;
        evaluateGearBoxDraft(target);
        renderGearBoxPanel();
      }
    }, { help: "CSV-Spalte, die auf eine Boundary gematcht wird." }),
    createSelectField("Boundary-Feld", isLayer ? (gearBox.join.boundary_key || "stable_id") : target.boundaryKey, getGearBoxBoundaryChoices(), (value) => {
      if (isLayer) {
        gearBox.join.boundary_key = value || "stable_id";
        rerenderLayerEditor();
      } else {
        target.boundaryKey = value;
        evaluateGearBoxDraft(target);
        renderGearBoxPanel();
      }
    }),
  );

  const display = createEditorSection("Darstellung", "Diese Werte steuern, wie Focus- und Context-Elemente auf der Karte eingefärbt werden.", {
    key: "statistic-display",
    icon: "../assets/icons/globus/mdi/palette-outline.svg",
  });
  display.append(createGearBoxStyleEditor(draft, isLayer ? {
    allowSearchResultMode: target.origin === "search",
    valueDefinitions: getGearBoxValueDefinitions(target),
    onActiveValueChange: (valueKey) => {
      target.gearBox = target.gearBox || {};
      target.gearBox.style = target.gearBox.style || {};
      target.gearBox.style.active_value_key = valueKey;
      target.gearBox.style.value_id = slugifyBoundaryId(valueKey, valueKey);
      markDisplayLayerPending(target);
      persistStatisticLayerMutation(target, { renderBrowser: false, renderGlobe: false, deferMapRender: true });
      renderObjectEditor();
    },
    onChange: (styleDraft) => {
      syncStatisticStyleDraftToLayer(target, styleDraft);
      markDisplayLayerPending(target);
      persistStatisticLayerMutation(target, { renderBrowser: false, renderGlobe: false, deferMapRender: true });
      renderObjectEditor();
    },
  } : {
    valueDefinitions: getGearBoxValueDefinitions(draft),
    onActiveValueChange: (valueKey) => {
      draft.activeValueKey = valueKey;
      draft.valueKey = valueKey;
      renderGearBoxPanel();
    },
  }));
  display.append(createGearBoxContextStyleEditor(draft, isLayer ? {
    onChange: (styleDraft) => {
      syncStatisticStyleDraftToLayer(target, styleDraft);
      markDisplayLayerPending(target);
      persistStatisticLayerMutation(target, { renderBrowser: false, renderGlobe: false, deferMapRender: true });
      renderObjectEditor();
    },
  } : undefined));
  if (!isLayer) return [general, matching, display];
  return [
    createStatisticApplyActions((button) => applyStatisticLayerProperties(target, button)),
    general,
    matching,
    display,
  ];
}

function createStatisticLayerEditorSections(layer) {
  return createStatisticPropertySections(layer, "layer");
}

function createButtonIconElement(iconUrl) {
  const icon = document.createElement("span");
  icon.className = "z-button-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.style.setProperty("--z-button-icon-mask", `url("${new URL(iconUrl, document.baseURI).href}")`);
  return icon;
}

function createButtonLabelElement(label) {
  const text = document.createElement("span");
  text.className = "z-button-label";
  text.textContent = label;
  return text;
}

function createTemplateButton(label, { className = "secondary-button", icon = "" } = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  if (icon) button.append(createButtonIconElement(icon));
  button.append(createButtonLabelElement(label));
  return button;
}

function setTemplateButtonLabel(button, label) {
  const labelNode = button?.querySelector?.(".z-button-label");
  if (labelNode) {
    labelNode.textContent = label;
  } else if (button) {
    button.textContent = label;
  }
}

function getTemplateButtonLabel(button) {
  return button?.querySelector?.(".z-button-label")?.textContent || button?.textContent || "";
}

function createStatisticApplyButton(label = "Änderungen übernehmen") {
  return createTemplateButton(label, {
    className: "secondary-button csv-apply-button statistic-apply-button",
    icon: "../assets/icons/globus/material-symbols/save-outline.svg",
  });
}

function setStatisticApplyButtonState(button, stateName, label = "") {
  if (!button) return;
  if (stateName === "busy") {
    button.disabled = true;
    button.classList.add("is-applying");
    button.setAttribute("aria-busy", "true");
    button.dataset.previousLabel = getTemplateButtonLabel(button) || button.dataset.previousLabel || "Änderungen übernehmen";
    setTemplateButtonLabel(button, label || "Übernehme …");
    return;
  }
  if (stateName === "confirmed") {
    button.classList.remove("is-applying");
    button.classList.add("is-confirmed");
    setTemplateButtonLabel(button, label || "Übernommen");
    return;
  }
  button.disabled = false;
  button.removeAttribute("aria-busy");
  button.classList.remove("is-applying", "is-confirmed");
  setTemplateButtonLabel(button, label || button.dataset.previousLabel || "Änderungen übernehmen");
}

async function applyCsvCodeToStatisticLayer(layer, csvText, triggerButton = null) {
  if (!layer) return false;
  if (triggerButton) {
    setStatisticApplyButtonState(triggerButton, "busy");
  }
  try {
    layer.table = layer.table || {};
    const delimiter = layer.table.delimiter || ";";
    const parsed = parseDelimitedRows(csvText, delimiter, layer.table.hasHeader !== false);
    const normalizedHeaders = ensureGearBoxValueTableHeaders(parsed.headers);
    normalizeGearBoxValueColumns(normalizedHeaders, parsed.rows, { unit: layer?.gearBox?.values?.[0]?.unit || "" });
    layer.table.headers = normalizedHeaders;
    layer.table.rows = parsed.rows;
    layer.table.raw = serializeDelimitedRows(normalizedHeaders, parsed.rows, delimiter);
    if (layer.gearBox?.values?.[0]) {
      const currentValueKey = layer.gearBox.values[0].table_key || "";
      if (!currentValueKey || String(currentValueKey).toLowerCase() === "value" || !normalizedHeaders.includes(currentValueKey)) {
        layer.gearBox.values[0].table_key = "value1";
      }
    }
    syncGearBoxLayerValueDefinitions(layer);

    if (layer.origin === "search") {
      normalizeSearchDataLayerProvenance(layer);
      layer.valueMatches = [];
      layer.matchPreview = {
        ...(layer.matchPreview || {}),
        headers: layer.table.headers || [],
        rowCount: layer.table.rows.length,
        boundaryCount: layer.table.rows.length,
        matched: 0,
        missing: [],
        pending: true,
      };
      scheduleSearchResultLayerHydration(layer, { delay: 80, force: true });
      syncMapLibreSearchHighlight({ syncAdmin1: false });
    } else {
      await ensureGearBoxBoundaryChunksForRows(layer.table.rows || []);
      rebuildGearBoxDataLayerMatches(layer);
    }

    persistProjects();
    renderProjectBrowser();
    renderObjectEditor();
    removeMapLibreSearchHighlightLayer();
    requestPreviewDataLayerSync();
    showEarthMapFeedback(`Änderungen aus dem CSV-Code wurden übernommen (${layer.table.rows.length} Zeilen).`);
    if (triggerButton) {
      setStatisticApplyButtonState(triggerButton, "confirmed");
      window.setTimeout(() => {
        setStatisticApplyButtonState(triggerButton, "idle");
      }, 1200);
    }
    return true;
  } finally {
    if (triggerButton) {
      if (!triggerButton.classList.contains("is-confirmed")) setStatisticApplyButtonState(triggerButton, "idle");
    }
  }
}

async function applyStatisticLayerProperties(layer, triggerButton = null) {
  if (!layer) return false;
  if (triggerButton) setStatisticApplyButtonState(triggerButton, "busy");
  try {
    persistStatisticLayerMutation(layer, { renderBrowser: true, renderGlobe: false, deferMapRender: false });
    refreshDataLayerDisplayStyles(layer);
    persistProjects();
    state.pendingDisplayLayerIds.delete(layer.id);
    removeMapLibreSearchHighlightLayer();
    requestPreviewDataLayerSync();
    renderMapHarmonyDiagnostics();
    showEarthMapFeedback("Eigenschaften und Darstellung wurden übernommen.");
    if (triggerButton) {
      setStatisticApplyButtonState(triggerButton, "confirmed");
      window.setTimeout(() => setStatisticApplyButtonState(triggerButton, "idle"), 1200);
    }
    return true;
  } finally {
    if (triggerButton && !triggerButton.classList.contains("is-confirmed")) setStatisticApplyButtonState(triggerButton, "idle");
  }
}

function createStatisticApplyActions(onApply) {
  const actions = document.createElement("div");
  actions.className = "gearbox-actions statistic-apply-actions";
  const apply = createStatisticApplyButton();
  apply.addEventListener("click", () => onApply(apply));
  actions.append(apply);
  return actions;
}

function createStatisticLayerCsvEditor(layer) {
  const section = createEditorSection("CSV-Code", "Hier liegt der Rohcode der importierten Statistik. Änderungen werden in die Wertetabelle übernommen und neu gematcht.", {
    key: "statistic-csv",
    icon: "../assets/icons/globus/mdi/code-json.svg",
  });
  const actions = document.createElement("div");
  actions.className = "gearbox-actions";
  const apply = createStatisticApplyButton();
  actions.append(apply);
  const csvValue = layer.table?.raw || serializeDelimitedRows(layer.table?.headers || [], layer.table?.rows || [], layer.table?.delimiter || ";");
  const csvEditor = createEarthMapCsvCodeEditor({
    value: csvValue,
    delimiter: layer.table?.delimiter || ";",
    placeholder: "boundary_key;boundary_label;role;value1;unit1;source_label",
    onInput: (value) => {
      layer.table = layer.table || {};
      layer.table.raw = value;
    },
    onCommit: (value) => {
      layer.table = layer.table || {};
      layer.table.raw = value;
    },
  });
  apply.addEventListener("click", () => applyCsvCodeToStatisticLayer(layer, csvEditor.textarea.value, apply));
  const csvField = document.createElement("div");
  csvField.className = "structured-editor-field earthmap-csv-code-field";
  const csvLabel = document.createElement("span");
  csvLabel.textContent = "CSV-Code";
  csvField.append(csvLabel, csvEditor.wrapper);
  section.append(
    actions,
    csvField,
  );
  return section;
}

function renderCollectionImportEditor() {
  if (!ui.collectionImportTitle || !ui.collectionImportSummary || !ui.collectionImportContent || !ui.collectionImportMetaList) return;
  const pending = state.pendingBoundarySetImport;
  if (!pending?.boundarySet) {
    ui.collectionImportTitle.textContent = "Keine Sammlung geladen";
    ui.collectionImportSummary.textContent = "Importiere eine komplexe Karte, um Quelle, Lizenz, Einheiten und Kompatibilität zu prüfen.";
    ui.collectionImportContent.hidden = true;
    ui.collectionImportMetaList.replaceChildren();
    if (ui.addCollectionToProjectButton) ui.addCollectionToProjectButton.disabled = true;
    return;
  }

  const boundarySet = pending.boundarySet;
  ui.collectionImportTitle.textContent = boundarySet.title || pending.fileName || "komplexe Karte";
  ui.collectionImportSummary.textContent = `${boundarySet.features?.length || 0} Einheiten · ${boundarySet.boundary_type || "Typ ungeklärt"} · ${boundarySet.review_status || "imported"}`;
  ui.collectionImportContent.hidden = false;
  if (ui.addCollectionToProjectButton) ui.addCollectionToProjectButton.disabled = false;
  const rows = [
    ["Datei", pending.fileName || "—"],
    ["Schema", boundarySet.schema || "—"],
    ["ID", boundarySet.id || "—"],
    ["Stable-ID", boundarySet.stable_id || "—"],
    ["Version-ID", boundarySet.version_id || "—"],
    ["Typ", boundarySet.boundary_type || "—"],
    ["ISO-3", boundarySet.country_iso3 || "—"],
    ["Einheiten", String(boundarySet.features?.length || 0)],
    ["Quelle", boundarySet.source?.label || "—"],
    ["Lizenz", boundarySet.license?.label || "—"],
    ["Wikimedia", boundarySet.license?.compatibility?.wikimedia === true ? "kompatibel" : "nicht geprüft/Nein"],
    ["OpenStreetMap", boundarySet.license?.compatibility?.openstreetmap === true ? "kompatibel" : "nicht geprüft/Nein"],
    ["Gültigkeit", [boundarySet.valid_from ? `seit ${boundarySet.valid_from}` : "", boundarySet.valid_to ? `bis ${boundarySet.valid_to}` : ""].filter(Boolean).join(" · ") || "nicht geprüft"],
    ["Zeitstatus", boundarySet.temporal_status || "—"],
  ];
  ui.collectionImportMetaList.replaceChildren(...rows.flatMap(([term, description]) => {
    const dt = document.createElement("dt");
    dt.textContent = term;
    const dd = document.createElement("dd");
    dd.textContent = description;
    return [dt, dd];
  }));
}

function createEmptyGearBoxDraft() {
  return {
    schema: EARTHMAP_GEARBOX_SCHEMA,
    id: `gearbox-${Date.now()}`,
    title: "Neue Statistik",
    activeTab: "editor",
    csvCode: "",
    delimiter: ";",
    hasHeader: true,
    targetBoundarySetVersionId: getActiveBoundarySet(getActiveProject())?.version_id || "",
    tableKey: "",
    boundaryKey: "stable_id",
    valueKey: "",
    valueType: "number",
    valueUnit: "",
    classes: [
      { from: "0", to: "100", fill: "#d6ecff" },
    ],
    styleMode: "manual",
    autoColorMode: "value_range",
    baseColor: "#2166ac",
    lightnessMin: 32,
    lightnessMax: 84,
    valueRangeStart: 0,
    valueRangeEnd: 100,
    valueRangeStartColor: "#c12737",
    valueRangeEndColor: "#5aa469",
    valueRangeSteps: 5,
    showValuesOnMap: false,
    sourceLabel: "",
    sourceUrl: "",
    matchPreview: null,
    importedLayerId: "",
  };
}

function ensureGearBoxDraft() {
  if (!state.gearBoxDraft) state.gearBoxDraft = createEmptyGearBoxDraft();
  return state.gearBoxDraft;
}

function parseDelimitedRows(text, delimiter = ";", hasHeader = true) {
  const source = String(text || "")
    .replace(/^\uFEFF/, "")
    .trim()
    .replace(/^```(?:csv|tsv)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  if (!source) return { headers: [], rows: [] };
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (char === "\"" && quoted && next === "\"") {
      cell += "\"";
      index += 1;
    } else if (char === "\"") {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => String(value).trim())) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell);
  if (row.some((value) => String(value).trim())) rows.push(row);
  if (!rows.length) return { headers: [], rows: [] };
  const headers = hasHeader
    ? rows[0].map((value, index) => String(value || `Spalte ${index + 1}`).trim())
    : rows[0].map((_, index) => `Spalte ${index + 1}`);
  const dataRows = hasHeader ? rows.slice(1) : rows;
  return {
    headers,
    rows: dataRows.map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]))),
  };
}

function serializeDelimitedRows(headers = [], rows = [], delimiter = ";") {
  const escapeCell = (value) => {
    const text = String(value ?? "");
    if (text.includes(delimiter) || /["\r\n]/.test(text)) {
      return `"${text.replace(/"/g, "\"\"")}"`;
    }
    return text;
  };
  return [
    headers.map(escapeCell).join(delimiter),
    ...rows.map((row) => headers.map((header) => escapeCell(row?.[header] ?? "")).join(delimiter)),
  ].join("\n");
}

function parseDelimitedDisplayLine(line, delimiter = ";") {
  const cells = [];
  let cell = "";
  let quoted = false;
  const source = String(line ?? "");
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    const next = source[index + 1];
    if (char === "\"" && quoted && next === "\"") {
      cell += "\"";
      index += 1;
    } else if (char === "\"") {
      quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      cells.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  return cells;
}

function getEarthMapCsvTokenClass(header = "", index = 0) {
  const key = String(header || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_");
  if (key.includes("boundary") || key === "stable_id" || key === "id") return "csv-token-boundary";
  if (key === "value" || key.includes("wert")) return "csv-token-value";
  if (key === "unit" || key.includes("einheit")) return "csv-token-unit";
  if (key.includes("source") || key.includes("quelle")) return "csv-token-source";
  if (key.includes("wiki") || key.includes("iso") || key.includes("parent") || key.includes("valid") || key.includes("aggregation")) return "csv-token-meta-key";
  return ["csv-token-boundary", "csv-token-source", "csv-token-value", "csv-token-unit"][Math.min(index, 3)] || "csv-token-source";
}

function renderHighlightedEarthMapCsvHtml(csvText, delimiter = ";") {
  const text = String(csvText ?? "");
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let headers = [];
  const joinColoredCells = (cells, tokenClasses) => cells
    .map((cell, index) => {
      const tokenClass = tokenClasses[Math.min(index, tokenClasses.length - 1)] || "csv-token-source";
      const prefix = index ? `<span class="csv-token-comma">${escapeDiagnosticText(delimiter)}</span>` : "";
      return `${prefix}<span class="${tokenClass}">${escapeDiagnosticText(cell)}</span>`;
    })
    .join("");
  return lines.map((line, lineIndex) => {
    if (!line.length) return '<span class="csv-code-line"><br></span>';
    const cells = parseDelimitedDisplayLine(line, delimiter);
    if (lineIndex === 0) {
      headers = cells.map((cell) => String(cell || "").trim());
      return `<span class="csv-code-line">${joinColoredCells(cells, cells.map(() => "csv-token-header"))}</span>`;
    }
    if (!headers.length || cells.length < 2) {
      return `<span class="csv-code-line"><span class="csv-token-error">${escapeDiagnosticText(line)}</span></span>`;
    }
    return `<span class="csv-code-line">${joinColoredCells(cells, cells.map((_, index) => getEarthMapCsvTokenClass(headers[index], index)))}</span>`;
  }).join("");
}

function createEarthMapCsvCodeEditor(options = {}) {
  const {
    value = "",
    placeholder = "",
    delimiter = ";",
    onInput = null,
    onCommit = null,
  } = options;
  const wrapper = document.createElement("div");
  wrapper.className = "csv-code-editor earthmap-csv-code-editor";

  const highlight = document.createElement("pre");
  highlight.className = "csv-code-highlight";
  highlight.setAttribute("aria-hidden", "true");

  const textarea = document.createElement("textarea");
  textarea.className = "csv-code-input";
  textarea.spellcheck = false;
  textarea.wrap = "off";
  textarea.placeholder = placeholder;
  textarea.value = String(value ?? "");

  const syncHighlight = () => {
    highlight.innerHTML = renderHighlightedEarthMapCsvHtml(textarea.value || placeholder || "", delimiter);
    highlight.scrollTop = textarea.scrollTop;
    highlight.scrollLeft = textarea.scrollLeft;
  };

  textarea.addEventListener("input", () => {
    syncHighlight();
    if (typeof onInput === "function") onInput(textarea.value);
  });
  textarea.addEventListener("change", () => {
    if (typeof onCommit === "function") onCommit(textarea.value, textarea, syncHighlight);
  });
  textarea.addEventListener("scroll", syncHighlight);

  wrapper.append(highlight, textarea);
  syncHighlight();
  return { wrapper, textarea, refresh: syncHighlight };
}

function getValueByPath(source, path) {
  if (!path) return "";
  return String(path).split(".").reduce((cursor, part) => {
    if (cursor == null) return "";
    return cursor[part];
  }, source);
}

function parseGearBoxNumber(value) {
  const raw = String(value ?? "").trim();
  const numberLike = raw.replace(/\s+/g, "").match(/[-+]?\d+(?:[.,]\d+)?/u)?.[0] || "";
  const normalized = numberLike.replace(",", ".");
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

function hexToRgbParts(hex, fallback = "#2166ac") {
  const color = normalizeColorValue(hex, fallback) || fallback;
  const intValue = Number.parseInt(color.slice(1), 16);
  return {
    red: (intValue >> 16) & 255,
    green: (intValue >> 8) & 255,
    blue: intValue & 255,
  };
}

function rgbToHex(red, green, blue) {
  return `#${[red, green, blue].map((value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl(red, green, blue) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let hue = 0;
  let saturation = 0;
  const lightness = (max + min) / 2;
  if (max !== min) {
    const delta = max - min;
    saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    hue = max === r
      ? (g - b) / delta + (g < b ? 6 : 0)
      : max === g
        ? (b - r) / delta + 2
        : (r - g) / delta + 4;
    hue /= 6;
  }
  return { hue, saturation, lightness };
}

function hslToHex(hue, saturation, lightness) {
  const hueToRgb = (p, q, t) => {
    let next = t;
    if (next < 0) next += 1;
    if (next > 1) next -= 1;
    if (next < 1 / 6) return p + (q - p) * 6 * next;
    if (next < 1 / 2) return q;
    if (next < 2 / 3) return p + (q - p) * (2 / 3 - next) * 6;
    return p;
  };
  if (saturation === 0) {
    const gray = lightness * 255;
    return rgbToHex(gray, gray, gray);
  }
  const q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
  const p = 2 * lightness - q;
  return rgbToHex(
    hueToRgb(p, q, hue + 1 / 3) * 255,
    hueToRgb(p, q, hue) * 255,
    hueToRgb(p, q, hue - 1 / 3) * 255,
  );
}

function interpolateHexColor(startColor, endColor, t) {
  const start = hexToRgbParts(startColor || "#c12737", "#c12737");
  const end = hexToRgbParts(endColor || "#5aa469", "#5aa469");
  return rgbToHex(
    start.red + (end.red - start.red) * t,
    start.green + (end.green - start.green) * t,
    start.blue + (end.blue - start.blue) * t,
  );
}

function getGearBoxClassesForDraft(draft) {
  const rawClasses = Array.isArray(draft.classes) && draft.classes.length ? draft.classes : [{ from: "0", to: "100", fill: "#d6ecff" }];
  if (draft.styleMode !== "automatic") return rawClasses;
  if (draft.autoColorMode === "search_result") return rawClasses;
  if (draft.autoColorMode === "value_range" || draft.autoColorMode === "palette") {
    const start = Number.isFinite(Number(draft.valueRangeStart)) ? Number(draft.valueRangeStart) : 0;
    const end = Number.isFinite(Number(draft.valueRangeEnd)) ? Number(draft.valueRangeEnd) : 100;
    const steps = clamp(Math.round(Number(draft.valueRangeSteps) || rawClasses.length || 5), 2, 24);
    const min = Math.min(start, end);
    const max = Math.max(start, end);
    const span = max - min || 1;
    return Array.from({ length: steps }, (_, index) => {
      const from = min + (span / steps) * index;
      const to = index === steps - 1 ? max : min + (span / steps) * (index + 1);
      const t = steps <= 1 ? 1 : index / (steps - 1);
      return {
        from: Number(from.toFixed(6)).toString(),
        to: Number(to.toFixed(6)).toString(),
        fill: interpolateHexColor(draft.valueRangeStartColor || "#c12737", draft.valueRangeEndColor || "#5aa469", start <= end ? t : 1 - t),
      };
    });
  }
  if (draft.autoColorMode === "lightness") {
    const { red, green, blue } = hexToRgbParts(draft.baseColor || "#2166ac");
    const hsl = rgbToHsl(red, green, blue);
    const min = clamp(Number(draft.lightnessMin) || 32, 0, 100) / 100;
    const max = clamp(Number(draft.lightnessMax) || 84, 0, 100) / 100;
    return rawClasses.map((entry, index) => {
      const t = rawClasses.length <= 1 ? 1 : index / (rawClasses.length - 1);
      const lightness = max + (min - max) * t;
      return { ...entry, fill: hslToHex(hsl.hue, hsl.saturation, lightness) };
    });
  }
  return rawClasses;
}

function parseGearBoxRangeBoundary(value, fallback) {
  if (value === "" || value == null) return fallback;
  const number = parseGearBoxNumber(value);
  return number == null ? fallback : number;
}

function normalizeGearBoxClassFill(value) {
  return normalizeColorValue(value, "#d6ecff") || "#d6ecff";
}

function getGearBoxClassForValue(value, classes) {
  const number = parseGearBoxNumber(value);
  if (number == null) return null;
  return classes.find((entry) => {
    const from = parseGearBoxRangeBoundary(entry.from, -Infinity);
    const to = parseGearBoxRangeBoundary(entry.to, Infinity);
    return number >= from && number <= to;
  }) || null;
}

function getActiveGearBoxDataLayer(project = getActiveProject()) {
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  return [...layers].reverse().find((layer) => layer?.kind === "gearbox-data-layer") || null;
}

function getBoundaryFeatureCandidatesForGearBox() {
  const project = getActiveProject();
  const items = getAllProjectLibraryItems(project);
  const features = [];
  items.forEach((item) => {
    const boundarySet = item?.boundarySet;
    if (!boundarySet) return;
    const listedFeatures = boundarySet.features?.length
      ? boundarySet.features
      : (state.boundarySetFeatureCache.get(boundarySet.geometryStorage?.key) || []);
    listedFeatures.forEach((feature) => {
      features.push({ item, boundarySet, feature });
    });
  });
  (getNaturalEarthCountryDataset()?.features || []).forEach((archiveFeature) => {
    const item = createNaturalEarthArchiveItemDefaults("admin_0_countries", archiveFeature);
    const boundarySet = item.boundarySet;
    (boundarySet?.features || []).forEach((feature) => {
      features.push({ item, boundarySet, feature });
    });
  });
  // Admin-1-Geometrien liegen aus Performancegründen nicht global im Speicher,
  // sondern werden pro Staat/ISO-3-Chunk geladen. Für GearBox-Matching dürfen
  // deshalb nicht nur die leichten Metadaten betrachtet werden: erst geladene
  // Chunks enthalten die eigentlichen Polygone, die später eingefärbt werden.
  state.naturalEarthAdmin1CountryChunkCache.forEach((dataset) => {
    (dataset?.features || []).forEach((archiveFeature) => {
      const item = createNaturalEarthArchiveItemDefaults("admin_1_states_provinces", archiveFeature);
      const boundarySet = item.boundarySet;
      (boundarySet?.features || []).forEach((feature) => {
        features.push({ item, boundarySet, feature });
      });
    });
  });
  (state.naturalEarthAdmin1Dataset?.features || window.EarthMapNaturalEarthAdmin1Metadata10m?.features || []).forEach((archiveFeature) => {
    const item = createNaturalEarthArchiveItemDefaults("admin_1_states_provinces", archiveFeature);
    const boundarySet = item.boundarySet;
    (boundarySet?.features || []).forEach((feature) => {
      features.push({ item, boundarySet, feature });
    });
  });
  // ADM2 folgt derselben Datenfluss-Regel wie ADM1: Metadaten sind leicht
  // durchsuchbar, die eigentlichen Geometrien werden nur aus geladenen Länder-
  // Chunks in den Matching-Pool übernommen. So bleibt die UI flink und die
  // Wertelogik kann trotzdem auf stabile Boundary-Keys andocken.
  state.naturalEarthAdmin2CountryChunkCache.forEach((dataset) => {
    (dataset?.features || []).forEach((archiveFeature) => {
      const item = createNaturalEarthArchiveItemDefaults("admin_2_counties", archiveFeature);
      const boundarySet = item.boundarySet;
      (boundarySet?.features || []).forEach((feature) => {
        features.push({ item, boundarySet, feature });
      });
    });
  });
  (state.naturalEarthAdmin2Dataset?.features || []).forEach((archiveFeature) => {
    const item = createNaturalEarthArchiveItemDefaults("admin_2_counties", archiveFeature);
    const boundarySet = item.boundarySet;
    (boundarySet?.features || []).forEach((feature) => {
      features.push({ item, boundarySet, feature });
    });
  });
  state.providerBoundaryChunkCache.forEach((dataset) => {
    (dataset?.features || []).forEach((feature) => {
      features.push({ item: null, boundarySet: null, feature });
    });
  });
  getLoadedProviderBoundaryMetadataFeatures().forEach((feature) => {
    features.push({ item: null, boundarySet: null, feature });
  });
  return features;
}

function getGearBoxBoundaryChoices() {
  return [
    { value: "stable_id", label: "stable_id" },
    { value: "version_id", label: "version_id" },
    { value: "id", label: "id" },
    { value: "name", label: "name" },
    { value: "wikidata_id", label: "wikidata_id" },
    { value: "properties.AGS", label: "properties.AGS" },
    { value: "properties.ISO_A3", label: "properties.ISO_A3" },
    { value: "properties.ADM0_A3", label: "properties.ADM0_A3" },
    { value: "properties.iso_3166_2", label: "properties.iso_3166_2" },
    { value: "properties.adm2_code", label: "properties.adm2_code" },
  ];
}

function getPreferredGearBoxTableKey(headers = []) {
  const lowered = new Map(headers.map((header) => [String(header).toLowerCase(), header]));
  return lowered.get("boundary_key")
    || lowered.get("stable_id")
    || lowered.get("iso_3166_2")
    || lowered.get("wikidata_id")
    || lowered.get("iso3")
    || lowered.get("boundary_label")
    || headers[0]
    || "";
}

function getPreferredGearBoxValueKey(headers = [], tableKey = "") {
  const lowered = new Map(headers.map((header) => [String(header).toLowerCase(), header]));
  return lowered.get("value1")
    || lowered.get("value")
    || lowered.get("wert")
    || headers.find((header) => header !== tableKey && !/^source_/i.test(header) && !/^(unit|boundary_label|boundary_key|iso3|iso_3166_2|wikidata_id|parent_key|valid_at|aggregation_method)$/i.test(header))
    || "";
}

function getGearBoxRowValue(row, key) {
  if (!row || !key) return "";
  if (Object.prototype.hasOwnProperty.call(row, key)) return row[key];
  const normalizedKey = String(key).toLowerCase();
  const actualKey = Object.keys(row).find((candidate) => String(candidate).toLowerCase() === normalizedKey);
  return actualKey ? row[actualKey] : "";
}

function addGearBoxMatchKey(keys, value) {
  addEarthMapBoundaryMatchKey(keys, value);
}

function getGearBoxFeatureMatchKeys(feature) {
  return getEarthMapBoundaryMatchKeys(feature);
}

function getGearBoxRowMatchKeys(row, preferredTableKey = "") {
  const keys = new Set();
  const specificValues = [
    getGearBoxRowValue(row, preferredTableKey),
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "version_id"),
    getGearBoxRowValue(row, "id"),
    getGearBoxRowValue(row, "wikidata_id"),
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "boundary_label"),
    getGearBoxRowValue(row, "name"),
  ];
  specificValues.forEach((value) => addGearBoxMatchKey(keys, value));
  // Statistik-Join-Regel: ISO3/Parent-Key beschreiben häufig nur den
  // übergeordneten Staat. Wenn bereits ein konkreter Boundary-Key vorhanden ist,
  // darf der Parent-Key nicht als gleichwertiger Treffer genutzt werden.
  const specificTextValues = specificValues.map((value) => String(value || "").trim()).filter(Boolean);
  const specificLooksLikeAdmin0Iso3 = specificTextValues.some((value) => /^[A-Z]{3}$/i.test(value));
  if (specificLooksLikeAdmin0Iso3 || !specificValues.some((value) => normalizeSearchText(value))) {
    [
      getGearBoxRowValue(row, "iso3"),
      getGearBoxRowValue(row, "parent_key"),
      getGearBoxRowValue(row, "adm0_a3"),
      getGearBoxRowValue(row, "ADM0_A3"),
    ].forEach((value) => addGearBoxMatchKey(keys, value));
  }
  return keys;
}

function getGearBoxRowStrongMatchKeys(row, preferredTableKey = "") {
  const keys = new Set();
  // Datenfluss-Regel: Starke Schlüssel sind technische Identitäten. Anzeigenamen
  // wie boundary_label/name bleiben bewusst draußen, weil sie global nicht
  // eindeutig sind und sonst fremde Admin1-Flächen als scheinbare Treffer laden.
  [
    getGearBoxRowValue(row, preferredTableKey),
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "feature_id"),
    getGearBoxRowValue(row, "version_id"),
    getGearBoxRowValue(row, "provider_boundary_id"),
    getGearBoxRowValue(row, "id"),
    getGearBoxRowValue(row, "wikidata_id"),
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "adm1_code"),
    getGearBoxRowValue(row, "adm2_code"),
    getGearBoxRowValue(row, "fips"),
    getGearBoxRowValue(row, "provider_boundary_id"),
  ].forEach((value) => addGearBoxMatchKey(keys, value));
  return keys;
}

function getGearBoxRowIso3Candidates(row) {
  const direct = [
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "iso3"),
    getGearBoxRowValue(row, "parent_key"),
    getGearBoxRowValue(row, "adm0_a3"),
    getGearBoxRowValue(row, "ADM0_A3"),
  ]
    .map((value) => String(value || "").trim().toUpperCase())
    .filter((value) => /^[A-Z]{3}$/.test(value));
  const iso2Candidates = [
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "boundary_key"),
  ]
    .map((value) => String(value || "").trim().toUpperCase().match(/^([A-Z]{2})-/)?.[1] || "")
    .filter(Boolean);
  const iso2ToIso3 = new Map((getNaturalEarthCountryDataset()?.features || []).map((feature) => {
    const props = feature?.properties || {};
    return [String(props.ISO_A2 || props.WB_A2 || "").toUpperCase(), String(props.ADM0_A3 || props.ISO_A3 || "").toUpperCase()];
  }));
  const engineIndex = getNaturalEarthAdmin0EngineIndex();
  if (engineIndex?.chunks?.length) {
    engineIndex.chunks.forEach((entry) => {
      const iso2 = String(entry.country_iso2 || "").toUpperCase();
      const iso3 = String(entry.country_iso3 || entry.provider_boundary_id || "").toUpperCase();
      if (iso2 && iso3) iso2ToIso3.set(iso2, iso3);
    });
  }
  const inferred = iso2Candidates
    .map((iso2) => iso2ToIso3.get(iso2))
    .filter((value) => /^[A-Z]{3}$/.test(value || ""));
  const fromAdmin1Index = [];
  const admin1Index = getNaturalEarthAdmin1EngineIndex();
  if (admin1Index?.feature_index?.length) {
    const rowKeys = getGearBoxRowStrongMatchKeys(row, "");
    admin1Index.feature_index.forEach((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.iso_3166_2,
        entry.adm1_code,
        entry.wikidata_id,
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key) && /^[A-Z]{3}$/.test(entry.country_iso3 || "")) {
          fromAdmin1Index.push(entry.country_iso3);
          break;
        }
      }
    });
  }
  const fromAdmin2Index = [];
  const admin2Index = getNaturalEarthAdmin2EngineIndex();
  if (admin2Index?.feature_index?.length) {
    const rowKeys = getGearBoxRowStrongMatchKeys(row, "");
    admin2Index.feature_index.forEach((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.iso_3166_2,
        entry.adm2_code,
        entry.fips,
        entry.wikidata_id,
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key) && /^[A-Z]{3}$/.test(entry.country_iso3 || "")) {
          fromAdmin2Index.push(entry.country_iso3);
          break;
        }
      }
    });
  }
  const fromProviderIndexes = [];
  const rowKeys = getGearBoxRowStrongMatchKeys(row, "");
  for (const index of state.providerBoundaryIndexCache.values()) {
    (index?.feature_index || []).forEach((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.wikidata_id,
        entry.title,
        ...(Array.isArray(entry.match_keys) ? entry.match_keys : []),
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key) && /^[A-Z]{3}$/.test(entry.country_iso3 || "")) {
          fromProviderIndexes.push(entry.country_iso3);
          break;
        }
      }
    });
  }
  return [...new Set([...direct, ...inferred, ...fromAdmin1Index, ...fromAdmin2Index, ...fromProviderIndexes])];
}

function getGearBoxRowBoundarySearchTerms(row) {
  return [
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "wikidata_id"),
    getGearBoxRowValue(row, "boundary_label"),
    getGearBoxRowValue(row, "name"),
    getGearBoxRowValue(row, "label"),
  ]
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
}

function getGearBoxRowCountrySearchTerms(row) {
  return [
    getGearBoxRowValue(row, "iso3"),
    getGearBoxRowValue(row, "parent_key"),
    getGearBoxRowValue(row, "country"),
    getGearBoxRowValue(row, "country_label"),
    getGearBoxRowValue(row, "admin"),
    getGearBoxRowValue(row, "adm0"),
  ]
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
}

const FRENCH_REGION_TO_DEPARTMENT_ISO3166 = {
  "FR-ARA": ["FR-01", "FR-03", "FR-07", "FR-15", "FR-26", "FR-38", "FR-42", "FR-43", "FR-63", "FR-69", "FR-73", "FR-74"],
  "FR-BFC": ["FR-21", "FR-25", "FR-39", "FR-58", "FR-70", "FR-71", "FR-89", "FR-90"],
  "FR-BRE": ["FR-22", "FR-29", "FR-35", "FR-56"],
  "FR-COR": ["FR-2A", "FR-2B"],
  "FR-CVL": ["FR-18", "FR-28", "FR-36", "FR-37", "FR-41", "FR-45"],
  "FR-GES": ["FR-08", "FR-10", "FR-51", "FR-52", "FR-54", "FR-55", "FR-57", "FR-67", "FR-68", "FR-88"],
  "FR-HDF": ["FR-02", "FR-59", "FR-60", "FR-62", "FR-80"],
  "FR-IDF": ["FR-75", "FR-77", "FR-78", "FR-91", "FR-92", "FR-93", "FR-94", "FR-95"],
  "FR-NAQ": ["FR-16", "FR-17", "FR-19", "FR-23", "FR-24", "FR-33", "FR-40", "FR-47", "FR-64", "FR-79", "FR-86", "FR-87"],
  "FR-NOR": ["FR-14", "FR-27", "FR-50", "FR-61", "FR-76"],
  "FR-OCC": ["FR-09", "FR-11", "FR-12", "FR-30", "FR-31", "FR-32", "FR-34", "FR-46", "FR-48", "FR-65", "FR-66", "FR-81", "FR-82"],
  "FR-PAC": ["FR-04", "FR-05", "FR-06", "FR-13", "FR-83", "FR-84"],
  "FR-PACA": ["FR-04", "FR-05", "FR-06", "FR-13", "FR-83", "FR-84"],
  "FR-PDL": ["FR-44", "FR-49", "FR-53", "FR-72", "FR-85"],
  "FR-GF": ["FR-GF"],
  "FR-GUA": ["FR-GP"],
  "FR-GP": ["FR-GP"],
  "FR-LRE": ["FR-RE"],
  "FR-RE": ["FR-RE"],
  "FR-MAY": ["FR-YT"],
  "FR-YT": ["FR-YT"],
  "FR-MQ": ["FR-MQ"],
  "FR-MTQ": ["FR-MQ"],
};

function getFrenchRegionCompositeEntryForRow(row, preferredTableKey = "") {
  const rowCodes = [
    getGearBoxRowValue(row, preferredTableKey),
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "iso_3166_2"),
  ]
    .map((value) => String(value || "").trim().toUpperCase())
    .filter(Boolean);
  const regionCode = rowCodes.find((code) => FRENCH_REGION_TO_DEPARTMENT_ISO3166[code]);
  if (!regionCode) return null;
  const dataset = state.naturalEarthAdmin1CountryChunkCache?.get("FRA");
  if (!dataset?.features?.length) return null;
  const departmentCodes = new Set(FRENCH_REGION_TO_DEPARTMENT_ISO3166[regionCode]);
  const features = dataset.features.filter((feature) => departmentCodes.has(String(feature?.properties?.iso_3166_2 || "").toUpperCase()));
  if (!features.length) return null;
  const feature = {
    type: "FeatureCollection",
    id: `natural-earth:10m:admin1-composite:${regionCode.toLowerCase()}`,
    stable_id: regionCode,
    name: getGearBoxRowValue(row, "boundary_label") || regionCode,
    properties: {
      iso_3166_2: regionCode,
      source_level: "ADM1-composite-from-departments",
      member_count: features.length,
    },
    features,
  };
  return { item: null, boundarySet: null, feature };
}

function findLoadedAdmin1ChunkEntryForRow(row, preferredTableKey = "") {
  const compositeEntry = getFrenchRegionCompositeEntryForRow(row, preferredTableKey);
  if (compositeEntry) return compositeEntry;
  if (!isGearBoxRowLikelyAdmin1(row)) return null;
  const rowKeys = new Set(getGearBoxRowStrongMatchKeys(row, preferredTableKey));
  if (!rowKeys.size || !state.naturalEarthAdmin1CountryChunkCache?.size) return null;
  const allowedIso3s = new Set(getGearBoxRowIso3Candidates(row));
  const datasets = [...state.naturalEarthAdmin1CountryChunkCache.entries()]
    .filter(([iso3]) => !allowedIso3s.size || allowedIso3s.has(String(iso3 || "").toUpperCase()))
    .map(([, dataset]) => dataset);
  for (const dataset of datasets) {
    for (const feature of dataset?.features || []) {
      if (!hasDrawableBoundaryFeature(feature)) continue;
      const featureKeys = getGearBoxFeatureMatchKeys(feature);
      for (const key of rowKeys) {
        if (featureKeys.has(key)) {
          return { item: null, boundarySet: null, feature };
        }
      }
    }
  }
  return null;
}

function inferGearBoxIso3CandidatesFromNames(row) {
  const iso3s = new Set();
  getGearBoxRowCountrySearchTerms(row).forEach((term) => {
    const directIso = String(term || "").trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(directIso)) {
      iso3s.add(directIso);
      return;
    }
    const country = findNaturalEarthCountryFeature(term);
    const iso = getNaturalEarthIso3(country).toUpperCase();
    if (/^[A-Z]{3}$/.test(iso)) iso3s.add(iso);
  });

  const metadataFeatures = getNaturalEarthAdmin1MetadataFeatures();
  getGearBoxRowBoundarySearchTerms(row).forEach((term) => {
    const match = findBestFeatureMatch(
      metadataFeatures,
      (props, feature) => getNaturalEarthAdmin1SearchValues(props, feature),
      term,
    );
    const iso = getNaturalEarthAdmin1CountryIso3(match);
    if (/^[A-Z]{3}$/.test(iso)) iso3s.add(iso);
  });
  return [...iso3s];
}

function isGearBoxRowLikelyAdmin1(row) {
  const explicitLevel = String(
    getGearBoxRowValue(row, "level")
      || getGearBoxRowValue(row, "admin_level")
      || getGearBoxRowValue(row, "boundary_level")
      || "",
  ).toUpperCase();
  if (explicitLevel === "ADM1") return true;
  if (explicitLevel === "ADM0") return false;
  const regionalCodes = [
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "adm1_code"),
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
  ]
    .map((value) => String(value || "").trim().toUpperCase())
    .filter(Boolean);
  return regionalCodes.some((value) => /^[A-Z]{2}-/.test(value) || FRENCH_REGION_TO_DEPARTMENT_ISO3166[value]);
}

async function ensureGearBoxBoundaryChunksForRows(rows = []) {
  await ensureNaturalEarthSearchBaseLoaded();
  const admin0Iso3s = new Set();
  const iso3s = new Set();
  rows.forEach((row) => {
    getGearBoxRowIso3Candidates(row).forEach((iso3) => admin0Iso3s.add(iso3));
    if (isGearBoxRowLikelyAdmin1(row)) {
      getGearBoxRowIso3Candidates(row).forEach((iso3) => iso3s.add(iso3));
    }
  });
  for (const iso3 of admin0Iso3s) {
    const entry = getNaturalEarthAdmin0EngineEntryByIso3(iso3);
    if (entry) await loadNaturalEarthAdmin0EngineFeature(entry);
  }
  await loadNaturalEarthAdmin1Dataset();
  rows.forEach((row) => {
    if (isGearBoxRowLikelyAdmin1(row)) {
      getGearBoxRowIso3Candidates(row).forEach((iso3) => iso3s.add(iso3));
      inferGearBoxIso3CandidatesFromNames(row).forEach((iso3) => iso3s.add(iso3));
    }
  });
  if (!iso3s.size) return;
  await Promise.all([...iso3s].map((iso3) => loadNaturalEarthAdmin1CountryChunk(iso3)));
}

async function ensureGearBoxBoundaryChunksForRowsInBatches(rows = [], taskContext = {}) {
  await ensureNaturalEarthSearchBaseLoaded();
  if (taskContext.shouldPause?.()) return false;
  const admin0Iso3s = new Set();
  const iso3s = new Set();
  rows.forEach((row) => {
    getGearBoxRowIso3Candidates(row).forEach((iso3) => admin0Iso3s.add(iso3));
    if (isGearBoxRowLikelyAdmin1(row)) {
      getGearBoxRowIso3Candidates(row).forEach((iso3) => iso3s.add(iso3));
    }
  });
  for (const iso3 of admin0Iso3s) {
    if (taskContext.shouldPause?.()) return false;
    const entry = getNaturalEarthAdmin0EngineEntryByIso3(iso3);
    if (entry) await loadNaturalEarthAdmin0EngineFeature(entry);
    await taskContext.yield?.();
  }
  await loadNaturalEarthAdmin1Dataset();
  if (taskContext.shouldPause?.()) return false;
  rows.forEach((row) => {
    if (isGearBoxRowLikelyAdmin1(row)) {
      getGearBoxRowIso3Candidates(row).forEach((iso3) => iso3s.add(iso3));
      inferGearBoxIso3CandidatesFromNames(row).forEach((iso3) => iso3s.add(iso3));
    }
  });
  for (const iso3 of iso3s) {
    if (taskContext.shouldPause?.()) return false;
    await loadNaturalEarthAdmin1CountryChunk(iso3);
    await taskContext.yield?.();
  }
  return true;
}

function createEarthMapBoundaryIndex(boundaryFeatures = [], preferredBoundaryKey = "") {
  const index = new Map();
  boundaryFeatures.forEach((entry) => {
    const keys = getGearBoxFeatureMatchKeys(entry.feature);
    addGearBoxMatchKey(keys, getValueByPath(entry.feature, preferredBoundaryKey));
    keys.forEach((key) => {
      if (!index.has(key)) index.set(key, []);
      index.get(key).push(entry);
    });
  });
  return index;
}

function createGearBoxBoundaryIndex(boundaryFeatures = [], preferredBoundaryKey = "") {
  return createEarthMapBoundaryIndex(boundaryFeatures, preferredBoundaryKey);
}

function findEarthMapBoundaryEntryByKeys(keys, boundaryIndex, options = {}) {
  const requireDrawable = options.requireDrawable === true;
  for (const key of keys) {
    const matches = boundaryIndex.get(key);
    if (matches?.length) {
      const drawable = matches.find((match) => hasDrawableBoundaryFeature(match.feature));
      if (drawable) return drawable;
      if (!requireDrawable) return matches[0];
    }
  }
  return null;
}

function findGearBoxBoundaryEntryForRow(row, boundaryIndex, preferredTableKey = "", options = {}) {
  if (isGearBoxEuAdm2Row(row)) return null;
  const indexedEntry = findEarthMapBoundaryEntryByKeys(getGearBoxRowMatchKeys(row, preferredTableKey), boundaryIndex, options);
  if (indexedEntry) return indexedEntry;
  const loadedAdmin1Entry = findLoadedAdmin1ChunkEntryForRow(row, preferredTableKey);
  if (loadedAdmin1Entry) return loadedAdmin1Entry;
  return null;
}

function getGearBoxLayerClasses(layer) {
  const valueKey = getActiveGearBoxValueKey(layer);
  const style = getActiveGearBoxValueStyle(layer?.gearBox?.style || {}, valueKey);
  const classes = Array.isArray(style.classes) && style.classes.length
    ? style.classes
    : [{ from: 0, to: 100, fill: "#d6ecff" }];
  return classes.map((entry) => ({
    ...entry,
    from: entry.from == null ? "" : String(entry.from),
    to: entry.to == null ? "" : String(entry.to),
    fill: normalizeGearBoxClassFill(entry.fill),
  }));
}

function getGearBoxContextStyle(layerOrGearBox) {
  const style = layerOrGearBox?.gearBox?.style || layerOrGearBox?.style || layerOrGearBox || {};
  const context = style.context || {};
  return {
    fill: normalizeColorValue(context.fill || style.context_fill, getMapSearchSelectedAreaColor()) || getMapSearchSelectedAreaColor(),
    outline: normalizeColorValue(context.outline || style.context_outline, getMapSearchSelectedOutlineColor()) || getMapSearchSelectedOutlineColor(),
  };
}

function isGearBoxValueBlank(value) {
  return String(value ?? "").trim() === "";
}

function hasGearBoxContextData(layer) {
  const rows = Array.isArray(layer?.table?.rows) ? layer.table.rows : [];
  const matches = Array.isArray(layer?.valueMatches) ? layer.valueMatches : [];
  return rows.some((row) => isGearBoxContextRole(getGearBoxRowValue(row, "role")))
    || matches.some((match) => isGearBoxContextRole(match?.role));
}

function hasActiveProjectGearBoxContextData(project = getActiveProject()) {
  const layers = Array.isArray(project?.dataLayers) ? project.dataLayers : [];
  return layers
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false)
    .some((layer) => hasGearBoxContextData(layer));
}

function getSearchLikeDisplayStyleForRole(layer, role) {
  const normalizedRole = String(role || "").trim().toLowerCase();
  // Suchlogik auch für leere Wertetabellen: Focus wird nur dann zur roten
  // Hervorhebung, wenn wirklich ein Context existiert. Eine einfache
  // kommaseparierte Liste ohne Context bleibt gelbliche Markierung.
  if (normalizedRole === "focus" && (hasGearBoxContextData(layer) || hasActiveProjectGearBoxContextData())) {
    return {
      fill: getMapSearchSpecialHighlightColor(),
      outline: getMapSearchSpecialOutlineColor(),
    };
  }
  return getGearBoxContextStyle(layer);
}

function shouldRenderSearchLayerAsSearchResult(layer) {
  if (layer?.origin !== "search") return false;
  const style = layer?.gearBox?.style || {};
  const activeStyle = getActiveGearBoxValueStyle(style, getActiveGearBoxValueKey(layer));
  return activeStyle.mode === "automatic" && activeStyle.auto_color_mode === "search_result"
    // Legacy-Brücke: ältere gespeicherte Suchkarten hatten dafür noch eine
    // Checkbox. Sobald sie im neuen Editor gespeichert werden, wird diese
    // Wahrheit in die Automatik-Auswahl überführt.
    || activeStyle.search_result_mode === true;
}

function getDataLayerMatchDisplayStyle(layer, match) {
  const isSearchLayer = layer?.origin === "search";
  const role = match?.role || (isSearchLayer ? "context" : "focus");
  const renderAsSearch = shouldRenderSearchLayerAsSearchResult(layer);
  // Architekturregel: Ein leerer Wert ist kein Statistikwert. Solche Zeilen
  // bleiben reine Kartenmarkierungen und werden wie Suchergebnisse gerendert;
  // Werteklassen dürfen erst greifen, wenn value tatsächlich befüllt ist.
  if ((isSearchLayer && renderAsSearch) || isGearBoxValueBlank(match?.value)) {
    return getSearchLikeDisplayStyleForRole(layer, role);
  }
  if (isSearchLayer) {
    if (role !== "focus") return getGearBoxContextStyle(layer);
    const classes = getGearBoxLayerClasses(layer);
    const classEntry = getGearBoxClassForValue(match?.value, classes) || classes[0];
    return {
      fill: normalizeGearBoxClassFill(classEntry?.fill || match?.fill || "#d6ecff"),
      outline: match?.outline || getMapSearchSpecialOutlineColor(),
    };
  }
  if (role !== "focus") return getGearBoxContextStyle(layer);
  return {
    fill: normalizeColorValue(match?.fill, "") || "",
    outline: match?.outline || getMapSearchSpecialOutlineColor(),
  };
}

function rebuildGearBoxDataLayerMatches(layer, catalogMatches = null) {
  if (!layer?.table) return layer;
  const rows = Array.isArray(layer.table.rows) ? layer.table.rows : [];
  const headers = Array.isArray(layer.table.headers) ? layer.table.headers : [];
  const gearBox = layer.gearBox || {};
  const tableKey = gearBox.join?.table_key || getPreferredGearBoxTableKey(headers);
  const boundaryKey = gearBox.join?.boundary_key || "stable_id";
  const valueKey = getActiveGearBoxValueKey(layer) || getPreferredGearBoxValueKey(headers, tableKey);
  const classes = getGearBoxLayerClasses(layer);
  const candidateFeatures = rows.some(row => !isGearBoxEuAdm2Row(row)) ? getBoundaryFeatureCandidatesForGearBox() : [];
  const boundaryIndex = createGearBoxBoundaryIndex(candidateFeatures, boundaryKey);
  const priorCatalogMatches = catalogMatches ?? new Map((layer.valueMatches || [])
    .filter(match => String(match.boundaryKey).startsWith(GEARBOX_EU_ADM2_PREFIX))
    .map(match => [match.boundaryKey, { feature: match.feature }]));
  const resolveEntry = row => isGearBoxEuAdm2Row(row)
    ? matchGearBoxEuAdm2Row(row, priorCatalogMatches.get(getGearBoxEuAdm2RowKey(row)))
    : findGearBoxBoundaryEntryForRow(row, boundaryIndex, tableKey, { requireDrawable: true });
  layer.valueMatches = rows.flatMap((row) => {
    const entry = resolveEntry(row);
    const value = getGearBoxRowValue(row, valueKey);
    const role = getGearBoxRowValue(row, "role") || "focus";
    const valueIsBlank = isGearBoxValueBlank(value);
    const classEntry = getGearBoxClassForValue(value, classes);
    if (!entry || (!valueIsBlank && !classEntry)) return [];
    const displayStyle = valueIsBlank
      ? getSearchLikeDisplayStyleForRole(layer, role)
      : { fill: normalizeGearBoxClassFill(classEntry.fill), outline: getMapSearchSpecialOutlineColor() };
    return [{
      boundaryKey: isGearBoxEuAdm2Row(row) ? getGearBoxEuAdm2RowKey(row)
        : getGearBoxRowValue(row, tableKey) || getGearBoxRowValue(row, "boundary_key") || "",
      featureId: entry.feature.id || entry.feature.stable_id || entry.feature.properties?.iso_3166_2 || entry.feature.properties?.adm1_code || "",
      stable_id: entry.feature.stable_id || entry.feature.properties?.iso_3166_2 || entry.feature.properties?.adm1_code || "",
      value,
      numericValue: parseGearBoxNumber(value),
      fill: displayStyle.fill,
      outline: displayStyle.outline,
      role,
      source: {
        label: getGearBoxRowValue(row, "source_label") || "",
        url: getGearBoxRowValue(row, "source_url") || "",
        accessed_at: getGearBoxRowValue(row, "source_accessed_at") || "",
        note: getGearBoxRowValue(row, "source_note") || "",
      },
      feature: entry.feature,
    }];
  });
  layer.matchPreview = {
    ...(layer.matchPreview || {}),
    headers,
    rowCount: rows.length,
    boundaryCount: candidateFeatures.length + priorCatalogMatches.size,
    matched: layer.valueMatches.length,
    missing: rows
      .filter((row) => !resolveEntry(row))
      .slice(0, 12)
      .map((row) => getGearBoxRowValue(row, "boundary_match_status")
        || getGearBoxRowValue(row, tableKey) || getGearBoxRowValue(row, "boundary_label") || getGearBoxRowValue(row, "boundary_key") || "—"),
  };
  return layer;
}

function evaluateGearBoxDraft(draft = ensureGearBoxDraft()) {
  const parsed = parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  const tableKey = draft.tableKey || getPreferredGearBoxTableKey(parsed.headers);
  const boundaryKey = draft.boundaryKey || "stable_id";
  const boundaryFeatures = parsed.rows.some(row => !isGearBoxEuAdm2Row(row)) ? getBoundaryFeatureCandidatesForGearBox() : [];
  const boundaryIndex = createGearBoxBoundaryIndex(boundaryFeatures, boundaryKey);
  let matched = 0;
  const missing = [];
  parsed.rows.forEach((row) => {
    if (findGearBoxBoundaryEntryForRow(row, boundaryIndex, tableKey, { requireDrawable: true })) matched += 1;
    else if (missing.length < 12) missing.push(getGearBoxRowValue(row, tableKey) || getGearBoxRowValue(row, "boundary_label") || getGearBoxRowValue(row, "boundary_key") || "—");
  });
  draft.tableKey = tableKey;
  if (!draft.valueKey) draft.valueKey = getPreferredGearBoxValueKey(parsed.headers, tableKey);
  draft.matchPreview = {
    headers: parsed.headers,
    rowCount: parsed.rows.length,
    boundaryCount: boundaryFeatures.length,
    matched,
    missing,
  };
  return draft.matchPreview;
}

function buildGearBoxFromDraft(draft = ensureGearBoxDraft()) {
  const parsed = parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  parsed.headers = ensureGearBoxValueTableHeaders(parsed.headers);
  normalizeGearBoxValueColumns(parsed.headers, parsed.rows, { unit: draft.valueUnit || "" });
  const values = getGearBoxValueDefinitionsFromTable(parsed.headers, parsed.rows, {
    type: draft.valueType || "number",
    unit: draft.valueUnit || "",
  });
  const activeValueKey = draft.activeValueKey || values[0]?.table_key || draft.valueKey || "value1";
  const activeStyle = {
    mode: draft.styleMode || "manual",
    auto_color_mode: draft.autoColorMode || "value_range",
    search_result_mode: draft.styleMode === "automatic" && draft.autoColorMode === "search_result",
    base_color: draft.baseColor || "#2166ac",
    lightness_min: Number(draft.lightnessMin) || 32,
    lightness_max: Number(draft.lightnessMax) || 84,
    value_range_start: Number.isFinite(Number(draft.valueRangeStart)) ? Number(draft.valueRangeStart) : 0,
    value_range_end: Number.isFinite(Number(draft.valueRangeEnd)) ? Number(draft.valueRangeEnd) : 100,
    value_range_start_color: normalizeColorValue(draft.valueRangeStartColor, "#c12737") || "#c12737",
    value_range_end_color: normalizeColorValue(draft.valueRangeEndColor, "#5aa469") || "#5aa469",
    value_range_steps: clamp(Math.round(Number(draft.valueRangeSteps) || 5), 2, 24),
    show_values_on_map: draft.showValuesOnMap === true,
    classes: getGearBoxClassesForDraft(draft).map((entry) => ({
      from: parseGearBoxNumber(entry.from),
      to: parseGearBoxNumber(entry.to),
      fill: normalizeColorValue(entry.fill, "#d6ecff") || "#d6ecff",
    })),
  };
  return {
    schema: EARTHMAP_GEARBOX_SCHEMA,
    id: draft.id || `gearbox-${Date.now()}`,
    title: draft.title || "Statistik",
    target_boundary_set: {
      version_id: draft.targetBoundarySetVersionId || getActiveBoundarySet(getActiveProject())?.version_id || "",
    },
    input: {
      format: "csv",
      has_header: draft.hasHeader !== false,
      delimiter: draft.delimiter || ";",
      encoding: "utf-8",
    },
    join: {
      table_key: draft.tableKey || "",
      boundary_key: draft.boundaryKey || "stable_id",
      normalization: { trim: true, casefold: true, remove_diacritics: true },
    },
    values,
    style: {
      active_value_key: activeValueKey,
      value_id: slugifyBoundaryId(activeValueKey, "value1"),
      ...activeStyle,
      value_styles: {
        [activeValueKey]: activeStyle,
      },
      context: {
        fill: normalizeColorValue(draft.contextFill, getMapSearchSelectedAreaColor()) || getMapSearchSelectedAreaColor(),
        outline: normalizeColorValue(draft.contextOutline, getMapSearchSelectedOutlineColor()) || getMapSearchSelectedOutlineColor(),
      },
    },
    source: {
      label: draft.sourceLabel || "",
      url: draft.sourceUrl || "",
      accessed_at: new Date().toISOString().slice(0, 10),
    },
  };
}

function ensureActiveProjectForDataImport() {
  let project = getActiveProject();
  if (project) return project;
  project = normalizeProject(createEarthMapProject("EarthMap Datenprojekt"));
  state.projects.push(project);
  setActiveProjectExclusive(project.id);
  return project;
}

function isSearchResultCsvTable(headers = [], rows = []) {
  const normalizedHeaders = new Set(headers.map((header) => String(header || "").toLowerCase()));
  const hasSearchRole = normalizedHeaders.has("role");
  const hasBoundaryKey = normalizedHeaders.has("boundary_key")
    || normalizedHeaders.has("stable_id")
    || normalizedHeaders.has("provider_boundary_id")
    || normalizedHeaders.has("feature_id");
  const hasSearchShape = normalizedHeaders.has("level")
    || normalizedHeaders.has("feature_id")
    || normalizedHeaders.has("stable_id");
  const sourceLooksLikeSearch = rows.some((row) => /earthmap-suche|suchkarte|search/i.test([
    getGearBoxRowValue(row, "source_label"),
    getGearBoxRowValue(row, "source_note"),
  ].join(" ")));
  // Suchkarten dürfen Wert- und Einheitsspalten besitzen, auch wenn sie leer
  // sind. Diese Spalten sind vorbereitete Andockpunkte für spätere Statistik-
  // daten; sie dürfen den Import nicht in den Statistik-Renderer zwingen.
  return hasSearchRole && hasBoundaryKey && (hasSearchShape || sourceLooksLikeSearch);
}

function getSearchResultCsvTitle(draft = {}, parsedRows = []) {
  const draftTitle = repairLegacyText(draft.title || "").trim();
  if (draftTitle && !/^neue statistik$/i.test(draftTitle) && !/^statistikdaten$/i.test(draftTitle)) return draftTitle;
  const commonNote = parsedRows
    .map((row) => repairLegacyText(getGearBoxRowValue(row, "source_note")).trim())
    .filter(Boolean)[0];
  if (commonNote) return commonNote;
  return "Suchkarte aus CSV";
}

function createSearchResultDataLayerFromCsvDraft(draft = ensureGearBoxDraft(), parsed = null) {
  const parsedTable = parsed || parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  const delimiter = draft.delimiter || ";";
  const sourceNote = parsedTable.rows
    .map((row) => repairLegacyText(getGearBoxRowValue(row, "source_note")).trim())
    .filter(Boolean)[0] || "";
  const titleBase = getSearchResultCsvTitle(draft, parsedTable.rows);
  const headers = parsedTable.headers.length
    ? parsedTable.headers.slice()
    : ["boundary_key", "boundary_label", "role", "level", "value", "unit", "source_label", "source_url", "source_accessed_at"];
  const rows = parsedTable.rows.map((row) => ({ ...(row || {}) }));
  const table = {
    format: "csv",
    delimiter,
    hasHeader: draft.hasHeader !== false,
    headers,
    rows,
    raw: serializeDelimitedRows(headers, rows, delimiter),
  };
  const layer = normalizeDataLayer({
    id: `search-layer-${slugifyBoundaryId(titleBase, "suchkarte")}-${Date.now()}`,
    kind: "gearbox-data-layer",
    origin: "search",
    title: titleBase,
    importedAt: new Date().toISOString(),
    gearBox: {
      schema: EARTHMAP_GEARBOX_SCHEMA,
      id: draft.id || `gearbox-${Date.now()}`,
      title: titleBase,
      target_boundary_set: {
        version_id: draft.targetBoundarySetVersionId || getActiveBoundarySet(getActiveProject())?.version_id || "",
      },
      input: { format: "search-csv", has_header: draft.hasHeader !== false, delimiter, encoding: "utf-8" },
      join: { table_key: "boundary_key", boundary_key: "stable_id", normalization: { trim: true, casefold: true, remove_diacritics: true } },
      values: [{ id: "value", table_key: "value", label: "Wert", type: draft.valueType || "number", unit: draft.valueUnit || "" }],
      style: {
        value_id: "value",
        mode: "automatic",
        auto_color_mode: "search_result",
        search_result_mode: true,
        context: {
          fill: getMapSearchSelectedAreaColor(),
          outline: getMapSearchSelectedOutlineColor(),
        },
        classes: [
          { from: null, to: null, fill: getMapSearchSpecialHighlightColor() },
        ],
      },
      source: {
        label: "EarthMap-Suche",
        url: "",
        accessed_at: new Date().toISOString().slice(0, 10),
        note: sourceNote || titleBase,
        origin_type: "search",
      },
    },
    table,
    valueMatches: [],
    matchPreview: {
      headers,
      rowCount: rows.length,
      boundaryCount: rows.length,
      matched: 0,
      missing: [],
      pending: true,
    },
  });
  ensureSearchResultTechnicalHeaders(layer);
  layer.table.raw = serializeDelimitedRows(layer.table.headers || [], layer.table.rows || [], layer.table.delimiter || ";");
  return layer;
}

function createGearBoxDataLayerFromDraft(draft = ensureGearBoxDraft(), options = {}) {
  const parsed = parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  parsed.headers = ensureGearBoxValueTableHeaders(parsed.headers);
  normalizeGearBoxValueColumns(parsed.headers, parsed.rows, { unit: draft.valueUnit || "" });
  if (!draft.valueKey || String(draft.valueKey).toLowerCase() === "value" || !parsed.headers.includes(draft.valueKey)) {
    draft.valueKey = "value1";
  }
  const skipInitialMatching = options.skipInitialMatching === true;
  const preview = skipInitialMatching
    ? {
      headers: parsed.headers,
      rowCount: parsed.rows.length,
      boundaryCount: getBoundaryFeatureCandidatesForGearBox().length,
      matched: 0,
      missing: parsed.rows.slice(0, 12).map((row) => getGearBoxRowValue(row, draft.tableKey || "boundary_key") || getGearBoxRowValue(row, "boundary_label") || "—"),
      pending: true,
    }
    : evaluateGearBoxDraft(draft);
  const classes = getGearBoxClassesForDraft(draft);
  const boundaryKey = draft.boundaryKey || "stable_id";
  const tableKey = draft.tableKey || getPreferredGearBoxTableKey(parsed.headers);
  const valueKey = draft.valueKey || getPreferredGearBoxValueKey(parsed.headers, tableKey);
  let valueMatches = [];
  if (!skipInitialMatching) {
    const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), boundaryKey);
    valueMatches = parsed.rows.flatMap((row) => {
      const entry = findGearBoxBoundaryEntryForRow(row, boundaryIndex, tableKey, { requireDrawable: true });
      const value = getGearBoxRowValue(row, valueKey);
      const role = getGearBoxRowValue(row, "role") || "focus";
      const valueIsBlank = isGearBoxValueBlank(value);
      const classEntry = getGearBoxClassForValue(value, classes);
      if (!entry || (!valueIsBlank && !classEntry)) return [];
      const displayStyle = valueIsBlank
        ? getSearchLikeDisplayStyleForRole(null, role)
        : { fill: normalizeGearBoxClassFill(classEntry.fill), outline: getMapSearchSpecialOutlineColor() };
      return [{
        boundaryKey: getGearBoxRowValue(row, tableKey),
        featureId: entry.feature.id || entry.feature.stable_id || entry.feature.properties?.iso_3166_2 || entry.feature.properties?.adm1_code || "",
        stable_id: entry.feature.stable_id || entry.feature.properties?.iso_3166_2 || entry.feature.properties?.adm1_code || "",
        value,
        numericValue: parseGearBoxNumber(value),
        fill: displayStyle.fill,
        outline: displayStyle.outline,
        role,
        source: {
          label: getGearBoxRowValue(row, "source_label") || "",
          url: getGearBoxRowValue(row, "source_url") || "",
          accessed_at: getGearBoxRowValue(row, "source_accessed_at") || "",
          note: getGearBoxRowValue(row, "source_note") || "",
        },
        feature: entry.feature,
      }];
    });
  }
  return normalizeDataLayer({
    id: `data-layer-${slugifyBoundaryId(draft.title || "gearbox")}-${Date.now()}`,
    kind: "gearbox-data-layer",
    title: draft.title || "Statistikdaten",
    importedAt: new Date().toISOString(),
    gearBox: buildGearBoxFromDraft(draft),
    table: {
      format: "csv",
      delimiter: draft.delimiter || ";",
      hasHeader: draft.hasHeader !== false,
      headers: parsed.headers,
      rows: parsed.rows,
      raw: draft.csvCode || "",
    },
    valueMatches,
    matchPreview: preview,
  });
}

async function importGearBoxCsvDraftToProject() {
  const draft = ensureGearBoxDraft();
  if (!String(draft.csvCode || "").trim()) {
    window.alert("Bitte zuerst CSV-Code einfügen oder eine CSV/TSV-Datei laden.");
    return null;
  }
  const parsed = parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  let unconfirmedDates;
  try {
    unconfirmedDates = await resolveGearBoxEuAdm2DatedRows(parsed);
    await resolveGearBoxEuAdm2OfficialCodes(parsed);
  } catch {
    showEarthMapFeedback("Die amtlichen EU-Gebietsschlüssel konnten nicht geladen werden.");
    return null;
  }
  const project = ensureActiveProjectForDataImport();
  const isCatalogImport = parsed.rows.some(isGearBoxEuAdm2Row);
  const isSearchImport = !isCatalogImport && isSearchResultCsvTable(parsed.headers, parsed.rows);
  const layerDraft = isCatalogImport && draft.hasHeader !== false
    ? { ...draft, csvCode: serializeDelimitedRows(parsed.headers, parsed.rows, draft.delimiter || ";") }
    : draft;
  // Importregel: Der CSV-Code ist die führende Arbeitsquelle. Ein Klick auf
  // „Änderungen übernehmen“ muss deshalb bereits das Projektobjekt erzeugen
  // oder den zugehörigen Layer aktualisieren; der Werte-Tab ist danach nur noch
  // eine bequeme Tabellenansicht auf denselben Datenbestand.
  const nextLayer = isSearchImport
    ? createSearchResultDataLayerFromCsvDraft(draft, parsed)
    : createGearBoxDataLayerFromDraft(layerDraft, { skipInitialMatching: true });
  project.dataLayers = Array.isArray(project.dataLayers) ? project.dataLayers : [];
  const existingLayer = draft.importedLayerId
    ? project.dataLayers.find((candidate) => candidate.id === draft.importedLayerId)
    : null;
  let layer = nextLayer;
  if (existingLayer) {
    const stableId = existingLayer.id;
    const importedAt = existingLayer.importedAt || nextLayer.importedAt;
    const visible = existingLayer.visible !== false;
    Object.keys(existingLayer).forEach((key) => delete existingLayer[key]);
    Object.assign(existingLayer, normalizeDataLayer({
      ...nextLayer,
      id: stableId,
      importedAt,
      visible,
    }));
    layer = existingLayer;
  } else {
    project.dataLayers.push(layer);
  }
  project.activeLibraryItemId = layer.id;
  state.gearBoxDraft = {
    ...draft,
    id: `gearbox-${Date.now()}`,
    title: draft.title,
    activeTab: "values",
    csvCode: "",
    matchPreview: null,
    importedLayerId: layer.id,
  };
  state.gearBoxModeAction = "work";
  state.statisticLayerActiveTab = "values";
  renderEditorTabs();
  if (!persistProjects()) {
    window.alert("Der Datenlayer wurde im aktuellen Projekt angelegt, konnte aber nicht dauerhaft gespeichert werden. Bitte Browser-Speicher prüfen.");
  }
  scheduleHeavyMapLayerWorkActivation(250);
  window.setTimeout(() => {
    if (isSearchImport) scheduleSearchResultLayerHydration(layer, { delay: 120 });
    else scheduleGearBoxLayerGeometryHydration(layer, { force: true });
    renderProjectBrowser();
    renderGearBoxPanel();
  }, 120);
  renderWorkspace();
  requestPreviewDataLayerSync();
  if (unconfirmedDates) {
    showEarthMapFeedback(`Für ${unconfirmedDates} Zeile(n) fehlt eine bestätigte Grenzversion zum angegebenen Gebietsstand. Diese Zeilen bleiben ohne Kartenfläche.`,
      { tone: "warning", timeout: 8000 });
  } else {
    showEarthMapFeedback(`${isSearchImport ? "Suchkarte" : "Statistik"} „${layer.title || "Daten"}“ wurde im Projekt „${project.title || "EarthMap"}“ gespeichert.`);
  }
  return layer;
}

function getGearBoxAdminLevelChoices() {
  return [
    { value: "ADM0", label: "ADM0 · Staaten / abhängige Gebiete", description: "Geeignet für Tabellen auf Staatenebene, z. B. ISO-3, ADM0_A3 oder Ländernamen." },
    { value: "ADM1", label: "ADM1 · Gliedstaaten / Provinzen", description: "Geeignet für Bundesländer, Provinzen, Kantone oder States, z. B. ISO-3166-2." },
    { value: "ADM2", label: "ADM2 · Kreise / Bezirke", description: "Geeignet für Kreise, Départements, Bezirke oder Counties; oft mit amtlichen Regionalschlüsseln." },
    { value: "ADM3", label: "ADM3 · Gemeinden / lokale Ebene", description: "Geeignet für Gemeinden oder kleinteilige lokale Verwaltungseinheiten." },
    { value: "EU_ADM2", label: "EU · ADM2-Statistikgebiete", description: "Verwendet die vorhandenen Gebietsflächen der 27 EU-Staaten. Die nationale Gebietsebene steht im Schlüsselverzeichnis." },
    { value: "electoral_district", label: "Wahlkreise", description: "Geeignet für Wahlkreis- oder Stimmbezirksdaten." },
    { value: "custom", label: "Benutzerdefiniert", description: "Für historische, thematische oder selbst definierte Boundary-Sets." },
  ];
}

function getGearBoxAdminLevelPromptHint(level) {
  const choice = getGearBoxAdminLevelChoices().find((entry) => entry.value === level);
  const joinHint = level === "ADM0"
    ? "Nutze bevorzugt ISO-3 als boundary_key, z. B. DEU, FRA, AUT. Ergänze Wikidata-ID und ISO-3 zusätzlich in den eigenen Spalten."
    : level === "ADM1"
      ? "Nutze bevorzugt ISO-3166-2 als boundary_key, z. B. DE-BW, AT-1, FR-IDF. Ergänze ISO-3 des Parent-Staats, Wikidata-ID und Parent-Key zusätzlich."
      : level === "electoral_district"
        ? "Nutze bevorzugt amtliche Wahlkreisnummern oder einen stabilen Schlüssel mit Parent-Bezug. Ergänze Name, Parent-Key und Quelle."
        : "Nutze bevorzugt amtliche Schlüssel oder einen stabilen, lesbaren Schlüssel mit Parent-Bezug. Ergänze Wikidata-ID und Parent-Key, soweit vorhanden.";
  return `${choice?.label || level}. ${choice?.description || ""} ${joinHint}`.trim();
}

function normalizeGearBoxScopeList(scopeText = "") {
  return String(scopeText || "")
    .split(/[;,]/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function getGearBoxScopePromptHint(scopeText = "") {
  const entries = normalizeGearBoxScopeList(scopeText);
  if (!entries.length) {
    return "Kein Geltungsbereich angegeben. Ermittle den fachlich passenden Geltungsbereich aus dem Nutzerwunsch und dokumentiere ihn im Feld target_boundary_set.scope.";
  }
  return `Geltungsbereich: ${entries.join(", ")}. Komma und Semikolon sind hier ausschließlich Aufzählungstrenner und haben keine Hierarchie- oder Fokuslogik. Erfasse Werte nur für diese genannten Staaten, Organisationen oder Gebietsräume, soweit die Quelle dafür Daten enthält.`;
}

function buildGearBoxGenerationPrompt(requestText = "", adminLevel = state.gearBoxPromptAdminLevel || "ADM0", scopeText = state.gearBoxPromptScope || "") {
  return `Du erstellst für EarthMap ein CSV-Datenblatt, das anschließend über die GearBox an Boundary-Sets gekoppelt und direkt auf einer Karte gerendert wird.

Ziel:
- Eine externe CSV-/TSV-/JSON-Tabelle soll an ein vorhandenes Boundary-Set gekoppelt werden.
- Speichere keine Geometrien.
- Speichere keine zweite Boundary-Wahrheit.
- Erzeuge konkrete Tabellenwerte, die EarthMap über boundary_key und ergänzende Identifikatoren zuverlässig matchen kann.
- boundary_key soll für Menschen lesbar und stabil sein: ADM0 bevorzugt ISO-3, ADM1 bevorzugt ISO-3166-2, feinere Ebenen bevorzugt amtliche Schlüssel.
- Nutze nicht die lange interne Natural-Earth-ID als boundary_key, wenn ein einfacher amtlicher Schlüssel existiert.
- Jeder Datenpunkt muss eigene Quellenfelder besitzen. Eine globale Quellenangabe reicht nicht.
- Nutze für jeden Datenpunkt die jeweils belastbarste verfügbare Quelle. Bevorzuge amtliche Statistikdatenbanken, Primärdaten, API-Endpunkte, herunterladbare Tabellen oder fachlich einschlägige Originalveröffentlichungen.
- Verwende keineswegs aus Bequemlichkeit nur eine einzige Quelle für alle Datenpunkte, wenn für einzelne Boundaries bessere, aktuellere oder genauere Quellen verfügbar sind.
- Für alle angefragten Boundaries müssen Werte angegeben werden. Die CSV soll keine Auswahl, keine Stichprobe und keine bloße Rangliste sein.
- Die Daten sollen auf diesem administrativen Level dargestellt werden: ${getGearBoxAdminLevelPromptHint(adminLevel)}
- ${getGearBoxScopePromptHint(scopeText)}
${adminLevel === "EU_ADM2" ? `- Öffne die öffentliche Globus-Gebietsreferenz ${GEARBOX_PUBLIC_REFERENCE} und das maschinenlesbare Länderverzeichnis ${GEARBOX_PUBLIC_REFERENCE}catalog.json. Öffne daraus die CSV der gewünschten Länder. Alternativ ist das Gesamtverzeichnis unter ${GEARBOX_PUBLIC_REFERENCE}gebiete.csv verfügbar.
- Wähle die Gebiete anhand des Codesystems, der amtlichen Ausgabe und des Gebietsstands des Statistikdatensatzes. EU · ADM2 ist eine länderspezifische Auswahl. Prüfe bei Eurostat-NUTS-Daten explizit nuts_code, nuts_level und nuts_edition. Leere NUTS-Felder erlauben keine direkte NUTS-Zuordnung. Verwende dann nur eine separat belegte amtliche Zuordnung derselben Ausgabe.
- Übernimm boundary_key, iso3 und source_version exakt aus dem Verzeichnis. Setze boundary_as_of (JJJJ-MM-TT) auf den Gebietsstand der Statistik, wenn er bekannt ist. Das Berichtsjahr gehört separat in valid_at. boundary_valid_from gilt einschließlich, boundary_valid_until ausschließlich. Lass bei ungeklärter Zuordnung den Wert leer und erläutere den Grund. Verwende für Gemeindedaten die im Länderverzeichnis verlinkte Gemeindezuordnung mit passender Ausgabe. Falls die öffentlichen Dateien nicht abrufbar sind, bitte um die passende Schlüssel-CSV, ohne eine Geometriedatei anzufordern.` : ""}
- Aggregiere feinere Daten nur mit einer amtlich belegten Zuordnung zum selben Gebietsstand. Summiere additive Mengen. Berechne Quoten aus summierten Zählern und Bezugsgrößen. Nutze einen arithmetischen Mittelwert nur, wenn er für die Kennzahl fachlich vorgesehen ist. Melde fehlende Zuordnungen oder Gewichte.
- Nutze keine journalistischen Kurzmeldungen, Ranglisten oder Extremwertmeldungen als vollständige Datengrundlage, wenn eine eigentliche Datentabelle existiert.
- Wenn eine Quelle nur Beispiele, Minimum/Maximum oder ausgewählte Regionen nennt, gib keine scheinbar vollständige Tabelle aus. Notiere dann außerhalb des Codeblocks knapp, dass die Quelle für eine vollständige Kartierung nicht ausreicht.
- Verwende für ADM0 bevorzugt ISO-3, ADM0_A3, stable_id oder Wikidata-ID.
- Verwende für ADM1 bevorzugt ISO-3166-2, stable_id, Wikidata-ID oder den exakten Namen der Natural-Earth-ADM1-Einheit.
- Verwende NUTS-Codes nur bei einer bestätigten Zuordnung für Ebene und Ausgabe. Die kartografischen Zoomstufen A1/A2/A3 stehen unabhängig von NUTS.
- Wenn du Eurostat-Daten nutzt, greife nach Möglichkeit auf die vollständige Eurostat-Datentabelle/API zu, nicht nur auf einen Eurostat-Newsartikel.
- Erfinde keine Zuordnung zwischen NUTS-Regionen und ADM1-Grenzen. Aggregiere oder mappe nur, wenn die Zuordnung aus einer belastbaren Quelle eindeutig hervorgeht.

Nutzerwunsch:
${requestText || "Erstelle ein CSV-Datenblatt mit geografischem Schlüssel, numerischem Wert und Quellenangaben pro Datenpunkt."}

EarthMap-Rollenlogik:
- role beschreibt, wie ein Eintrag gerendert wird.
- focus: Gebiet wird als eigentliche Aussage der Karte markiert und kann Werte tragen.
- context: Gebiet bildet einen Rahmen/Geltungsbereich. Context-Elemente können leer bleiben und müssen keine Werte tragen.
- Wenn keine Rolle angegeben ist, behandelt EarthMap die Zeile als focus.
- Für reine Such-/Markierungskarten dürfen value-Felder leer bleiben. Dann wird die Fläche wie ein Suchergebnis markiert.
- Für Statistikkarten müssen focus-Zeilen den aktiven Wert enthalten.

CSV-Regeln:
- Gib die CSV ausschließlich in einem Markdown-Codeblock aus.
- Verwende Semikolon als Trennzeichen.
- Verwende eine Kopfzeile.
- Werte müssen maschinenlesbar sein: Dezimalzahlen mit Punkt oder Komma, aber ohne Prozentzeichen im Wertefeld.
- Wenn du aggregierst, trage die tatsächlich verwendete Methode in aggregation_method ein und dokumentiere die Zuordnungsquelle, den Stichtag und die Bezugsgröße in source_note.
- Erzeuge für jede angefragte Boundary genau eine Datenzeile, sofern nicht ausdrücklich mehrere Werte/Zeitpunkte angefordert wurden.
- Lasse keine angefragte Boundary aus. Wenn ein Wert in der belastbarsten Quelle fehlt, recherchiere eine alternative belastbare Quelle statt die Boundary zu überspringen.
- Wenn mehrere Messwerte pro Boundary sinnvoll sind, nutze value1/unit1, value2/unit2, value3/unit3 usw.
- unit1, unit2 usw. sind globale Einheiten der jeweiligen Wertereihe. Schreibe dieselbe Einheit in jeder Zeile der jeweiligen Spalte.
- Wenn nur ein Messwert dargestellt werden soll, darfst du weiterhin value und unit verwenden; bevorzugt ist aber value1 und unit1, weil EarthMap mehrere Wertereihen unterstützt.
- Füge pro Datenpunkt mindestens diese Quellenfelder hinzu:
  - source_label: Kurzbeleg oder Institution/Publikation
  - source_url: konkrete URL, DOI oder leer, falls keine URL existiert
  - source_accessed_at: Abrufdatum im Format YYYY-MM-DD, falls online
  - source_note: knapper Hinweis zur konkreten Herleitung, Aggregation oder Tabellenspalte

Pflichtspalten der CSV:
- boundary_key: eindeutiger, stabiler und möglichst kurzer Schlüssel. ADM0: ISO-3. ADM1: ISO-3166-2. EU · ADM2: boundary_key aus dem öffentlichen Globus-Verzeichnis. Weitere Ebenen: amtlicher Schlüssel oder stable_id.
- boundary_label: menschlich lesbarer Name der Gebietseinheit
- role: focus oder context; bei Statistikdaten in der Regel focus
- value1: darzustellender numerischer Wert der ersten Wertereihe; darf bei reinen Markierungskarten leer bleiben
- unit1: Einheit der ersten Wertereihe, z. B. %, Einwohner, Stimmen, Indexpunkte
- source_label
- source_url
- source_accessed_at
- source_note

Empfohlene Zusatzspalten:
- feature_id
- stable_id
- wikidata_id
- iso3
- iso_3166_2
- parent_key
- valid_at
- aggregation_method

Beispielstruktur:
\`\`\`csv
${adminLevel === "EU_ADM2" ? "boundary_key;boundary_label;iso3;source_version;boundary_as_of;role;value1;unit1;source_label;source_url;source_accessed_at;source_note;valid_at;aggregation_method" : `boundary_key;boundary_label;role;value1;unit1;source_label;source_url;source_accessed_at;source_note;wikidata_id;iso3;iso_3166_2;parent_key;valid_at;aggregation_method
DEU;Deutschland;focus;42.1;%;Beispielquelle;https://example.org/table;2026-07-18;Wert direkt aus Tabelle 1;Q183;DEU;;EU;2024;
DE-BW;Baden-Württemberg;focus;4.2;%;Beispielquelle;https://example.org/table;2026-07-18;Wert direkt aus Tabelle 2;Q985;DEU;DE-BW;DEU;2024;`}
\`\`\`

Qualitätskontrolle vor Ausgabe:
- Prüfe, ob jeder boundary_key zum angeforderten administrativen Level passt.
- Prüfe, ob alle angefragten Boundaries enthalten sind.
- Prüfe, ob jede Datenzeile eine konkrete Quelle trägt.
- Prüfe, ob source_note erklärt, ob der Wert direkt übernommen, aggregiert oder geschätzt wurde.
- Gib außerhalb des Codeblocks höchstens eine kurze Notiz aus, falls Annahmen, Aggregationen oder fehlende Werte fachlich unsicher sind.`;
}

function createGearBoxStyleEditor(draft, options = {}) {
  const notifyChange = () => {
    if (typeof options.onChange === "function") {
      options.onChange(draft);
      return;
    }
    renderGearBoxPanel();
    scheduleGlobeRender();
  };
  if (!Array.isArray(draft.classes) || !draft.classes.length) {
    draft.classes = [{ from: "0", to: "100", fill: "#d6ecff" }];
  }
  const section = document.createElement("div");
  section.className = "gearbox-style-editor";
  const title = document.createElement("h4");
  title.textContent = "Focus-Elemente";
  const description = document.createElement("p");
  description.className = "structured-editor-field-help";
  description.textContent = "Lege fest, wie Werte von Focus-Elementen auf der Karte farblich markiert werden.";
  section.append(title, description);
  const appendValueLabelToggle = () => {
    if (section.dataset.valueLabelToggleAppended === "true") return;
    section.dataset.valueLabelToggleAppended = "true";
    const toggle = createCheckboxField("Werte auf der Karte anzeigen", draft.showValuesOnMap === true, (checked) => {
      draft.showValuesOnMap = checked;
      notifyChange();
    });
    toggle.classList.add("is-checkbox-end");
    section.append(toggle);
  };
  const valueDefinitions = Array.isArray(options.valueDefinitions) && options.valueDefinitions.length
    ? options.valueDefinitions
    : [{ table_key: draft.activeValueKey || draft.valueKey || "value1", unit: draft.valueUnit || "", label: draft.valueKey || "value1" }];
  if (!draft.activeValueKey || !valueDefinitions.some((entry) => entry.table_key === draft.activeValueKey)) {
    draft.activeValueKey = valueDefinitions[0]?.table_key || "value1";
  }
  const valueSelector = document.createElement("div");
  valueSelector.className = "gearbox-value-style-tabs";
  valueDefinitions.forEach((definition) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = `editor-tab gearbox-value-style-tab${definition.table_key === draft.activeValueKey ? " is-active" : ""}`;
    tab.textContent = getGearBoxValueDefinitionLabel(definition);
    tab.addEventListener("click", () => {
      draft.activeValueKey = definition.table_key;
      if (typeof options.onActiveValueChange === "function") options.onActiveValueChange(draft.activeValueKey);
      else notifyChange();
    });
    valueSelector.append(tab);
  });
  if (valueDefinitions.length > 1) {
    section.append(valueSelector);
    section.append(createSelectField("Aktiv gerendert", draft.activeValueKey, valueDefinitions.map((definition) => ({
      value: definition.table_key,
      label: getGearBoxValueDefinitionLabel(definition),
    })), (value) => {
      draft.activeValueKey = value;
      if (typeof options.onActiveValueChange === "function") options.onActiveValueChange(value);
      else notifyChange();
    }, { help: "EarthMap rendert immer genau eine Wertereihe. Die Darstellungseinstellungen darunter gelten für die aktuell ausgewählte Wertereihe." }));
  }
  section.append(
    createSelectField("Farbzuweisung", draft.styleMode || "manual", [
      { value: "manual", label: "Manuell" },
      { value: "automatic", label: "Automatisch" },
    ], (value) => {
      draft.styleMode = value;
      notifyChange();
    }),
  );
  if (draft.styleMode === "automatic") {
    const automaticChoices = [
      ...(options.allowSearchResultMode ? [{ value: "search_result", label: "Darstellung wie Suchergebnis" }] : []),
      { value: "value_range", label: "Wertespektrum" },
      { value: "lightness", label: "Wertebereich" },
    ];
    if (!automaticChoices.some((choice) => choice.value === draft.autoColorMode)) {
      draft.autoColorMode = options.allowSearchResultMode ? "search_result" : "value_range";
    }
    section.append(
      createSelectField("Automatik", draft.autoColorMode || "value_range", automaticChoices, (value) => {
        draft.autoColorMode = value;
        notifyChange();
      }),
    );
    if (draft.autoColorMode === "search_result") {
      const hint = document.createElement("p");
      hint.className = "structured-editor-field-help";
      hint.textContent = "Die Karte nutzt die gleichen Focus- und Context-Farben wie die ursprüngliche Suchanzeige. Zahlenwerte werden dabei nicht ausgewertet.";
      section.append(hint);
      appendValueLabelToggle();
      return section;
    }
    if (draft.autoColorMode === "value_range") {
      section.append(
        createTextInputField("Startwert", draft.valueRangeStart ?? 0, (value) => {
          draft.valueRangeStart = Number.isFinite(Number(value)) ? Number(value) : 0;
          notifyChange();
        }, { type: "number", step: "any" }),
        createColorPickerField("Startfarbe", draft.valueRangeStartColor || "#c12737", (value) => {
          draft.valueRangeStartColor = normalizeColorValue(value, "#c12737") || "#c12737";
          notifyChange();
        }, { fallback: "#c12737" }),
        createTextInputField("Endwert", draft.valueRangeEnd ?? 100, (value) => {
          draft.valueRangeEnd = Number.isFinite(Number(value)) ? Number(value) : 100;
          notifyChange();
        }, { type: "number", step: "any" }),
        createColorPickerField("Endfarbe", draft.valueRangeEndColor || "#5aa469", (value) => {
          draft.valueRangeEndColor = normalizeColorValue(value, "#5aa469") || "#5aa469";
          notifyChange();
        }, { fallback: "#5aa469" }),
        createTextInputField("Abstufungen", draft.valueRangeSteps ?? 5, (value) => {
          draft.valueRangeSteps = clamp(Math.round(Number(value) || 5), 2, 24);
          notifyChange();
        }, { type: "number", min: 2, max: 24, step: 1 }),
      );
      const rangePreview = document.createElement("div");
      rangePreview.className = "gearbox-class-list";
      getGearBoxClassesForDraft(draft).forEach((entry) => {
        const row = document.createElement("div");
        row.className = "gearbox-class-row";
        const label = document.createElement("div");
        label.className = "gearbox-class-range-label";
        label.textContent = `${entry.from} – ${entry.to}`;
        const swatch = document.createElement("div");
        swatch.className = "gearbox-class-swatch";
        swatch.style.background = entry.fill || "#d6ecff";
        swatch.textContent = entry.fill || "—";
        row.append(label, swatch);
        rangePreview.append(row);
      });
      section.append(rangePreview);
      appendValueLabelToggle();
      return section;
    }
    if (draft.autoColorMode === "lightness") {
      section.append(
        createColorPickerField("Grundfarbe", draft.baseColor || "#2166ac", (value) => {
          draft.baseColor = normalizeColorValue(value, "#2166ac") || "#2166ac";
          notifyChange();
        }, { fallback: "#2166ac" }),
        createTextInputField("Hellste Version", draft.lightnessMax ?? 84, (value) => {
          draft.lightnessMax = clamp(Number(value) || 84, 0, 100);
          notifyChange();
        }, { type: "range", min: 0, max: 100, step: 1 }),
        createTextInputField("Dunkelste Version", draft.lightnessMin ?? 32, (value) => {
          draft.lightnessMin = clamp(Number(value) || 32, 0, 100);
          notifyChange();
        }, { type: "range", min: 0, max: 100, step: 1 }),
      );
    }
  }
  const classList = document.createElement("div");
  classList.className = "gearbox-class-list";
  const classes = getGearBoxClassesForDraft(draft);
  classes.forEach((entry, index) => {
    const sourceEntry = draft.classes[index] || entry;
    const row = document.createElement("div");
    row.className = "gearbox-class-row";
    row.append(
      createTextInputField("Von", sourceEntry.from ?? "", (value) => {
        draft.classes[index].from = value.trim();
        notifyChange();
      }, { type: "number", step: "any" }),
      createTextInputField("Bis", sourceEntry.to ?? "", (value) => {
        draft.classes[index].to = value.trim();
        notifyChange();
      }, { type: "number", step: "any" }),
    );
    if (draft.styleMode === "manual") {
      row.append(createColorPickerField("Farbe", sourceEntry.fill || "#d6ecff", (value) => {
        draft.classes[index].fill = normalizeColorValue(value, "#d6ecff") || "#d6ecff";
        notifyChange();
      }, { fallback: "#d6ecff" }));
    } else {
      const swatch = document.createElement("div");
      swatch.className = "gearbox-class-swatch";
      swatch.style.background = entry.fill || "#d6ecff";
      swatch.textContent = entry.fill || "—";
      row.append(swatch);
    }
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "secondary-button gearbox-class-remove";
    remove.textContent = "Entfernen";
    remove.disabled = draft.classes.length <= 1;
    remove.addEventListener("click", () => {
      draft.classes.splice(index, 1);
      notifyChange();
    });
    row.append(remove);
    classList.append(row);
  });
  const add = document.createElement("button");
  add.type = "button";
  add.className = "secondary-button";
  add.textContent = "Wertebereich hinzufügen";
  add.addEventListener("click", () => {
    const last = draft.classes.at(-1) || { from: "0", to: "100", fill: "#d6ecff" };
    draft.classes.push({ from: last.to || "", to: "", fill: "#7db7e8" });
    notifyChange();
  });
  section.append(classList, add);
  appendValueLabelToggle();
  return section;
}

function createGearBoxContextStyleEditor(draft, options = {}) {
  const notifyChange = () => {
    if (typeof options.onChange === "function") {
      options.onChange(draft);
      return;
    }
    renderGearBoxPanel();
    scheduleGlobeRender();
  };
  const section = document.createElement("div");
  section.className = "gearbox-style-editor gearbox-context-style-editor";
  const title = document.createElement("h4");
  title.textContent = "Context-Elemente";
  const description = document.createElement("p");
  description.className = "structured-editor-field-help";
  description.textContent = "Diese eine Einstellung gilt für alle Context-Elemente dieser Karte. Die Rolle kommt aus der Spalte „role“.";
  section.append(
    title,
    description,
    createColorPickerField("Context-Farbe", draft.contextFill || getMapSearchSelectedAreaColor(), (value) => {
      draft.contextFill = normalizeColorValue(value, getMapSearchSelectedAreaColor()) || getMapSearchSelectedAreaColor();
      draft.contextOutline = getMapSearchSelectedOutlineColor();
      notifyChange();
    }, { fallback: getMapSearchSelectedAreaColor() }),
  );
  return section;
}

function createGearBoxPromptPanel() {
  const panel = document.createElement("section");
  panel.className = "gearbox-style-editor";
  const title = document.createElement("h4");
  title.textContent = "Statistik generieren";
  const request = createTextInputField("Auftrag an die KI", state.gearBoxPromptRequest || "", (value) => {
    state.gearBoxPromptRequest = value;
  }, { multiline: true, placeholder: "Welche Tabelle soll auf welche Boundaries gemappt werden?" });
  const adminLevel = createSelectField("Administratives Level", state.gearBoxPromptAdminLevel || "ADM0", getGearBoxAdminLevelChoices(), (value) => {
    state.gearBoxPromptAdminLevel = value;
    state.gearBoxGeneratedPrompt = "";
    state.gearBoxPromptCopied = false;
    renderGearBoxPanel();
  }, { help: "Legt fest, auf welcher Boundary-Ebene die Daten später dargestellt werden sollen." });
  const scope = createTextInputField("Geltungsbereich", state.gearBoxPromptScope || "", (value) => {
    state.gearBoxPromptScope = repairLegacyText(value);
    state.gearBoxGeneratedPrompt = "";
    state.gearBoxPromptCopied = false;
    renderGearBoxPanel();
  }, { placeholder: "z. B. Deutschland, Österreich; Schweiz oder EU, NATO" });
  const scopeInput = scope.querySelector("input");
  scopeInput?.setAttribute("list", "mapSearchOptions");
  scopeInput?.addEventListener("input", () => populateMapSearchOptions(scopeInput.value));
  const prompt = createTextInputField("Prompt", state.gearBoxGeneratedPrompt || "", (value) => {
    state.gearBoxGeneratedPrompt = value;
  }, { multiline: true, readonly: Boolean(state.gearBoxGeneratedPrompt) });
  const actions = document.createElement("div");
  actions.className = "gearbox-actions";
  const generate = document.createElement("button");
  generate.type = "button";
  generate.className = "secondary-button";
  generate.textContent = "Prompt generieren";
  generate.addEventListener("click", () => {
    state.gearBoxGeneratedPrompt = buildGearBoxGenerationPrompt(state.gearBoxPromptRequest, state.gearBoxPromptAdminLevel, state.gearBoxPromptScope);
    state.gearBoxPromptCopied = false;
    renderGearBoxPanel();
  });
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "secondary-button";
  copy.textContent = state.gearBoxPromptCopied ? "Prompt kopiert" : "Prompt kopieren";
  copy.disabled = !state.gearBoxGeneratedPrompt;
  copy.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(state.gearBoxGeneratedPrompt || "");
    state.gearBoxPromptCopied = true;
    renderGearBoxPanel();
  });
  const csv = document.createElement("button");
  csv.type = "button";
  csv.className = "secondary-button";
  csv.textContent = "CSV-Code einfügen";
  csv.addEventListener("click", () => {
    state.gearBoxModeAction = "work";
    ensureGearBoxDraft().activeTab = "csv";
    renderEditorTabs();
    renderGearBoxPanel();
    updateEditorModeView();
  });
  actions.append(generate, copy, csv);
  if (state.gearBoxPromptAdminLevel === "EU_ADM2") {
    const reference = document.createElement("a");
    reference.className = "secondary-button";
    reference.href = "gearbox/";
    reference.textContent = "Öffentliche Gebietsreferenz";
    const keys = document.createElement("a");
    keys.className = "secondary-button";
    keys.href = "gearbox/gebiete.csv";
    keys.download = "globus-eu-adm2-schluessel.csv";
    keys.textContent = "EU-Gebietsschlüssel als CSV";
    const communes = document.createElement("a");
    communes.className = "secondary-button";
    communes.href = GEARBOX_EU_ADM2_DATASETS + "gearbox-eu-adm2-municipality-links.csv?v=3";
    communes.download = "globus-eu-gemeindezuordnungen.csv";
    communes.textContent = "Gemeindezuordnungen als CSV";
    actions.append(reference, keys, communes);
  }
  panel.append(title, request, adminLevel, scope, prompt, actions);
  return panel;
}

function createGearBoxCreatePanel() {
  const panel = document.createElement("section");
  panel.className = "gearbox-style-editor";
  const title = document.createElement("h4");
  title.textContent = "Statistik erstellen";
  const description = document.createElement("p");
  description.className = "structured-editor-field-help";
  description.textContent = "Lege eine Statistik aus bereits vorhandenem CSV-Code an. Im nächsten Schritt fügst du den Code ein; „Änderungen übernehmen“ baut Wertetabelle, Matching und Karte neu auf.";
  const actions = document.createElement("div");
  actions.className = "gearbox-actions";
  const csv = document.createElement("button");
  csv.type = "button";
  csv.className = "secondary-button";
  csv.textContent = "CSV-Code einfügen";
  csv.addEventListener("click", () => {
    state.gearBoxModeAction = "work";
    state.gearBoxWorkSource = "create";
    ensureGearBoxDraft().activeTab = "csv";
    renderEditorTabs();
    renderGearBoxPanel();
    updateEditorModeView();
  });
  actions.append(csv);
  panel.append(title, description, actions);
  return panel;
}

function syncGearBoxLayerTableRaw(layer) {
  if (!layer?.table) return;
  const headers = Array.isArray(layer.table.headers) ? layer.table.headers : [];
  const rows = Array.isArray(layer.table.rows) ? layer.table.rows : [];
  layer.table.raw = serializeDelimitedRows(headers, rows, layer.table.delimiter || ";");
  syncGearBoxLayerValueDefinitions(layer);
  persistProjects();
}

async function applyStatisticLayerValues(layer, triggerButton = null) {
  if (!layer?.table) return false;
  const raw = serializeDelimitedRows(layer.table.headers || [], layer.table.rows || [], layer.table.delimiter || ";");
  return applyCsvCodeToStatisticLayer(layer, raw, triggerButton);
}

function getGearBoxVisibleValueHeaders(headers = []) {
  const normalized = new Set(headers.map((header) => String(header).toLowerCase()));
  const hasSourceLabel = normalized.has("source_label");
  let valueColumnAdded = false;
  const hiddenTechnicalHeaders = new Set([
    "stable_id",
    "feature_id",
    "version_id",
    "provider_boundary_id",
    "iso3",
    "iso_3166_2",
    "adm1_code",
    "wikidata_id",
  ]);
  return headers.flatMap((header) => {
    const key = String(header).toLowerCase();
    if (isGearBoxValueColumnHeader(header) || isGearBoxUnitColumnHeader(header)) {
      if (valueColumnAdded) return [];
      valueColumnAdded = true;
      return ["value"];
    }
    if (hiddenTechnicalHeaders.has(key)) return [];
    if (hasSourceLabel && ["source_url", "source_accessed_at", "source_note", "archive_url"].includes(key)) return [];
    return [header];
  });
}

function getGearBoxValueHeaderLabel(header) {
  const normalized = String(header).toLowerCase();
  if (normalized === "source_label") return "source";
  if (normalized === "value") return "Value";
  return header;
}

function isGearBoxValueColumnHeader(header) {
  return /^value(?:\d+)?$/i.test(String(header || ""));
}

function isGearBoxUnitColumnHeader(header) {
  return /^unit(?:\d+)?$/i.test(String(header || ""));
}

function getGearBoxValueColumnIndex(header) {
  const match = String(header || "").match(/^(?:value|unit)(\d*)$/i);
  return match ? Math.max(1, Number(match[1] || 1)) : 0;
}

function getGearBoxValueColumnIndexes(headers = []) {
  const indexes = new Set();
  headers.forEach((header) => {
    const index = getGearBoxValueColumnIndex(header);
    if (index) indexes.add(index);
  });
  if (!indexes.size) indexes.add(1);
  return [...indexes].sort((a, b) => a - b);
}

function getGearBoxNextValueColumnIndex(headers = []) {
  const indexes = getGearBoxValueColumnIndexes(headers);
  return Math.max(0, ...indexes) + 1;
}

function normalizeGearBoxValueColumns(headers = [], rows = [], defaults = {}) {
  const normalizedHeaders = Array.isArray(headers) ? headers : [];
  const normalizedRows = Array.isArray(rows) ? rows : [];
  const hasLegacyValue = normalizedHeaders.some((header) => String(header).toLowerCase() === "value");
  const hasLegacyUnit = normalizedHeaders.some((header) => String(header).toLowerCase() === "unit");
  if (!normalizedHeaders.some((header) => String(header).toLowerCase() === "value1")) normalizedHeaders.push("value1");
  if (!normalizedHeaders.some((header) => String(header).toLowerCase() === "unit1")) normalizedHeaders.push("unit1");
  normalizedRows.forEach((row) => {
    if (!row) return;
    if (hasLegacyValue && !row.value1 && row.value) row.value1 = row.value;
    if (hasLegacyUnit && !row.unit1 && row.unit) row.unit1 = row.unit;
    if (defaults.unit && !row.unit1) row.unit1 = defaults.unit;
    getGearBoxValueColumnIndexes(normalizedHeaders).forEach((index) => {
      const valueKey = `value${index}`;
      const unitKey = `unit${index}`;
      if (row[valueKey] == null) row[valueKey] = "";
      if (row[unitKey] == null) row[unitKey] = "";
    });
  });
  for (let index = normalizedHeaders.length - 1; index >= 0; index -= 1) {
    const key = String(normalizedHeaders[index]).toLowerCase();
    if (key === "value" || key === "unit") normalizedHeaders.splice(index, 1);
  }
  return normalizedHeaders;
}

function getGearBoxValueSummary(rowData, headers = []) {
  return getGearBoxValueColumnIndexes(headers)
    .map((index) => String(rowData?.[`value${index}`] ?? "").trim())
    .filter(Boolean)
    .join(", ");
}

function getGearBoxValueDefinitionsFromTable(headers = [], rows = [], fallback = {}) {
  return getGearBoxValueColumnIndexes(headers).map((index) => {
    const valueKey = `value${index}`;
    const unitKey = `unit${index}`;
    const unit = (Array.isArray(rows) ? rows : [])
      .map((row) => String(row?.[unitKey] ?? "").trim())
      .find(Boolean) || fallback.unit || "";
    return {
      id: slugifyBoundaryId(valueKey, valueKey),
      table_key: valueKey,
      label: valueKey,
      type: fallback.type || "number",
      unit,
    };
  });
}

function getGearBoxValueDefinitions(layerOrDraft) {
  if (Array.isArray(layerOrDraft?.gearBox?.values) && layerOrDraft.gearBox.values.length) {
    return layerOrDraft.gearBox.values;
  }
  if (Array.isArray(layerOrDraft?.values) && layerOrDraft.values.length) return layerOrDraft.values;
  const headers = Array.isArray(layerOrDraft?.table?.headers) && layerOrDraft.table.headers.length
    ? layerOrDraft.table.headers
    : (Array.isArray(layerOrDraft?.matchPreview?.headers) ? layerOrDraft.matchPreview.headers : []);
  const rows = Array.isArray(layerOrDraft?.table?.rows)
    ? layerOrDraft.table.rows
    : [];
  return getGearBoxValueDefinitionsFromTable(headers, rows, {
    type: layerOrDraft?.valueType || "number",
    unit: layerOrDraft?.valueUnit || "",
  });
}

function getGearBoxValueDefinitionLabel(definition) {
  return definition?.unit || definition?.label || definition?.table_key || "Wert";
}

function getActiveGearBoxValueKey(layerOrDraft) {
  const values = getGearBoxValueDefinitions(layerOrDraft);
  const style = layerOrDraft?.gearBox?.style || layerOrDraft?.style || {};
  const candidate = style.active_value_key
    || values.find((entry) => entry.id === style.value_id)?.table_key
    || values[0]?.table_key
    || layerOrDraft?.valueKey
    || "value1";
  return values.some((entry) => entry.table_key === candidate) ? candidate : (values[0]?.table_key || candidate);
}

function getActiveGearBoxValueStyle(style = {}, valueKey = "") {
  const valueStyles = style.value_styles || {};
  const specific = valueKey ? (valueStyles[valueKey] || {}) : {};
  return { ...style, ...specific };
}

function syncGearBoxLayerValueDefinitions(layer) {
  if (!layer?.gearBox || !layer?.table) return;
  const headers = Array.isArray(layer.table.headers) ? layer.table.headers : [];
  const rows = Array.isArray(layer.table.rows) ? layer.table.rows : [];
  layer.gearBox.values = getGearBoxValueDefinitionsFromTable(headers, rows, {
    type: layer.gearBox.values?.[0]?.type || "number",
    unit: layer.gearBox.values?.[0]?.unit || "",
  });
  if (!layer.gearBox.style) layer.gearBox.style = {};
  const currentValueKey = layer.gearBox.style.active_value_key || "";
  if (!currentValueKey || currentValueKey === "value" || !layer.gearBox.values.some((entry) => entry.table_key === currentValueKey)) {
    layer.gearBox.style.active_value_key = layer.gearBox.values[0]?.table_key || "value1";
    layer.gearBox.style.value_id = layer.gearBox.values[0]?.id || "value1";
  }
}

const gearBoxValuesPageOffsets = new WeakMap();
const GEARBOX_VALUE_PAGE_SIZE = 50;

function getGearBoxValuesPage(owner, rowCount, createPanel) {
  const size = GEARBOX_VALUE_PAGE_SIZE;
  const last = Math.max(0, Math.ceil(rowCount / size) - 1);
  const page = Math.min(gearBoxValuesPageOffsets.get(owner) || 0, last);
  const start = page * size;
  const end = Math.min(rowCount, start + size);
  const controls = document.createElement("div");
  controls.className = "gearbox-actions gearbox-values-page";
  if (last > 0) {
    for (const [label, target] of [["Zurück", page - 1], ["Weiter", page + 1]]) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary-button";
      button.textContent = label;
      button.disabled = target < 0 || target > last;
      button.addEventListener("click", () => {
        gearBoxValuesPageOffsets.set(owner, target);
        const nextPanel = createPanel(owner);
        controls.closest(".gearbox-values-table-panel").replaceWith(nextPanel);
        const buttons = nextPanel.querySelectorAll(".gearbox-values-page button:not(:disabled)");
        (target > page ? buttons[buttons.length - 1] : buttons[0])?.focus();
      });
      controls.append(button);
    }
    const indicator = document.createElement("span");
    indicator.textContent = `${start + 1}–${end} von ${rowCount} Zeilen`;
    controls.append(indicator);
  }
  return { start, end, controls };
}

function createGearBoxValuesTable(layer) {
  const panel = document.createElement("div");
  panel.className = "gearbox-values-table-panel";

  const title = document.createElement("div");
  title.className = "gearbox-values-table-title";
  const meta = document.createElement("span");
  const rows = Array.isArray(layer?.table?.rows) ? layer.table.rows : [];
  const matches = Array.isArray(layer?.valueMatches) ? layer.valueMatches.length : 0;
  meta.textContent = `${rows.length} Zeilen · ${matches} gematcht`;
  title.append(meta);

  const hint = document.createElement("p");
  hint.className = "structured-editor-field-help";
  hint.textContent = "Änderungen an Werten oder Quellen werden zuerst in den CSV-Code geschrieben. Mit „Änderungen übernehmen“ werden Wertetabelle, Matching und Karte neu aufgebaut.";

  const applyActions = createStatisticApplyActions((button) => applyStatisticLayerValues(layer, button));

  const tableWrap = document.createElement("div");
  tableWrap.className = "gearbox-values-table-wrap";
  const table = document.createElement("table");
  table.className = "gearbox-values-table";
  const headers = ensureGearBoxValueTableHeaders(
    Array.isArray(layer?.table?.headers) && layer.table.headers.length
      ? layer.table.headers
      : ["boundary_key", "boundary_label", "value", "unit", "source_label", "source_url", "source_accessed_at", "source_note"],
  );
  normalizeGearBoxValueColumns(headers, rows, { unit: layer?.gearBox?.values?.[0]?.unit || "" });
  if (layer?.gearBox?.values?.[0]) {
    const currentValueKey = layer.gearBox.values[0].table_key || "";
    if (!currentValueKey || String(currentValueKey).toLowerCase() === "value" || !headers.includes(currentValueKey)) {
      layer.gearBox.values[0].table_key = "value1";
    }
  }
  layer.table.headers = headers;
  layer.table.rows = rows;
  syncGearBoxLayerValueDefinitions(layer);
  const visibleHeaders = getGearBoxVisibleValueHeaders(headers);

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  visibleHeaders.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = getGearBoxValueHeaderLabel(header);
    headRow.append(th);
  });
  const actionHead = document.createElement("th");
  actionHead.textContent = "";
  headRow.append(actionHead);
  thead.append(headRow);

  const tbody = document.createElement("tbody");
  const page = getGearBoxValuesPage(layer, rows.length, createGearBoxValuesTable);
  rows.slice(page.start, page.end).forEach((rowData, index) => {
    const rowIndex = page.start + index;
    const tr = document.createElement("tr");
    visibleHeaders.forEach((header) => {
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.type = header === "source_url" ? "url" : "text";
      input.value = rowData?.[header] ?? "";
      input.placeholder = header;
      input.addEventListener("change", () => {
        rowData[header] = input.value.trim();
        syncGearBoxLayerTableRaw(layer);
      });
      if (String(header).toLowerCase() === "boundary_key") {
        td.className = "gearbox-boundary-key-cell";
        td.append(createBoundaryKeyInputControl(input, rowData, layer, rowIndex, header));
      } else if (String(header).toLowerCase() === "source_label") {
        td.className = "gearbox-source-cell";
        td.append(createSourceInputControl(input, rowData, layer, rowIndex, header));
      } else if (String(header).toLowerCase() === "value") {
        td.className = "gearbox-value-cell";
        td.append(createValueInputControl(input, rowData, rows, headers, () => syncGearBoxLayerTableRaw(layer), renderLayerEditor));
      } else {
        td.append(input);
      }
      if (header === "source_url" && rowData?.[header]) {
        const link = document.createElement("a");
        link.className = "gearbox-value-source-open";
        link.href = rowData[header];
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "öffnen";
        td.append(link);
      }
      tr.append(td);
    });

    const actionCell = document.createElement("td");
    actionCell.className = "gearbox-values-row-actions";
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "secondary-button";
    addButton.textContent = "+";
    addButton.title = "Zeile darunter hinzufügen";
    addButton.addEventListener("click", () => {
      const nextRow = Object.fromEntries(headers.map((header) => [header, ""]));
      rows.splice(rowIndex + 1, 0, nextRow);
      syncGearBoxLayerTableRaw(layer);
      renderGearBoxPanel();
    });
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "secondary-button";
    removeButton.textContent = "×";
    removeButton.title = "Zeile entfernen";
    removeButton.addEventListener("click", () => {
      rows.splice(rowIndex, 1);
      if (!rows.length) rows.push(Object.fromEntries(headers.map((header) => [header, ""])));
      syncGearBoxLayerTableRaw(layer);
      renderGearBoxPanel();
    });
    actionCell.append(addButton, removeButton);
    tr.append(actionCell);
    tbody.append(tr);
  });

  table.append(thead, tbody);
  tableWrap.append(table);

  const actions = document.createElement("div");
  actions.className = "gearbox-actions";
  const addRow = document.createElement("button");
  addRow.type = "button";
  addRow.className = "secondary-button";
  addRow.textContent = "Hinzufügen";
  addRow.addEventListener("click", () => {
    openGearBoxBoundaryAddDialog({
      headers,
      defaults: {
        unit: rows.find((row) => row?.unit)?.unit || layer?.gearBox?.values?.[0]?.unit || "",
        source_label: layer?.origin === "search" ? "EarthMap-Suche" : "",
        source_accessed_at: new Date().toISOString().slice(0, 10),
      },
      onApply: (newRows) => {
        rows.push(...newRows);
        syncGearBoxLayerTableRaw(layer);
        renderGearBoxPanel();
        renderLayerEditor();
      },
    });
  });
  actions.append(addRow);

  panel.append(title, hint, applyActions, tableWrap, page.controls, actions);
  return panel;
}

function createGearBoxDraftValuesTable(draft = ensureGearBoxDraft()) {
  const parsed = parseDelimitedRows(draft.csvCode, draft.delimiter || ";", draft.hasHeader !== false);
  const panel = document.createElement("div");
  panel.className = "gearbox-values-table-panel";

  const title = document.createElement("div");
  title.className = "gearbox-values-table-title";
  const heading = document.createElement("strong");
  heading.textContent = "Wertetabelle";
  const meta = document.createElement("span");
  meta.textContent = parsed.rows.length
    ? `${parsed.rows.length} Zeilen · noch nicht importiert`
    : "Noch keine CSV-Werte geladen";
  title.append(heading, meta);

  if (!parsed.headers.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Füge im Tab „CSV-Code“ Werte ein oder lade eine CSV-Datei, dann erscheint hier die bearbeitbare Wertetabelle.";
    panel.append(title, empty);
    return panel;
  }

  const headers = ensureGearBoxValueTableHeaders(parsed.headers);
  const rows = parsed.rows.length
    ? parsed.rows.map((row) => {
      const normalized = Object.fromEntries(headers.map((header) => [header, row?.[header] ?? ""]));
      Object.keys(row || {}).forEach((key) => {
        if (!(key in normalized)) normalized[key] = row[key];
      });
      return normalized;
    })
    : [Object.fromEntries(headers.map((header) => [header, ""]))];
  normalizeGearBoxValueColumns(headers, rows, { unit: draft?.valueUnit || "" });
  if (!draft.valueKey || String(draft.valueKey).toLowerCase() === "value" || !headers.includes(draft.valueKey)) {
    draft.valueKey = "value1";
  }
  const visibleHeaders = getGearBoxVisibleValueHeaders(headers);
  const persistRows = () => {
    draft.csvCode = serializeDelimitedRows(headers, rows, draft.delimiter || ";");
    evaluateGearBoxDraft(draft);
  };

  const applyActions = document.createElement("div");
  applyActions.className = "gearbox-actions statistic-apply-actions";
  const applyValues = createStatisticApplyButton();
  applyValues.addEventListener("click", async () => {
    setStatisticApplyButtonState(applyValues, "busy");
    try {
      persistRows();
      await importGearBoxCsvDraftToProject();
      setStatisticApplyButtonState(applyValues, "confirmed");
      window.setTimeout(() => setStatisticApplyButtonState(applyValues, "idle"), 1200);
    } finally {
      if (!applyValues.classList.contains("is-confirmed")) setStatisticApplyButtonState(applyValues, "idle");
    }
  });
  applyActions.append(applyValues);

  const tableWrap = document.createElement("div");
  tableWrap.className = "gearbox-values-table-wrap";
  const table = document.createElement("table");
  table.className = "gearbox-values-table";
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  visibleHeaders.forEach((header) => {
    const th = document.createElement("th");
    th.textContent = getGearBoxValueHeaderLabel(header);
    headRow.append(th);
  });
  const actionHead = document.createElement("th");
  actionHead.textContent = "";
  headRow.append(actionHead);
  thead.append(headRow);

  const tbody = document.createElement("tbody");
  const page = getGearBoxValuesPage(draft, rows.length, createGearBoxDraftValuesTable);
  rows.slice(page.start, page.end).forEach((rowData, index) => {
    const rowIndex = page.start + index;
    const tr = document.createElement("tr");
    visibleHeaders.forEach((header) => {
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.type = header === "source_url" ? "url" : "text";
      input.value = rowData?.[header] ?? "";
      input.placeholder = header;
      input.addEventListener("change", () => {
        rowData[header] = input.value.trim();
        persistRows();
      });
      if (String(header).toLowerCase() === "boundary_key") {
        td.className = "gearbox-boundary-key-cell";
        td.append(createBoundaryKeyInputControl(input, rowData, null, rowIndex, header));
      } else if (String(header).toLowerCase() === "source_label") {
        td.className = "gearbox-source-cell";
        td.append(createSourceInputControl(input, rowData, null, rowIndex, header));
      } else if (String(header).toLowerCase() === "value") {
        td.className = "gearbox-value-cell";
        td.append(createValueInputControl(input, rowData, rows, headers, persistRows, renderGearBoxPanel));
      } else {
        td.append(input);
      }
      if (header === "source_url" && rowData?.[header]) {
        const link = document.createElement("a");
        link.className = "gearbox-value-source-open";
        link.href = rowData[header];
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "öffnen";
        td.append(link);
      }
      tr.append(td);
    });
    const actionCell = document.createElement("td");
    actionCell.className = "gearbox-values-row-actions";
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "secondary-button";
    addButton.textContent = "+";
    addButton.title = "Zeile darunter hinzufügen";
    addButton.addEventListener("click", () => {
      rows.splice(rowIndex + 1, 0, Object.fromEntries(headers.map((header) => [header, ""])));
      persistRows();
      renderGearBoxPanel();
    });
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "secondary-button";
    removeButton.textContent = "×";
    removeButton.title = "Zeile entfernen";
    removeButton.addEventListener("click", () => {
      rows.splice(rowIndex, 1);
      if (!rows.length) rows.push(Object.fromEntries(headers.map((header) => [header, ""])));
      persistRows();
      renderGearBoxPanel();
    });
    actionCell.append(addButton, removeButton);
    tr.append(actionCell);
    tbody.append(tr);
  });

  table.append(thead, tbody);
  tableWrap.append(table);

  const actions = document.createElement("div");
  actions.className = "gearbox-actions";
  const addRow = document.createElement("button");
  addRow.type = "button";
  addRow.className = "secondary-button";
  addRow.textContent = "Hinzufügen";
  addRow.addEventListener("click", () => {
    openGearBoxBoundaryAddDialog({
      headers,
      defaults: {
        unit: rows.find((row) => row?.unit)?.unit || draft?.valueUnit || "",
        source_accessed_at: new Date().toISOString().slice(0, 10),
      },
      onApply: (newRows) => {
        rows.push(...newRows);
        persistRows();
        renderGearBoxPanel();
        renderLayerEditor();
      },
    });
  });
  actions.append(addRow);
  panel.append(title, applyActions, tableWrap, page.controls, actions);
  return panel;
}

function createGearBoxDraftPropertySections(draft = ensureGearBoxDraft()) {
  return createStatisticPropertySections(draft, "draft");
}

function renderGearBoxPanel() {
  if (!ui.gearBoxWorkspace) return;
  const mode = state.gearBoxModeAction || "";
  ui.gearBoxCreateButton?.classList.toggle("is-active", mode === "create");
  ui.gearBoxGenerateButton?.classList.toggle("is-active", mode === "generate");
  ui.gearBoxCsvCodeButton?.classList.toggle("is-active", mode === "csv");
  ui.gearBoxWorkspace.replaceChildren();

  if (!mode) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Wähle „Statistik erstellen“ oder „Statistik generieren“. Die Arbeits-Tabs öffnen sich erst, wenn CSV-Code eingefügt werden soll.";
    ui.gearBoxWorkspace.append(empty);
    return;
  }

  if (mode === "create") {
    ui.gearBoxWorkspace.append(createGearBoxCreatePanel());
    return;
  }

  if (mode === "generate") {
    ui.gearBoxWorkspace.append(createGearBoxPromptPanel());
    return;
  }

  const draft = ensureGearBoxDraft();
  if (mode === "csv") draft.activeTab = "csv";
  const panel = document.createElement("div");
  panel.className = "gearbox-panel";

  if (draft.activeTab === "editor") {
    panel.append(...createGearBoxDraftPropertySections(draft));
  } else if (draft.activeTab === "values") {
    const hasDraftRows = Boolean(String(draft.csvCode || "").trim());
    const activeLayer = getActiveGearBoxDataLayer();
    if (hasDraftRows) {
      panel.append(createGearBoxDraftValuesTable(draft));
    } else if (activeLayer) {
      rebuildGearBoxDataLayerMatches(activeLayer);
      panel.append(createGearBoxValuesTable(activeLayer));
    } else {
      panel.append(createGearBoxDraftValuesTable(draft));
    }
  } else {
    const actions = document.createElement("div");
    actions.className = "gearbox-actions";
    const importButton = document.createElement("button");
    importButton.type = "button";
    importButton.className = "secondary-button";
    importButton.textContent = "CSV/JSON-Datei laden";
    importButton.addEventListener("click", () => ui.gearBoxCsvFileInput?.click());
    const applyButton = createStatisticApplyButton();
    actions.append(importButton, applyButton);
    panel.append(actions);
    const csvEditor = createEarthMapCsvCodeEditor({
      value: draft.csvCode,
      delimiter: draft.delimiter || ";",
      placeholder: "boundary_key;boundary_label;role;value1;unit1;source_label\nDE-BW;Baden-Württemberg;focus;4.2;%;Destatis",
      onInput: (value) => {
        draft.csvCode = value;
      },
      onCommit: (value) => {
        draft.csvCode = value;
      },
    });
    applyButton.addEventListener("click", async () => {
      setStatisticApplyButtonState(applyButton, "busy");
      try {
        draft.csvCode = csvEditor.textarea.value;
        await importGearBoxCsvDraftToProject();
        setStatisticApplyButtonState(applyButton, "confirmed");
      } finally {
        window.setTimeout(() => {
          setStatisticApplyButtonState(applyButton, "idle");
        }, 1200);
      }
    });
    const csvField = document.createElement("div");
    csvField.className = "structured-editor-field earthmap-csv-code-field";
    const csvLabel = document.createElement("span");
    csvLabel.textContent = "CSV-Code";
    csvField.append(csvLabel, csvEditor.wrapper);
    panel.append(csvField);
  }

  const preview = draft.matchPreview || evaluateGearBoxDraft(draft);
  const summary = document.createElement("p");
  summary.className = "gearbox-match-summary";
  summary.textContent = `${preview.matched} von ${preview.rowCount} Tabellenzeilen gematcht · ${preview.boundaryCount} Boundary-Features im Projekt verfügbar.`;
  panel.append(summary);
  if (preview.missing?.length) {
    const missing = document.createElement("p");
    missing.className = "structured-editor-field-help";
    missing.textContent = `Nicht getroffen: ${preview.missing.join(", ")}`;
    panel.append(missing);
  }
  ui.gearBoxWorkspace.append(panel);
}

function renderWorkspace() {
  renderProjectBrowser();
  renderLibraryBrowser();
  renderBoundaryEditor();
  renderObjectEditor();
  renderBackgroundMapList();
  renderCollectionImportEditor();
  renderGearBoxPanel();
  updateEditorModeView();
  updateMapSearchAvailability();
}

function getEditorTabForLibraryItem(item) {
  if (item?.kind === "boundary-collection") return "collections";
  return "gearbox";
}

function updateEditorModeView() {
  const activeTab = state.activeEditorTab;
  const objectMode = state.editorMode === "object" || state.editorMode === "archive-object";
  const projectMode = state.editorMode === "project";
  const subfolderMode = state.editorMode === "subfolder";
  const propertiesMode = objectMode || projectMode || subfolderMode;
  const statisticWorkspaceMode = state.editorMode === "tool" && activeTab === "gearbox" && Boolean(state.gearBoxModeAction);
  if (ui.editorBackButton) ui.editorBackButton.hidden = !(propertiesMode || statisticWorkspaceMode);
  document.querySelectorAll(".single-map-tool-section").forEach((section) => {
    section.hidden = false;
  });
  document.querySelectorAll(".collection-tool-section").forEach((section) => {
    section.hidden = false;
  });
  if (ui.mapObjectEditor) {
    const item = getActiveLibraryItem();
    const subfolderContext = getActiveSubfolderContext();
    const targetPanel = document.querySelector(`[data-editor-panel="${propertiesMode ? "properties" : activeTab}"]`);
    const canShowProjectEditor = projectMode && targetPanel;
    const canShowLayerEditor = objectMode && item && targetPanel;
    const canShowSubfolderEditor = subfolderMode && subfolderContext && targetPanel;
    const canShowObjectEditor = canShowProjectEditor || canShowLayerEditor || canShowSubfolderEditor;
    ui.mapObjectEditor.hidden = !canShowObjectEditor;
    if (canShowObjectEditor && ui.mapObjectEditor.parentElement !== targetPanel) {
      targetPanel.appendChild(ui.mapObjectEditor);
    }
  }
}

function setEditorTab(tabName, options = {}) {
  state.editorMode = options.mode || "tool";
  state.activeEditorTab = (state.editorMode === "object" || state.editorMode === "archive-object" || state.editorMode === "project" || state.editorMode === "subfolder") ? "properties" : tabName;
  if (state.editorMode === "tool") state.previousToolEditorTab = state.activeEditorTab;
  renderEditorTabs();
  document.querySelectorAll("[data-editor-tab]").forEach((tab) => {
    const statisticKey = String(tab.dataset.editorTab || "").replace(/^statistic-/, "");
    const isActive = tab.dataset.editorTab?.startsWith("statistic-")
      ? state.activeEditorTab === "gearbox" && statisticKey === (ensureGearBoxDraft().activeTab || "editor")
      : tab.dataset.editorTab === state.activeEditorTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
  document.querySelectorAll("[data-editor-panel]").forEach((panel) => {
    const isActive = panel.dataset.editorPanel === state.activeEditorTab;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
  updateEditorModeView();
}

function openLibraryItemEditor(item = getActiveLibraryItem()) {
  state.activeSubfolderRef = null;
  state.activeArchiveItem = null;
  state.previousToolEditorTab = getEditorTabForLibraryItem(item) || state.previousToolEditorTab || "gearbox";
  setEditorTab("properties", { mode: "object" });
  renderObjectEditor();
  updateEditorModeView();
}

async function openNaturalEarthArchiveItemEditor(datasetId, archiveKey) {
  const providerDataset = parseProviderArchiveDatasetId(datasetId);
  if (providerDataset && !findProviderBoundaryFeatureByArchiveKey(providerDataset.provider, providerDataset.iso3, providerDataset.adm, archiveKey)) {
    await loadProviderBoundaryDataset(providerDataset.provider, providerDataset.iso3, providerDataset.adm);
    await loadProviderBoundaryChunk(providerDataset.provider, providerDataset.iso3, providerDataset.adm);
  } else if (datasetId === "admin_0_countries" && !findNaturalEarthAdmin0FeatureByArchiveKey(archiveKey)) {
    const entry = getNaturalEarthAdmin0EngineEntryByArchiveKey(archiveKey);
    if (entry) await loadNaturalEarthAdmin0EngineFeature(entry);
  } else if (datasetId === "admin_1_states_provinces" && !findNaturalEarthAdmin1FeatureByArchiveKey(archiveKey)) {
    await loadNaturalEarthAdmin1EngineIndex();
    const entry = getNaturalEarthAdmin1FeatureIndexEntry(archiveKey);
    if (entry?.country_iso3) await loadNaturalEarthAdmin1CountryChunk(entry.country_iso3);
  } else if (datasetId === "admin_2_counties" && !findNaturalEarthAdmin2FeatureByArchiveKey(archiveKey)) {
    await loadNaturalEarthAdmin2EngineIndex();
    const entry = getNaturalEarthAdmin2FeatureIndexEntry(archiveKey);
    if (entry?.country_iso3) await loadNaturalEarthAdmin2CountryChunk(entry.country_iso3);
  }
  const item = getEditableNaturalEarthArchiveItem(datasetId, archiveKey);
  if (!item) return;
  state.activeSubfolderRef = null;
  state.activeArchiveItem = item;
  state.activeEditorItemId = archiveKey;
  state.activeEditorChapterKey = state.activeEditorChapterKey || "";
  state.previousToolEditorTab = "gearbox";
  setEditorTab("properties", { mode: "archive-object" });
  renderProjectBrowser();
  renderObjectEditor();
  updateEditorModeView();
}

function openProjectEditor(project = getActiveProject()) {
  if (!project) return;
  state.activeSubfolderRef = null;
  state.activeArchiveItem = null;
  state.activeEditorItemId = `project:${project.id}`;
  state.activeEditorChapterKey = state.activeEditorChapterKey || "";
  state.previousToolEditorTab = "gearbox";
  setEditorTab("properties", { mode: "project" });
  renderObjectEditor();
  updateEditorModeView();
}

function openSubfolderEditor(project, folderType, subfolderId) {
  if (!project || !folderType || !subfolderId) return;
  const folder = folderType === "project-layers"
    ? { type: "project-layers", title: "Projektkarten", subfolders: getProjectSubfolderEntries(project) }
    : getLibraryFolder(project, folderType);
  const subfolder = (folder?.subfolders || []).find((candidate) => candidate.id === subfolderId);
  if (!folder || !subfolder) return;
  setActiveProjectExclusive(project.id);
  state.activeSubfolderRef = { projectId: project.id, folderType, subfolderId };
  state.activeArchiveItem = null;
  state.activeEditorItemId = `subfolder:${project.id}:${folderType}:${subfolderId}`;
  state.activeEditorChapterKey = state.activeEditorChapterKey || "";
  state.previousToolEditorTab = "gearbox";
  setEditorTab("properties", { mode: "subfolder" });
  renderProjectBrowser();
  renderObjectEditor();
  updateEditorModeView();
}

function normalizeSearchText(value) {
  return String(value || "")
    .toLocaleLowerCase("de-DE")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeGermanSearchText(value) {
  return String(value || "")
    .toLocaleLowerCase("de-DE")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getSearchNeedles(value) {
  const raw = String(value || "").trim();
  return [...new Set([
    normalizeSearchText(raw),
    normalizeGermanSearchText(raw),
  ].filter(Boolean))];
}

function getNaturalEarthSearchValues(props) {
  return [
    props.NAME_DE, props.NAME, props.ADMIN, props.NAME_LONG, props.SOVEREIGNT,
    props.FORMAL_DE, props.FORMAL_EN, props.NAME_EN, props.NAME_FR, props.NAME_ES,
    props.NAME_ALT, props.ABBREV, props.POSTAL,
    props.ISO_A2, props.ISO_A2_EH, props.ISO_A3, props.ISO_A3_EH, props.ADM0_A3,
  ].map(repairLegacyText);
}

function getNaturalEarthCountryName(feature) {
  return repairLegacyText(feature?.properties?.NAME_DE
    || feature?.properties?.NAME
    || feature?.properties?.ADMIN
    || feature?.properties?.NAME_LONG
    || "Unbenanntes Land");
}

function getNaturalEarthIso3(feature) {
  const props = feature?.properties || {};
  return props.ISO_A3_EH || props.ISO_A3 || props.ADM0_A3 || "";
}

function getNaturalEarthWikidataId(feature) {
  const props = feature?.properties || {};
  return normalizeWikidataId(props.WIKIDATAID || props.WIKIDATA || props.wikidata_id || props.wikidata || "");
}

function getNaturalEarthAdmin0EngineSearchValues(entry = {}) {
  return [
    entry.stable_id,
    entry.version_id,
    entry.title,
    entry.provider_boundary_id,
    entry.country_iso3,
    entry.country_iso2,
    entry.wikidata_id,
    ...(Array.isArray(entry.match_keys) ? entry.match_keys : []),
  ].map(repairLegacyText);
}

function searchNaturalEarthAdmin0EngineIndex(query) {
  const needles = getSearchNeedles(query);
  const index = getNaturalEarthAdmin0EngineIndex();
  if (!index?.chunks?.length || !needles.length) return [];
  return index.chunks
    .map((entry) => ({
      entry,
      score: scoreSearchValues(getNaturalEarthAdmin0EngineSearchValues(entry), needles),
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score || String(a.entry.title).localeCompare(String(b.entry.title), "de"))
    .slice(0, 8)
    .map(({ entry }) => ({
      id: `earthmap-engine-${entry.stable_id}`,
      name: repairLegacyText(entry.title || entry.provider_boundary_id || "Unbenanntes Land"),
      source: "Natural Earth",
      level: "ADM0 · Land",
      detail: "10m · Engine Boundary-Set-v1 · lokale Grunddaten",
      license: "Public Domain",
      iso3: entry.country_iso3 || entry.provider_boundary_id || "",
      wikidataId: entry.wikidata_id || "",
      datasetDetail: "10m",
      datasetUrl: `${EARTHMAP_ENGINE_ADMIN0_BASE}index.json`,
      importStatus: "bereit",
      stableId: entry.stable_id,
    }));
}

function searchNaturalEarthCountries(query) {
  const needles = getSearchNeedles(query);
  const engineResults = searchNaturalEarthAdmin0EngineIndex(query);
  if (engineResults.length) return engineResults;
  const dataset = getNaturalEarthCountryDataset();
  const features = dataset.features;
  if (!needles.length) return [];
  return features
    .filter((feature) => {
      const props = feature.properties || {};
      const haystack = getNaturalEarthSearchValues(props)
        .flatMap(getSearchNeedles)
        .join(" ");
      return needles.some((needle) => haystack.includes(needle));
    })
    .slice(0, 8)
    .map((feature) => ({
      id: `natural-earth-${getNaturalEarthIso3(feature) || getNaturalEarthCountryName(feature)}`,
      name: getNaturalEarthCountryName(feature),
      source: "Natural Earth",
      level: "ADM0 · Land",
      detail: `${dataset.label} · lokale Grunddaten`,
      license: "Public Domain",
      iso3: getNaturalEarthIso3(feature),
      wikidataId: getNaturalEarthWikidataId(feature),
      datasetDetail: dataset.detail,
      datasetUrl: dataset.sourceUrl,
      importStatus: "bereit",
    }));
}

function scoreSearchValues(values, needles) {
  const normalizedValues = values
    .filter(Boolean)
    .flatMap(getSearchNeedles);
  if (!normalizedValues.length || !needles.length) return 0;
  let score = 0;
  normalizedValues.forEach((value) => {
    const tokens = value.split(" ").filter(Boolean);
    needles.forEach((needle) => {
      if (!needle || !value) return;
      if (value === needle) score = Math.max(score, 100);
      else if (tokens.includes(needle)) score = Math.max(score, 86);
      else if (needle.length >= 3 && value.startsWith(needle)) score = Math.max(score, 72);
      // Suchregel: Kurze Kürzel wie USA, EU, UK oder UN dürfen nicht als
      // zufällige Binnenzeichenfolge in langen Wörtern gewinnen. "USA" soll
      // die Vereinigten Staaten finden, nicht "zUSAmmenarbeit". Unscharfe
      // Binnen-Treffer sind darum erst bei längeren Suchbegriffen erlaubt.
      else if (needle.length >= 4 && value.includes(needle)) score = Math.max(score, 44);
    });
  });
  return score;
}

function findBestFeatureMatch(features, getValues, query) {
  const needles = getSearchNeedles(query);
  if (!features?.length || !needles.length) return null;
  return features
    .map((feature) => ({ feature, score: scoreSearchValues(getValues(feature?.properties || {}, feature), needles) }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.feature || null;
}

function findNaturalEarthCountryFeature(query) {
  return findBestFeatureMatch(
    getNaturalEarthCountryDataset().features,
    (props) => getNaturalEarthSearchValues(props),
    query,
  );
}

async function findNaturalEarthCountryFeatureAsync(query) {
  await ensureNaturalEarthSearchBaseLoaded();
  const index = getNaturalEarthAdmin0EngineIndex();
  if (index?.chunks?.length) {
    const needles = getSearchNeedles(query);
    const entry = index.chunks
      .map((candidate) => ({
        candidate,
        score: scoreSearchValues(getNaturalEarthAdmin0EngineSearchValues(candidate), needles),
      }))
      .filter((candidate) => candidate.score > 0)
      .sort((a, b) => b.score - a.score || String(a.candidate.title).localeCompare(String(b.candidate.title), "de"))[0]?.candidate || null;
    if (entry) {
      const feature = await loadNaturalEarthAdmin0EngineFeature(entry);
      if (feature) return feature;
    }
  }
  return findNaturalEarthCountryFeature(query);
}

async function getNaturalEarthCountryFeatureByIso3Async(iso3) {
  const normalizedIso3 = String(iso3 || "").toUpperCase();
  if (!normalizedIso3) return null;
  await ensureNaturalEarthSearchBaseLoaded();
  const entry = getNaturalEarthAdmin0EngineEntryByIso3(normalizedIso3);
  if (entry) {
    const feature = await loadNaturalEarthAdmin0EngineFeature(entry);
    if (feature) return feature;
  }
  return getNaturalEarthCountryFeatureByIso3(normalizedIso3);
}

function findMapSearchUnionAlias(query) {
  return MAP_SEARCH_UNION_ALIASES
    .map((candidate) => ({
      union: candidate,
      score: scoreSearchValues(candidate.names, getSearchNeedles(query)),
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.union || null;
}

function findExactMapSearchUnionAlias(query) {
  const needles = getSearchNeedles(query);
  if (!needles.length) return null;
  return MAP_SEARCH_UNION_ALIASES.find((union) => (
    union.names.some((name) => {
      const aliases = getSearchNeedles(name);
      return aliases.some((alias) => needles.includes(alias));
    })
  )) || null;
}

function getLocalUnionDisplayIso3(union) {
  return [...new Set([
    ...union.iso3,
    ...getLocalUnionTerritorialScope(union).map(relation => relation.child_iso3),
  ].filter(Boolean))];
}

function getLocalUnionTerritorialScope(union) {
  const members = new Set(union.iso3);
  return getOrganizationTerritorialScopeRelations(union)
    .filter(relation => members.has(relation.parent_iso3));
}

async function findMapSearchUnionFeature(query) {
  const union = findMapSearchUnionAlias(query);
  if (!union) return null;
  const unionIso3 = getLocalUnionDisplayIso3(union);
  const scope = getLocalUnionTerritorialScope(union);
  const features = (await Promise.all(unionIso3.map(async (iso3) => {
    const feature = await getNaturalEarthCountryFeatureByIso3Async(iso3);
    const relation = scope.find(candidate => candidate.child_iso3 === iso3);
    return relation ? applyMapSearchBoundaryClassification(feature, relation) : feature;
  }))).filter(Boolean);
  if (!features.length) return null;
  return {
    type: "FeatureCollection",
    properties: { name: union.names[0], id: union.id, iso3: unionIso3 },
    features,
  };
}

async function findMapSearchCountryAliasFeature(query) {
  const alias = MAP_SEARCH_COUNTRY_ALIASES
    .map((candidate) => ({
      alias: candidate,
      score: scoreSearchValues(candidate.names, getSearchNeedles(query)),
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)[0]?.alias || null;
  return alias ? getNaturalEarthCountryFeatureByIso3Async(alias.iso3) : null;
}

async function fetchJsonWithTimeout(url, timeoutMs = 7200) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, cache: "force-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    window.clearTimeout(timeout);
  }
}

function beginWikidataMapSearchLoading() {
  wikidataMapSearchLoadingCount += 1;
}

function endWikidataMapSearchLoading() {
  wikidataMapSearchLoadingCount = Math.max(0, wikidataMapSearchLoadingCount - 1);
}

async function findWikidataEntityId(query) {
  const search = encodeURIComponent(String(query || "").trim());
  if (!search) return "";
  if (/^Q\d+$/i.test(String(query || "").trim())) return String(query).trim().toUpperCase();
  const url = `https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${search}&language=de&uselang=de&format=json&origin=*`;
  const data = await fetchJsonWithTimeout(url);
  const first = (data?.search || []).find((entry) => /^Q\d+$/.test(entry.id));
  return first?.id || "";
}

function parseTemporalMapSearchQuery(query) {
  const raw = String(query || "").trim();
  const match = raw.match(/\s*\((\d{4})\)\s*$/);
  if (!match) return { raw, entityQuery: raw, year: null, from: "", until: "" };
  const year = Number(match[1]);
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    return { raw, entityQuery: raw, year: null, from: "", until: "" };
  }
  return {
    raw,
    entityQuery: raw.slice(0, match.index).trim(),
    year,
    from: `${String(year).padStart(4, "0")}-01-01T00:00:00Z`,
    until: `${String(year).padStart(4, "0")}-12-31T23:59:59Z`,
  };
}

function isIncompleteTemporalMapSearchTerm(query) {
  const raw = String(query || "").trim();
  if (!raw) return false;
  // Während der Eingabe darf "ASEAN (" oder "ASEAN (19" nicht als "ASEAN"
  // aufgelöst werden. Die offene Jahresklammer ist bereits Semantik, aber noch
  // keine fertige temporale Abfrage.
  if (/\(\s*\d{0,3}$/.test(raw)) return true;
  const openIndex = raw.lastIndexOf("(");
  const closeIndex = raw.lastIndexOf(")");
  return openIndex > closeIndex;
}

function getMapSearchTermSyntaxKey(query) {
  const raw = String(query || "").trim();
  if (!raw) return "";
  const temporalQuery = parseTemporalMapSearchQuery(raw);
  if (temporalQuery.year) {
    return `${normalizeSearchText(temporalQuery.entityQuery)}@year:${temporalQuery.year}`;
  }
  return `${normalizeSearchText(raw)}@current`;
}

function parseMapSearchTermList(rawList) {
  return String(rawList || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((term, index) => ({
      term,
      index,
      syntaxKey: getMapSearchTermSyntaxKey(term),
      pending: isIncompleteTemporalMapSearchTerm(term),
    }));
}

function getMapSearchEntriesSignature(entries = []) {
  return entries.map((entry) => {
    const feature = entry?.feature;
    const props = feature?.properties || {};
    return [
      entry?.kind || "",
      getReadableBoundaryKey(feature, ""),
      props.id || props.name || props.NAME || "",
      Array.isArray(props.iso3) ? props.iso3.join("|") : "",
    ].join(":");
  }).join(";");
}

function getMapSearchSegmentCacheKey(segment, options = {}) {
  if (!segment?.syntaxKey) return "";
  const role = options.focus ? "focus" : "context";
  const contextSignature = options.focus ? getMapSearchEntriesSignature(options.contextEntries || []) : "";
  return `${role}|${segment.syntaxKey}|ctx:${contextSignature}`;
}

async function resolveMapSearchSegment(segment, options = {}) {
  if (!segment || segment.pending) return null;
  const temporal = parseTemporalMapSearchQuery(segment.term);
  const historicalUnion = temporal.year && findExactMapSearchUnionAlias(temporal.entityQuery);
  if (temporal.year && !historicalUnion) {
    if (!germanDistrictHistory) await ensureGermanDistrictHistory();
    const { known, matches } = getHistoricalDistrictMatches(temporal.entityQuery, temporal.year);
    if (known) {
      return options.allowEuropePilot && matches.length === 1
        ? resolveHistoricalDistrict(matches[0], temporal.year) : null;
    }
  }
  if (!historicalUnion && !europeBoundaryIndex && segment.term.length >= 2 && options.allowEuropePilot) await ensureEuropeBoundaryIndex();
  const pilot = historicalUnion ? null : findEuropePilotSearchRecord(segment.term, options.contextEntries);
  if (pilot) return options.allowEuropePilot ? resolveEuropePilotSearchRecord(pilot) : null;
  const cacheKey = getMapSearchSegmentCacheKey(segment, options);
  if (!cacheKey) return null;
  if (!mapSearchSegmentResolveCache.has(cacheKey)) {
    mapSearchSegmentResolveCache.set(cacheKey, (options.focus
      ? resolveMapSearchFocusTerm(segment.term, options.contextEntries || [])
      : resolveMapSearchTerm(segment.term)
    ).then((entry) => {
      if (!entry && temporal.year) mapSearchSegmentResolveCache.delete(cacheKey);
      return entry;
    }).catch((error) => {
      mapSearchSegmentResolveCache.delete(cacheKey);
      throw error;
    }));
  }
  return mapSearchSegmentResolveCache.get(cacheKey);
}

function getHistoricalGermanyReplacementCodes(year, iso3) {
  const normalizedIso3 = String(iso3 || "").toUpperCase();
  if (!year || year >= 1990) return null;
  if (normalizedIso3 === "DEU") {
    return [
      ...HISTORICAL_WEST_GERMANY_ADM1_CODES,
      ...(year >= HISTORICAL_GERMANY_SAARLAND_EFFECTIVE_YEAR ? ["DE-SL"] : []),
    ];
  }
  // DDR/GDR wird aktuell nicht über ISO-3 aus Natural Earth 10m geliefert.
  // Falls Wikidata oder ein späterer Fallback sie als DDR/GDR kodiert, nutzen
  // wir die vereinbarte pragmatische Ost-Zuordnung inklusive Berlin.
  if (["DDR", "GDR"].includes(normalizedIso3)) return HISTORICAL_EAST_GERMANY_ADM1_CODES;
  return null;
}

async function getHistoricalGermanyAdm1Features(year, iso3) {
  const replacementCodes = getHistoricalGermanyReplacementCodes(year, iso3);
  if (!replacementCodes?.length) return null;
  const dataset = await loadNaturalEarthAdmin1CountryChunk("DEU");
  const allowed = new Set(replacementCodes.map((code) => String(code).toUpperCase()));
  const features = (dataset?.features || [])
    .filter((feature) => allowed.has(String(feature?.properties?.iso_3166_2 || feature?.properties?.ISO3166_2 || "").toUpperCase()))
    .map((feature) => ({
      ...feature,
      properties: {
        ...(feature.properties || {}),
        _earthMapHistoricalScope: "germany-pre-1990-approximation",
        _earthMapHistoricalScopeYear: year,
      },
    }));
  return features.length ? features : null;
}

function getTemporalQueryDateRange(temporalQuery = {}) {
  if (temporalQuery.year) {
    return {
      from: temporalQuery.from.slice(0, 10),
      until: temporalQuery.until.slice(0, 10),
    };
  }
  const today = new Date().toISOString().slice(0, 10);
  return { from: today, until: today };
}

function doesDateRangeOverlap(leftFrom, leftTo, rightFrom, rightTo) {
  const min = "0001-01-01";
  const max = "9999-12-31";
  const aFrom = leftFrom || min;
  const aTo = leftTo || max;
  const bFrom = rightFrom || min;
  const bTo = rightTo || max;
  return aFrom <= bTo && aTo >= bFrom;
}

function relationAppliesToTemporalQuery(relation, temporalQuery = {}) {
  const range = getTemporalQueryDateRange(temporalQuery);
  return doesDateRangeOverlap(relation.valid_from || "", relation.valid_to || "", range.from, range.until);
}

function unionAliasAppliesToTemporalQuery(unionAlias, temporalQuery = {}) {
  if (!unionAlias || !temporalQuery.year) return true;
  if (!unionAlias.valid_from && !unionAlias.valid_to) return true;
  const range = getTemporalQueryDateRange(temporalQuery);
  return doesDateRangeOverlap(unionAlias.valid_from || "", unionAlias.valid_to || "", range.from, range.until);
}

function getOrganizationTerritorialScopeRelations(unionAlias, temporalQuery = {}) {
  const organizationId = unionAlias?.id || "";
  if (!organizationId) return [];
  return MAP_SEARCH_ADMIN0_RELATION_OVERRIDES.filter((relation) => (
    Array.isArray(relation.applies_to?.organization_scope)
    && relation.applies_to.organization_scope.includes(organizationId)
    && relationAppliesToTemporalQuery(relation, temporalQuery)
  ));
}

function getUnionAliasCurrentMemberIso3Set(unionAlias) {
  const values = Array.isArray(unionAlias?.iso3) ? unionAlias.iso3 : [];
  return new Set(values.map((value) => String(value || "").toUpperCase()).filter(Boolean));
}

function shouldValidateCurrentWikidataMembers(unionAlias, temporalQuery = {}) {
  // Architekturregel: Wikidata liefert Kandidaten, EarthMap entscheidet die
  // kartografische Darstellung. Bei bekannten Organisationen ist die lokale
  // ISO-Liste die geprüfte Gegenwartsdefinition; sie filtert unscharfe
  // Wikidata-P463-Beziehungen wie Dialogpartner, Beobachter oder fehlerhaft
  // als Mitglied eingetragene Staaten heraus. Historische Jahresabfragen
  // bleiben dagegen zeitabhängig und werden nicht gegen eine Gegenwartsliste
  // gekürzt.
  return Boolean(unionAlias?.id && !temporalQuery.year && getUnionAliasCurrentMemberIso3Set(unionAlias).size);
}

function validateWikidataOrganizationMemberIso3(iso3List, unionAlias, temporalQuery = {}) {
  const normalized = [...new Set((iso3List || [])
    .map((value) => String(value || "").toUpperCase())
    .filter(Boolean))];
  if (!shouldValidateCurrentWikidataMembers(unionAlias, temporalQuery)) {
    return { accepted: normalized, rejected: [] };
  }
  const acceptedSet = getUnionAliasCurrentMemberIso3Set(unionAlias);
  const accepted = normalized.filter((iso3) => acceptedSet.has(iso3));
  const rejected = normalized.filter((iso3) => !acceptedSet.has(iso3));
  return { accepted, rejected };
}

async function resolveOrganizationMemberFeaturesForMap(iso3List, temporalQuery, unionAlias = null) {
  const features = [];
  const resolvedIso3 = [];
  for (const iso3 of iso3List) {
    const normalizedIso3 = String(iso3 || "").toUpperCase();
    const historicalFeatures = await getHistoricalGermanyAdm1Features(temporalQuery.year, normalizedIso3);
    if (historicalFeatures?.length) {
      features.push(...historicalFeatures);
      resolvedIso3.push(...historicalFeatures.map((feature) => String(feature?.properties?.iso_3166_2 || feature?.stable_id || "").toUpperCase()).filter(Boolean));
      continue;
    }
    const feature = await getNaturalEarthCountryFeatureByIso3Async(normalizedIso3);
    if (feature) {
      features.push(feature);
      resolvedIso3.push(normalizedIso3);
    }
  }
  const scopeRelations = getOrganizationTerritorialScopeRelations(unionAlias, temporalQuery);
  const memberIso3 = new Set(iso3List.map(iso3 => String(iso3 || "").toUpperCase()));
  for (const relation of scopeRelations) {
    const childIso3 = String(relation.child_iso3 || "").toUpperCase();
    if (!memberIso3.has(relation.parent_iso3) || !childIso3 || resolvedIso3.includes(childIso3)) continue;
    const feature = await getNaturalEarthCountryFeatureByIso3Async(childIso3);
    if (feature) {
      features.push(applyMapSearchBoundaryClassification(feature, relation));
      resolvedIso3.push(childIso3);
    }
  }
  return {
    features,
    iso3: [...new Set(resolvedIso3.filter(Boolean))],
  };
}

async function getNaturalEarthAdmin0Iso3ByWikidataId(wikidataId) {
  const normalizedWikidataId = normalizeWikidataId(wikidataId);
  if (!normalizedWikidataId) return "";
  await loadNaturalEarthAdmin0EngineIndex();
  const entry = getNaturalEarthAdmin0EngineEntryByWikidataId(normalizedWikidataId);
  return String(entry?.country_iso3 || entry?.provider_boundary_id || "").toUpperCase();
}

async function getWikidataBindingIso3(binding) {
  const directIso3 = String(binding?.iso3?.value || "").toUpperCase();
  if (directIso3) return directIso3;
  // Wikidata ist nicht in allen Fällen gleichmäßig gepflegt. Q55
  // (Niederlande) besitzt z. B. die EU-Mitgliedschaft, aber aktuell keinen
  // direkten P298-ISO-3-Wert. Damit solche korrekten Mitgliedschaften nicht
  // aus der Karte fallen, nehmen wir die QID der Mitgliedsentität mit und
  // mappen sie gegen unseren lokalen Natural-Earth-Index.
  return getNaturalEarthAdmin0Iso3ByWikidataId(binding?.entity?.value || "");
}

async function getWikidataBindingsIso3(bindings, kinds) {
  const allowedKinds = new Set(kinds);
  const resolved = [];
  for (const binding of bindings) {
    if (!allowedKinds.has(binding?.kind?.value)) continue;
    const iso3 = await getWikidataBindingIso3(binding);
    if (iso3) resolved.push(iso3);
  }
  return [...new Set(resolved)];
}

async function resolveWikidataMapSearchTerm(query) {
  const cacheKey = normalizeSearchText(query);
  if (!cacheKey) return null;
  if (wikidataMapSearchCache.has(cacheKey)) return wikidataMapSearchCache.get(cacheKey);

  const promise = (async () => {
    beginWikidataMapSearchLoading();
    try {
      const temporalQuery = parseTemporalMapSearchQuery(query);
      const entityQuery = temporalQuery.entityQuery || temporalQuery.raw;
      const unionAlias = findMapSearchUnionAlias(entityQuery);
      const qid = unionAlias?.wikidataId || await findWikidataEntityId(entityQuery);
      if (!qid) return null;
      if (unionAlias && !unionAliasAppliesToTemporalQuery(unionAlias, temporalQuery)) return null;
      // Wikidata-Regel: Für lebendige Verbände fragen wir nicht manuell
      // kuratierte Listen ab, sondern lesen Staaten über P463 (Mitglied von)
      // und mappen deren ISO-3-Code (P298) auf unsere lokalen Natural-Earth-
      // Geometrien. Wichtig: Die Statement-Abfrage filtert historische
      // Mitgliedschaften mit Enddatum heraus. Darstellungen ohne Jahresklammer
      // zeigen aktuelle Verbandszugehörigkeit. Eine Suche wie "EFTA (1980)"
      // aktiviert bewusst einen historischen Jahreszeitraum.
      const membershipTemporalFilter = temporalQuery.year
        ? `
            OPTIONAL { ?membership pq:P580 ?memberFrom. }
            OPTIONAL { ?membership pq:P582 ?memberUntil. }
            FILTER(BOUND(?memberFrom))
            FILTER(?memberFrom <= "${temporalQuery.until}"^^xsd:dateTime)
            FILTER(!BOUND(?memberUntil) || ?memberUntil >= "${temporalQuery.from}"^^xsd:dateTime)
          `
        : `
            OPTIONAL { ?membership pq:P580 ?memberFrom. }
            OPTIONAL { ?membership pq:P582 ?memberUntil. }
            FILTER(!BOUND(?memberFrom) || ?memberFrom <= NOW())
            FILTER(!BOUND(?memberUntil) || ?memberUntil > NOW())
          `;
      const includeAgreementPartyBranches = !temporalQuery.year || unionAlias?.usesAgreementParties === true;
      const agreementPartyBranches = includeAgreementPartyBranches
        ? `
          UNION
          {
            wd:${qid} ?agreementPartyPredicate ?party.
            VALUES ?agreementPartyPredicate { wdt:P710 wdt:P1891 wdt:P1001 wdt:P527 }
            OPTIONAL { ?party wdt:P298 ?iso3. }
            BIND(?party AS ?entity)
            BIND("agreement-country" AS ?kind)
          }
          UNION
          {
            wd:${qid} ?agreementPartyPredicate ?partyOrganization.
            VALUES ?agreementPartyPredicate { wdt:P710 wdt:P1891 wdt:P1001 wdt:P527 }
            ?country p:P463 ?membership.
            ?membership ps:P463 ?partyOrganization.
            OPTIONAL { ?country wdt:P298 ?iso3. }
            ${membershipTemporalFilter}
            BIND(?country AS ?entity)
            BIND("agreement-member" AS ?kind)
          }
        `
        : "";
      const sparql = `
        PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>
        SELECT ?kind ?iso3 ?entity WHERE {
          {
            OPTIONAL { wd:${qid} wdt:P298 ?iso3. }
            BIND(wd:${qid} AS ?entity)
            BIND("country" AS ?kind)
          }
          UNION
          { wd:${qid} wdt:P576|wdt:P582 ?entityEnd. BIND("entity-end" AS ?kind) }
          UNION
          {
            ?country p:P463 ?membership.
            ?membership ps:P463 wd:${qid}.
            OPTIONAL { ?country wdt:P298 ?iso3. }
            ${membershipTemporalFilter}
            BIND(?country AS ?entity)
            BIND("member" AS ?kind)
          }
          ${agreementPartyBranches}
        }
      `;
      const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(sparql)}`;
      const data = await fetchJsonWithTimeout(url, 9000);
      const bindings = data?.results?.bindings || [];
      const countryIso = await getWikidataBindingsIso3(bindings, ["country"]).then((items) => items[0] || "");
      if (countryIso) {
        const feature = await getNaturalEarthCountryFeatureByIso3Async(countryIso);
        return feature ? { kind: "country", feature, wikidataId: qid } : null;
      }
      const hasHistoricalOnlyEntity = bindings.some((binding) => binding.kind?.value === "entity-end");
      if (hasHistoricalOnlyEntity && !temporalQuery.year) return null;
      const wikidataIso3 = await getWikidataBindingsIso3(bindings, ["member", "agreement-country", "agreement-member"]);
      const validatedWikidataIso3 = validateWikidataOrganizationMemberIso3(wikidataIso3, unionAlias, temporalQuery);
      const supplementalIso3 = unionAlias?.supplementWikidataIso3 === true
        ? (unionAlias.iso3 || []).map((value) => String(value || "").toUpperCase()).filter(Boolean)
        : [];
      const iso3 = [...new Set([...validatedWikidataIso3.accepted, ...supplementalIso3])];
      const resolvedMembers = await resolveOrganizationMemberFeaturesForMap(iso3, temporalQuery, unionAlias);
      const features = resolvedMembers.features;
      if (!features.length) return null;
      return {
        kind: "union",
        wikidataId: qid,
        feature: {
          type: "FeatureCollection",
          properties: {
            name: String(query || qid),
            id: qid,
            iso3: resolvedMembers.iso3.length ? resolvedMembers.iso3 : iso3,
            source_iso3: iso3,
            wikidata_candidate_iso3: wikidataIso3,
            rejected_wikidata_candidate_iso3: validatedWikidataIso3.rejected,
            member_validation: shouldValidateCurrentWikidataMembers(unionAlias, temporalQuery) ? "curated-current-membership" : "temporal-wikidata",
            source: "Wikidata",
            alias_id: unionAlias?.id || "",
            temporal_query_year: temporalQuery.year || "",
          },
          features,
        },
      };
    } catch (error) {
      wikidataMapSearchCache.delete(cacheKey);
      console.warn("Wikidata-Suche konnte nicht aufgelöst werden.", error);
      return null;
    } finally {
      endWikidataMapSearchLoading();
    }
  })();

  wikidataMapSearchCache.set(cacheKey, promise);
  return promise;
}

function getNaturalEarthAdmin1SearchValues(props, feature = null) {
  return [
    feature?.stable_id, feature?.version_id, feature?.id, feature?.name, feature?.wikidata_id,
    props.name_de, props.name, props.name_en, props.name_local, props.name_alt,
    props.woe_name, props.gn_name, props.gns_name, props.admin, props.geonunit,
    props.iso_3166_2, props.adm1_code, props.postal, props.code_hasc, props.wikidataid,
    ...(Array.isArray(feature?.match_tokens) ? feature.match_tokens : []),
  ].map(repairLegacyText);
}

function getNaturalEarthAdmin1Name(feature) {
  const props = feature?.properties || {};
  return repairLegacyText(props.name_de || props.name || props.name_en || props.name_local || "Unbenannte Region");
}

function getNaturalEarthAdmin1CountryIso3(feature) {
  const props = feature?.properties || {};
  return String(props.adm0_a3 || props.sov_a3 || "").toUpperCase();
}

function getNaturalEarthAdmin2SearchValues(props, feature = null) {
  return [
    feature?.stable_id, feature?.version_id, feature?.id, feature?.name, feature?.wikidata_id,
    props.name_de, props.name, props.name_en, props.name_local, props.name_alt,
    props.admin, props.geonunit, props.adm2_code, props.ADM2_CODE, props.fips, props.FIPS,
    props.iso_3166_2, props.ISO_3166_2, props.ziselin_parent_admin1_code, props.REGION, props.REGION_COD,
    props.wikidataid, props.WIKIDATAID,
    ...(Array.isArray(feature?.match_tokens) ? feature.match_tokens : []),
  ].map(repairLegacyText);
}

function getNaturalEarthAdmin2Name(feature) {
  const props = feature?.properties || {};
  return repairLegacyText(props.name_de || props.NAME_DE || props.name || props.NAME || props.name_en || props.NAME_EN || props.name_local || props.NAME_LOCAL || "Unbenannte Region");
}

function getNaturalEarthAdmin2CountryIso3(feature) {
  const props = feature?.properties || {};
  return String(props.adm0_a3 || props.ADM0_A3 || props.sov_a3 || props.SOV_A3 || "").toUpperCase();
}

function createEarthMapBoundaryEntry(kind, feature, meta = {}) {
  if (!feature) return null;
  const props = feature.properties || {};
  const isProviderFeature = isProviderBoundaryFeature(feature);
  const providerLevel = isProviderFeature ? getProviderBoundaryFeatureAdminLevel(feature) : "";
  const isAdmin2 = !isProviderFeature && (kind === "admin2" || isNaturalEarthAdmin2Feature(feature));
  const isAdmin1 = !isProviderFeature && !isAdmin2 && (kind === "admin1" || isNaturalEarthAdmin1Feature(feature));
  const iso3 = isProviderFeature
    ? getProviderBoundaryFeatureCountryIso3(feature)
    : isAdmin2
    ? getNaturalEarthAdmin2CountryIso3(feature)
    : isAdmin1 ? getNaturalEarthAdmin1CountryIso3(feature) : getNaturalEarthIso3(feature).toUpperCase();
  const stableId = String(
    feature.stable_id
    || props._ziselinBoundarySetStableId
    || props.ziselin_boundary_set_stable_id
    || props.ziselin_provider_boundary_id
    || props.shapeID
    || props.shapeISO
    || props.adm2_code
    || props.ADM2_CODE
    || props.iso_3166_2
    || props.adm1_code
    || props.ISO_A3
    || props.ADM0_A3
    || props.wikidataid
    || feature.id
    || "",
  );
  return {
    kind,
    feature,
    level: providerLevel || (isAdmin2 ? "ADM2" : isAdmin1 ? "ADM1" : kind === "union" ? "union" : "ADM0"),
    stableId,
    iso3,
    wikidataId: normalizeWikidataId(
      feature.wikidata_id
      || props.wikidataid
      || props.WIKIDATAID
      || props.WIKIDATA
      || "",
    ),
    label: repairLegacyText(
      meta.label
      || (isProviderFeature ? getProviderBoundaryFeatureName(feature) : "")
      || feature.name
      || props.name_de
      || props.name
      || props.NAME_DE
      || props.NAME
      || props.ADMIN
      || stableId
      || "",
    ),
    source: meta.source || props._ziselinEngineSource || props.ziselin_engine_source || props.ziselin_provider || "natural-earth",
  };
}

function addEarthMapBoundaryMatchKey(keys, value) {
  const normalized = normalizeSearchText(value);
  if (normalized) keys.add(normalized);
}

function getEarthMapBoundaryMatchKeys(feature, preferredPath = "") {
  const props = feature?.properties || {};
  const keys = new Set();
  const isAdmin1Feature = isNaturalEarthAdmin1Feature(feature);
  const isAdmin2Feature = isNaturalEarthAdmin2Feature(feature);
  const isProviderFeature = isProviderBoundaryFeature(feature);
  [
    getValueByPath(feature, preferredPath),
    feature?.stable_id,
    feature?.version_id,
    feature?.id,
    feature?.name,
    feature?.wikidata_id,
    props._ziselinBoundarySetStableId,
    props.ziselin_boundary_set_stable_id,
    props.ziselin_provider_boundary_id,
    props.shapeID,
    props.shapeISO,
    props.shapeGroup,
    props.shapeType,
    props.AGS,
    props.ags,
    props.ISO_A2,
    props.ISO_A3,
    props.ADM0_A3,
    props.adm2_code,
    props.ADM2_CODE,
    props.fips,
    props.FIPS,
    props.iso_3166_2,
    props.ISO3166_2,
    props.adm1_code,
    props.wikidataid,
    props.WIKIDATAID,
    props.name,
    props.name_de,
    props.name_en,
    props.NAME,
    props.NAME_DE,
    props.NAME_EN,
    props.ADMIN,
  ].forEach((value) => addEarthMapBoundaryMatchKey(keys, value));
  // Architekturregel: Parent-Schlüssel sind Kontext, keine Identität der
  // Einzelfläche. Sonst matcht z.B. jedes deutsche Bundesland über "DEU" auf
  // dieselbe Fläche und Statistik/Suche/Browser laufen auseinander.
  if (!isAdmin1Feature && !isAdmin2Feature && !isProviderFeature) {
    [props.adm0_a3, props.admin, props.geonunit, props.SOVEREIGNT].forEach((value) => addEarthMapBoundaryMatchKey(keys, value));
  }
  if (Array.isArray(feature?.match_tokens)) {
    feature.match_tokens.forEach((value) => addEarthMapBoundaryMatchKey(keys, value));
  }
  return keys;
}

function getMapSearchCountryScopeIso3(feature) {
  // Territorial relations use the Natural Earth archive code (e.g. ALD).
  return String(feature?.properties?.ADM0_A3 || getNaturalEarthIso3(feature)).toUpperCase();
}

function getMapSearchFeatureIso3(entry) {
  if (!entry) return "";
  if (isProviderBoundaryFeature(entry.feature)) return getProviderBoundaryFeatureCountryIso3(entry.feature);
  if (entry.kind === "admin2") return getNaturalEarthAdmin2CountryIso3(entry.feature);
  if (entry.kind === "admin1") return getNaturalEarthAdmin1CountryIso3(entry.feature);
  if (entry.kind === "country") return getMapSearchCountryScopeIso3(entry.feature);
  return "";
}

function getMapSearchAdmin0RelationOverridesForParent(iso3, purpose = "search_parent_context") {
  const normalizedIso = String(iso3 || "").toUpperCase();
  if (!normalizedIso) return [];
  return MAP_SEARCH_ADMIN0_RELATION_OVERRIDES.filter((entry) => (
    String(entry.parent_iso3 || "").toUpperCase() === normalizedIso
    && entry.applies_to?.[purpose] === true
    && relationAppliesToTemporalQuery(entry)
  ));
}

function getMapSearchAssociatedIso3s(iso3) {
  const normalizedIso = String(iso3 || "").toUpperCase();
  return [...new Set([
    normalizedIso,
    ...getMapSearchAdmin0RelationOverridesForParent(normalizedIso, "search_parent_display")
      .map((entry) => String(entry.child_iso3 || "").toUpperCase()),
  ].filter(Boolean))];
}

function applyMapSearchBoundaryClassification(feature, relation = null) {
  if (!feature || !relation?.classification) return feature;
  const classification = relation.classification;
  const cloned = {
    ...feature,
    properties: {
      ...(feature.properties || {}),
      ziselin_type: classification.type || feature.properties?.ziselin_type || "",
      ziselin_rank: classification.rank ?? feature.properties?.ziselin_rank ?? "",
      ziselin_sovereignty_status: classification.sovereignty_status || feature.properties?.ziselin_sovereignty_status || "",
      ziselin_constitutional_status: classification.constitutional_status || feature.properties?.ziselin_constitutional_status || "",
      ziselin_relation_to_parent: classification.relation_to_parent || feature.properties?.ziselin_relation_to_parent || "",
      ziselin_parent_id: classification.parent_id || relation.parent_iso3 || feature.properties?.ziselin_parent_id || "",
      ziselin_geometry_scope: classification.geometry_scope || feature.properties?.ziselin_geometry_scope || "",
    },
    classification: {
      ...(feature.classification || {}),
      ...classification,
    },
    relation_to_parent: classification.relation_to_parent || feature.relation_to_parent || "",
    parent_id: classification.parent_id || relation.parent_iso3 || feature.parent_id || "",
  };
  return cloned;
}

async function createMapSearchCountryBoundaryEntry(feature, meta = {}) {
  const entry = createEarthMapBoundaryEntry("country", feature, meta);
  if (!entry) return null;
  const iso = getMapSearchCountryScopeIso3(feature);
  const relations = getMapSearchAdmin0RelationOverridesForParent(iso, "search_parent_display");
  if (relations.length) {
    entry.associatedFeatures = (await Promise.all(relations.map(async (relation) => {
      const associatedFeature = await getNaturalEarthCountryFeatureByIso3Async(relation.child_iso3);
      return applyMapSearchBoundaryClassification(associatedFeature, relation);
    }))).filter(Boolean);
  }
  return entry;
}

function getMapSearchEntryRenderFeatures(entry) {
  if (!entry) return [];
  return [
    entry.feature,
    ...(Array.isArray(entry.associatedFeatures) ? entry.associatedFeatures : []),
  ].filter(Boolean);
}

function getMapSearchContextIso3Set(entry) {
  if (!entry) return new Set();
  if (entry.kind === "union") return new Set((entry.feature?.properties?.iso3 || []).map((iso) => String(iso).toUpperCase()));
  const iso = getMapSearchFeatureIso3(entry);
  return new Set([iso, ...getMapSearchAdmin0RelationOverridesForParent(iso).map(relation => relation.child_iso3)].filter(Boolean));
}

function getMapSearchFocusRenderFeatures(entry, contexts) {
  const features = getMapSearchEntryRenderFeatures(entry);
  if (entry.kind !== "country" || !contexts.length) return features;
  const iso = getMapSearchFeatureIso3(entry);
  const matchingContexts = contexts.filter(context => getMapSearchContextIso3Set(context).has(iso));
  const allowed = new Set(matchingContexts.flatMap(context => [...getMapSearchContextIso3Set(context)]));
  const result = features.filter(feature => allowed.has(getMapSearchCountryScopeIso3(feature)));
  const seen = new Set(result.map(getMapSearchCountryScopeIso3));
  // An archived union can include a territory through its parent at that date.
  // Reuse only the territorial features already resolved for that union.
  for (const context of matchingContexts) {
    if (context.kind !== "union") continue;
    for (const feature of context.feature.features || []) {
      const child = getMapSearchCountryScopeIso3(feature);
      if (!allowed.has(child) || seen.has(child) || feature.properties?.ziselin_parent_id !== iso) continue;
      result.push(feature);
      seen.add(child);
    }
  }
  return result;
}

function getMapSearchAdmin1Id(feature) {
  const props = feature?.properties || {};
  return String(props.adm1_code || props.iso_3166_2 || props.wikidataid || "").toUpperCase();
}

function getNaturalEarthAdmin1ContextCodes(feature) {
  const props = feature?.properties || {};
  const codes = new Set();
  [
    getMapSearchAdmin1Id(feature),
    props.iso_3166_2,
    props.ISO_3166_2,
    props.adm1_code,
    props.ADM1_CODE,
    props.postal,
    props.POSTAL,
    props.code_hasc,
    props.CODE_HASC,
  ].forEach((value) => {
    const raw = String(value || "").trim();
    if (!raw) return;
    codes.add(raw.toUpperCase());
    raw.split(/[.-]/).forEach((part) => {
      const normalized = part.trim().toUpperCase();
      if (normalized) codes.add(normalized);
    });
  });
  return codes;
}

function naturalEarthAdmin2BelongsToAdmin1(feature, admin1Feature) {
  const admin1Codes = getNaturalEarthAdmin1ContextCodes(admin1Feature);
  if (!admin1Codes.size) return false;
  const props = feature?.properties || {};
  const candidateCodes = [
    props.iso_3166_2,
    props.ISO_3166_2,
    props.ziselin_parent_admin1_code,
    props.REGION,
    props.region,
    props.REGION_COD,
    props.region_cod,
    props.POSTAL,
    props.postal,
    props.CODE_HASC,
    props.code_hasc,
  ]
    .flatMap((value) => {
      const raw = String(value || "").trim();
      return raw ? [raw, ...raw.split(/[.-]/)] : [];
    })
    .map((value) => value.trim().toUpperCase())
    .filter(Boolean);
  return candidateCodes.some((code) => admin1Codes.has(code));
}

function getBoundaryFeatureBbox(feature) {
  const bbox = Array.isArray(feature?.bbox) ? feature.bbox : null;
  if (bbox?.length >= 4) return bbox.map(Number);
  return null;
}

function boundaryFeatureBboxCenterIsInside(feature, parentFeature) {
  const bbox = getBoundaryFeatureBbox(feature);
  const parentBbox = getBoundaryFeatureBbox(parentFeature);
  if (!bbox || !parentBbox) return false;
  const cx = (bbox[0] + bbox[2]) / 2;
  const cy = (bbox[1] + bbox[3]) / 2;
  return cx >= parentBbox[0] && cx <= parentBbox[2] && cy >= parentBbox[1] && cy <= parentBbox[3];
}

function boundaryPolygonContains(lon, lat, polygon) {
  const [outer, ...holes] = polygon;
  return Boolean(outer?.length && pointInPolygon(lon, lat, outer)
    && !holes.some(ring => pointInPolygon(lon, lat, ring)));
}

function isRegionalBoundaryInsideContext(feature, parentFeature) {
  const parentPolygons = getFeaturePolygonCoordinates(parentFeature);
  const focusPolygons = getFeaturePolygonCoordinates(feature)
    .map(polygon => ({ polygon, area: Math.abs(getRingPlanarArea(polygon[0])) }))
    .filter(part => part.area > 0)
    .sort((a, b) => b.area - a.area);
  if (!parentPolygons.length || !focusPolygons.length) return false;

  // Provider and base maps can disagree slightly along shared edges. Compare
  // interior samples instead of requiring exact coastline or border vertices.
  // Include significant islands and enclaves in the area-weighted result.
  let sampledArea = 0;
  let containedArea = 0;
  for (const { polygon, area } of focusPolygons) {
    if (area < focusPolygons[0].area * 0.02) break;
    const { minLon, minLat, maxLon, maxLat } = getRingBounds(polygon[0]);
    const gridSize = 9;
    let pointsInFocus = 0;
    let pointsInBoth = 0;
    for (let row = 0; row < gridSize; row += 1) {
      const lat = minLat + (maxLat - minLat) * (row + 0.5) / gridSize;
      for (let column = 0; column < gridSize; column += 1) {
        const lon = minLon + (maxLon - minLon) * (column + 0.5) / gridSize;
        if (!boundaryPolygonContains(lon, lat, polygon)) continue;
        pointsInFocus += 1;
        if (parentPolygons.some(parent => boundaryPolygonContains(lon, lat, parent))) pointsInBoth += 1;
      }
    }
    if (!pointsInFocus) continue;
    sampledArea += area;
    containedArea += area * pointsInBoth / pointsInFocus;
  }
  return sampledArea > 0 && containedArea >= sampledArea * 0.6;
}

function isMapSearchFocusInsideContext(focus, contextEntries) {
  if (!contextEntries.length) return true;
  return contextEntries.some((context) => {
    if (context.kind === "union") {
      const focusIso = getMapSearchFeatureIso3(focus);
      return Boolean(focusIso) && getMapSearchContextIso3Set(context).has(focusIso);
    }
    if (context.kind === "country") {
      const focusIso = getMapSearchFeatureIso3(focus);
      return Boolean(focusIso) && getMapSearchContextIso3Set(context).has(focusIso);
    }
    if (context.kind === "admin1") {
      if (focus.kind === "admin1") return getMapSearchAdmin1Id(focus.feature) === getMapSearchAdmin1Id(context.feature);
      if (focus.kind === "admin2") {
        return naturalEarthAdmin2BelongsToAdmin1(focus.feature, context.feature);
      }
      if (isProviderBoundaryFeature(focus.feature)) {
        return getProviderBoundaryFeatureCountryIso3(focus.feature) === getNaturalEarthAdmin1CountryIso3(context.feature)
          && isRegionalBoundaryInsideContext(focus.feature, context.feature);
      }
      return false;
    }
    if (isProviderBoundaryFeature(context.feature)) {
      if (focus.stableId && focus.stableId === context.stableId) return true;
      if (!["admin1", "admin2", "provider"].includes(focus.kind)) return false;
      return getMapSearchFeatureIso3(focus) === getMapSearchFeatureIso3(context)
        && getBoundaryAdminLevelNumber(focus.level) > getBoundaryAdminLevelNumber(context.level)
        && isRegionalBoundaryInsideContext(focus.feature, context.feature);
    }
    return false;
  });
}

async function findNaturalEarthAdmin1Feature(query, countryFeature = null) {
  const countryIso = getNaturalEarthIso3(countryFeature).toUpperCase();
  if (countryIso) {
    const dataset = await loadNaturalEarthAdmin1CountryChunk(countryIso);
    const features = dataset?.features || [];
    if (!features.length) return null;
    return findBestFeatureMatch(
      features,
      (props, feature) => getNaturalEarthAdmin1SearchValues(props, feature),
      query,
    );
  }

  const metadataFeatures = getNaturalEarthAdmin1MetadataFeatures();
  if (!metadataFeatures.length) await loadNaturalEarthAdmin1Dataset();
  const metadataMatch = findBestFeatureMatch(
    getNaturalEarthAdmin1MetadataFeatures(),
    (props, feature) => getNaturalEarthAdmin1SearchValues(props, feature),
    query,
  );
  const inferredIso = getNaturalEarthAdmin1CountryIso3(metadataMatch);
  if (!inferredIso) return null;
  const dataset = await loadNaturalEarthAdmin1CountryChunk(inferredIso);
  const scopedFeatures = dataset?.features || [];
  if (!scopedFeatures.length) return null;
  return findBestFeatureMatch(
    scopedFeatures,
    (props, feature) => getNaturalEarthAdmin1SearchValues(props, feature),
    query,
  );
}

async function findNaturalEarthAdmin2Feature(query, scopeFeature = null) {
  const scopeKind = isNaturalEarthAdmin1Feature(scopeFeature)
    ? "admin1"
    : getNaturalEarthIso3(scopeFeature) ? "country" : "";
  const countryIso = scopeKind === "admin1"
    ? getNaturalEarthAdmin1CountryIso3(scopeFeature)
    : getNaturalEarthIso3(scopeFeature).toUpperCase();
  if (countryIso) {
    const dataset = await loadNaturalEarthAdmin2CountryChunk(countryIso);
    let features = dataset?.features || [];
    if (scopeKind === "admin1") {
      features = features.filter((feature) => naturalEarthAdmin2BelongsToAdmin1(feature, scopeFeature));
    }
    if (!features.length) return null;
    return findBestFeatureMatch(
      features,
      (props, feature) => getNaturalEarthAdmin2SearchValues(props, feature),
      query,
    );
  }

  const metadataFeatures = getNaturalEarthAdmin2MetadataFeatures();
  if (!metadataFeatures.length) await loadNaturalEarthAdmin2Dataset();
  const metadataMatch = findBestFeatureMatch(
    getNaturalEarthAdmin2MetadataFeatures(),
    (props, feature) => getNaturalEarthAdmin2SearchValues(props, feature),
    query,
  );
  const inferredIso = getNaturalEarthAdmin2CountryIso3(metadataMatch);
  if (!inferredIso) return null;
  const dataset = await loadNaturalEarthAdmin2CountryChunk(inferredIso);
  const scopedFeatures = dataset?.features || [];
  if (!scopedFeatures.length) return null;
  return findBestFeatureMatch(
    scopedFeatures,
    (props, feature) => getNaturalEarthAdmin2SearchValues(props, feature),
    query,
  );
}

async function resolveEarthMapBoundaryTerm(query, options = {}) {
  const trimmed = String(query || "").trim();
  if (!trimmed) return null;
  await ensureNaturalEarthSearchBaseLoaded();
  const contextEntries = Array.isArray(options.contextEntries) ? options.contextEntries : [];
  if (options.includeUnions !== false) {
    // Kurze Organisationskürzel wie "EU" oder "UN" haben Vorrang vor
    // Länder- und Provinzsuche — unabhängig davon, ob der Suchterm links
    // (Fokus) oder rechts (Kontext) vom Semikolon steht. Sonst gewinnt bei
    // "EU;" im Fokuspfad wieder ein lokaler Admin-1-Prefix-Treffer wie ein
    // französisches Département, bevor die Organisationsauflösung erreicht
    // wird.
    const temporalQuery = parseTemporalMapSearchQuery(trimmed);
    const exactUnionAlias = findExactMapSearchUnionAlias(temporalQuery.entityQuery || trimmed);
    if (exactUnionAlias) {
      if (!unionAliasAppliesToTemporalQuery(exactUnionAlias, temporalQuery)) return null;
      const history = MAP_SEARCH_UNION_MEMBERSHIP_HISTORY[exactUnionAlias.id];
      if (temporalQuery.year && history) {
        const members = history
          .filter(([from, , until = Infinity]) => from <= temporalQuery.year && temporalQuery.year <= until)
          .flatMap(([, iso3]) => iso3);
        if (!members.length) return null;
        const resolved = await resolveOrganizationMemberFeaturesForMap(members, temporalQuery, exactUnionAlias);
        if (!resolved.features.length) return null;
        const feature = {
          type: "FeatureCollection",
          properties: {
            name: trimmed,
            id: exactUnionAlias.wikidataId,
            alias_id: exactUnionAlias.id,
            iso3: resolved.iso3,
            source_iso3: members,
            temporal_query_year: temporalQuery.year,
            source: "local-membership-history",
          },
          features: resolved.features,
        };
        return createEarthMapBoundaryEntry("union", feature, { label: trimmed, source: "local-membership-history" });
      }
      if (!temporalQuery.year && exactUnionAlias.requiresTemporalQuery !== true) {
        const unionFeature = await findMapSearchUnionFeature(trimmed);
        if (unionFeature) return createEarthMapBoundaryEntry("union", unionFeature, { label: unionFeature.properties?.name || trimmed, source: "local-curated" });
      }
      const wikidataQuery = temporalQuery.year
        ? `${exactUnionAlias.names[0]} (${temporalQuery.year})`
        : exactUnionAlias.names[0];
      const wikidataFeature = await resolveWikidataMapSearchTerm(wikidataQuery);
      if (wikidataFeature) return createEarthMapBoundaryEntry(wikidataFeature.kind, wikidataFeature.feature, { label: trimmed, source: "wikidata" });
      if (temporalQuery.year || exactUnionAlias.requiresTemporalQuery === true) return null;
      if (!temporalQuery.year) {
        const unionFeature = await findMapSearchUnionFeature(trimmed);
        if (unionFeature) return createEarthMapBoundaryEntry("union", unionFeature, { label: unionFeature.properties?.name || trimmed, source: "local-fallback" });
      }
    }
  }
  if (options.focus && contextEntries.length) {
    const countryAliasFeature = await findMapSearchCountryAliasFeature(trimmed);
    if (countryAliasFeature) return createMapSearchCountryBoundaryEntry(countryAliasFeature);
    const countryFeature = await findNaturalEarthCountryFeatureAsync(trimmed);
    if (countryFeature) return createMapSearchCountryBoundaryEntry(countryFeature);
    // Gemeinsame Resolver-Regel: Die rechte Seite einer Suchrelation ist
    // Kontext. "Montana; NAFTA" sucht daher zuerst Admin-1 in allen Staaten
    // des Bündnisses; "Bayern; Deutschland" sucht im Deutschland-Chunk.
    for (const context of contextEntries) {
      if (context.kind === "country") {
        const admin1Feature = await findNaturalEarthAdmin1Feature(trimmed, context.feature);
        if (admin1Feature) return createEarthMapBoundaryEntry("admin1", admin1Feature);
        const providerFeature = await findProviderBoundaryFeature(trimmed, context.feature);
        if (providerFeature) return createEarthMapBoundaryEntry("provider", providerFeature);
      }
      if (context.kind === "admin1") {
        const providerFeature = await findProviderBoundaryFeature(trimmed, context.feature, { levels: ["ADM3", "ADM4", "ADM5"] });
        if (providerFeature) return createEarthMapBoundaryEntry("provider", providerFeature);
      }
      if (context.kind === "provider" && isProviderBoundaryFeature(context.feature)) {
        const contextLevelNumber = getBoundaryAdminLevelNumber(getProviderBoundaryFeatureAdminLevel(context.feature));
        const deeperLevels = ["ADM2", "ADM3", "ADM4", "ADM5"]
          .filter((level) => getBoundaryAdminLevelNumber(level) > contextLevelNumber);
        const providerFeature = await findProviderBoundaryFeature(trimmed, context.feature, { levels: deeperLevels });
        if (providerFeature) return createEarthMapBoundaryEntry("provider", providerFeature);
      }
      if (context.kind === "union") {
        const iso3s = Array.isArray(context.feature?.properties?.iso3) ? context.feature.properties.iso3 : [];
        for (const iso3 of iso3s) {
          const countryFeature = await getNaturalEarthCountryFeatureByIso3Async(iso3);
          if (!countryFeature) continue;
          const admin1Feature = await findNaturalEarthAdmin1Feature(trimmed, countryFeature);
          if (admin1Feature) return createEarthMapBoundaryEntry("admin1", admin1Feature);
          const providerFeature = await findProviderBoundaryFeature(trimmed, countryFeature);
          if (providerFeature) return createEarthMapBoundaryEntry("provider", providerFeature);
        }
      }
    }
  }
  const countryAliasFeature = await findMapSearchCountryAliasFeature(trimmed);
  if (countryAliasFeature) return createMapSearchCountryBoundaryEntry(countryAliasFeature);
  const countryFeature = await findNaturalEarthCountryFeatureAsync(trimmed);
  if (countryFeature) return createMapSearchCountryBoundaryEntry(countryFeature);
  const provinceFeature = await findNaturalEarthAdmin1Feature(trimmed);
  if (provinceFeature) return createEarthMapBoundaryEntry("admin1", provinceFeature);
  const providerFeature = await findProviderBoundaryFeature(trimmed);
  if (providerFeature) return createEarthMapBoundaryEntry("provider", providerFeature);
  if (options.includeUnions !== false) {
    const wikidataFeature = await resolveWikidataMapSearchTerm(trimmed);
    if (wikidataFeature) return createEarthMapBoundaryEntry(wikidataFeature.kind, wikidataFeature.feature, { label: trimmed, source: "wikidata" });
    // Fallback-Regel: Lokale Organisationslisten sind keine autoritative
    // Mitgliederquelle mehr. Sie helfen nur noch, wenn Wikidata nicht erreichbar
    // ist oder keinen Treffer liefert. Historische Jahresabfragen dürfen nicht
    // auf eine Gegenwartsliste zurückfallen.
    if (!parseTemporalMapSearchQuery(trimmed).year) {
      const unionAlias = findMapSearchUnionAlias(trimmed);
      if (unionAlias?.requiresTemporalQuery === true) return null;
      const unionFeature = await findMapSearchUnionFeature(trimmed);
      if (unionFeature) return createEarthMapBoundaryEntry("union", unionFeature, { label: unionFeature.properties?.name || trimmed, source: "local-fallback" });
    }
  }
  return null;
}

async function resolveMapSearchTerm(query) {
  return resolveEarthMapBoundaryTerm(query);
}

async function resolveMapSearchFocusTerm(query, contextEntries = []) {
  const trimmed = String(query || "").trim();
  if (!trimmed) return null;
  return resolveEarthMapBoundaryTerm(trimmed, { focus: true, contextEntries });
}

async function resolveMapSearchTermList(rawList, options = {}) {
  const segments = parseMapSearchTermList(rawList);
  const entries = await Promise.all(segments.map((segment) => resolveMapSearchSegment(segment, options)));
  return entries.filter(Boolean);
}

function getMapSearchOptionLabelForAdmin1Feature(feature) {
  // Autovervollständigung benötigt nur Namen, keine Ländergeometrien.
  const country = getNaturalEarthAdmin0EngineEntryByIso3(getNaturalEarthAdmin1CountryIso3(feature));
  const countryName = repairLegacyText(country?.title || feature?.properties?.admin || "");
  return [getNaturalEarthAdmin1Name(feature), countryName].filter(Boolean).join("; ");
}

function getMapSearchOptionLabelForAdmin2Feature(feature) {
  const country = getNaturalEarthCountryFeatureByIso3(getNaturalEarthAdmin2CountryIso3(feature));
  const countryName = country ? getNaturalEarthCountryName(country) : repairLegacyText(feature?.properties?.admin || "");
  const parent = repairLegacyText(feature?.properties?.iso_3166_2 || feature?.properties?.ziselin_parent_admin1_code || "");
  return [getNaturalEarthAdmin2Name(feature), parent, countryName].filter(Boolean).join("; ");
}

function getMapSearchOptionLabelForProviderBoundaryFeature(feature) {
  const country = getNaturalEarthCountryFeatureByIso3(getProviderBoundaryFeatureCountryIso3(feature));
  const countryName = country ? getNaturalEarthCountryName(country) : repairLegacyText(feature?.properties?.admin || "");
  return [getProviderBoundaryFeatureName(feature), getProviderBoundaryFeatureAdminLevel(feature), countryName].filter(Boolean).join("; ");
}

function getMapSearchOptionCache(options = {}) {
  const includeAdmin1 = options.includeAdmin1 === true;
  const includeAdmin2 = options.includeAdmin2 === true;
  const cacheKey = includeAdmin2 ? "full-admin2" : includeAdmin1 ? "full" : "light";
  if (!mapSearchOptionCache || Array.isArray(mapSearchOptionCache)) {
    mapSearchOptionCache = { light: null, full: null, "full-admin2": null };
  }
  if (mapSearchOptionCache[cacheKey]) return mapSearchOptionCache[cacheKey];
  if (!ui.mapSearchOptions) return;
  const engineIndex = getNaturalEarthAdmin0EngineIndex();
  const countryOptions = engineIndex?.chunks?.length
    ? engineIndex.chunks
      .map((entry) => repairLegacyText(entry.title || entry.provider_boundary_id || ""))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, "de"))
    : getNaturalEarthCountryDataset().features
      .map((feature) => getNaturalEarthCountryName(feature))
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, "de"));
  const admin1Options = includeAdmin1
    ? getNaturalEarthAdmin1MetadataFeatures().flatMap((feature) => {
      const solo = getNaturalEarthAdmin1Name(feature);
      const scoped = getMapSearchOptionLabelForAdmin1Feature(feature);
      return [solo, scoped].filter(Boolean);
    })
    : [];
  const admin2Options = includeAdmin2
    ? getNaturalEarthAdmin2MetadataFeatures().flatMap((feature) => {
      const solo = getNaturalEarthAdmin2Name(feature);
      const scoped = getMapSearchOptionLabelForAdmin2Feature(feature);
      return [solo, scoped].filter(Boolean);
    })
    : [];
  const providerBoundaryOptions = includeAdmin2
    ? getLoadedProviderBoundaryMetadataFeatures().flatMap((feature) => {
      const solo = getProviderBoundaryFeatureName(feature);
      const scoped = getMapSearchOptionLabelForProviderBoundaryFeature(feature);
      return [solo, scoped].filter(Boolean);
    })
    : [];
  const unionOptions = MAP_SEARCH_UNION_ALIASES.flatMap((union) => union.names.slice(0, 3));
  const countryAliasOptions = MAP_SEARCH_COUNTRY_ALIASES.flatMap((alias) => alias.names.slice(0, 3));
  mapSearchOptionCache[cacheKey] = [...new Set([...unionOptions, ...countryAliasOptions, ...countryOptions, ...admin1Options, ...admin2Options, ...providerBoundaryOptions])]
    .map((value) => ({ value, needles: getSearchNeedles(value) }))
    .sort((a, b) => a.value.localeCompare(b.value, "de"));
  return mapSearchOptionCache[cacheKey];
}

function populateMapSearchOptions(query = "") {
  if (!ui.mapSearchOptions) return;
  const needles = getSearchNeedles(query);
  if (!europeBoundaryIndex && normalizeEuropeBoundaryName(query).length >= 2 && !europeBoundaryIndexPromise) void ensureEuropeBoundaryIndex();
  const pilotMatches = getEuropeBoundarySuggestions(query);
  if (!needles.length && !pilotMatches.length) {
    ui.mapSearchOptions.replaceChildren();
    return;
  }
  if (!getNaturalEarthAdmin0EngineIndex()?.chunks?.length && !earthMapLazyAssetPromises.has("earthmap-engine-natural-earth-admin0-index")) {
    void loadNaturalEarthAdmin0EngineIndex().then(() => {
      resetMapSearchOptionCache();
      populateMapSearchOptions(ui.mapSearchInput?.value || "");
    });
  }
  const isSmallScreen = window.matchMedia?.("(max-width: 760px)")?.matches === true;
  const includeAdmin1 = !isSmallScreen
    && needles.some((needle) => needle.length >= 3)
    && getNaturalEarthAdmin1MetadataFeatures().length > 0;
  const includeAdmin2 = false;
  const matches = getMapSearchOptionCache({ includeAdmin1, includeAdmin2 })
    .filter((option) => needles.some((needle) => option.needles.some((value) => value.startsWith(needle) || value.includes(needle))))
    .slice(0, 28);
  ui.mapSearchOptions.replaceChildren(...[...new Set([...pilotMatches, ...matches].map(option => option.value))].slice(0, 28).map(value => {
    const option = document.createElement("option");
    option.value = value;
    return option;
  }));
}

function getMapSearchSelectedAreaColor() {
  return isEarthMapDarkMode() ? DARK_MAP_SELECTED_COLOR : LIGHT_MAP_SELECTED_COLOR;
}

function getMapSearchSelectedOutlineColor() {
  return isEarthMapDarkMode() ? DARK_MAP_SELECTED_COLOR : LIGHT_MAP_SELECTED_OUTLINE_COLOR;
}

function getMapSearchSpecialHighlightColor() {
  return isEarthMapDarkMode() ? DARK_MAP_SPECIAL_HIGHLIGHT_COLOR : LIGHT_MAP_SPECIAL_HIGHLIGHT_COLOR;
}

function getMapSearchSpecialOutlineColor() {
  return isEarthMapDarkMode() ? DARK_MAP_SPECIAL_HIGHLIGHT_COLOR : LIGHT_MAP_SPECIAL_OUTLINE_COLOR;
}

function hasSavableMapSearchHighlight() {
  const highlight = state.mapSearchHighlight;
  if (highlight?.overview) return false;
  const query = String(ui.mapSearchInput?.value || highlight?.query || "").trim();
  if (!query || isStatisticalMapActive()) return false;
  return Boolean(highlight && (
    (Array.isArray(highlight.selectedFeatures) && highlight.selectedFeatures.length)
    || (Array.isArray(highlight.focusFeatures) && highlight.focusFeatures.length)
  ));
}

function getLiveSearchBoundaryFeatures() {
  const highlight = state.mapSearchHighlight;
  return [...(highlight?.focusFeatures || []), ...(highlight?.selectedFeatures || [])];
}

function syncGermanBoundaryDate() {
  if (!ui.germanBoundaryDate) return;
  const districts = new Map(getLiveSearchBoundaryFeatures()
    .filter(feature => feature.properties?.boundaryAsOf && feature.properties?.validFrom)
    .map(feature => [feature.version_id || feature.properties.officialCode, feature.properties]));
  const labels = [...districts.values()].map(({ name, validFrom, historicalDate }) => {
    const format = value => value.split("-").reverse().join(".");
    const since = validFrom < "1945-01-01" ? "1945" : format(validFrom);
    const date = historicalDate ? ` (Stand ${format(historicalDate)})` : "";
    return `${name}${date}: Grenzverlauf belegt seit ${since}`;
  });
  const message = labels.join(" · ");
  if (ui.germanBoundaryDate.textContent !== message) ui.germanBoundaryDate.textContent = message;
  ui.germanBoundaryDate.hidden = !message;
  if (message && ui.europePilotAttribution) ui.europePilotAttribution.hidden = false;
  if (message && ui.germanBoundaryCredit) ui.germanBoundaryCredit.hidden = false;
}

function syncSaveSearchLayerButton() {
  syncGermanBoundaryDate();
  if (!ui.saveSearchLayerButton) return;
  const visible = hasSavableMapSearchHighlight();
  ui.saveSearchLayerButton.hidden = !visible;
  ui.saveSearchLayerButton.classList.toggle("is-hidden", !visible);
  ui.saveSearchLayerButton.setAttribute("aria-hidden", visible ? "false" : "true");
  ui.saveSearchLayerButton.tabIndex = visible ? 0 : -1;
}

function clearMapSearchHighlight() {
  state.mapSearchHighlight = null;
  ui.mapSearchInput?.classList.remove("has-search-error");
  ui.mapSearchInput?.removeAttribute("title");
  syncSaveSearchLayerButton();
  syncMapLibreSearchHighlight();
  void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
  scheduleGlobeRender();
}

function updateMapSearchAvailability() {
  if (!ui.mapSearchInput) return;
  const blocked = isStatisticalMapActive();
  ui.mapSearchInput.disabled = blocked;
  ui.mapSearchInput.placeholder = blocked
    ? "Suche während Statistikdarstellung deaktiviert"
    : "Staat, Region, Bündnis suchen";
  ui.mapSearchInput.title = blocked
    ? "Die Suche ist blockiert, solange ein statistischer Datenlayer dargestellt wird."
    : "";
  ui.mapSearchInput.classList.toggle("is-search-blocked", blocked);
  if (blocked) {
    state.mapSearchHighlight = null;
    ui.mapSearchOptions?.replaceChildren();
    syncMapLibreSearchHighlight();
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
  }
  syncSaveSearchLayerButton();
}

function ensureActiveProjectForSearchSave() {
  let project = getActiveProject();
  if (project) return project;
  const title = window.prompt("Bezeichnung des neuen EarthMap-Projekts", "Suchergebnisse");
  if (title == null) return null;
  const normalizedTitle = repairLegacyText(title).trim();
  if (!normalizedTitle) return null;
  project = normalizeProject(createEarthMapProject(normalizedTitle));
  state.projects.push(project);
  setActiveProjectExclusive(project.id);
  return project;
}

function showEarthMapFeedback(message, { tone = "success", timeout = 3200 } = {}) {
  if (!message) return;
  const existing = document.querySelector(".earthmap-feedback-toast");
  existing?.remove();
  const toast = document.createElement("div");
  toast.className = `earthmap-feedback-toast is-${tone}`;
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = message;
  document.body.append(toast);
  window.setTimeout(() => {
    toast.classList.add("is-hiding");
    window.setTimeout(() => toast.remove(), 220);
  }, timeout);
}

function getSearchLayerBoundaryKey(feature, index) {
  return getReadableBoundaryKey(feature, `search-boundary-${index + 1}`);
}

function getSearchLayerBoundaryLabel(feature, index) {
  const props = feature?.properties || {};
  if (isProviderBoundaryFeature(feature)) {
    return getProviderBoundaryFeatureName(feature) || `Region ${index + 1}`;
  }
  const isAdmin2 = isNaturalEarthAdmin2Feature(feature);
  const isAdmin1 = isNaturalEarthAdmin1Feature(feature);
  return repairLegacyText(
    (isAdmin2 ? getNaturalEarthAdmin2Name(feature) : "")
    || (isAdmin1 ? getNaturalEarthAdmin1Name(feature) : "")
    || getNaturalEarthCountryName(feature)
    || feature?.name
    || props.name_de
    || props.name
    || props.NAME_DE
    || props.NAME
    || `Region ${index + 1}`,
  );
}

function getSearchLayerBoundaryLevel(feature) {
  if (isProviderBoundaryFeature(feature)) return getProviderBoundaryFeatureAdminLevel(feature) || "ADM";
  if (isNaturalEarthAdmin2Feature(feature)) return "ADM2";
  if (isNaturalEarthAdmin1Feature(feature)) return "ADM1";
  const props = feature?.properties || {};
  if (Array.isArray(props.iso3)) return "union";
  return "ADM0";
}

function getReadableBoundaryKey(feature, fallback = "") {
  const props = feature?.properties || {};
  if (isProviderBoundaryFeature(feature)) {
    return String(
      props.shapeISO
      || props.ziselin_provider_boundary_id
      || props.shapeID
      || feature?.stable_id
      || feature?.id
      || fallback
      || "",
    );
  }
  const isAdmin2 = isNaturalEarthAdmin2Feature(feature);
  if (isAdmin2) {
    return String(
      props.adm2_code
      || props.ADM2_CODE
      || props.fips
      || props.FIPS
      || feature?.wikidata_id
      || props.wikidataid
      || props.WIKIDATAID
      || feature?.stable_id
      || feature?.id
      || fallback
      || "",
    );
  }
  const isAdmin1 = isNaturalEarthAdmin1Feature(feature);
  if (isAdmin1) {
    return String(
      props.iso_3166_2
      || props.ISO3166_2
      || props.adm1_code
      || feature?.wikidata_id
      || props.wikidataid
      || props.WIKIDATAID
      || feature?.stable_id
      || feature?.id
      || fallback
      || "",
    );
  }
  const iso3 = getNaturalEarthIso3(feature).toUpperCase();
  return String(
    iso3
    || props.ISO_A3
    || props.ADM0_A3
    || feature?.wikidata_id
    || props.wikidataid
    || props.WIKIDATAID
    || feature?.stable_id
    || feature?.id
    || fallback
    || "",
  );
}

function getBoundaryTechnicalDetails(rowData = {}, layer = null, rowIndex = -1) {
  const boundaryKey = getGearBoxRowValue(rowData, "boundary_key");
  const match = Array.isArray(layer?.valueMatches)
    ? (layer.valueMatches[rowIndex]
      || layer.valueMatches.find((candidate) => normalizeSearchText(candidate?.boundaryKey) === normalizeSearchText(boundaryKey))
      || null)
    : null;
  let feature = match?.feature || null;
  if (!feature && boundaryKey) {
    const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), "stable_id");
    feature = findGearBoxBoundaryEntryForRow(rowData, boundaryIndex, "boundary_key", { requireDrawable: false })?.feature || null;
  }
  const props = feature?.properties || {};
  const stableId = match?.stable_id || getGearBoxRowValue(rowData, "stable_id") || feature?.stable_id || props._ziselinBoundarySetStableId || "";
  const featureId = match?.featureId || getGearBoxRowValue(rowData, "feature_id") || feature?.id || "";
  const level = String(getGearBoxRowValue(rowData, "level")).toUpperCase();
  const isProviderFeature = feature ? isProviderBoundaryFeature(feature) : /^ADM[2-5]$/.test(level) && /^geoboundaries:/i.test(stableId);
  const isAdmin2 = feature ? isNaturalEarthAdmin2Feature(feature) : level === "ADM2";
  const isAdmin1 = feature ? isNaturalEarthAdmin1Feature(feature) : level === "ADM1";
  const iso3 = isProviderFeature
    ? getProviderBoundaryFeatureCountryIso3(feature)
    : isAdmin2
    ? getNaturalEarthAdmin2CountryIso3(feature)
    : isAdmin1
    ? getNaturalEarthAdmin1CountryIso3(feature)
    : getNaturalEarthIso3(feature).toUpperCase();
  return [
    ["Sichtbarer Boundary-Key", boundaryKey],
    ["Bezeichnung", getGearBoxRowValue(rowData, "boundary_label") || feature?.name || props.name_de || props.NAME_DE || props.name || props.NAME],
    ["Ebene", getGearBoxRowValue(rowData, "level") || (isProviderFeature ? getProviderBoundaryFeatureAdminLevel(feature) : isAdmin2 ? "ADM2" : isAdmin1 ? "ADM1" : "ADM0")],
    ["Stable-ID", stableId],
    ["Feature-ID", featureId],
    ["Version-ID", getGearBoxRowValue(rowData, "version_id") || feature?.version_id || props.version_id || props._ziselinVersionId],
    ["Provider-ID", getGearBoxRowValue(rowData, "provider_boundary_id") || props.ziselin_provider_boundary_id || props.shapeID || props.provider_boundary_id || props.adm2_code || props.ADM2_CODE || props.fips || props.FIPS || props.iso_3166_2 || props.ISO3166_2 || props.adm1_code || props.ISO_A3 || props.ADM0_A3],
    ["ISO-3", getGearBoxRowValue(rowData, "iso3") || iso3],
    ["ISO-3166-2", props.iso_3166_2 || props.ISO3166_2 || getGearBoxRowValue(rowData, "iso_3166_2")],
    ["ADM1-Code", getGearBoxRowValue(rowData, "adm1_code") || props.adm1_code],
    ["ADM2-Code", getGearBoxRowValue(rowData, "adm2_code") || props.adm2_code || props.ADM2_CODE],
    ["FIPS", getGearBoxRowValue(rowData, "fips") || props.fips || props.FIPS],
    ["Wikidata-ID", feature?.wikidata_id || props.wikidataid || props.WIKIDATAID || getGearBoxRowValue(rowData, "wikidata_id")],
    ["Provider", props.ziselin_provider || props.ziselin_engine_source || props._ziselinEngineSource || "Natural Earth"],
    ["Gültig ab", props.valid_from || feature?.valid_from || ""],
    ["Gültig bis", props.valid_to || feature?.valid_to || ""],
    ["Quelle", props._ziselinEngineSource || feature?.source || getGearBoxRowValue(rowData, "source_label") || props.ziselin_source_update_date || "Natural Earth"],
  ].map(([label, value]) => [label, repairLegacyText(value == null ? "" : String(value)).trim() || "—"]);
}

function getBoundaryDetailsMatch(rowData = {}, layer = null, rowIndex = -1) {
  const boundaryKey = getGearBoxRowValue(rowData, "boundary_key");
  return Array.isArray(layer?.valueMatches)
    ? (layer.valueMatches[rowIndex]
      || layer.valueMatches.find((candidate) => normalizeSearchText(candidate?.boundaryKey) === normalizeSearchText(boundaryKey))
      || null)
    : null;
}

function getBoundaryDetailsFeature(rowData = {}, layer = null, rowIndex = -1) {
  const match = getBoundaryDetailsMatch(rowData, layer, rowIndex);
  if (match?.feature) return match.feature;
  const boundaryKey = getGearBoxRowValue(rowData, "boundary_key");
  if (!boundaryKey) return null;
  const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), "stable_id");
  return findGearBoxBoundaryEntryForRow(rowData, boundaryIndex, "boundary_key", { requireDrawable: false })?.feature || null;
}

async function resolveBoundaryArchiveTarget(rowData = {}, layer = null, rowIndex = -1) {
  const feature = getBoundaryDetailsFeature(rowData, layer, rowIndex);
  if (feature) {
    const isAdmin2 = isNaturalEarthAdmin2Feature(feature);
    const isAdmin1 = isNaturalEarthAdmin1Feature(feature);
    return {
      datasetId: isAdmin2 ? "admin_2_counties" : isAdmin1 ? "admin_1_states_provinces" : "admin_0_countries",
      archiveKey: isAdmin2 ? getNaturalEarthAdmin2ArchiveKey(feature) : isAdmin1 ? getNaturalEarthAdmin1ArchiveKey(feature) : getNaturalEarthAdmin0ArchiveKey(feature),
    };
  }

  const rawCandidates = [
    getGearBoxRowValue(rowData, "stable_id"),
    getGearBoxRowValue(rowData, "feature_id"),
    getGearBoxRowValue(rowData, "version_id"),
    getGearBoxRowValue(rowData, "provider_boundary_id"),
    getGearBoxRowValue(rowData, "boundary_key"),
    getGearBoxRowValue(rowData, "iso_3166_2"),
    getGearBoxRowValue(rowData, "adm1_code"),
    getGearBoxRowValue(rowData, "adm2_code"),
    getGearBoxRowValue(rowData, "fips"),
    getGearBoxRowValue(rowData, "iso3"),
  ]
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);

  const explicitAdmin2 = String(getGearBoxRowValue(rowData, "level") || "").toUpperCase() === "ADM2"
    || rawCandidates.some((value) => /^natural-earth:10m:admin2:/i.test(value));
  if (explicitAdmin2) {
    await loadNaturalEarthAdmin2EngineIndex();
    const admin2Index = getNaturalEarthAdmin2EngineIndex();
    const rowKeys = new Set();
    rawCandidates.forEach((value) => addGearBoxMatchKey(rowKeys, value));
    const entry = admin2Index?.feature_index?.find((candidate) => {
      const entryKeys = new Set();
      [
        candidate.stable_id,
        candidate.version_id,
        candidate.provider_boundary_id,
        candidate.iso_3166_2,
        candidate.adm2_code,
        candidate.fips,
        candidate.wikidata_id,
        candidate.title,
        ...(Array.isArray(candidate.match_keys) ? candidate.match_keys : []),
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key)) return true;
      }
      return false;
    });
    if (entry?.stable_id) {
      return { datasetId: "admin_2_counties", archiveKey: entry.stable_id };
    }
  }

  const explicitAdmin1 = String(getGearBoxRowValue(rowData, "level") || "").toUpperCase() === "ADM1"
    || rawCandidates.some((value) => /^natural-earth:10m:admin1:/i.test(value) || /^[A-Z]{2}-/i.test(value));
  if (explicitAdmin1) {
    await loadNaturalEarthAdmin1EngineIndex();
    const admin1Index = getNaturalEarthAdmin1EngineIndex();
    const rowKeys = new Set();
    rawCandidates.forEach((value) => addGearBoxMatchKey(rowKeys, value));
    const entry = admin1Index?.feature_index?.find((candidate) => {
      const entryKeys = new Set();
      [
        candidate.stable_id,
        candidate.version_id,
        candidate.provider_boundary_id,
        candidate.iso_3166_2,
        candidate.adm1_code,
        candidate.wikidata_id,
        candidate.title,
        ...(Array.isArray(candidate.match_keys) ? candidate.match_keys : []),
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key)) return true;
      }
      return false;
    });
    if (entry?.stable_id) {
      return { datasetId: "admin_1_states_provinces", archiveKey: entry.stable_id };
    }
  }

  const archiveKey = rawCandidates.find((value) => /^natural-earth:10m:admin0:/i.test(value));
  if (archiveKey) return { datasetId: "admin_0_countries", archiveKey };

  const iso3 = rawCandidates.find((value) => /^[A-Z]{3}$/i.test(value));
  const admin0Entry = iso3 ? getNaturalEarthAdmin0EngineEntryByIso3(iso3) : null;
  if (admin0Entry?.stable_id) {
    return { datasetId: "admin_0_countries", archiveKey: admin0Entry.stable_id };
  }
  return null;
}

function createTechnicalDetailValueNode(label, value, options = {}) {
  if (typeof options.renderValue === "function") {
    const custom = options.renderValue(label, value);
    if (custom instanceof Node) return custom;
  }
  return document.createTextNode(value);
}

function openTechnicalDetailDialog({
  title = "Technische Details",
  intro = "",
  details = [],
  className = "",
  actions = [],
  renderValue = null,
} = {}) {
  const dialog = document.createElement("dialog");
  dialog.className = ["technical-detail-dialog", "boundary-key-details-dialog", className].filter(Boolean).join(" ");

  const heading = document.createElement("h3");
  heading.textContent = title;
  const introNode = document.createElement("p");
  introNode.textContent = intro;

  const list = document.createElement("dl");
  list.className = "technical-detail-list boundary-key-details-list";
  details.forEach(([label, value]) => {
    const safeLabel = repairLegacyText(label == null ? "" : String(label)).trim() || "—";
    const safeValue = repairLegacyText(value == null ? "" : String(value)).trim() || "—";
    const dt = document.createElement("dt");
    dt.textContent = safeLabel;
    const dd = document.createElement("dd");
    dd.append(createTechnicalDetailValueNode(safeLabel, safeValue, { renderValue }));
    list.append(dt, dd);
  });

  const close = document.createElement("button");
  close.type = "button";
  close.className = "secondary-button";
  close.textContent = "Schließen";
  close.addEventListener("click", () => dialog.close());

  const actionWrap = document.createElement("div");
  actionWrap.className = "technical-detail-actions boundary-key-details-actions";
  actions.forEach((action) => {
    if (action instanceof Node) actionWrap.append(action);
  });
  actionWrap.append(close);

  dialog.append(heading, introNode, list, actionWrap);
  dialog.addEventListener("close", () => dialog.remove());
  document.body.append(dialog);
  if (typeof dialog.showModal === "function") dialog.showModal();
  else window.alert(details.map(([label, value]) => `${label}: ${value}`).join("\n"));
  return dialog;
}

function openBoundaryKeyDetailsDialog(rowData = {}, layer = null, rowIndex = -1) {
  const details = getBoundaryTechnicalDetails(rowData, layer, rowIndex);
  let dialog = null;
  const propertiesButton = document.createElement("button");
  propertiesButton.type = "button";
  propertiesButton.className = "secondary-button";
  propertiesButton.textContent = "Boundary-Eigenschaften";
  propertiesButton.addEventListener("click", async () => {
    propertiesButton.disabled = true;
    propertiesButton.setAttribute("aria-busy", "true");
    const target = await resolveBoundaryArchiveTarget(rowData, layer, rowIndex);
    if (!target?.datasetId || !target.archiveKey) {
      propertiesButton.disabled = false;
      propertiesButton.removeAttribute("aria-busy");
      window.alert("Zu diesem Boundary-Key konnte keine gespeicherte Boundary im Archivordner gefunden werden.");
      return;
    }
    dialog.close();
    await openNaturalEarthArchiveItemEditor(target.datasetId, target.archiveKey);
  });

  dialog = openTechnicalDetailDialog({
    title: "Boundary-Key: technische Details",
    intro: "Der sichtbare Schlüssel bleibt lesbar. Diese Übersicht zeigt die technischen Referenzen, über die EarthMap die Kartenfläche eindeutig zuordnet.",
    details,
    actions: [propertiesButton],
    renderValue: (label, value) => {
      if (label === "Wikidata-ID" && /^Q\d+$/i.test(value)) {
        const link = document.createElement("a");
        link.href = `https://www.wikidata.org/wiki/${value.toUpperCase()}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = value.toUpperCase();
        return link;
      }
      return null;
    },
  });
}

function getSourceTechnicalDetails(rowData = {}, layer = null, rowIndex = -1) {
  const match = Array.isArray(layer?.valueMatches) ? layer.valueMatches[rowIndex] : null;
  const source = match?.source || {};
  const layerSource = layer?.gearBox?.source || {};
  return [
    ["Quellenlabel", getGearBoxRowValue(rowData, "source_label") || source.label],
    ["URL", getGearBoxRowValue(rowData, "source_url") || source.url],
    ["Archiv-URL", getGearBoxRowValue(rowData, "archive_url") || source.archive_url],
    ["Abgerufen am", getGearBoxRowValue(rowData, "source_accessed_at") || getGearBoxRowValue(rowData, "accessed_date") || source.accessed_at],
    ["Quellenhinweis", getGearBoxRowValue(rowData, "source_note") || source.note || layerSource.note],
    ["Herkunftstyp", layer?.origin === "search" ? "Suche" : "Statistik"],
    ["Boundary-Key", getGearBoxRowValue(rowData, "boundary_key") || match?.boundaryKey],
    ["Datensatz", layer?.title || layer?.name],
  ].map(([label, value]) => [label, repairLegacyText(value == null ? "" : String(value)).trim() || "—"]);
}

function openSourceDetailsDialog(rowData = {}, layer = null, rowIndex = -1) {
  const details = getSourceTechnicalDetails(rowData, layer, rowIndex);
  openTechnicalDetailDialog({
    title: "Quelle: Details",
    intro: "Die Wertetabelle zeigt nur das Quellenlabel. Hier stehen die vollständigen Quelleninformationen, die im Datensatz erhalten bleiben.",
    details,
    className: "source-details-dialog",
    renderValue: (label, value) => {
      if (/^https?:\/\//i.test(value)) {
        const link = document.createElement("a");
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = value;
        return link;
      }
      return null;
    },
  });
}

function createBoundaryKeyInputControl(input, rowData, layer, rowIndex, fieldName = "boundary_key") {
  const wrap = document.createElement("div");
  wrap.className = "gearbox-boundary-key-control";
  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "boundary-key-details-button";
  detailsButton.title = "Boundary-Key-Details anzeigen";
  detailsButton.setAttribute("aria-label", "Boundary-Key-Details anzeigen");
  const icon = document.createElement("span");
  icon.className = "boundary-key-details-icon";
  icon.setAttribute("aria-hidden", "true");
  detailsButton.append(icon);
  detailsButton.addEventListener("click", () => {
    rowData[fieldName] = input.value.trim();
    openBoundaryKeyDetailsDialog(rowData, layer, rowIndex);
  });
  wrap.append(input, detailsButton);
  return wrap;
}

function createSourceInputControl(input, rowData, layer, rowIndex, fieldName = "source_label") {
  const wrap = document.createElement("div");
  wrap.className = "gearbox-source-control";
  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "boundary-key-details-button source-details-button";
  detailsButton.title = "Quell-Details anzeigen";
  detailsButton.setAttribute("aria-label", "Quell-Details anzeigen");
  const icon = document.createElement("span");
  icon.className = "boundary-key-details-icon";
  icon.setAttribute("aria-hidden", "true");
  detailsButton.append(icon);
  detailsButton.addEventListener("click", () => {
    rowData[fieldName] = input.value.trim();
    openSourceDetailsDialog(rowData, layer, rowIndex);
  });
  wrap.append(input, detailsButton);
  return wrap;
}

function createValueInputControl(input, rowData, rows, headers, persist, rerender) {
  const wrap = document.createElement("div");
  wrap.className = "gearbox-value-control";
  input.readOnly = true;
  input.value = getGearBoxValueSummary(rowData, headers);
  input.placeholder = "—";
  input.addEventListener("click", () => {
    openValueDetailsDialog({ rowData, rows, headers, persist, rerender });
  });
  const detailsButton = document.createElement("button");
  detailsButton.type = "button";
  detailsButton.className = "boundary-key-details-button value-details-button";
  detailsButton.title = "Value-Details bearbeiten";
  detailsButton.setAttribute("aria-label", "Value-Details bearbeiten");
  const icon = document.createElement("span");
  icon.className = "boundary-key-details-icon";
  icon.setAttribute("aria-hidden", "true");
  detailsButton.append(icon);
  detailsButton.addEventListener("click", () => openValueDetailsDialog({ rowData, rows, headers, persist, rerender }));
  wrap.append(input, detailsButton);
  return wrap;
}

function openValueDetailsDialog({ rowData, rows, headers, persist, rerender } = {}) {
  const dialog = document.createElement("dialog");
  dialog.className = "technical-detail-dialog value-details-dialog";
  const title = document.createElement("h3");
  title.textContent = "Value";
  const intro = document.createElement("p");
  intro.textContent = "Mehrere Werte werden als value1/unit1, value2/unit2 … gespeichert. Neue Wertefelder gelten für das ganze Boundary-Set; Unit ist darum ein globales Feld und wird für alle Zeilen derselben Wertspalte übernommen.";
  const list = document.createElement("div");
  list.className = "value-details-list";

  const syncAndPersist = () => {
    persist?.();
    rerender?.();
  };

  const renderValueRows = () => {
    list.replaceChildren();
    getGearBoxValueColumnIndexes(headers).forEach((index) => {
      const row = document.createElement("div");
      row.className = "value-details-row";
      const valueField = document.createElement("label");
      valueField.className = "value-details-field";
      const valueLabel = document.createElement("span");
      valueLabel.textContent = `value${index}`;
      const valueInput = document.createElement("input");
      valueInput.type = "text";
      valueInput.value = rowData?.[`value${index}`] ?? "";
      valueInput.addEventListener("input", () => {
        rowData[`value${index}`] = valueInput.value.trim();
        syncAndPersist();
      });
      valueField.append(valueLabel, valueInput);

      const unitField = document.createElement("label");
      unitField.className = "value-details-field";
      const unitLabel = document.createElement("span");
      unitLabel.textContent = `unit${index}`;
      const unitInput = document.createElement("input");
      unitInput.type = "text";
      unitInput.value = rowData?.[`unit${index}`] ?? "";
      unitInput.addEventListener("input", () => {
        const unitValue = unitInput.value.trim();
        (Array.isArray(rows) ? rows : []).forEach((candidate) => {
          candidate[`unit${index}`] = unitValue;
        });
        syncAndPersist();
      });
      unitField.append(unitLabel, unitInput);
      row.append(valueField, unitField);
      list.append(row);
    });
  };

  const actions = document.createElement("div");
  actions.className = "technical-detail-actions boundary-key-details-actions";
  const addValue = document.createElement("button");
  addValue.type = "button";
  addValue.className = "secondary-button";
  addValue.textContent = "Wert hinzufügen";
  addValue.addEventListener("click", () => {
    const nextIndex = getGearBoxNextValueColumnIndex(headers);
    headers.push(`value${nextIndex}`, `unit${nextIndex}`);
    (Array.isArray(rows) ? rows : []).forEach((candidate) => {
      candidate[`value${nextIndex}`] = "";
      candidate[`unit${nextIndex}`] = "";
    });
    syncAndPersist();
    renderValueRows();
  });
  const close = document.createElement("button");
  close.type = "button";
  close.className = "secondary-button";
  close.textContent = "Schließen";
  close.addEventListener("click", () => dialog.close());
  actions.append(addValue, close);

  renderValueRows();
  dialog.append(title, intro, list, actions);
  dialog.addEventListener("close", () => {
    dialog.remove();
    rerender?.();
  });
  document.body.append(dialog);
  if (typeof dialog.showModal === "function") dialog.showModal();
  return dialog;
}

function ensureGearBoxValueTableHeaders(headers = []) {
  const normalizedHeaders = Array.isArray(headers) ? [...headers] : [];
  [
    "boundary_key",
    "boundary_label",
    "role",
    "level",
    "value1",
    "unit1",
    "source_label",
    "source_url",
    "source_accessed_at",
    "source_note",
    "stable_id",
    "feature_id",
    "version_id",
    "provider_boundary_id",
    "iso3",
    "iso_3166_2",
    "adm1_code",
    "adm2_code",
    "fips",
    "wikidata_id",
  ].forEach((header) => {
    if (!normalizedHeaders.includes(header)) normalizedHeaders.push(header);
  });
  return normalizedHeaders;
}

function createGearBoxBoundaryRowFromFeature(feature, headers = [], index = 0, defaults = {}) {
  const row = Object.fromEntries(headers.map((header) => [header, ""]));
  row.boundary_key = getSearchLayerBoundaryKey(feature, index);
  row.boundary_label = getSearchLayerBoundaryLabel(feature, index);
  row.role = defaults.role || "focus";
  row.level = getSearchLayerBoundaryLevel(feature);
  Object.assign(row, getSearchLayerBoundaryMetadata(feature, index));
  if (defaults.unit && !row.unit1) row.unit1 = defaults.unit;
  if (defaults.source_label && !row.source_label) row.source_label = defaults.source_label;
  if (defaults.source_accessed_at && !row.source_accessed_at) row.source_accessed_at = defaults.source_accessed_at;
  headers.forEach((header) => {
    if (row[header] == null) row[header] = "";
  });
  return row;
}

function isGearBoxContextRole(role) {
  const normalized = String(role || "").trim().toLowerCase();
  // Architekturregel: Die räumliche Einschränkung beim Hinzufügen neuer
  // Focus-Werte entsteht ausschließlich durch echte Context-Zeilen. Visuelle
  // Varianten wie context_hatched sind Darstellungsrollen, aber keine eigene
  // Geltungsbereichs-Weiche für die Wertetabelle.
  return normalized === "context";
}

function createMapSearchEntryFromBoundaryFeature(feature) {
  if (!feature?.geometry) return null;
  if (isNaturalEarthAdmin2Feature(feature)) return createEarthMapBoundaryEntry("admin2", feature);
  return createEarthMapBoundaryEntry(isNaturalEarthAdmin1Feature(feature) ? "admin1" : "country", feature);
}

function getGearBoxContextEntryKey(entry) {
  return [entry?.kind, entry?.stableId, entry?.iso3, entry?.wikidataId].filter(Boolean).join(":");
}

function appendUniqueGearBoxContextEntry(entries, seen, feature) {
  const entry = createMapSearchEntryFromBoundaryFeature(feature);
  if (!entry) return;
  const key = getGearBoxContextEntryKey(entry);
  if (seen.has(key)) return;
  seen.add(key);
  entries.push(entry);
}

function getActiveGearBoxContextEntriesForBoundaryAdd(project = getActiveProject()) {
  const entries = [];
  const seen = new Set();
  const layers = Array.isArray(project?.dataLayers)
    ? project.dataLayers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false)
    : [];
  const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), "stable_id");

  layers.forEach((layer) => {
    (Array.isArray(layer.valueMatches) ? layer.valueMatches : [])
      .filter((match) => isGearBoxContextRole(match?.role))
      .forEach((match) => appendUniqueGearBoxContextEntry(entries, seen, match.feature));

    const headers = Array.isArray(layer.table?.headers) ? layer.table.headers : [];
    const tableKey = layer.gearBox?.join?.table_key || getPreferredGearBoxTableKey(headers);
    (Array.isArray(layer.table?.rows) ? layer.table.rows : [])
      .filter((row) => isGearBoxContextRole(getGearBoxRowValue(row, "role")))
      .forEach((row) => {
        const entry = findGearBoxBoundaryEntryForRow(row, boundaryIndex, tableKey, { requireDrawable: true });
        appendUniqueGearBoxContextEntry(entries, seen, entry?.feature);
      });
  });
  return entries;
}

async function resolveActiveGearBoxContextEntriesForBoundaryAdd(project = getActiveProject()) {
  const entries = getActiveGearBoxContextEntriesForBoundaryAdd(project);
  const seen = new Set(entries.map(getGearBoxContextEntryKey).filter(Boolean));
  const layers = Array.isArray(project?.dataLayers)
    ? project.dataLayers.filter((layer) => layer?.kind === "gearbox-data-layer" && layer.visible !== false)
    : [];

  for (const layer of layers) {
    const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
      const row = rows[rowIndex];
      if (!isGearBoxContextRole(getGearBoxRowValue(row, "role"))) continue;
      const entry = await findSearchResultBoundaryEntryForRow(row, rowIndex);
      appendUniqueGearBoxContextEntry(entries, seen, entry?.feature);
    }
  }
  return entries;
}

function isBoundaryFeatureAllowedByGearBoxContext(feature, contextEntries = []) {
  if (!contextEntries.length) return true;
  const focusEntry = createMapSearchEntryFromBoundaryFeature(feature);
  return Boolean(focusEntry && isMapSearchFocusInsideContext(focusEntry, contextEntries));
}

function createBoundarySelectionPreviewRow(entry) {
  const row = document.createElement("div");
  row.className = `boundary-selection-row ${
    entry.status === "found" ? "is-found" : entry.status === "blocked" ? "is-blocked" : "is-missing"
  }`;
  const term = document.createElement("span");
  term.className = "boundary-selection-term";
  term.textContent = entry.term || "—";
  const key = document.createElement("code");
  key.className = "boundary-selection-key";
  key.textContent = entry.row?.boundary_key || "—";
  const label = document.createElement("strong");
  label.className = "boundary-selection-label";
  label.textContent = entry.row?.boundary_label || (entry.status === "blocked" ? "außerhalb Context" : "nicht erkannt");
  const note = document.createElement("span");
  note.className = "boundary-selection-note";
  note.textContent = entry.note || (entry.status === "found" ? "wird übernommen" : "wird nicht übernommen");
  row.append(term, key, label, note);
  return row;
}

function openGearBoxBoundaryAddDialog({ headers = [], defaults = {}, onApply } = {}) {
  const dialog = document.createElement("dialog");
  dialog.className = "technical-detail-dialog boundary-add-dialog";
  const title = document.createElement("h3");
  title.textContent = "Boundaries hinzufügen";
  const intro = document.createElement("p");
  intro.textContent = "Gib Boundary-Namen kommasepariert ein. Die Vorschau zeigt live, welche Kartenflächen eindeutig erkannt werden.";
  let contextEntries = getActiveGearBoxContextEntriesForBoundaryAdd();
  const contextEntriesPromise = resolveActiveGearBoxContextEntriesForBoundaryAdd().then((resolved) => {
    contextEntries = resolved;
    contextInfo.textContent = contextEntries.length
      ? "Eine Context-Karte ist aktiv: EarthMap übernimmt hier nur Boundaries, die innerhalb dieser Context-Elemente liegen. So bleibt die Wertetabelle räumlich eindeutig an den eingerichteten Geltungsbereich gebunden."
      : "Keine Context-Karte aktiv: erkannte Boundaries können ohne räumliche Einschränkung übernommen werden.";
    return resolved;
  });
  const contextInfo = document.createElement("p");
  contextInfo.className = "boundary-add-context-info";
  contextInfo.textContent = contextEntries.length
    ? "Eine Context-Karte ist aktiv: EarthMap übernimmt hier nur Boundaries, die innerhalb dieser Context-Elemente liegen. So bleibt die Wertetabelle räumlich eindeutig an den eingerichteten Geltungsbereich gebunden."
    : "Keine Context-Karte aktiv: erkannte Boundaries können ohne räumliche Einschränkung übernommen werden.";

  const field = document.createElement("label");
  field.className = "boundary-add-search-field";
  const fieldLabel = document.createElement("span");
  fieldLabel.textContent = "Suche";
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "z. B. Deutschland, Frankreich, Bayern";
  input.autocomplete = "off";
  field.append(fieldLabel, input);

  const status = document.createElement("p");
  status.className = "boundary-add-status structured-editor-field-help";
  status.textContent = "Noch keine Eingabe.";
  const resultList = document.createElement("div");
  resultList.className = "boundary-selection-list";

  const actions = document.createElement("div");
  actions.className = "technical-detail-actions boundary-key-details-actions";
  const apply = createStatisticApplyButton("Änderungen übernehmen");
  apply.disabled = true;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "secondary-button";
  close.textContent = "Schließen";
  close.addEventListener("click", () => dialog.close());
  actions.append(apply, close);

  let resolutionSerial = 0;
  let debounceTimer = null;
  let resolvedRows = [];
  const resolveInput = async () => {
    const serial = ++resolutionSerial;
    const terms = String(input.value || "")
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    resolvedRows = [];
    resultList.replaceChildren();
    apply.disabled = true;
    if (!terms.length) {
      status.textContent = "Noch keine Eingabe.";
      return;
    }
    status.textContent = "Erkenne Boundaries …";
    const activeContextEntries = await contextEntriesPromise;
    if (serial !== resolutionSerial) return;
    const entries = [];
    for (let index = 0; index < terms.length; index += 1) {
      const term = terms[index];
      const boundaryEntry = await resolveEarthMapBoundaryTerm(term, {
        includeUnions: false,
        focus: Boolean(activeContextEntries.length),
        contextEntries: activeContextEntries,
      });
      if (serial !== resolutionSerial) return;
      if (boundaryEntry?.feature) {
        const row = createGearBoxBoundaryRowFromFeature(boundaryEntry.feature, headers, index, defaults);
        if (isBoundaryFeatureAllowedByGearBoxContext(boundaryEntry.feature, activeContextEntries)) {
          entries.push({ term, status: "found", row });
        } else {
          entries.push({
            term,
            status: "blocked",
            row,
            note: "liegt nicht in der aktiven Context-Karte",
          });
        }
      } else {
        entries.push({ term, status: "missing", row: null });
      }
    }
    if (serial !== resolutionSerial) return;
    resolvedRows = entries.filter((entry) => entry.status === "found" && entry.row).map((entry) => entry.row);
    resultList.replaceChildren(...entries.map(createBoundarySelectionPreviewRow));
    const found = resolvedRows.length;
    const blocked = entries.filter((entry) => entry.status === "blocked").length;
    const notRecognized = entries.filter((entry) => entry.status === "missing").length;
    status.textContent = `${found} übernehmbar${blocked ? ` · ${blocked} außerhalb Context` : ""}${notRecognized ? ` · ${notRecognized} nicht erkannt` : ""}`;
    apply.disabled = found === 0;
  };
  input.addEventListener("input", () => {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(resolveInput, 220);
  });
  apply.addEventListener("click", () => {
    if (!resolvedRows.length) return;
    onApply?.(resolvedRows);
    dialog.close();
  });

  dialog.append(title, intro, contextInfo, field, status, resultList, actions);
  dialog.addEventListener("close", () => {
    window.clearTimeout(debounceTimer);
    dialog.remove();
  });
  document.body.append(dialog);
  if (typeof dialog.showModal === "function") dialog.showModal();
  input.focus();
  return dialog;
}

function getSearchLayerBoundaryMetadata(feature, fallbackIndex = 0) {
  const props = feature?.properties || {};
  const isProviderFeature = isProviderBoundaryFeature(feature);
  const isAdmin2 = isNaturalEarthAdmin2Feature(feature);
  const isAdmin1 = isNaturalEarthAdmin1Feature(feature);
  const iso3 = isProviderFeature
    ? getProviderBoundaryFeatureCountryIso3(feature)
    : isAdmin2
    ? getNaturalEarthAdmin2CountryIso3(feature)
    : isAdmin1
    ? getNaturalEarthAdmin1CountryIso3(feature)
    : (Array.isArray(props.iso3) ? props.iso3.join(", ") : getNaturalEarthIso3(feature).toUpperCase());
  const iso31662 = props.iso_3166_2 || props.ISO3166_2 || "";
  const adm2Code = props.adm2_code || props.ADM2_CODE || "";
  const fips = props.fips || props.FIPS || "";
  const providerBoundaryId = props.provider_boundary_id
    || props.ziselin_provider_boundary_id
    || props.shapeID
    || props.shapeISO
    || adm2Code
    || fips
    || iso31662
    || props.adm1_code
    || props.ISO_A3
    || props.ADM0_A3
    || getReadableBoundaryKey(feature, `search-boundary-${fallbackIndex + 1}`);
  return {
    stable_id: feature?.stable_id || props._ziselinBoundarySetStableId || props.ziselin_boundary_set_stable_id || providerBoundaryId || "",
    feature_id: feature?.id || "",
    version_id: feature?.version_id || props.version_id || props._ziselinVersionId || "",
    provider_boundary_id: providerBoundaryId || "",
    iso3: iso3 || "",
    iso_3166_2: iso31662 || "",
    adm1_code: props.adm1_code || "",
    adm2_code: adm2Code || "",
    fips: fips || "",
    wikidata_id: normalizeWikidataId(feature?.wikidata_id || props.wikidataid || props.WIKIDATAID || props.wikidata_id || ""),
  };
}

function enrichSearchResultRowFromFeature(row, feature, index = 0) {
  if (!row || !feature) return false;
  const metadata = getSearchLayerBoundaryMetadata(feature, index);
  let changed = false;
  Object.entries(metadata).forEach(([key, value]) => {
    if (!row[key] && value) {
      row[key] = value;
      changed = true;
    }
  });
  if (!row.boundary_key) {
    row.boundary_key = getSearchLayerBoundaryKey(feature, index);
    changed = true;
  }
  if (!row.boundary_label) {
    row.boundary_label = getSearchLayerBoundaryLabel(feature, index);
    changed = true;
  }
  if (!row.level) {
    row.level = getSearchLayerBoundaryLevel(feature);
    changed = true;
  }
  return changed;
}

function ensureSearchResultTechnicalHeaders(layer) {
  if (!layer?.table) return;
  const technicalHeaders = ["stable_id", "feature_id", "version_id", "provider_boundary_id", "iso3", "iso_3166_2", "adm1_code", "adm2_code", "fips", "wikidata_id"];
  layer.table.headers = Array.isArray(layer.table.headers) ? layer.table.headers : [];
  technicalHeaders.forEach((header) => {
    if (!layer.table.headers.includes(header)) layer.table.headers.push(header);
  });
}

function createSearchResultDataLayerFromHighlight(highlight) {
  const selectedFeatures = Array.isArray(highlight?.selectedFeatures) ? highlight.selectedFeatures : [];
  const focusFeatures = Array.isArray(highlight?.focusFeatures) ? highlight.focusFeatures : [];
  const expandFeatureEntries = (feature, role, fill, outline) => {
    const features = feature?.type === "FeatureCollection" ? feature.features || [] : [feature].filter(Boolean);
    return features
      .filter((candidate) => candidate?.geometry)
      .map((candidate) => ({ feature: candidate, role, fill, outline }));
  };
  const entries = [
    ...focusFeatures.flatMap((feature) => expandFeatureEntries(feature, "focus", getMapSearchSpecialHighlightColor(), getMapSearchSpecialOutlineColor())),
    ...selectedFeatures.flatMap((feature, index) => expandFeatureEntries(
      feature,
      index === 0 ? "context" : "context_hatched",
      getMapSearchSelectedAreaColor(),
      getMapSearchSelectedOutlineColor(),
    )),
  ];
  if (!entries.length) return null;

  const headers = [
    "boundary_key",
    "boundary_label",
    "role",
    "level",
    "value",
    "unit",
    "source_label",
    "source_url",
    "source_accessed_at",
    "stable_id",
    "feature_id",
    "version_id",
    "provider_boundary_id",
    "iso3",
    "iso_3166_2",
    "adm1_code",
    "wikidata_id",
  ];
  const rows = entries.map((entry, index) => ({
    boundary_key: getSearchLayerBoundaryKey(entry.feature, index),
    boundary_label: getSearchLayerBoundaryLabel(entry.feature, index),
    role: entry.role,
    level: getSearchLayerBoundaryLevel(entry.feature),
    value: "",
    unit: "",
    source_label: entry.feature?.properties?._earthMapSearchSource || "EarthMap-Suche",
    source_url: "",
    source_accessed_at: new Date().toISOString().slice(0, 10),
    ...getSearchLayerBoundaryMetadata(entry.feature, index),
  }));
  const searchQueryNote = repairLegacyText(highlight?.query || "");
  const valueMatches = entries.map((entry, index) => ({
    boundaryKey: rows[index].boundary_key,
    featureId: rows[index].feature_id || entry.feature.id || entry.feature.stable_id || rows[index].boundary_key,
    stable_id: rows[index].stable_id || entry.feature.stable_id || entry.feature.properties?._ziselinBoundarySetStableId || rows[index].boundary_key,
    value: "",
    numericValue: null,
    fill: normalizeColorValue(entry.fill, getMapSearchSelectedAreaColor()) || getMapSearchSelectedAreaColor(),
    outline: normalizeColorValue(entry.outline, getMapSearchSelectedOutlineColor()) || getMapSearchSelectedOutlineColor(),
    role: entry.role,
    source: {
      label: rows[index].source_label,
      url: "",
      accessed_at: rows[index].source_accessed_at,
      note: searchQueryNote,
    },
    feature: entry.feature,
  }));
  const titleBase = repairLegacyText(highlight?.query || "Suchergebnis");
  return normalizeDataLayer({
    id: `search-layer-${slugifyBoundaryId(titleBase, "suchergebnis")}-${Date.now()}`,
    kind: "gearbox-data-layer",
    origin: "search",
    title: titleBase,
    importedAt: new Date().toISOString(),
    gearBox: {
      schema: EARTHMAP_GEARBOX_SCHEMA,
      title: titleBase,
      target_boundary_set: {
        version_id: getActiveBoundarySet(getActiveProject())?.version_id || "",
      },
      input: { format: "search", has_header: true, delimiter: ";", encoding: "utf-8" },
      join: { table_key: "boundary_key", boundary_key: "stable_id", normalization: { trim: true, casefold: true, remove_diacritics: true } },
      values: [{ id: "value", table_key: "value", label: "Wert", type: "number", unit: "" }],
      style: {
        value_id: "value",
        mode: "automatic",
        auto_color_mode: "search_result",
        search_result_mode: true,
        classes: [
          { from: null, to: null, fill: getMapSearchSelectedAreaColor() },
        ],
      },
      source: { label: "EarthMap-Suche", url: "", accessed_at: new Date().toISOString().slice(0, 10), note: searchQueryNote, origin_type: "search" },
    },
    table: {
      format: "csv",
      delimiter: ";",
      hasHeader: true,
      headers,
      rows,
      raw: serializeDelimitedRows(headers, rows, ";"),
    },
    valueMatches,
    matchPreview: {
      headers,
      rowCount: rows.length,
      boundaryCount: rows.length,
      matched: valueMatches.length,
      missing: [],
    },
  });
}

function rebuildSearchResultDataLayerMatches(layer) {
  if (!layer?.table) return layer;
  const rows = Array.isArray(layer.table.rows) ? layer.table.rows : [];
  ensureSearchResultTechnicalHeaders(layer);
  const layerSource = layer.gearBox?.source || {};
  let rowsEnriched = false;
  const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), "stable_id");
  const valueKey = getActiveGearBoxValueKey(layer);
  const previousDrawableMatches = Array.isArray(layer.valueMatches)
    ? layer.valueMatches.filter((match) => hasDrawableBoundaryFeature(match?.feature))
    : [];
  layer.valueMatches = rows.flatMap((row, index) => {
    const entry = findGearBoxBoundaryEntryForRow(row, boundaryIndex, "boundary_key", { requireDrawable: true });
    if (!entry) {
      const previous = previousDrawableMatches.find((match) => doesSearchResultMatchRow(match, row));
      return previous ? [previous] : [];
    }
    rowsEnriched = enrichSearchResultRowFromFeature(row, entry.feature, index) || rowsEnriched;
    const role = row.role || "context";
    const isFocus = role === "focus";
    const renderAsSearch = shouldRenderSearchLayerAsSearchResult(layer);
    const classes = getGearBoxLayerClasses(layer);
    const value = getGearBoxRowValue(row, valueKey);
    const valueIsBlank = isGearBoxValueBlank(value);
    const classEntry = valueIsBlank ? null : (getGearBoxClassForValue(value, classes) || classes[0]);
    const contextStyle = getGearBoxContextStyle(layer);
    const searchLikeStyle = getSearchLikeDisplayStyleForRole(layer, role);
    const fill = renderAsSearch || valueIsBlank
      ? searchLikeStyle.fill
      : (isFocus ? normalizeGearBoxClassFill(classEntry?.fill || "#d6ecff") : contextStyle.fill);
    const outline = renderAsSearch || valueIsBlank
      ? searchLikeStyle.outline
      : (isFocus ? getMapSearchSpecialOutlineColor() : contextStyle.outline);
    return [{
      boundaryKey: row.boundary_key || "",
      featureId: entry.feature.id || entry.feature.stable_id || row.boundary_key || `search-${index}`,
      stable_id: entry.feature.stable_id || entry.feature.properties?._ziselinBoundarySetStableId || row.boundary_key || "",
      value,
      numericValue: parseGearBoxNumber(value),
      fill,
      outline,
      role,
      source: {
        label: row.source_label || "EarthMap-Suche",
        url: row.source_url || "",
        accessed_at: row.source_accessed_at || "",
        note: row.source_note || layerSource.note || "",
      },
      feature: entry.feature,
    }];
  });
  layer.matchPreview = {
    ...(layer.matchPreview || {}),
    headers: layer.table.headers || [],
    rowCount: rows.length,
    matched: layer.valueMatches.length,
    missing: rows
      .filter((row) => !layer.valueMatches.some((match) => doesSearchResultMatchRow(match, row)))
      .slice(0, 12)
      .map((row) => row.boundary_key || row.boundary_label || "—"),
  };
  if (rowsEnriched) {
    layer.table.raw = serializeDelimitedRows(layer.table.headers || [], rows, layer.table.delimiter || ";");
  }
  return layer;
}

function getSearchResultRowIdentifierCandidates(row) {
  const rawValues = [
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "feature_id"),
    getGearBoxRowValue(row, "version_id"),
    getGearBoxRowValue(row, "provider_boundary_id"),
    getGearBoxRowValue(row, "iso3"),
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "adm1_code"),
    getGearBoxRowValue(row, "wikidata_id"),
    getGearBoxRowValue(row, "boundary_label"),
  ];
  const fullValues = rawValues
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
  const splitValues = fullValues
    .flatMap((value) => String(value || "").split(/[,\s]+/))
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
  return [...new Set([...fullValues, ...splitValues])];
}

function getSearchResultRowStrongIdentifierCandidates(row) {
  const rawValues = [
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "feature_id"),
    getGearBoxRowValue(row, "version_id"),
    getGearBoxRowValue(row, "provider_boundary_id"),
    getGearBoxRowValue(row, "id"),
    getGearBoxRowValue(row, "iso3"),
    getGearBoxRowValue(row, "iso_3166_2"),
    getGearBoxRowValue(row, "adm1_code"),
    getGearBoxRowValue(row, "wikidata_id"),
  ];
  const fullValues = rawValues
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
  const splitValues = fullValues
    .flatMap((value) => String(value || "").split(/[,\s]+/))
    .map((value) => repairLegacyText(value).trim())
    .filter(Boolean);
  return [...new Set([...fullValues, ...splitValues])];
}

function getSearchResultRowEngineMatchKeys(row) {
  const keys = new Set(getGearBoxRowMatchKeys(row, "boundary_key"));
  getSearchResultRowIdentifierCandidates(row).forEach((value) => addGearBoxMatchKey(keys, value));
  return keys;
}

function getSearchResultMatchEngineKeys(match) {
  const keys = new Set();
  [
    match?.boundaryKey,
    match?.stable_id,
    match?.featureId,
    match?.feature?.stable_id,
    match?.feature?.id,
    match?.feature?.version_id,
    match?.feature?.properties?._ziselinBoundarySetStableId,
    match?.feature?.properties?.provider_boundary_id,
    match?.feature?.properties?.ISO_A3,
    match?.feature?.properties?.ADM0_A3,
    match?.feature?.properties?.iso3,
    match?.feature?.properties?.iso_3166_2,
    match?.feature?.properties?.adm1_code,
    match?.feature?.properties?.wikidata_id,
    match?.feature?.properties?.wikidataid,
    match?.feature?.properties?.WIKIDATAID,
  ].forEach((value) => addGearBoxMatchKey(keys, value));
  return keys;
}

function doesSearchResultMatchRow(match, row) {
  const rowKeys = getSearchResultRowEngineMatchKeys(row);
  if (!rowKeys.size) return false;
  const matchKeys = getSearchResultMatchEngineKeys(match);
  for (const key of rowKeys) {
    if (matchKeys.has(key)) return true;
  }
  return false;
}

function getSearchResultRowStrongEngineMatchKeys(row) {
  const keys = new Set(getGearBoxRowStrongMatchKeys(row, "boundary_key"));
  getSearchResultRowStrongIdentifierCandidates(row).forEach((value) => addGearBoxMatchKey(keys, value));
  return keys;
}

function getSearchResultRowLevel(row) {
  return String(
    getGearBoxRowValue(row, "level")
      || getGearBoxRowValue(row, "admin_level")
      || getGearBoxRowValue(row, "boundary_level")
      || "",
  ).trim().toUpperCase();
}

function isSearchResultRowExplicitAdmin1(row) {
  const level = getSearchResultRowLevel(row);
  if (level === "ADM1") return true;
  if (level === "ADM0" || /^ADM[2-5]$/.test(level) || level === "COUNTRY" || level === "UNION") return false;
  return Boolean(getGearBoxRowValue(row, "iso_3166_2") || getGearBoxRowValue(row, "adm1_code"));
}

function isSearchResultRowExplicitAdmin2(row) {
  const level = getSearchResultRowLevel(row);
  if (level === "ADM2") return true;
  if (level === "ADM0" || level === "ADM1" || /^ADM[3-5]$/.test(level) || level === "COUNTRY" || level === "UNION") return false;
  const boundaryKey = String(getGearBoxRowValue(row, "boundary_key") || getGearBoxRowValue(row, "stable_id") || "").trim();
  return Boolean(
    getGearBoxRowValue(row, "adm2_code")
    || getGearBoxRowValue(row, "fips")
    || /^natural-earth:10m:admin2:/i.test(boundaryKey),
  );
}

function isSearchResultRowExplicitProviderBoundary(row) {
  const level = getSearchResultRowLevel(row);
  const boundaryKey = String(getGearBoxRowValue(row, "boundary_key") || getGearBoxRowValue(row, "stable_id") || getGearBoxRowValue(row, "version_id") || "").trim();
  return /^ADM[3-5]$/.test(level)
    || /^geoboundaries:/i.test(boundaryKey)
    || /^osm:/i.test(boundaryKey)
    || Boolean(getGearBoxRowValue(row, "provider_boundary_id") && /^ADM[2-5]$/.test(level));
}

function isSearchResultRowExplicitAdmin0(row) {
  const level = getSearchResultRowLevel(row);
  if (level === "ADM0" || level === "COUNTRY" || level === "UNION") return true;
  if (level === "ADM1" || /^ADM[2-5]$/.test(level)) return false;
  const technicalValues = [
    getGearBoxRowValue(row, "boundary_key"),
    getGearBoxRowValue(row, "stable_id"),
    getGearBoxRowValue(row, "iso3"),
  ].map((value) => String(value || "").trim().toUpperCase()).filter(Boolean);
  return technicalValues.some((value) => /^[A-Z]{3}$/.test(value));
}

function findLoadedProviderBoundaryEntryForRow(row) {
  const rowKeys = getSearchResultRowStrongEngineMatchKeys(row);
  for (const dataset of state.providerBoundaryChunkCache.values()) {
    for (const feature of dataset?.features || []) {
      const featureKeys = getGearBoxFeatureMatchKeys(feature);
      for (const key of rowKeys) {
        if (featureKeys.has(key) && hasDrawableBoundaryFeature(feature)) {
          return { item: null, boundarySet: null, feature };
        }
      }
    }
  }
  return null;
}

async function findProviderSearchResultEntryForRow(row, taskContext = {}) {
  if (taskContext.shouldPause?.()) return null;
  if (!isSearchResultRowExplicitProviderBoundary(row)) return null;
  const level = getSearchResultRowLevel(row);
  const levels = /^ADM[2-5]$/.test(level) ? [level] : ["ADM2", "ADM3", "ADM4", "ADM5"];
  const iso3s = new Set(getGearBoxRowIso3Candidates(row));
  const rowKeys = getSearchResultRowStrongEngineMatchKeys(row);
  const historicalKey = [...rowKeys].map(key => key.match(/^bkg vg hist archive deu adm3 (.+) (\d{4})$/)).find(Boolean);
  if (historicalKey) {
    const [, id, rawYear] = historicalKey;
    const year = Number(rawYear);
    const history = await ensureGermanDistrictHistory();
    const match = history?.versions.get(id)?.find(record => record.from <= year && record.until >= year);
    return match && !taskContext.shouldPause?.() ? resolveHistoricalDistrict(match, year) : null;
  }
  const pilotKeys = [...rowKeys].filter(key => key.startsWith("geoboundaries europe pilot v1 ") || key.startsWith("bkg vg hist "));
  if (pilotKeys.length) {
    const index = await ensureEuropeBoundaryIndex();
    const pilot = pilotKeys.map(key => index?.stableIds.get(key)).find(Boolean);
    if (pilot && !taskContext.shouldPause?.()) return resolveEuropePilotSearchRecord(pilot);
  }
  for (const config of EARTHMAP_ENGINE_PROVIDER_BOUNDARY_LEVELS) {
    if (!levels.includes(String(config.adm || "").toUpperCase())) continue;
    if (iso3s.size && !iso3s.has(String(config.iso3 || "").toUpperCase())) continue;
    const index = await loadProviderBoundaryIndex(config.provider, config.iso3, config.adm);
    if (taskContext.shouldPause?.()) return null;
    const hasIndexHit = (index?.feature_index || []).some((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.wikidata_id,
        entry.title,
        ...(Array.isArray(entry.match_keys) ? entry.match_keys : []),
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key)) return true;
      }
      return false;
    });
    if (!hasIndexHit) continue;
    await loadProviderBoundaryChunk(config.provider, config.iso3, config.adm);
    await taskContext.yield?.();
    const loaded = findLoadedProviderBoundaryEntryForRow(row);
    if (loaded) return loaded;
  }
  return null;
}

async function createAdmin0SearchResultEntryFromEngineEntry(entry, taskContext = {}) {
  if (!entry) return null;
  const feature = await loadNaturalEarthAdmin0EngineFeature(entry);
  await taskContext.yield?.();
  if (!feature || !hasDrawableBoundaryFeature(feature)) return null;
  return { item: createNaturalEarthArchiveItemDefaults("admin_0_countries", feature), boundarySet: null, feature };
}

async function findAdmin0SearchResultEntryForRow(row, taskContext = {}) {
  if (taskContext.shouldPause?.()) return null;
  await loadNaturalEarthAdmin0EngineIndex();
  const candidates = getSearchResultRowIdentifierCandidates(row);
  const normalizedCandidates = new Set(candidates.map((value) => normalizeSearchText(value)).filter(Boolean));

  // Suchkarten speichern technische Engine-IDs. Diese sind nach einem Reload
  // die verlässlichste Referenz und müssen vor Namens-/Statistik-Fallbacks
  // geprüft werden, damit Kontextflächen wie EU-Mitglieder wieder eindeutig
  // an die korrekten Admin-0-Geometrien andocken.
  for (const candidate of candidates) {
    if (taskContext.shouldPause?.()) return null;
    const byArchiveKey = getNaturalEarthAdmin0EngineEntryByArchiveKey(candidate);
    const entry = byArchiveKey || (/^[A-Z]{3}$/.test(candidate.toUpperCase())
      ? getNaturalEarthAdmin0EngineEntryByIso3(candidate)
      : null);
    const resolved = await createAdmin0SearchResultEntryFromEngineEntry(entry, taskContext);
    if (resolved) return resolved;
  }

  const engineIndex = getNaturalEarthAdmin0EngineIndex();
  const indexEntry = (engineIndex?.chunks || []).find((entry) => {
    const entryKeys = new Set();
    [
      entry.stable_id,
      entry.version_id,
      entry.provider_boundary_id,
      entry.country_iso3,
      entry.country_iso2,
      entry.wikidata_id,
      entry.title,
      ...(Array.isArray(entry.match_keys) ? entry.match_keys : []),
    ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
    for (const key of normalizedCandidates) {
      if (entryKeys.has(key)) return true;
    }
    return false;
  });
  const resolvedFromIndex = await createAdmin0SearchResultEntryFromEngineEntry(indexEntry, taskContext);
  if (resolvedFromIndex) return resolvedFromIndex;

  const iso3s = candidates
    .map((value) => value.toUpperCase())
    .filter((value) => /^[A-Z]{3}$/.test(value));
  for (const iso3 of [...new Set(iso3s)]) {
    if (taskContext.shouldPause?.()) return null;
    const fallbackFeature = getNaturalEarthCountryFeatureByIso3(iso3);
    if (fallbackFeature && hasDrawableBoundaryFeature(fallbackFeature)) {
      return { item: createNaturalEarthArchiveItemDefaults("admin_0_countries", fallbackFeature), boundarySet: null, feature: fallbackFeature };
    }
  }
  return null;
}

async function findAdmin1SearchResultEntryForRow(row, taskContext = {}) {
  if (taskContext.shouldPause?.()) return null;
  if (!isSearchResultRowExplicitAdmin1(row)) return null;
  await loadNaturalEarthAdmin1Dataset();
  if (taskContext.shouldPause?.()) return null;
  const iso3s = new Set(getGearBoxRowIso3Candidates(row));
  const admin1Index = getNaturalEarthAdmin1EngineIndex();
  const rowKeys = getSearchResultRowStrongEngineMatchKeys(row);
  if (admin1Index?.feature_index?.length) {
    admin1Index.feature_index.forEach((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.iso_3166_2,
        entry.adm1_code,
        entry.wikidata_id,
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key) && /^[A-Z]{3}$/.test(entry.country_iso3 || "")) {
          iso3s.add(entry.country_iso3);
          break;
        }
      }
    });
  }

  for (const iso3 of iso3s) {
    if (taskContext.shouldPause?.()) return null;
    await loadNaturalEarthAdmin1CountryChunk(iso3);
    await taskContext.yield?.();
    const loadedEntry = findLoadedAdmin1ChunkEntryForRow(row, "boundary_key");
    if (loadedEntry) return loadedEntry;
  }
  return null;
}

function findLoadedAdmin2ChunkEntryForRow(row, preferredTableKey = "boundary_key") {
  const rowKeys = getSearchResultRowStrongEngineMatchKeys(row);
  for (const dataset of state.naturalEarthAdmin2CountryChunkCache.values()) {
    for (const archiveFeature of dataset?.features || []) {
      const item = createNaturalEarthArchiveItemDefaults("admin_2_counties", archiveFeature);
      const boundarySet = item.boundarySet;
      for (const feature of boundarySet?.features || []) {
        const featureKeys = getGearBoxFeatureMatchKeys(feature);
        for (const key of rowKeys) {
          if (featureKeys.has(key) && hasDrawableBoundaryFeature(feature)) {
            return { item, boundarySet, feature };
          }
        }
      }
    }
  }
  const boundaryIndex = createGearBoxBoundaryIndex(getBoundaryFeatureCandidatesForGearBox(), preferredTableKey);
  return findGearBoxBoundaryEntryForRow(row, boundaryIndex, preferredTableKey, { requireDrawable: true });
}

async function findAdmin2SearchResultEntryForRow(row, taskContext = {}) {
  if (taskContext.shouldPause?.()) return null;
  if (!isSearchResultRowExplicitAdmin2(row)) return null;
  await loadNaturalEarthAdmin2Dataset();
  if (taskContext.shouldPause?.()) return null;
  const iso3s = new Set(getGearBoxRowIso3Candidates(row));
  const admin2Index = getNaturalEarthAdmin2EngineIndex();
  const rowKeys = getSearchResultRowStrongEngineMatchKeys(row);
  if (admin2Index?.feature_index?.length) {
    admin2Index.feature_index.forEach((entry) => {
      const entryKeys = new Set();
      [
        entry.stable_id,
        entry.version_id,
        entry.provider_boundary_id,
        entry.iso_3166_2,
        entry.adm2_code,
        entry.fips,
        entry.wikidata_id,
      ].forEach((value) => addGearBoxMatchKey(entryKeys, value));
      for (const key of rowKeys) {
        if (entryKeys.has(key) && /^[A-Z]{3}$/.test(entry.country_iso3 || "")) {
          iso3s.add(entry.country_iso3);
          break;
        }
      }
    });
  }

  for (const iso3 of iso3s) {
    if (taskContext.shouldPause?.()) return null;
    await loadNaturalEarthAdmin2CountryChunk(iso3);
    await taskContext.yield?.();
    const loadedEntry = findLoadedAdmin2ChunkEntryForRow(row, "boundary_key");
    if (loadedEntry) return loadedEntry;
  }
  return null;
}

async function findSearchResultBoundaryEntryForRow(row, index = 0, taskContext = {}) {
  if (taskContext.shouldPause?.()) return null;
  await ensureNaturalEarthSearchBaseLoaded();
  if (taskContext.shouldPause?.()) return null;

  const shouldTryAdmin2 = isSearchResultRowExplicitAdmin2(row);
  const shouldTryProviderBoundary = isSearchResultRowExplicitProviderBoundary(row);
  const shouldTryAdmin1 = isSearchResultRowExplicitAdmin1(row);
  const shouldTryAdmin0 = isSearchResultRowExplicitAdmin0(row) || (!shouldTryAdmin1 && !shouldTryAdmin2 && !shouldTryProviderBoundary);

  if (shouldTryProviderBoundary) {
    const providerEntry = await findProviderSearchResultEntryForRow(row, taskContext);
    if (providerEntry) return providerEntry;
  }
  if (shouldTryAdmin2) {
    const admin2Entry = await findAdmin2SearchResultEntryForRow(row, taskContext);
    if (admin2Entry) return admin2Entry;
  }
  if (shouldTryAdmin1) {
    const admin1Entry = await findAdmin1SearchResultEntryForRow(row, taskContext);
    if (admin1Entry) return admin1Entry;
  }
  if (shouldTryAdmin0) {
    const admin0Entry = await findAdmin0SearchResultEntryForRow(row, taskContext);
    if (admin0Entry) return admin0Entry;
  }

  const rowKeys = getSearchResultRowEngineMatchKeys(row);
  const countryFeatures = (getNaturalEarthCountryDataset()?.features || []);
  for (const archiveFeature of countryFeatures) {
    const item = createNaturalEarthArchiveItemDefaults("admin_0_countries", archiveFeature);
    const boundarySet = item.boundarySet;
    const features = boundarySet?.features || [];
    for (const feature of features) {
      const featureKeys = getGearBoxFeatureMatchKeys(feature);
      for (const key of rowKeys) {
        if (featureKeys.has(key) && hasDrawableBoundaryFeature(feature)) {
          return { item, boundarySet, feature };
        }
      }
    }
  }

  return null;
}

function createSearchResultValueMatchFromEntry(row, entry, index = 0, layer = null) {
  if (!entry?.feature) return null;
  enrichSearchResultRowFromFeature(row, entry.feature, index);
  const layerSource = layer?.gearBox?.source || {};
  const role = row.role || "context";
  const isFocus = role === "focus";
  const renderAsSearch = shouldRenderSearchLayerAsSearchResult(layer);
  const classes = getGearBoxLayerClasses(layer);
  const valueKey = getActiveGearBoxValueKey(layer);
  const value = getGearBoxRowValue(row, valueKey);
  const valueIsBlank = isGearBoxValueBlank(value);
  const classEntry = valueIsBlank ? null : (getGearBoxClassForValue(value, classes) || classes[0]);
  const searchLikeStyle = getSearchLikeDisplayStyleForRole(layer, role);
  return {
    boundaryKey: row.boundary_key || "",
    featureId: row.feature_id || entry.feature.id || entry.feature.stable_id || row.boundary_key || `search-${index}`,
    stable_id: row.stable_id || entry.feature.stable_id || entry.feature.properties?._ziselinBoundarySetStableId || row.boundary_key || "",
    value,
    numericValue: parseGearBoxNumber(value),
    fill: renderAsSearch || valueIsBlank
      ? searchLikeStyle.fill
      : normalizeGearBoxClassFill(classEntry?.fill || "#d6ecff"),
    outline: renderAsSearch || valueIsBlank
      ? searchLikeStyle.outline
      : getMapSearchSelectedOutlineColor(),
    role,
    source: {
      label: row.source_label || "EarthMap-Suche",
      url: row.source_url || "",
      accessed_at: row.source_accessed_at || "",
      note: row.source_note || layerSource.note || "",
    },
    feature: entry.feature,
  };
}

function scheduleSearchResultLayerHydration(layer, options = {}) {
  if (options.force === true && layer) {
    layer._searchGeometryHydrationQueued = false;
    layer._searchGeometryHydrationPending = false;
    layer._searchHydrationScheduleToken = "";
    layer._searchHydrationActiveToken = "";
    removeEarthMapBackgroundTasksByKeyPrefix([`search-layer-hydrate-${layer.id}`]);
  }
  if (!layer || layer._searchGeometryHydrationPending || layer._searchGeometryHydrationQueued) return;
  const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
  if (!rows.length) return;
  ensureSearchResultTechnicalHeaders(layer);
  const hydrationRevision = (layer._searchHydrationRevision || 0) + 1;
  layer._searchHydrationRevision = hydrationRevision;
  const reloadSerial = Number(options.reloadSerial) || layer._projectDataLayerReloadSerial || 0;
  const scheduleToken = `${reloadSerial || "search"}-${hydrationRevision}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  layer._searchHydrationScheduleToken = scheduleToken;
  layer._searchHydrationScheduledAt = Date.now();
  layer._searchGeometryHydrationQueued = true;
  const delay = Number.isFinite(Number(options.delay)) ? Math.max(0, Number(options.delay)) : 3200;
  window.setTimeout(() => {
    if (layer._searchHydrationScheduleToken !== scheduleToken) return;
    layer._searchHydrationScheduleToken = "";
    if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) {
      layer._searchGeometryHydrationQueued = false;
      return;
    }
    layer._searchGeometryHydrationQueued = false;
    if (layer._searchGeometryHydrationPending) return;
    const activeToken = `${reloadSerial || "search"}-${hydrationRevision}-${Date.now()}`;
    layer._searchHydrationActiveToken = activeToken;
    layer._searchGeometryHydrationPending = true;
    queueEarthMapBackgroundTask(`Suchkarte-Geometrien: ${layer.title || layer.id}`, async (taskContext) => {
    let paused = false;
    try {
      const matches = [];
      const previousDrawableMatches = Array.isArray(layer.valueMatches)
        ? layer.valueMatches.filter((match) => hasDrawableBoundaryFeature(match?.feature))
        : [];
      const mergeWithPreviousDrawableMatches = () => {
        const byKey = new Map();
        const addMatchToIndex = (match) => {
          getSearchResultMatchEngineKeys(match).forEach((key) => {
            if (key && !byKey.has(key)) byKey.set(key, match);
          });
        };
        previousDrawableMatches.forEach((match) => {
          addMatchToIndex(match);
        });
        matches.forEach((match) => {
          addMatchToIndex(match);
        });
        return rows.flatMap((row) => {
          const rowKeys = getSearchResultRowEngineMatchKeys(row);
          for (const key of rowKeys) {
            const match = byKey.get(key);
            if (match) return [match];
          }
          return [];
        });
      };
      layer._searchHydrationLastRunAt = Date.now();
      const commitEvery = rows.length > 300 ? 48 : rows.length > 120 ? 28 : rows.length > 40 ? 12 : 4;
      const yieldEvery = rows.length > 300 ? 12 : rows.length > 120 ? 8 : 4;
      let lastUiCommitAt = 0;
      const commitSearchHydrationProgress = async (index) => {
        layer.valueMatches = mergeWithPreviousDrawableMatches();
        layer.matchPreview = {
          ...(layer.matchPreview || {}),
          headers: layer.table.headers || [],
          rowCount: rows.length,
          matched: layer.valueMatches.length,
          missing: rows
            .filter((candidate) => !layer.valueMatches.some((matchCandidate) => doesSearchResultMatchRow(matchCandidate, candidate)))
            .slice(0, 12)
            .map((candidate) => candidate.boundary_key || candidate.boundary_label || "—"),
          pending: layer.valueMatches.length < rows.length,
        };
        if (index >= 0) {
          layer._searchHydrationLastMatched = layer.valueMatches.length;
          layer._searchHydrationLastMissing = Math.max(0, rows.length - layer.valueMatches.length);
        }
        // Große Such-/Statistikkarten dürfen die MapLibre-Source nicht nach
        // jeder Zeile neu setzen. Wir committen in Paketen und geben der UI
        // dazwischen Luft; so bleibt die Engine auch bei 500+ Werten bedienbar.
        syncMapLibreSearchHighlight({ syncAdmin1: false });
        scheduleGlobeRender();
        await taskContext.yield?.();
      };
      for (let index = 0; index < rows.length; index += 1) {
        if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
        if (layer._searchHydrationRevision !== hydrationRevision) return;
        if (taskContext.shouldPause?.()) {
          paused = true;
          break;
        }
        const row = rows[index];
        const existing = (layer.valueMatches || []).find((match) => (
          doesSearchResultMatchRow(match, row)
          && hasDrawableBoundaryFeature(match?.feature)
        ));
        if (existing) {
          matches.push(existing);
          continue;
        }
        const entry = await findSearchResultBoundaryEntryForRow(row, index, taskContext);
        if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
        if (layer._searchHydrationRevision !== hydrationRevision) return;
        if (taskContext.shouldPause?.()) {
          paused = true;
          break;
        }
        const match = createSearchResultValueMatchFromEntry(row, entry, index, layer);
        if (match) matches.push(match);
        const now = performance.now();
        const shouldCommit = index === rows.length - 1
          || index % commitEvery === commitEvery - 1
          || now - lastUiCommitAt > 420;
        if (shouldCommit) {
          lastUiCommitAt = now;
          await commitSearchHydrationProgress(index);
        } else if (index % yieldEvery === yieldEvery - 1) {
          await taskContext.yield?.();
        }
        if (taskContext.shouldPause?.()) {
          paused = true;
          break;
        }
      }
      if (reloadSerial && layer._projectDataLayerReloadSerial !== reloadSerial) return;
      if (layer._searchHydrationRevision !== hydrationRevision) return;
      layer.valueMatches = paused ? mergeWithPreviousDrawableMatches() : matches.slice();
      layer._searchHydrationLastMatched = layer.valueMatches.length;
      layer._searchHydrationLastMissing = Math.max(0, rows.length - layer.valueMatches.length);
      layer._searchHydrationLastMissingExamples = rows
        .filter((candidate) => !layer.valueMatches.some((matchCandidate) => doesSearchResultMatchRow(matchCandidate, candidate)))
        .slice(0, 8)
        .map((candidate) => candidate.boundary_key || candidate.stable_id || candidate.boundary_label || "—");
      if (!paused && !taskContext.shouldPause?.()) {
        layer.matchPreview = {
          ...(layer.matchPreview || {}),
          headers: layer.table.headers || [],
          rowCount: rows.length,
          matched: layer.valueMatches.length,
          missing: layer._searchHydrationLastMissingExamples,
          pending: false,
        };
        layer.table.raw = serializeDelimitedRows(layer.table.headers || [], rows, layer.table.delimiter || ";");
        syncMapLibreSearchHighlight({ syncAdmin1: false });
        scheduleGlobeRender();
        // Die Geometrien sind Render-Cache, keine dauerhafte Dokumentwahrheit.
        // Persistiert werden nur Tabelle/Metadaten; sanitizeDataLayerForStorage
        // entfernt Features ohnehin. Während der Hydrierung vermeiden wir
        // zusätzliche Storage-Schreiblast.
        if (layer._searchHydrationLastMissing === 0) persistProjects();
        orderMapLibreReadableBoundaryLayers();
      }
    } finally {
      if (layer._searchHydrationActiveToken === activeToken) {
        layer._searchGeometryHydrationPending = false;
        layer._searchHydrationActiveToken = "";
      }
      if (paused && (!reloadSerial || layer._projectDataLayerReloadSerial === reloadSerial)) {
        layer._searchHydrationPausedAt = Date.now();
        scheduleSearchResultLayerHydration(layer, { delay: 900, reloadSerial });
      }
    }
    }, {
      key: `search-layer-hydrate-${layer.id}`,
      priority: 2,
    });
  }, delay);
}

function hydrateVisibleSavedSearchLayers(project = getActiveProject(), options = {}) {
  const layers = (project?.dataLayers || [])
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.origin === "search" && layer.visible !== false);
  if (!layers.length) return false;
  const baseDelay = Number.isFinite(Number(options.delay)) ? Math.max(0, Number(options.delay)) : 220;
  let queued = false;
  layers.forEach((layer, index) => {
    const rows = Array.isArray(layer.table?.rows) ? layer.table.rows : [];
    if (!rows.length) return;
    const drawableMatches = (layer.valueMatches || []).filter((match) => hasDrawableBoundaryFeature(match?.feature));
    const needsHydration = options.force === true
      || drawableMatches.length < rows.length
      || (layer.valueMatches || []).length < rows.length;
    if (!needsHydration) return;
    scheduleSearchResultLayerHydration(layer, {
      force: options.force === true,
      delay: baseDelay + index * 110,
    });
    queued = true;
  });
  return queued;
}

function rehydrateSavedSearchLayers(project = getActiveProject(), options = {}) {
  const layers = (project?.dataLayers || [])
    .filter((layer) => layer?.kind === "gearbox-data-layer" && layer.origin === "search" && layer.visible !== false);
  if (!layers.length) return false;
  let changed = false;
  const hydrateDelay = Number.isFinite(Number(options.hydrateDelay)) ? Number(options.hydrateDelay) : undefined;
  layers.forEach((layer, index) => {
    const hasRows = Array.isArray(layer.table?.rows) && layer.table.rows.length;
    const hasDrawableMatches = (layer.valueMatches || []).some((match) => hasDrawableBoundaryFeature(match?.feature));
    // Start-/Refresh-Regel: gespeicherte Suchkarten dürfen den ersten Globus
    // nicht blockieren. Ihre Geometrien werden deshalb nicht synchron gegen
    // die Boundary-Indizes rekonstruiert, sondern erst im Leerlauf hydratisiert.
    if (hasRows && (
      options.forceHydration === true
      || !hasDrawableMatches
      || (layer.valueMatches || []).length < layer.table.rows.length
    )) {
      scheduleSearchResultLayerHydration(layer, {
        force: options.forceHydration === true,
        delay: Number.isFinite(Number(hydrateDelay)) ? hydrateDelay + index * 110 : undefined,
      });
    } else if (hasDrawableMatches && options.refreshExisting === true) {
      const beforeMatches = Array.isArray(layer.valueMatches) ? layer.valueMatches.length : 0;
      const beforeRaw = layer.table?.raw || "";
      rebuildSearchResultDataLayerMatches(layer);
      changed = changed
        || beforeMatches !== (layer.valueMatches || []).length
        || beforeRaw !== (layer.table?.raw || "");
    }
  });
  if (changed && options.persist !== false) persistProjects();
  syncMapLibreSearchHighlight();
  scheduleGlobeRender();
  return changed;
}

function saveCurrentMapSearchToProject() {
  const highlight = state.mapSearchHighlight;
  if (!highlight || (!highlight.selectedFeatures?.length && !highlight.focusFeatures?.length)) {
    window.alert("Es gibt kein Suchergebnis, das gespeichert werden kann.");
    return;
  }
  const project = ensureActiveProjectForSearchSave();
  if (!project) return;
  const layer = createSearchResultDataLayerFromHighlight(highlight);
  if (!layer) {
    window.alert("Das Suchergebnis konnte nicht als Karte gespeichert werden.");
    return;
  }
  project.dataLayers = Array.isArray(project.dataLayers) ? project.dataLayers : [];
  project.dataLayers.push(layer);
  project.activeLibraryItemId = layer.id;
  state.editorMode = "properties";
  state.previousToolEditorTab = "gearbox";
  state.statisticLayerActiveTab = "properties";
  state.activeEditorChapterKey = "statistic-display";
  persistProjects();
  renderWorkspace();
  renderGlobe();
  syncSaveSearchLayerButton();
  showEarthMapFeedback(`${layer.table.rows.length} Boundaries wurden im Projekt „${project.title || "EarthMap"}“ gespeichert.`);
}

function collectFeatureCoordinates(geojson, coordinates = []) {
  if (!geojson) return coordinates;
  if (geojson.type === "FeatureCollection") {
    (geojson.features || []).forEach((feature) => collectFeatureCoordinates(feature, coordinates));
    return coordinates;
  }
  if (geojson.type === "Feature") {
    collectFeatureCoordinates(geojson.geometry, coordinates);
    return coordinates;
  }
  if (geojson.type === "GeometryCollection") {
    (geojson.geometries || []).forEach((geometry) => collectFeatureCoordinates(geometry, coordinates));
    return coordinates;
  }
  if (geojson.type === "Point" && Array.isArray(geojson.coordinates)) {
    coordinates.push(geojson.coordinates);
    return coordinates;
  }
  if (geojson.type === "MultiPoint" || geojson.type === "LineString") {
    (geojson.coordinates || []).forEach((point) => coordinates.push(point));
    return coordinates;
  }
  if (geojson.type === "MultiLineString" || geojson.type === "Polygon") {
    (geojson.coordinates || []).forEach((ring) => (ring || []).forEach((point) => coordinates.push(point)));
    return coordinates;
  }
  if (geojson.type === "MultiPolygon") {
    (geojson.coordinates || []).forEach((polygon) => {
      (polygon || []).forEach((ring) => (ring || []).forEach((point) => coordinates.push(point)));
    });
  }
  return coordinates;
}

function getGeoJsonCoordinateCenter(geojson) {
  const points = collectFeatureCoordinates(geojson)
    .filter((point) => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]));
  if (!points.length) return null;
  let minLon = Infinity;
  let maxLon = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;
  points.forEach(([lon, lat]) => {
    minLon = Math.min(minLon, lon);
    maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  });
  if (![minLon, maxLon, minLat, maxLat].every(Number.isFinite)) return null;
  return {
    lon: normalizeLongitude((minLon + maxLon) / 2),
    lat: clamp((minLat + maxLat) / 2, -84, 84),
  };
}

function orientGlobeToSearchResult(focusEntries, contextEntries, fallbackEntries) {
  const targetEntry = focusEntries[0] || contextEntries[0] || fallbackEntries[0] || null;
  const center = getGeoJsonCoordinateCenter(targetEntry?.feature);
  if (!center) return;
  // Suchinteraktion: Eine gefundene Fläche muss nach der Suche sichtbar sein.
  // Bei "Texas; Vereinigte Staaten" liegt Texas sonst auf der Rückseite der
  // aktuellen Kugelrotation und wirkt fälschlich wie ein nicht erkannter Fokus.
  if (targetEntry.kind === "provider"
    && (focusEntries[0] === targetEntry || targetEntry.feature.properties?.historicalDate)) {
    const { ring } = collectLargestExteriorRingFromGeometry(targetEntry.feature.geometry);
    if (ring) {
      const { minLon, minLat, maxLon, maxLat } = getRingBounds(ring);
      const { width, height } = getApproxFeaturePixelMetrics({ bbox: [minLon, minLat, maxLon, maxLat] });
      const visibleSize = Math.sqrt(width * height);
      // A focused region must remain visible when selected from the world view.
      // Keep automatic framing below the viewport's regional download threshold.
      const framingLimit = 2 ** (EUROPE_PILOT_BOUNDARY_ZOOM - 0.85);
      if (visibleSize > 0 && visibleSize < 28) {
        globeZoom = Math.max(globeZoom, Math.min(framingLimit, globeZoom * 28 / visibleSize));
      }
    }
  }
  const latitudeLimit = getLatitudeNavigationLimit();
  if (mapLibreEngineState.active) {
    // MapLibre arbeitet mit einem echten Kartenmittelpunkt.
    rotation.lon = center.lon;
    rotation.lat = clamp(center.lat, -latitudeLimit, latitudeLimit);
    syncMapLibreCamera();
    return;
  }
  rotation.lon = -center.lon;
  rotation.lat = clamp(-center.lat, -latitudeLimit, latitudeLimit);
}

function loadCountrySearchOverview() {
  return loadEarthMapScriptAsset(
    "globus-country-search-overview",
    `${EARTHMAP_ENGINE_ADMIN0_BASE}search-overview.js?v=1`,
    () => Boolean(window.GlobusCountrySearchOverview),
  );
}

async function showMapSearchUnionOverview(query, focusExpression, contextExpression, isCurrent) {
  const alias = findExactMapSearchUnionAlias(contextExpression);
  if (!alias?.iso3?.length || alias.requiresTemporalQuery) return;
  if (!mapLibreEngineState.active || getMapLibreZoomFromGlobeZoom() >= MAPLIBRE_FULL_LAND_LOAD_ZOOM) return;
  await Promise.all([loadCountrySearchOverview(), ensureNaturalEarthSearchBaseLoaded()]);
  if (!isCurrent() || getMapLibreZoomFromGlobeZoom() >= MAPLIBRE_FULL_LAND_LOAD_ZOOM) return;
  const overview = window.GlobusCountrySearchOverview;
  if (!overview) return;
  const makeFeature = iso3 => overview[iso3] && ({
    type: "Feature",
    properties: { ADM0_A3: iso3 },
    geometry: overview[iso3],
  });
  const allowed = new Set(getLocalUnionDisplayIso3(alias));
  const features = [...allowed].map(makeFeature);
  if (features.some(feature => !feature)) return;
  const focusQuery = normalizeSearchText(focusExpression);
  const focusMatches = focusQuery
    ? (getNaturalEarthAdmin0EngineIndex()?.chunks || []).filter(entry =>
      getNaturalEarthAdmin0EngineSearchValues(entry).some(value => normalizeSearchText(value) === focusQuery))
    : [];
  if (focusQuery && focusMatches.length !== 1) return;
  const focus = features.find(feature => feature.properties.ADM0_A3 === focusMatches[0]?.country_iso3);
  if (focusQuery && !focus) return;
  const focusFeatures = focus
    ? getMapSearchAssociatedIso3s(focus.properties.ADM0_A3).filter(iso3 => allowed.has(iso3)).map(makeFeature)
    : [];
  if (focusFeatures.some(feature => !feature)) return;
  state.mapSearchHighlight = {
    query,
    overview: true,
    selectedFeatures: features,
    focusFeatures,
  };
  syncSaveSearchLayerButton();
  orientGlobeToSearchResult(focus ? [{ feature: focus }] : [], [], []);
  syncMapLibreSearchHighlight({ syncAdmin1: false });
}

async function applyMapSearchQuery(rawQuery, { allowEuropePilot = true } = {}) {
  const startedAt = performance.now();
  if (isStatisticalMapActive()) {
    state.mapSearchHighlight = null;
    ui.mapSearchOptions?.replaceChildren();
    updateMapSearchAvailability();
    syncMapLibreSearchHighlight();
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
    scheduleGlobeRender();
    return;
  }
  const requestSerial = ++mapSearchRequestSerial;
  const query = String(rawQuery || "").trim();
  if (!query) {
    clearMapSearchHighlight();
    return;
  }
  const hasRelationSeparator = query.includes(";");
  const [focusExpression = "", contextExpression = ""] = hasRelationSeparator
    ? query.split(";")
    : ["", query];
  if (query.indexOf(";") === query.lastIndexOf(";")) {
    void showMapSearchUnionOverview(query, focusExpression.trim(), contextExpression.trim(), () => (
      requestSerial === mapSearchRequestSerial
      && ui.mapSearchInput?.value.trim() === query
      && state.mapSearchHighlight?.query !== query
      && !isStatisticalMapActive()
    )).catch((error) => console.warn("Globus-Suchvorschau konnte nicht geladen werden.", error));
  }

  // Suchsyntax:
  //   links vom Semikolon = Fokus/Hervorhebung (rot)
  //   rechts vom Semikolon = Kontext/Auswahlfläche (creme)
  //   Kommata bleiben innerhalb beider Seiten reine Aufzählungstrenner.
  // Wenn rechts ein Kontext steht, werden linke Fokusobjekte nur dann rot
  // gesetzt, wenn sie zu mindestens einem Kontextobjekt gehören. Dadurch
  // bleibt z. B. "Vereinigtes Königreich; EU" fachlich sichtbar falsch:
  // Die EU wird markiert, das Vereinigte Königreich aber nicht hervorgehoben.
  // Ohne Kontext gibt es keine Ausschlusslogik: Fokusobjekte können dann frei
  // nebeneinander stehen, weil kein fachlicher Bezugsraum ihre Zugehörigkeit
  // einschränkt.
  const contextEntries = await resolveMapSearchTermList(contextExpression, { allowEuropePilot });
  const rawFocusEntries = await resolveMapSearchTermList(focusExpression, { focus: true, contextEntries, allowEuropePilot });
  const focusEntries = rawFocusEntries.filter((entry) => isMapSearchFocusInsideContext(entry, contextEntries));
  const fallbackEntries = !hasRelationSeparator && !contextEntries.length
    ? await resolveMapSearchTermList(query, { allowEuropePilot })
    : [];

  if (requestSerial !== mapSearchRequestSerial) return;

  if (!contextEntries.length && !focusEntries.length && !fallbackEntries.length) {
    state.mapSearchHighlight = null;
    mapLibreEngineState.searchResolveMs = performance.now() - startedAt;
    syncSaveSearchLayerButton();
    ui.mapSearchInput?.classList.add("has-search-error");
    ui.mapSearchInput?.setAttribute("title", "Keine passende Karte im lokalen Natural-Earth-Archiv gefunden.");
    syncMapLibreSearchHighlight();
    void syncMapLibreAdmin1LayerForSearch({ includeViewport: true });
    scheduleGlobeRender();
    return;
  }

  ui.mapSearchInput?.classList.remove("has-search-error");
  ui.mapSearchInput?.removeAttribute("title");
  const previewFocusIso3 = state.mapSearchHighlight?.overview && state.mapSearchHighlight.query === query
    ? getNaturalEarthIso3(state.mapSearchHighlight.focusFeatures[0])
    : "";
  state.mapSearchHighlight = {
    query,
    selectedFeatures: contextEntries.length
      ? contextEntries.flatMap(getMapSearchEntryRenderFeatures)
      : fallbackEntries.flatMap(getMapSearchEntryRenderFeatures),
    focusFeatures: focusEntries.flatMap(entry => getMapSearchFocusRenderFeatures(entry, contextEntries)),
  };
  mapLibreEngineState.searchResolveMs = performance.now() - startedAt;
  syncSaveSearchLayerButton();
  if (!previewFocusIso3 || previewFocusIso3 !== getMapSearchFeatureIso3(focusEntries[0])) {
    orientGlobeToSearchResult(focusEntries, contextEntries, fallbackEntries);
  }
  syncMapLibreSearchHighlight();
  scheduleGlobeRender();
}

function slugifyBoundaryId(value, fallback = "boundary") {
  return String(value || fallback)
    .toLocaleLowerCase("de-DE")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96) || fallback;
}

function getFeatureDisplayName(feature, index) {
  const props = feature?.properties || {};
  return repairLegacyText(
    props.name
    || props.NAME
    || props.Name
    || props.GEN
    || props.label
    || props.WKR_NAME
    || props.wahlkreis_name
    || props.Wahlkreis
    || `Einheit ${index + 1}`,
  );
}

function getFeatureStableId(feature, index, setId) {
  const props = feature?.properties || {};
  return String(
    feature?.id
    || props.id
    || props.ID
    || props.iso_3166_2
    || props.ISO3166_2
    || props.ags
    || props.AGS
    || props.WKR_NR
    || props.wahlkreis_nr
    || `${setId}-${index + 1}`,
  );
}

function getImportedFeatureWikidataId(feature) {
  const props = feature?.properties || {};
  return normalizeWikidataId(
    feature?.wikidata_id
    || feature?.wikidataId
    || props.wikidata_id
    || props.wikidata
    || props.WIKIDATA
    || props.WIKIDATAID
    || props.wikidataid
    || "",
  );
}

function getImportedFeatureIso3(feature) {
  const props = feature?.properties || {};
  return String(
    props.iso3
    || props.ISO3
    || props.ISO_A3
    || props.ADM0_A3
    || props.adm0_a3
    || "",
  ).trim().toUpperCase();
}

function createImportedBoundaryFeature(feature, index, boundarySet) {
  const name = getFeatureDisplayName(feature, index);
  const stableId = String(getFeatureStableId(feature, index, boundarySet.stable_id || boundarySet.id));
  const featureVersionId = feature.version_id || createBoundaryVersionId(stableId, boundarySet.valid_from, boundarySet.valid_to);
  const wikidataId = getImportedFeatureWikidataId(feature);
  const iso3 = getImportedFeatureIso3(feature);
  const matchTokens = [
    stableId,
    featureVersionId,
    name,
    wikidataId,
    iso3,
    feature.properties?.iso_3166_2,
    feature.properties?.ISO3166_2,
    feature.properties?.ags,
    feature.properties?.AGS,
    feature.properties?.WKR_NR,
    feature.properties?.wahlkreis_nr,
  ].map((token) => normalizeSearchText(token)).filter(Boolean);

  return {
    ...feature,
    type: "Feature",
    id: String(feature.id || stableId),
    stable_id: stableId,
    version_id: featureVersionId,
    name,
    wikidata_id: wikidataId,
    identifiers: {
      ...(feature.identifiers || {}),
      ...(iso3 ? { iso3 } : {}),
    },
    names: {
      ...(feature.names || {}),
      de: feature.names?.de || name,
    },
    aliases: Array.isArray(feature.aliases) ? feature.aliases.map(repairLegacyText) : [],
    match_tokens: Array.from(new Set([...(Array.isArray(feature.match_tokens) ? feature.match_tokens.map(repairLegacyText) : []), ...matchTokens])),
    parent_id: feature.parent_id || boundarySet.parent_id || "",
    rank: feature.rank == null || feature.rank === "" ? boundarySet.rank : String(feature.rank),
    sovereignty_status: feature.sovereignty_status || feature.classification?.sovereignty_status || boundarySet.sovereignty_status || "",
    constitutional_status: feature.constitutional_status || feature.classification?.constitutional_status || feature.properties?.constitutional_status || feature.properties?.ziselin_constitutional_status || boundarySet.constitutional_status || "",
    relation_to_parent: feature.relation_to_parent || feature.classification?.relation_to_parent || boundarySet.relation_to_parent || "",
    valid_from: feature.valid_from || boundarySet.valid_from || "",
    valid_to: feature.valid_to || boundarySet.valid_to || null,
    valid_precision: feature.valid_precision || boundarySet.valid_precision || "unknown",
    temporal_status: feature.temporal_status || boundarySet.temporal_status || "undated_reference",
    source_ref: feature.source_ref || boundarySet.source?.label || "",
    geometry: feature.geometry,
    properties: feature.properties || {},
  };
}

function getFileExtension(fileName = "") {
  const match = String(fileName).toLowerCase().match(/\.([a-z0-9]+)$/);
  return match ? match[1] : "";
}

function getXmlChildrenByLocalName(node, localName) {
  return [...(node?.children || [])].filter((child) => child.localName === localName);
}

function getFirstXmlText(node, localName) {
  const match = node?.getElementsByTagNameNS?.("*", localName)?.[0]
    || node?.getElementsByTagName?.(localName)?.[0];
  return repairLegacyText(match?.textContent?.trim() || "");
}

function parseKmlCoordinateText(text) {
  const coordinates = String(text || "")
    .trim()
    .split(/\s+/)
    .map((tuple) => {
      const [lon, lat] = tuple.split(",").map(Number);
      return Number.isFinite(lon) && Number.isFinite(lat) ? [lon, lat] : null;
    })
    .filter(Boolean);
  if (coordinates.length < 3) return [];
  const first = coordinates[0];
  const last = coordinates[coordinates.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) coordinates.push([...first]);
  return coordinates;
}

function parseKmlPolygon(polygonNode) {
  const rings = [];
  const outer = polygonNode.getElementsByTagNameNS("*", "outerBoundaryIs")?.[0]
    || polygonNode.getElementsByTagName("outerBoundaryIs")?.[0];
  const outerCoordinates = outer?.getElementsByTagNameNS?.("*", "coordinates")?.[0]?.textContent
    || outer?.getElementsByTagName?.("coordinates")?.[0]?.textContent
    || "";
  const outerRing = parseKmlCoordinateText(outerCoordinates);
  if (outerRing.length >= 4) rings.push(outerRing);

  const innerBoundaries = [
    ...polygonNode.getElementsByTagNameNS("*", "innerBoundaryIs"),
    ...polygonNode.getElementsByTagName("innerBoundaryIs"),
  ];
  [...new Set(innerBoundaries)].forEach((inner) => {
    const innerCoordinates = inner.getElementsByTagNameNS?.("*", "coordinates")?.[0]?.textContent
      || inner.getElementsByTagName?.("coordinates")?.[0]?.textContent
      || "";
    const innerRing = parseKmlCoordinateText(innerCoordinates);
    if (innerRing.length >= 4) rings.push(innerRing);
  });

  return rings.length ? rings : null;
}

function readKmlExtendedData(placemark) {
  const props = {};
  const dataNodes = [
    ...placemark.getElementsByTagNameNS("*", "Data"),
    ...placemark.getElementsByTagName("Data"),
  ];
  [...new Set(dataNodes)].forEach((dataNode) => {
    const name = dataNode.getAttribute("name");
    const value = getFirstXmlText(dataNode, "value");
    if (name && value) props[name] = value;
  });
  const simpleDataNodes = [
    ...placemark.getElementsByTagNameNS("*", "SimpleData"),
    ...placemark.getElementsByTagName("SimpleData"),
  ];
  [...new Set(simpleDataNodes)].forEach((dataNode) => {
    const name = dataNode.getAttribute("name");
    const value = repairLegacyText(dataNode.textContent?.trim() || "");
    if (name && value) props[name] = value;
  });
  return props;
}

function kmlToGeoJson(kmlText, fileName = "kartensammlung.kml") {
  const parser = new DOMParser();
  const documentXml = parser.parseFromString(kmlText, "application/xml");
  if (documentXml.getElementsByTagName("parsererror").length) {
    throw new Error("Die KML-Datei konnte nicht als XML gelesen werden.");
  }
  const placemarks = [
    ...documentXml.getElementsByTagNameNS("*", "Placemark"),
    ...documentXml.getElementsByTagName("Placemark"),
  ];
  const features = [...new Set(placemarks)].map((placemark, index) => {
    const polygons = [...new Set([
      ...placemark.getElementsByTagNameNS("*", "Polygon"),
      ...placemark.getElementsByTagName("Polygon"),
    ])].map(parseKmlPolygon).filter(Boolean);
    if (!polygons.length) return null;
    const properties = {
      ...readKmlExtendedData(placemark),
      name: getFirstXmlText(placemark, "name") || `Einheit ${index + 1}`,
      description: getFirstXmlText(placemark, "description"),
    };
    return {
      type: "Feature",
      properties,
      geometry: polygons.length === 1
        ? { type: "Polygon", coordinates: polygons[0] }
        : { type: "MultiPolygon", coordinates: polygons },
    };
  }).filter(Boolean);

  return {
    type: "FeatureCollection",
    name: fileName.replace(/\.[^.]+$/, ""),
    features,
  };
}

function findZipEndOfCentralDirectory(view) {
  for (let offset = view.byteLength - 22; offset >= Math.max(0, view.byteLength - 66000); offset -= 1) {
    if (view.getUint32(offset, true) === 0x06054b50) return offset;
  }
  return -1;
}

async function inflateRawZipEntry(bytes) {
  if (!("DecompressionStream" in window)) {
    throw new Error("ZIP/KMZ benötigt Deflate-Dekompression. Dieser Browser unterstützt sie nicht.");
  }
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function extractKmlTextFromKmz(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const decoder = new TextDecoder("utf-8");
  const eocdOffset = findZipEndOfCentralDirectory(view);
  if (eocdOffset < 0) throw new Error("Die KMZ-Datei enthält kein lesbares ZIP-Verzeichnis.");
  const entryCount = view.getUint16(eocdOffset + 10, true);
  let cursor = view.getUint32(eocdOffset + 16, true);

  for (let index = 0; index < entryCount; index += 1) {
    if (view.getUint32(cursor, true) !== 0x02014b50) break;
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const fileNameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);
    const fileName = decoder.decode(new Uint8Array(arrayBuffer, cursor + 46, fileNameLength));
    cursor += 46 + fileNameLength + extraLength + commentLength;
    if (!fileName.toLowerCase().endsWith(".kml")) continue;

    if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) throw new Error("Die KMZ-Datei enthält einen beschädigten KML-Eintrag.");
    const localNameLength = view.getUint16(localHeaderOffset + 26, true);
    const localExtraLength = view.getUint16(localHeaderOffset + 28, true);
    const dataOffset = localHeaderOffset + 30 + localNameLength + localExtraLength;
    const compressed = new Uint8Array(arrayBuffer, dataOffset, compressedSize);
    const data = method === 0 ? compressed : method === 8 ? await inflateRawZipEntry(compressed) : null;
    if (!data) throw new Error(`KMZ-Kompressionsmethode ${method} wird noch nicht unterstützt.`);
    return decoder.decode(data);
  }

  throw new Error("In der KMZ-Datei wurde keine KML-Datei gefunden.");
}

async function readZipEntries(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const utf8Decoder = new TextDecoder("utf-8");
  const eocdOffset = findZipEndOfCentralDirectory(view);
  if (eocdOffset < 0) throw new Error("Die ZIP-Datei enthält kein lesbares ZIP-Verzeichnis.");
  const entryCount = view.getUint16(eocdOffset + 10, true);
  let cursor = view.getUint32(eocdOffset + 16, true);
  const entries = [];

  for (let index = 0; index < entryCount; index += 1) {
    if (view.getUint32(cursor, true) !== 0x02014b50) break;
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const fileNameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);
    const fileName = utf8Decoder.decode(new Uint8Array(arrayBuffer, cursor + 46, fileNameLength));
    cursor += 46 + fileNameLength + extraLength + commentLength;
    if (!fileName || fileName.endsWith("/") || fileName.toLowerCase().startsWith("__macosx/")) continue;

    if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) throw new Error("Die ZIP-Datei enthält einen beschädigten Eintrag.");
    const localNameLength = view.getUint16(localHeaderOffset + 26, true);
    const localExtraLength = view.getUint16(localHeaderOffset + 28, true);
    const dataOffset = localHeaderOffset + 30 + localNameLength + localExtraLength;
    const compressed = new Uint8Array(arrayBuffer, dataOffset, compressedSize);
    const data = method === 0 ? compressed : method === 8 ? await inflateRawZipEntry(compressed) : null;
    if (!data) throw new Error(`ZIP-Kompressionsmethode ${method} wird noch nicht unterstützt.`);
    entries.push({ name: fileName, lowerName: fileName.toLowerCase(), bytes: data });
  }

  return entries;
}

function getZipEntryBaseName(entryName = "") {
  return String(entryName)
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    ?.replace(/\.[^.]+$/, "")
    .toLowerCase() || "";
}

function findMatchingZipEntry(entries, baseName, extension) {
  const suffix = `.${extension.toLowerCase()}`;
  return entries.find((entry) => getZipEntryBaseName(entry.name) === baseName && entry.lowerName.endsWith(suffix))
    || entries.find((entry) => entry.lowerName.endsWith(suffix));
}

function getTextDecoder(label) {
  try {
    return new TextDecoder(label);
  } catch (_) {
    return new TextDecoder("utf-8");
  }
}

function decodeDbfText(bytes) {
  return getTextDecoder("windows-1252").decode(bytes).replace(/\0/g, "").trim();
}

function parseDbfValue(rawValue, field) {
  const value = repairLegacyText(rawValue);
  if (!value) return "";
  if (field.type === "N" || field.type === "F") {
    const numeric = Number(value.replace(",", "."));
    return Number.isFinite(numeric) ? numeric : value;
  }
  if (field.type === "L") {
    if (/^[YyTtJj1]/.test(value)) return true;
    if (/^[NnFf0]/.test(value)) return false;
    return value;
  }
  if (field.type === "D" && /^\d{8}$/.test(value)) {
    return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
  }
  return value;
}

function parseDbf(arrayBuffer) {
  const bytes = arrayBuffer instanceof Uint8Array ? arrayBuffer : new Uint8Array(arrayBuffer);
  if (bytes.length < 33) return [];
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const recordCount = view.getUint32(4, true);
  const headerLength = view.getUint16(8, true);
  const recordLength = view.getUint16(10, true);
  const fields = [];

  for (let offset = 32; offset + 32 <= headerLength && bytes[offset] !== 0x0d; offset += 32) {
    const nameBytes = bytes.slice(offset, offset + 11);
    const nullIndex = nameBytes.indexOf(0);
    const cleanNameBytes = nullIndex >= 0 ? nameBytes.slice(0, nullIndex) : nameBytes;
    const name = decodeDbfText(cleanNameBytes);
    if (!name) continue;
    fields.push({
      name,
      type: String.fromCharCode(bytes[offset + 11] || 67).toUpperCase(),
      length: bytes[offset + 16] || 0,
    });
  }

  const records = [];
  for (let index = 0; index < recordCount; index += 1) {
    const recordOffset = headerLength + index * recordLength;
    if (recordOffset + recordLength > bytes.length) break;
    if (bytes[recordOffset] === 0x2a) {
      records.push(null);
      continue;
    }
    const record = {};
    let fieldOffset = recordOffset + 1;
    fields.forEach((field) => {
      const raw = decodeDbfText(bytes.slice(fieldOffset, fieldOffset + field.length));
      record[field.name] = parseDbfValue(raw, field);
      fieldOffset += field.length;
    });
    records.push(record);
  }
  return records;
}

function signedRingArea(ring) {
  let sum = 0;
  for (let index = 0; index < ring.length - 1; index += 1) {
    const [x1, y1] = ring[index];
    const [x2, y2] = ring[index + 1];
    sum += (x1 * y2) - (x2 * y1);
  }
  return sum / 2;
}

function pointIsInRing(point, ring) {
  const [lon, lat] = point;
  let inside = false;
  for (let index = 0, previousIndex = ring.length - 1; index < ring.length; previousIndex = index, index += 1) {
    const [lonA, latA] = ring[index];
    const [lonB, latB] = ring[previousIndex];
    if (((latA > lat) !== (latB > lat)) && lon < ((lonB - lonA) * (lat - latA)) / ((latB - latA) || Number.EPSILON) + lonA) {
      inside = !inside;
    }
  }
  return inside;
}

function closeShapefileRing(ring) {
  const clean = ring.filter(([lon, lat]) => Number.isFinite(lon) && Number.isFinite(lat));
  if (clean.length < 3) return [];
  const first = clean[0];
  const last = clean[clean.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) clean.push([...first]);
  return clean.length >= 4 ? clean : [];
}

function shapefileRingsToGeometry(rings) {
  const normalizedRings = rings.map(closeShapefileRing).filter((ring) => ring.length >= 4);
  if (!normalizedRings.length) return null;
  const ringInfos = normalizedRings.map((ring) => ({ ring, area: signedRingArea(ring), holes: [] }));
  const hasClockwiseOuterRings = ringInfos.some((info) => info.area < 0);
  const outers = ringInfos.filter((info) => (hasClockwiseOuterRings ? info.area < 0 : info.area > 0));
  const holes = ringInfos.filter((info) => !outers.includes(info));

  // Shapefiles kodieren Polygonteile meist über Ringrichtung: Außenringe
  // clockwise, Löcher counter-clockwise. Wir erhalten diese fachliche Ebene,
  // fallen aber auf getrennte Polygone zurück, falls ein Datensatz diese
  // Konvention nicht sauber einhält.
  if (!outers.length) {
    const polygons = normalizedRings.map((ring) => [ring]);
    return polygons.length === 1
      ? { type: "Polygon", coordinates: polygons[0] }
      : { type: "MultiPolygon", coordinates: polygons };
  }

  holes.forEach((hole) => {
    const samplePoint = hole.ring[0];
    const target = outers.find((outer) => pointIsInRing(samplePoint, outer.ring));
    if (target) target.holes.push(hole.ring);
    else outers.push({ ring: hole.ring, area: hole.area, holes: [] });
  });

  const polygons = outers.map((outer) => [outer.ring, ...outer.holes]);
  return polygons.length === 1
    ? { type: "Polygon", coordinates: polygons[0] }
    : { type: "MultiPolygon", coordinates: polygons };
}

function parseShpPolygonRecord(view, offset, contentBytes) {
  if (contentBytes < 44) return null;
  const shapeType = view.getInt32(offset, true);
  if (shapeType === 0) return null;
  if (![5, 15, 25].includes(shapeType)) return null;
  const numParts = view.getInt32(offset + 36, true);
  const numPoints = view.getInt32(offset + 40, true);
  if (numParts <= 0 || numPoints <= 0) return null;
  const partsOffset = offset + 44;
  const pointsOffset = partsOffset + numParts * 4;
  if (pointsOffset + numPoints * 16 > offset + contentBytes) return null;
  const parts = [];
  for (let partIndex = 0; partIndex < numParts; partIndex += 1) {
    parts.push(view.getInt32(partsOffset + partIndex * 4, true));
  }
  parts.push(numPoints);

  const rings = [];
  for (let partIndex = 0; partIndex < numParts; partIndex += 1) {
    const start = parts[partIndex];
    const end = parts[partIndex + 1];
    const ring = [];
    for (let pointIndex = start; pointIndex < end; pointIndex += 1) {
      const pointOffset = pointsOffset + pointIndex * 16;
      ring.push([view.getFloat64(pointOffset, true), view.getFloat64(pointOffset + 8, true)]);
    }
    if (ring.length >= 3) rings.push(ring);
  }
  return shapefileRingsToGeometry(rings);
}

function parseShpToGeoJson(shpBytes, dbfRecords = [], fileName = "kartensammlung.shp") {
  const bytes = shpBytes instanceof Uint8Array ? shpBytes : new Uint8Array(shpBytes);
  if (bytes.length < 100) throw new Error("Die SHP-Datei ist zu klein oder beschädigt.");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getInt32(0, false) !== 9994) throw new Error("Die Datei ist keine gültige ESRI-Shapefile-Geometriedatei.");
  const mainShapeType = view.getInt32(32, true);
  if (![5, 15, 25].includes(mainShapeType)) {
    throw new Error("Der erste Shapefile-Import unterstützt derzeit Polygon-Shapefiles. Punkte und Linien folgen später.");
  }

  const features = [];
  let cursor = 100;
  let recordIndex = 0;
  while (cursor + 8 <= bytes.length) {
    const contentBytes = view.getInt32(cursor + 4, false) * 2;
    const contentOffset = cursor + 8;
    if (contentBytes <= 0 || contentOffset + contentBytes > bytes.length) break;
    const geometry = parseShpPolygonRecord(view, contentOffset, contentBytes);
    if (geometry) {
      const properties = dbfRecords[recordIndex] || {};
      features.push({
        type: "Feature",
        properties,
        geometry,
      });
    }
    recordIndex += 1;
    cursor = contentOffset + contentBytes;
  }

  return {
    type: "FeatureCollection",
    name: fileName.replace(/\.[^.]+$/, ""),
    features,
  };
}

function shapefileProjectionIsSupported(prjText = "") {
  if (!prjText.trim()) return true;
  const normalized = prjText
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, " ");
  return normalized.includes("WGS 1984")
    || normalized.includes("WGS 84")
    || normalized.includes("EPSG 4326")
    || normalized.includes("CRS84")
    || normalized.includes("GCS WGS 1984");
}

async function shapefileZipToGeoJson(arrayBuffer, fileName = "kartensammlung.zip") {
  const entries = await readZipEntries(arrayBuffer);
  const shpEntry = entries.find((entry) => entry.lowerName.endsWith(".shp"));
  if (!shpEntry) throw new Error("Im ZIP wurde keine .shp-Datei gefunden.");
  const baseName = getZipEntryBaseName(shpEntry.name);
  const dbfEntry = findMatchingZipEntry(entries, baseName, "dbf");
  const prjEntry = findMatchingZipEntry(entries, baseName, "prj");
  const cpgEntry = findMatchingZipEntry(entries, baseName, "cpg");
  const prjText = prjEntry ? new TextDecoder("utf-8").decode(prjEntry.bytes) : "";
  if (prjText && !shapefileProjectionIsSupported(prjText)) {
    throw new Error("Dieses Shapefile nutzt offenbar nicht WGS84/EPSG:4326. EarthMap importiert es erst, wenn eine Reprojektion ergänzt ist.");
  }
  const dbfRecords = dbfEntry ? parseDbf(dbfEntry.bytes) : [];
  const geoJson = parseShpToGeoJson(shpEntry.bytes, dbfRecords, shpEntry.name || fileName);
  geoJson.name = fileName.replace(/\.[^.]+$/, "");
  geoJson.ziselinImport = {
    format: "ESRI Shapefile",
    sourceFile: fileName,
    shpFile: shpEntry.name,
    dbfFile: dbfEntry?.name || "",
    prjFile: prjEntry?.name || "",
    cpgFile: cpgEntry?.name || "",
    projection: prjText ? "WGS84/CRS84 erkannt" : "keine .prj-Datei im ZIP; Koordinaten als WGS84 interpretiert",
  };
  return geoJson;
}

async function readBoundaryImportFile(file) {
  const extension = getFileExtension(file.name);
  if (extension === "kml") {
    return normalizeImportedBoundarySet(kmlToGeoJson(await file.text(), file.name), file.name);
  }
  if (extension === "kmz") {
    const kmlText = await extractKmlTextFromKmz(await file.arrayBuffer());
    return normalizeImportedBoundarySet(kmlToGeoJson(kmlText, file.name), file.name);
  }
  if (extension === "zip") {
    return normalizeImportedBoundarySet(await shapefileZipToGeoJson(await file.arrayBuffer(), file.name), file.name);
  }
  if (extension === "shp") {
    throw new Error("Bitte Shapefiles als ZIP importieren, damit .shp, .dbf und .prj gemeinsam erhalten bleiben.");
  }
  const raw = JSON.parse(await file.text());
  return normalizeImportedBoundarySet(raw, file.name);
}

function createInternalLicenseMetadata() {
  return {
    id: "unknown-internal-use-only",
    label: "Lizenz ungeklärt · nur intern nutzbar",
    url: "",
    detail: "Die Lizenz wurde beim Import nicht eindeutig erkannt. Vor Veröffentlichung oder Weitergabe muss sie geprüft werden.",
    source: "",
    compatibility: {
      wikimedia: false,
      openstreetmap: false,
      commercial_use: false,
      share_alike_required: false,
      attribution_required: true,
    },
  };
}

function geoJsonToFeatureCollection(raw, fileName = "kartensammlung.geojson") {
  const baseName = fileName.replace(/\.[^.]+$/, "") || "GeoJSON";
  if (raw?.type === "FeatureCollection" && Array.isArray(raw.features)) {
    return {
      ...raw,
      features: raw.features.filter((feature) => feature?.type === "Feature" && feature.geometry),
    };
  }
  if (raw?.type === "Feature" && raw.geometry) {
    return {
      type: "FeatureCollection",
      name: raw.properties?.name || raw.properties?.NAME || baseName,
      ziselinImport: raw.ziselinImport,
      features: [raw],
    };
  }
  if (raw?.type === "GeometryCollection" && Array.isArray(raw.geometries)) {
    return {
      type: "FeatureCollection",
      name: raw.name || baseName,
      ziselinImport: raw.ziselinImport,
      features: raw.geometries
        .filter(Boolean)
        .map((geometry, index) => ({
          type: "Feature",
          properties: { name: `${baseName} ${index + 1}` },
          geometry,
        })),
    };
  }
  const geometryTypes = new Set(["Point", "MultiPoint", "LineString", "MultiLineString", "Polygon", "MultiPolygon"]);
  if (geometryTypes.has(raw?.type)) {
    return {
      type: "FeatureCollection",
      name: raw.name || baseName,
      ziselinImport: raw.ziselinImport,
      features: [{
        type: "Feature",
        properties: { name: raw.name || baseName },
        geometry: raw,
      }],
    };
  }
  if (Array.isArray(raw)) {
    const features = raw
      .flatMap((entry, index) => {
        const normalizedEntry = entry && typeof entry === "object"
          ? geoJsonToFeatureCollection({ ...entry, name: entry.name || `${baseName} ${index + 1}` }, fileName)
          : null;
        return normalizedEntry?.features || [];
      })
      .filter(Boolean);
    return { type: "FeatureCollection", name: baseName, features };
  }
  return null;
}

function normalizeImportedBoundarySet(raw, fileName = "kartensammlung.geojson") {
  if (!raw || typeof raw !== "object") throw new Error("Die Datei enthält kein lesbares JSON-Objekt.");
  if (raw.schema === EARTHMAP_BOUNDARY_SET_SCHEMA && Array.isArray(raw.features)) {
    const stableId = raw.stable_id || raw.id || slugifyBoundaryId(raw.title || fileName.replace(/\.[^.]+$/, "") || "boundary-set");
    const validFrom = raw.valid_from || "";
    const validTo = raw.valid_to || null;
    const boundarySet = {
      ...raw,
      schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
      id: raw.id || stableId,
      stable_id: stableId,
      version_id: raw.version_id || createBoundaryVersionId(stableId, validFrom, validTo),
      title: repairLegacyText(raw.title || fileName.replace(/\.[^.]+$/, "") || "Importierte komplexe Karte"),
      provider: repairLegacyText(raw.provider || "manual-import"),
      review_status: raw.review_status || "imported",
      boundary_type: raw.boundary_type || "unknown",
      constitutional_status: raw.constitutional_status || raw.classification?.constitutional_status || "",
      valid_from: validFrom,
      valid_to: validTo,
      valid_precision: raw.valid_precision || "unknown",
      temporal_status: raw.temporal_status || (validFrom || validTo ? "historical" : "undated_reference"),
      data_binding: {
        ...createBoundaryDataBindingDefaults(),
        ...(raw.data_binding || {}),
      },
      source: raw.source || {
        label: "Importiertes Ziselin-Boundary-Set",
        url: "",
        accessed_at: new Date().toISOString(),
      },
      license: raw.license || createInternalLicenseMetadata(),
      wikidata_id: normalizeWikidataId(raw.wikidata_id || raw.wikidataId || ""),
      features: [],
    };
    boundarySet.features = raw.features
      .filter((feature) => feature?.geometry)
      .map((feature, index) => createImportedBoundaryFeature(feature, index, boundarySet));
    return boundarySet;
  }

  const geoJson = geoJsonToFeatureCollection(raw, fileName);
  if (!geoJson || !Array.isArray(geoJson.features)) {
    throw new Error("Bitte gültiges GeoJSON oder ein Ziselin-Boundary-Set-v1 importieren.");
  }

  const baseName = fileName.replace(/\.[^.]+$/, "");
  const setId = `import-${slugifyBoundaryId(baseName)}-${Date.now()}`;
  const stableId = `manual:${slugifyBoundaryId(baseName || "boundary-set")}`;
  const importedAt = new Date().toISOString();
  const importMetadata = geoJson.ziselinImport || raw.ziselinImport || {};
  const validFrom = importMetadata.valid_from || importMetadata.validFrom || "";
  const validTo = importMetadata.valid_to || importMetadata.validTo || null;
  const sourceFormat = repairLegacyText(importMetadata.format || "GeoJSON");
  const boundarySet = {
    schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
    id: setId,
    stable_id: stableId,
    version_id: createBoundaryVersionId(stableId, validFrom, validTo),
    title: repairLegacyText(baseName || "Importierte komplexe Karte"),
    description: `Aus ${sourceFormat} importierte komplexe Karte. Metadaten, Lizenz und Wikidata-IDs sollten im nächsten Schritt geprüft und ergänzt werden.`,
    provider: "manual-import",
    provider_boundary_id: "",
    wikidata_id: normalizeWikidataId(raw.wikidata_id || raw.wikidataId || raw.properties?.wikidata_id || raw.properties?.WIKIDATA || ""),
    boundary_type: "unknown",
    constitutional_status: importMetadata.constitutional_status || "",
    country_iso3: "",
    admin_level: "",
    year_represented: "",
    valid_from: validFrom,
    valid_to: validTo,
    valid_precision: importMetadata.valid_precision || "unknown",
    temporal_status: importMetadata.temporal_status || (validFrom || validTo ? "historical" : "undated_reference"),
    temporal_note: "Beim Import automatisch angelegt. Der Gültigkeitszeitraum muss fachlich geprüft und gegebenenfalls präzisiert werden.",
    data_binding: createBoundaryDataBindingDefaults(),
    source: {
      label: repairLegacyText(importMetadata.source_label || importMetadata.sourceLabel || `Manueller ${sourceFormat}-Import`),
      url: importMetadata.source_url || importMetadata.sourceUrl || "",
      accessed_at: importedAt,
      source_data_update_date: importMetadata.source_data_update_date || importMetadata.sourceDataUpdateDate || "",
      build_date: importMetadata.build_date || importMetadata.buildDate || "",
    },
    license: {
      ...createInternalLicenseMetadata(),
      ...(importMetadata.license || {}),
    },
    review_status: "imported",
    features: [],
  };
  boundarySet.features = geoJson.features
    .filter((feature) => feature?.geometry)
    .map((feature, index) => createImportedBoundaryFeature({
      ...feature,
      properties: {
        ...(feature.properties || {}),
        ...(importMetadata.format ? { ziselin_import_format: importMetadata.format } : {}),
      },
    }, index, boundarySet));
  return boundarySet;
}

function createBoundaryCollectionItem(boundarySet, fileName = "") {
  const featureCount = boundarySet.features?.length || boundarySet.geometryStorage?.featureCount || 0;
  return normalizeLibraryItem({
    id: `collection-${slugifyBoundaryId(boundarySet.id || boundarySet.title || fileName)}-${Date.now()}`,
    kind: "boundary-collection",
    name: repairLegacyText(boundarySet.title || fileName || "komplexe Karte"),
    source: repairLegacyText(boundarySet.source?.label || boundarySet.provider || "Import"),
    iso3: boundarySet.country_iso3 || "",
    wikidataId: normalizeWikidataId(boundarySet.wikidata_id || ""),
    adminLevel: repairLegacyText(boundarySet.admin_level || boundarySet.boundary_type || "Boundary-Set"),
    detail: `${featureCount} Einheiten`,
    license: repairLegacyText(boundarySet.license?.label || "Lizenz ungeklärt"),
    sourceUrl: boundarySet.source?.url || "",
    temporalCoverage: {
      label: [boundarySet.valid_from ? `seit ${boundarySet.valid_from}` : "", boundarySet.valid_to ? `bis ${boundarySet.valid_to}` : ""].filter(Boolean).join(" · ") || boundarySet.year_represented || "Gültigkeit nicht geprüft",
      from: boundarySet.valid_from || "",
      to: boundarySet.valid_to || "",
    },
    display: {
      visible: true,
      color: "#d9dc8c",
      outlineColor: DEFAULT_LAYER_OUTLINE_COLOR,
    },
    geometryRef: {
      provider: "ziselin-geo-archive",
      schema: EARTHMAP_BOUNDARY_SET_SCHEMA,
      boundarySetId: boundarySet.id,
    },
    boundarySet,
  });
}

async function importBoundarySetFile(file) {
  try {
    const boundarySet = await readBoundaryImportFile(file);
    if (!boundarySet.features.length) throw new Error("Die komplexe Karte enthält keine importierbaren Geometrien.");
    state.pendingBoundarySetImport = {
      fileName: file.name,
      importedAt: new Date().toISOString(),
      boundarySet,
    };
    renderCollectionImportEditor();
    setEditorTab("collections");
  } catch (error) {
    console.error("Komplexe Karte konnte nicht geladen werden.", error);
    window.alert(`Komplexe Karte konnte nicht geladen werden: ${error?.message || "unbekannter Fehler"}`);
  }
}

async function openBoundarySetImportFolderPicker() {
  if (window.showOpenFilePicker) {
    try {
      const [handle] = await window.showOpenFilePicker({
        id: "earthmap-imports",
        multiple: false,
        excludeAcceptAllOption: false,
        types: [{
          description: "EarthMap Kartenimporte",
          accept: {
            "application/geo+json": [".geojson"],
            "application/json": [".json"],
            "application/vnd.google-earth.kml+xml": [".kml"],
            "application/vnd.google-earth.kmz": [".kmz"],
            "application/zip": [".zip"],
          },
        }],
      });
      if (!handle) return;
      await importBoundarySetFile(await handle.getFile());
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
      console.warn("EarthMap Importordner-Picker konnte nicht geöffnet werden.", error);
    }
  }
  ui.boundarySetImportInput?.click();
}

async function addPendingBoundarySetToProject() {
  const project = getActiveProject();
  const folder = getLibraryFolder(project, "boundary-collections");
  if (!project || !folder) {
    window.alert("Bitte zuerst ein Earth-Map-Projekt anlegen oder aktivieren.");
    return;
  }
  const pending = state.pendingBoundarySetImport;
  if (!pending?.boundarySet) {
    window.alert("Bitte zuerst eine komplexe Karte importieren.");
    return;
  }
  try {
    const boundarySet = pending.boundarySet;
    const geometryStorage = await saveBoundarySetFeaturesToArchive(boundarySet);
    const lightweightBoundarySet = {
      ...boundarySet,
      geometryStorage,
      features: [],
    };
    const item = createBoundaryCollectionItem(lightweightBoundarySet, pending.fileName);
    folder.items.push(item);
    project.activeLibraryItemId = item.id;
    state.openFolderBrowserMenuId = null;
    if (!persistProjects()) {
      folder.items = folder.items.filter((candidate) => candidate.id !== item.id);
      project.activeLibraryItemId = "";
      throw new Error("Die Metadaten konnten nicht im Browser-Projektindex gespeichert werden. Die Geometrien liegen bereits im EarthMap-Archiv; bitte Projektindex prüfen.");
    }
    state.pendingBoundarySetImport = null;
    renderWorkspace();
    requestPreviewDataLayerSync();
    openLibraryItemEditor(item);
  } catch (error) {
    console.error("Komplexe Karte konnte nicht übernommen werden.", error);
    window.alert(`Komplexe Karte konnte nicht übernommen werden: ${error?.message || "unbekannter Fehler"}`);
  }
}

function createLayerItemFromSearchResult(result) {
  const isNaturalEarth = result.source === "Natural Earth";
  const dataset = getNaturalEarthCountryDataset();
  const detail = result.datasetDetail || dataset.detail;
  return normalizeLibraryItem({
    id: `layer-${result.source.toLowerCase().replace(/\W+/g, "-")}-${result.iso3 || result.id}-${Date.now()}`,
    kind: "boundary-map",
    name: result.name,
    source: result.source,
    iso3: result.iso3,
    wikidataId: normalizeWikidataId(result.wikidataId || ""),
    adminLevel: result.level,
    detail: result.detail,
    license: result.license,
    sourceUrl: isNaturalEarth ? (result.datasetUrl || dataset.sourceUrl) : "",
    temporalCoverage: {
      label: "gegenwärtige Natural-Earth-Grundkarte",
      from: "",
      to: "",
    },
    display: {
      visible: true,
      color: DEFAULT_LAYER_FILL_COLOR,
      outlineColor: DEFAULT_LAYER_OUTLINE_COLOR,
    },
    geometryRef: isNaturalEarth
      ? { provider: "natural-earth", detail, dataset: "admin_0_countries", iso3: result.iso3 }
      : null,
  });
}

async function addBoundaryLayerFromSearchResult(result) {
  const project = getActiveProject();
  const folder = getLibraryFolder(project, "boundary-maps");
  if (!project || !folder) return;
  if (result.source === "Natural Earth" && result.stableId) {
    const entry = getNaturalEarthAdmin0EngineEntryByArchiveKey(result.stableId);
    if (entry) await loadNaturalEarthAdmin0EngineFeature(entry);
  }
  const item = createLayerItemFromSearchResult(result);
  const duplicate = getLibraryFolderItems(folder).find((candidate) => (
    candidate.source === item.source
    && candidate.iso3 === item.iso3
    && candidate.adminLevel === item.adminLevel
    && candidate.detail === item.detail
  ));
  const activeItem = duplicate || item;
  if (!duplicate) folder.items.push(item);
  project.activeLibraryItemId = activeItem.id;
  persistProjects();
  renderWorkspace();
  requestPreviewDataLayerSync();
  openLibraryItemEditor(activeItem);
}

function createBoundarySearchCard(result) {
  const card = document.createElement("article");
  card.className = "search-result-card";
  const head = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = result.name;
  const meta = document.createElement("span");
  meta.textContent = `${result.source} · ${result.level} · ${result.detail}`;
  head.append(title, meta);

  const license = document.createElement("p");
  license.textContent = `Lizenz/Status: ${result.license} · ${result.importStatus}`;

  const action = document.createElement("button");
  action.type = "button";
  action.className = "secondary-button";
  action.textContent = "Hinzufügen";
  action.title = result.apiUrl || "In die Projektbibliothek übernehmen.";
  action.addEventListener("click", () => { void addBoundaryLayerFromSearchResult(result); });

  card.append(head, license, action);
  return card;
}

async function renderBoundarySearchResults() {
  const query = ui.boundarySearchInput?.value?.trim() || "";
  const useNaturalEarth = Boolean(document.getElementById("sourceNaturalEarth")?.checked);
  if (!query) {
    const note = document.createElement("p");
    note.className = "empty-state";
    note.textContent = "Bitte Suchbegriff eingeben.";
    ui.boundarySearchResults.replaceChildren(note);
    return;
  }

  if (useNaturalEarth) await ensureNaturalEarthSearchBaseLoaded();
  const results = useNaturalEarth ? searchNaturalEarthCountries(query) : [];
  if (!results.length) {
    const note = document.createElement("p");
    note.className = "empty-state";
    note.textContent = "Keine Natural-Earth-Treffer gefunden. Tipp: Auch ISO-3-Codes wie DEU, FRA oder BRA funktionieren.";
    ui.boundarySearchResults.replaceChildren(note);
    return;
  }

  ui.boundarySearchResults.replaceChildren(...results.map(createBoundarySearchCard));
}

ui.menuButton.addEventListener("click", () => setMenuOpen(ui.menuButton.getAttribute("aria-expanded") !== "true"));
ui.menuCloseButton.addEventListener("click", () => setMenuOpen(false));
ui.menuOverlay.addEventListener("click", () => setMenuOpen(false));
ui.themeToggleButton?.addEventListener("click", toggleTheme);
ui.saveSearchLayerButton?.addEventListener("click", saveCurrentMapSearchToProject);
ui.exportProjectButton?.addEventListener("click", (event) => {
  event.stopPropagation();
  setExportMenuOpen(ui.exportProjectButton.getAttribute("aria-expanded") !== "true");
});
ui.exportMenu?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-export-format]") : null;
  if (!button) return;
  handleExportFormat(button.dataset.exportFormat);
});
let viewDrawerDrag = null;
ui.viewToolsDrawerTab?.addEventListener("pointerdown", (event) => {
  viewDrawerDrag = {
    pointerId: event.pointerId,
    startY: event.clientY,
    moved: false,
  };
  ui.viewToolsDrawerTab.setPointerCapture?.(event.pointerId);
});
ui.viewToolsDrawerTab?.addEventListener("pointermove", (event) => {
  if (!viewDrawerDrag || viewDrawerDrag.pointerId !== event.pointerId) return;
  const deltaY = event.clientY - viewDrawerDrag.startY;
  if (Math.abs(deltaY) < 10) return;
  viewDrawerDrag.moved = true;
  if (deltaY < -18) setViewToolsDrawerOpen(true);
  if (deltaY > 18) setViewToolsDrawerOpen(false);
});
ui.viewToolsDrawerTab?.addEventListener("pointerup", (event) => {
  if (!viewDrawerDrag || viewDrawerDrag.pointerId !== event.pointerId) return;
  const wasDrag = viewDrawerDrag.moved;
  viewDrawerDrag = null;
  if (!wasDrag) setViewToolsDrawerOpen(!state.viewToolsDrawerOpen);
});
ui.viewToolsDrawerTab?.addEventListener("pointercancel", () => {
  viewDrawerDrag = null;
});
ui.graticuleToggle?.addEventListener("click", () => setGraticuleVisible(state.showGraticule !== true));
ui.reliefToggle?.addEventListener("click", () => {
  showTerrainRelief = !showTerrainRelief;
  syncViewToolsControls();
  syncMapLibreRelief();
});
ui.admin1Toggle?.addEventListener("click", () => setAdmin1BoundariesVisible(state.showAdmin1Boundaries !== true));
ui.projectionToggle?.addEventListener("click", toggleMapProjectionMode);

function toggleDiagnosticsConsole(kind) {
  if (kind === "engine") state.engineDiagnosticsCollapsed = !state.engineDiagnosticsCollapsed;
  if (kind === "harmony") state.harmonyDiagnosticsCollapsed = !state.harmonyDiagnosticsCollapsed;
  renderMapEngineDiagnostics();
}

ui.mapDiagnosticsStack?.addEventListener("pointerdown", (event) => {
  const diagnosticsToggle = event.target instanceof Element
    ? event.target.closest("[data-diagnostics-toggle]")
    : null;
  if (!diagnosticsToggle) return;
  event.preventDefault();
  event.stopPropagation();
  toggleDiagnosticsConsole(diagnosticsToggle.dataset.diagnosticsToggle);
});
ui.mapDiagnosticsStack?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("[data-diagnostics-toggle]")) {
    event.preventDefault();
    event.stopPropagation();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
    setExportMenuOpen(false);
    setViewToolsDrawerOpen(false);
    setBrowserActionsMenuOpen(false);
    if (state.openLayerBrowserMenuId) {
      state.openLayerBrowserMenuId = null;
      resetLayerDeleteHold();
      renderProjectBrowser();
    }
    if (state.openProjectBrowserMenuId) {
      state.openProjectBrowserMenuId = null;
      resetProjectDeleteHold();
      renderProjectBrowser();
    }
    if (state.openFolderBrowserMenuId) {
      state.openFolderBrowserMenuId = null;
      renderProjectBrowser();
    }
  }
});
document.addEventListener("click", (event) => {
  const diagnosticsToggle = event.target instanceof Element
    ? event.target.closest("[data-diagnostics-toggle]")
    : null;
  if (diagnosticsToggle) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  if (event.target instanceof Element && event.target.closest(".earthmap-diagnostics-stack")) return;
  if (event.target instanceof Element && event.target.closest(".export-control")) return;
  if (event.target instanceof Element && event.target.closest(".app-view-drawer")) return;
  if (event.target instanceof Element && event.target.closest(".project-card-menu-shell")) return;
  if (event.target instanceof Element && event.target.closest(".layer-row-menu-shell")) return;
  if (event.target instanceof Element && event.target.closest(".browser-actions-menu-shell")) return;
  if (event.target instanceof Element && event.target.closest(".earthmap-search-wrap")) return;
  setExportMenuOpen(false);
  setViewToolsDrawerOpen(false);
  setMapSearchInfoOpen(false);
  setBrowserActionsMenuOpen(false);
  if (state.openLayerBrowserMenuId) {
    state.openLayerBrowserMenuId = null;
    resetLayerDeleteHold();
    renderProjectBrowser();
  }
  if (state.openProjectBrowserMenuId) {
    state.openProjectBrowserMenuId = null;
    resetProjectDeleteHold();
    renderProjectBrowser();
  }
  if (state.openFolderBrowserMenuId) {
    state.openFolderBrowserMenuId = null;
    renderProjectBrowser();
  }
});

ui.editorBackButton?.addEventListener("click", () => {
  if (state.editorMode === "tool" && state.activeEditorTab === "gearbox" && state.gearBoxModeAction) {
    state.gearBoxModeAction = null;
    ensureGearBoxDraft().activeTab = "editor";
    setEditorTab("gearbox", { mode: "tool" });
    renderGearBoxPanel();
    return;
  }
  setEditorTab(normalizeToolEditorTab(state.previousToolEditorTab), { mode: "tool" });
});

ui.gearBoxCreateButton?.addEventListener("click", () => {
  state.gearBoxModeAction = "create";
  state.gearBoxWorkSource = "create";
  ensureGearBoxDraft().activeTab = "editor";
  renderEditorTabs();
  renderGearBoxPanel();
  updateEditorModeView();
});
ui.gearBoxGenerateButton?.addEventListener("click", () => {
  state.gearBoxModeAction = "generate";
  state.gearBoxWorkSource = "generate";
  ensureGearBoxDraft().activeTab = "editor";
  renderEditorTabs();
  renderGearBoxPanel();
  updateEditorModeView();
});
ui.gearBoxCsvCodeButton?.addEventListener("click", () => {
  state.gearBoxModeAction = "work";
  ensureGearBoxDraft().activeTab = "csv";
  renderEditorTabs();
  renderGearBoxPanel();
  updateEditorModeView();
});
ui.gearBoxCsvFileInput?.addEventListener("change", async () => {
  const file = ui.gearBoxCsvFileInput.files?.[0];
  ui.gearBoxCsvFileInput.value = "";
  if (!file) return;
  const draft = ensureGearBoxDraft();
  const extension = getFileExtension(file.name);
  const text = await file.text();
  if (extension === "json") {
    const parsed = JSON.parse(text);
    if (parsed?.schema === EARTHMAP_GEARBOX_SCHEMA) {
      draft.title = repairLegacyText(parsed.title || draft.title);
      draft.targetBoundarySetVersionId = parsed.target_boundary_set?.version_id || draft.targetBoundarySetVersionId;
      draft.delimiter = parsed.input?.delimiter || draft.delimiter;
      draft.hasHeader = parsed.input?.has_header !== false;
      draft.tableKey = parsed.join?.table_key || draft.tableKey;
      draft.boundaryKey = parsed.join?.boundary_key || draft.boundaryKey;
      draft.valueKey = parsed.values?.[0]?.table_key || draft.valueKey;
      draft.valueType = parsed.values?.[0]?.type || draft.valueType;
      draft.valueUnit = parsed.values?.[0]?.unit || draft.valueUnit;
      draft.sourceLabel = parsed.source?.label || draft.sourceLabel;
      draft.sourceUrl = parsed.source?.url || draft.sourceUrl;
    } else {
      draft.csvCode = text;
    }
  } else {
    draft.delimiter = extension === "tsv" ? "\t" : draft.delimiter || ";";
    draft.csvCode = text;
  }
  draft.activeTab = "csv";
  state.gearBoxModeAction = "work";
  evaluateGearBoxDraft(draft);
  renderEditorTabs();
  renderGearBoxPanel();
  updateEditorModeView();
});

ui.boundarySearchButton?.addEventListener("click", renderBoundarySearchResults);
ui.boundarySearchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") renderBoundarySearchResults();
});
function setMapSearchInfoOpen(open) {
  ui.mapSearchInfoPopup?.toggleAttribute("hidden", !open);
  ui.mapSearchInfoButton?.setAttribute("aria-expanded", open ? "true" : "false");
}

ui.mapSearchInfoButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  setMapSearchInfoOpen(ui.mapSearchInfoPopup?.hasAttribute("hidden") ?? true);
});
ui.mapSearchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    clearTimeout(mapSearchDebounceTimer);
    void applyMapSearchQuery(ui.mapSearchInput.value);
  }
  if (event.key === "Escape") {
    if (!ui.mapSearchInfoPopup?.hasAttribute("hidden")) {
      setMapSearchInfoOpen(false);
      return;
    }
    ui.mapSearchInput.value = "";
    populateMapSearchOptions("");
    clearMapSearchHighlight();
  }
});
ui.mapSearchInput?.addEventListener("change", () => {
  clearTimeout(mapSearchDebounceTimer);
  populateMapSearchOptions(ui.mapSearchInput.value);
  const query = ui.mapSearchInput.value;
  const lastTerm = query.split(/[;,]/).at(-1).trim();
  const temporal = parseTemporalMapSearchQuery(lastTerm);
  const isPilotSuggestion = temporal.year
    ? getHistoricalDistrictMatches(temporal.entityQuery, temporal.year).matches.some(record => record.label === temporal.entityQuery)
    : (europeBoundaryIndex?.lookup.get(normalizeEuropeBoundaryName(lastTerm)) || [])
      .some(record => record.label === lastTerm);
  void applyMapSearchQuery(query, { allowEuropePilot: isPilotSuggestion });
});
ui.mapSearchInput?.addEventListener("input", () => {
  const query = ui.mapSearchInput.value.trim();
  mapSearchRequestSerial += 1;
  populateMapSearchOptions(query);
  if (!query) {
    clearTimeout(mapSearchDebounceTimer);
    clearMapSearchHighlight();
    return;
  }
  // Kleine Bedienhilfe: Bei freien Eingaben suchen wir nicht aggressiv bei
  // jedem Tastendruck, aber nach einer kurzen Pause. Enter bleibt der präzise
  // Weg für bewusst gesetzte Suchbegriffe.
  clearTimeout(mapSearchDebounceTimer);
  if (query.includes(";") && getMapLibreZoomFromGlobeZoom() < MAPLIBRE_FULL_LAND_LOAD_ZOOM) {
    void loadCountrySearchOverview();
  }
  mapSearchDebounceTimer = setTimeout(() => {
    if (ui.mapSearchInput.value.trim().length < 2) return;
    void applyMapSearchQuery(ui.mapSearchInput.value, { allowEuropePilot: false });
  }, MAP_SEARCH_INPUT_DEBOUNCE_MS);
});
ui.mapSearchInput?.addEventListener("focus", () => {
  // Mobile-Performance-Regel: Fokus allein darf keine Suchindizes laden und
  // keine große Datalist bauen. Das Antippen der Suchzeile muss sofort weich
  // bleiben; Vorschläge entstehen erst aus echter Eingabe.
  if (!ui.mapSearchInput.value.trim()) ui.mapSearchOptions?.replaceChildren();
});

ui.openWorkspaceButton.addEventListener("click", () => setWorkspaceMode("details"));
ui.openWorkspaceButton.addEventListener("keydown", (event) => {
  if (event.target === ui.mapDiagnosticsToggle) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    setWorkspaceMode("details");
  }
});
ui.returnPreviewButton.addEventListener("click", () => setWorkspaceMode("preview"));
ui.mapDiagnosticsToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  const visible = ui.mapDiagnosticsStack.hidden;
  ui.mapDiagnosticsStack.hidden = !visible;
  ui.mapDiagnosticsToggle.setAttribute("aria-pressed", String(visible));
  ui.mapDiagnosticsToggle.classList.toggle("is-active", visible);
});
ui.fullscreenButton?.addEventListener("pointerup", (event) => {
  event.stopPropagation();
});
ui.fullscreenButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  void toggleFullscreen();
});
document.addEventListener("fullscreenchange", updateFullscreenButtonState);
ui.browserActionsMenuButton?.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  setBrowserActionsMenuOpen(!state.browserActionsMenuOpen);
});
document.querySelectorAll("[data-layout-cycle-button]").forEach((button) => {
  button.addEventListener("click", cycleDetailsLayoutMode);
});
ui.newProjectButton?.addEventListener("click", () => {
  setBrowserActionsMenuOpen(false);
  const project = normalizeProject(createEarthMapProject());
  state.projects.push(project);
  setActiveProjectExclusive(project.id);
  persistProjects();
  requestProjectDataLayerSync({ forceNow: true });
  renderWorkspace();
});
ui.importBoundarySetButton?.addEventListener("click", () => {
  setBrowserActionsMenuOpen(false);
  ui.boundarySetImportInput?.click();
});
ui.importBoundarySetFromFolderButton?.addEventListener("click", () => {
  setBrowserActionsMenuOpen(false);
  openBoundarySetImportFolderPicker();
});
ui.boundarySetImportInput?.addEventListener("change", async () => {
  const file = ui.boundarySetImportInput.files?.[0];
  ui.boundarySetImportInput.value = "";
  if (!file) return;
  await importBoundarySetFile(file);
});
ui.addCollectionToProjectButton?.addEventListener("click", addPendingBoundarySetToProject);
ui.projectBrowserList.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest(".project-card-menu-shell")) return;
  if (event.target instanceof Element && event.target.closest(".browser-visibility-checkbox")) return;
  if (event.target instanceof Element && event.target.closest(".browser-row-action")) return;
  const layerCard = event.target.closest("[data-library-item-id]");
  if (layerCard) {
    const projectCard = layerCard.closest("[data-project-id]");
    const project = state.projects.find((candidate) => candidate.id === projectCard?.dataset.projectId) || getActiveProject();
    if (!project) return;
    setActiveProjectExclusive(project.id);
    project.activeLibraryItemId = layerCard.dataset.libraryItemId || "";
    state.openProjectBrowserMenuId = null;
    state.openFolderBrowserMenuId = null;
    state.openLayerBrowserMenuId = null;
    resetProjectDeleteHold();
    resetLayerDeleteHold();
    persistProjects();
    requestProjectDataLayerSync();
    renderWorkspace();
    openLibraryItemEditor(project.activeLibraryItemId ? getActiveLibraryItem(project) : null);
    return;
  }
  const subfolderRow = event.target.closest("[data-subfolder-id]");
  if (subfolderRow) {
    const project = state.projects.find((candidate) => candidate.id === subfolderRow.dataset.projectId) || getActiveProject();
    const folderType = subfolderRow.dataset.folderType || "";
    const subfolderId = subfolderRow.dataset.subfolderId || "";
    if (!project || !folderType || !subfolderId) return;
    state.openProjectBrowserMenuId = null;
    state.openFolderBrowserMenuId = null;
    state.openLayerBrowserMenuId = null;
    resetProjectDeleteHold();
    resetLayerDeleteHold();
    setActiveProjectExclusive(project.id);
    persistProjects();
    openSubfolderEditor(project, folderType, subfolderId);
    requestProjectDataLayerSync();
    return;
  }
  const card = event.target.closest("[data-project-id]");
  if (!card) return;
  setActiveProjectExclusive(card.dataset.projectId);
  state.openProjectBrowserMenuId = null;
  state.openFolderBrowserMenuId = null;
  state.openLayerBrowserMenuId = null;
  resetProjectDeleteHold();
  resetLayerDeleteHold();
  persistProjects();
  requestProjectDataLayerSync({ forceNow: true });
  renderWorkspace();
  openProjectEditor(getActiveProject());
});
ui.projectBrowserList.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const targetRow = event.target instanceof Element
    ? event.target.closest("[data-library-item-id], [data-subfolder-id]")
    : null;
  if (!targetRow) return;
  event.preventDefault();
  targetRow.click();
});
ui.libraryBrowserList?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-library-item-id]");
  if (!card) return;
  const project = getActiveProject();
  if (!project) return;
  project.activeLibraryItemId = card.dataset.libraryItemId || "";
  persistProjects();
  requestPreviewDataLayerSync();
  renderWorkspace();
  openLibraryItemEditor(getActiveLibraryItem(project));
});

ui.globe.addEventListener("pointerdown", (event) => {
  markGlobeNavigationActive();
  activeGlobePointers.set(event.pointerId, { id: event.pointerId, x: event.clientX, y: event.clientY });
  if (!beginPinchZoomIfReady()) {
    resetSinglePointerDragFrom(activeGlobePointers.get(event.pointerId));
  }
  ui.globe.setPointerCapture?.(event.pointerId);
});

ui.globe.addEventListener("pointermove", (event) => {
  if (activeGlobePointers.has(event.pointerId)) {
    activeGlobePointers.set(event.pointerId, { id: event.pointerId, x: event.clientX, y: event.clientY });
  }
  if (pinchState && activeGlobePointers.size >= 2) {
    markGlobeNavigationActive();
    const pointers = getActiveGlobePointerList();
    const distance = Math.max(1, getPointerDistance(pointers[0], pointers[1]));
    const zoomFactor = distance / Math.max(1, pinchState.startDistance);
    globeZoom = clamp(pinchState.startZoom * zoomFactor, MIN_GLOBE_ZOOM, MAX_GLOBE_ZOOM);
    const latitudeLimit = getLatitudeNavigationLimit();
    rotation.lat = clamp(rotation.lat, -latitudeLimit, latitudeLimit);
    scheduleGlobeRender();
    scheduleNaturalEarthDetailUpdate(980);
    return;
  }
  if (!dragState || dragState.pointerId !== event.pointerId) return;
  markGlobeNavigationActive();
  // Bedienregel: Dragging orientiert sich an der sichtbaren Kugeloberfläche,
  // nicht an einer festen Grad-pro-Pixel-Konstante. Ein Maus-Pixel wird aus dem
  // aktuellen Projektionsradius in Rotationsgrade übersetzt; dadurch läuft die
  // Karte bei kleinem Zoom nicht voraus und bleibt im Tiefzoom nah an der Hand.
  const rect = ui.globe.getBoundingClientRect();
  const baseSize = Math.max(1, Math.min(rect.width || 1, rect.height || 1));
  const radius = Math.max(1, baseSize * 0.47 * globeZoom);
  const degreesPerPixel = 1.22 / (radius * DEG);
  const lonLatitudeFactor = 1 / Math.max(0.38, Math.cos(rotation.lat * DEG));
  const latitudeLimit = getLatitudeNavigationLimit();
  rotation.lon = dragState.startRotation.lon - (event.clientX - dragState.startX) * degreesPerPixel * lonLatitudeFactor;
  rotation.lat = clamp(dragState.startRotation.lat + (event.clientY - dragState.startY) * degreesPerPixel, -latitudeLimit, latitudeLimit);
  scheduleGlobeRender();
});

ui.globe.addEventListener("wheel", (event) => {
  event.preventDefault();
  markGlobeNavigationActive();
  const zoomFactor = Math.exp(-event.deltaY * 0.0014);
  globeZoom = clamp(globeZoom * zoomFactor, MIN_GLOBE_ZOOM, MAX_GLOBE_ZOOM);
  const latitudeLimit = getLatitudeNavigationLimit();
  rotation.lat = clamp(rotation.lat, -latitudeLimit, latitudeLimit);
  scheduleGlobeRender();
  scheduleNaturalEarthDetailUpdate(980);
}, { passive: false });

["pointerup", "pointercancel", "lostpointercapture"].forEach((type) => {
  ui.globe.addEventListener(type, (event) => {
    activeGlobePointers.delete(event.pointerId);
    if (activeGlobePointers.size >= 2) {
      beginPinchZoomIfReady();
    } else if (activeGlobePointers.size === 1) {
      pinchState = null;
      resetSinglePointerDragFrom(getActiveGlobePointerList()[0]);
    } else {
      pinchState = null;
      dragState = null;
    }
    markGlobeNavigationActive();
    scheduleNaturalEarthDetailUpdate(760);
  });
});

window.addEventListener("resize", () => {
  setDetailsLayoutMode(state.detailsLayoutMode);
  mapLibreEngineState.map?.resize?.();
  syncMapLibreCamera();
  scheduleGlobeRender();
});
setTheme(getStoredTheme(), false, { render: false });
syncViewToolsControls();
setViewToolsDrawerOpen(false);
populateMapSearchOptions();
renderWorkspace();
initializeMapLibreEnginePilot();
rehydrateSavedSearchLayers(getActiveProject(), { persist: true });
renderGlobe();
scheduleNaturalEarthDetailUpdate(window.matchMedia?.("(max-width: 760px)")?.matches ? 900 : 40);
scheduleNaturalEarthBackgroundAssets();
scheduleHeavyMapLayerWorkActivation(window.matchMedia?.("(max-width: 760px)")?.matches ? 4200 : 2600);
if (!hasD3Geo) buildLandSamplesDeferred();

