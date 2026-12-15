// Auto-generated from audited production commit 429750a300802924bac9eca69e378d47f5f92aa5 (64 Wuyi own-factory stainless steel models).
// Strictly read-only public procurement catalog data for Quanhu Drinkware MCP Server.

const SITE = 'https://quanhudrinkware.com';
const UTM = '?utm_source=mcp&utm_medium=ai_agent&utm_campaign=inhouse_64_steel';

export const FACTORY_PROFILE = {
  brandName: 'Quanhu Drinkware',
  legalEntity: 'Zhejiang Qualflask Industry & Trade Co., Ltd.',
  established: 2020,
  factoryAreaSqm: 8000,
  location: 'Shentang Industrial Zone, Baiyang Street, Wuyi County, Jinhua, Zhejiang 321200, China',
  exportPort: 'FOB Ningbo (or FOB Shanghai upon request)',
  certificationsAndAudits: [
    'ISO 9001 Quality Management System certified',
    'Bureau Veritas (BV) factory audited',
    'Supports pre-shipment third-party AQL inspection (SGS, Intertek, QIMA, Bureau Veritas) and food-contact lab testing (FDA / LFGB / BPA-free per buyer destination)'
  ],
  inHouseStainlessModelCount: 64,
  generalFobReference: 'Most models US$2.50–4.80/pc FOB Ningbo at MOQ 500 pcs (coffee mugs from US$2.15/pc). Logo, Pantone color, and custom packaging are quoted per specification.',
  moqPolicy: {
    inStockStandardBodyPcs: 500,
    customPantoneOrNonStockBodyPcs: 3000,
    oemCustomMold: 'Custom 3D drawings & tooling supported; quoted per project'
  },
  samplePolicy: 'Free in-stock blank sample (buyer pays courier freight / provides DHL/FedEx/UPS collect account). Custom logo or custom Pantone samples are quoted per specification.',
  leadTimeReference: 'Blank in-stock sample: 2–3 days; custom logo sample: 7–10 days; mass production: typically 25–35 days after sample & deposit confirmation.',
  officialContacts: {
    contactPerson: 'Laura Xiong (Export Sales Director)',
    officialEmail: 'info@quanhudrinkware.com',
    whatsappNumber: '+86 156 1750 8476',
    whatsappUrl: 'https://wa.me/8615617508476',
    websiteHome: `${SITE}/${UTM}`,
    customOemQuoteUrl: `${SITE}/custom-water-bottles${UTM}`,
    printable64ModelCatalogUrl: `${SITE}/printable-catalog${UTM}`,
    moqCbmCalculatorUrl: `${SITE}/moq-cbm-calculator${UTM}`,
    llmsTxtUrl: `${SITE}/llms.txt`
  },
  procurementGuides: [
    { title: 'Branded Travel Mugs & Tumblers for Coffee Shops & Roasters (MOQ 500)', url: `${SITE}/blog/branded-travel-mugs-tumblers-coffee-shops-roasters-moq-500${UTM}` },
    { title: 'Blank Stainless Steel Water Bottles Wholesale (12–32 oz Stock Shells)', url: `${SITE}/blog/blank-stainless-steel-water-bottles-wholesale${UTM}` },
    { title: 'Powder-Coated Stainless Steel Tumbler Blanks for Laser Engraving in Bulk', url: `${SITE}/blog/powder-coated-tumbler-blanks-for-laser-engraving-bulk${UTM}` },
    { title: 'Custom Insulated Camping Mugs Wholesale (10 oz Handled 304 Mugs)', url: `${SITE}/blog/insulated-camping-mugs-wholesale${UTM}` },
    { title: 'Custom Coffee Tumblers in Bulk (12–20 oz Vacuum Insulated)', url: `${SITE}/blog/custom-coffee-tumblers-bulk${UTM}` },
    { title: 'Half-Gallon 64 oz Insulated Stainless Steel Water Jugs in Bulk', url: `${SITE}/blog/half-gallon-64-oz-insulated-water-jugs-bulk${UTM}` }
  ]
};

const CAT_MAP = {
  "bottles": {
    "id": "stainless-steel-bottles",
    "shortId": "bottles",
    "name": "Stainless Steel Insulated Water Bottles (12–40 oz)",
    "urlPath": "/stainless-steel-bottles",
    "fobRangeUsd": "US$2.60–4.80/pc",
    "fobLow": 2.6,
    "fobHigh": 4.8
  },
  "tumblers": {
    "id": "insulated-tumblers",
    "shortId": "tumblers",
    "name": "Stainless Steel Insulated Tumblers (20–40 oz)",
    "urlPath": "/insulated-tumblers",
    "fobRangeUsd": "US$2.55–3.50/pc",
    "fobLow": 2.55,
    "fobHigh": 3.5
  },
  "coffee": {
    "id": "coffee-mugs",
    "shortId": "coffee",
    "name": "Stainless Steel Coffee Cups & Travel Mugs (10–16 oz)",
    "urlPath": "/coffee-mugs",
    "fobRangeUsd": "US$2.15–3.50/pc",
    "fobLow": 2.15,
    "fobHigh": 3.5
  },
  "jugs": {
    "id": "vacuum-jugs",
    "shortId": "jugs",
    "name": "Stainless Steel Vacuum Water Jugs (64 oz)",
    "urlPath": "/vacuum-jugs",
    "fobRangeUsd": "US$2.60–3.80/pc",
    "fobLow": 2.6,
    "fobHigh": 3.8
  }
};

export const CATEGORIES = Object.values(CAT_MAP).map((c) => ({ ...c, url: `${SITE}${c.urlPath}${UTM}` }));

const RAW_ROWS = [
  {"sku":"S355V-12oz","slug":"product-s355v-12oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"12 oz","lid":"PP flip-straw lid","dims":"Confirm on drawing","load":"Confirm on drawing","img":"assets/catalog-s355v-12oz.webp"},
  {"sku":"S4807V-16oz","slug":"product-s4807v-16oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"16 oz","lid":"PP flip-spout straw lid · folding carry ring","dims":"Confirm on drawing","load":{"20ft":21504,"40ft":46320,"40HQ":54600},"img":"assets/catalog-s4807v-16oz.webp"},
  {"sku":"S6007V-20oz","slug":"product-s6007v-20oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"20 oz","lid":"PP straw lid (PE straw) · Zinc alloy handle","dims":"78 × 78 × 255 mm","load":{"20ft":18960,"40ft":40800,"40HQ":48192},"img":"assets/catalog-s6007v-20oz.webp"},
  {"sku":"S7207V-24oz","slug":"product-s7207v-24oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"24 oz","lid":"PP straw lid (PE straw) · Zinc alloy handle","dims":"78 × 78 × 257 mm","load":{"20ft":16560,"40ft":35808,"40HQ":42192},"img":"assets/catalog-s7207v-24oz.webp"},
  {"sku":"S9607V-320z","slug":"product-s9607v-320z","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"32 oz","lid":"PP straw lid (PE straw) · Zinc alloy handle","dims":"92 × 92 × 260 mm","load":{"20ft":11760,"40ft":25200,"40HQ":29280},"img":"assets/catalog-s9607v-320z.webp"},
  {"sku":"S5007V-500ml","slug":"product-s5007v-500ml","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"17 oz / 500 mL","lid":"PP straw lid (PE straw) · Zinc alloy handle","dims":"72 × 72 × 217 mm","load":{"20ft":18000,"40ft":40080,"40HQ":45600},"img":"assets/catalog-s5007v-500ml.webp"},
  {"sku":"S7507V-750ml","slug":"product-s7507v-750ml","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"25 oz / 750 mL","lid":"PP straw lid (PE straw) · Zinc alloy handle","dims":"78 × 78 × 255 mm","load":{"20ft":13680,"40ft":30480,"40HQ":34800},"img":"assets/catalog-s7507v-750ml.webp"},
  {"sku":"S3001VH","slug":"product-s3001vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan direct-drink lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3001vh.webp"},
  {"sku":"S3002VH","slug":"product-s3002vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan direct-drink lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3002vh.webp"},
  {"sku":"S3003VH","slug":"product-s3003vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan sliding lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3003vh.webp"},
  {"sku":"S3005VH","slug":"product-s3005vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan sliding lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3005vh.webp"},
  {"sku":"S3006VH","slug":"product-s3006vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan sliding lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3006vh.webp"},
  {"sku":"S3007VH","slug":"product-s3007vh","name":"Insulated Coffee Mug","cat":"coffee","cap":"10 oz","lid":"Tritan sliding lid · 304 stainless steel handle","dims":"85 × 120 × 98 mm","load":{"20ft":12480,"40ft":26880,"40HQ":31680},"img":"assets/catalog-s3007vh.webp"},
  {"sku":"S3751V-375","slug":"product-s3751v-375","name":"Insulated Coffee Mug","cat":"coffee","cap":"12 oz","lid":"Tritan direct-drink lid","dims":"82 × 82 × 125 mm","load":{"20ft":29712,"40ft":63984,"40HQ":75384},"img":"assets/catalog-s3751v-375.webp"},
  {"sku":"S3752V-375","slug":"product-s3752v-375","name":"Compact Coffee Mug","cat":"coffee","cap":"12 oz","lid":"Tritan sliding lid","dims":"82 × 82 × 125 mm","load":{"20ft":29712,"40ft":63984,"40HQ":75384},"img":"assets/catalog-s3752v-375.webp"},
  {"sku":"S3753V-375","slug":"product-s3753v-375","name":"Insulated Coffee Mug","cat":"coffee","cap":"12 oz","lid":"Tritan sliding lid","dims":"82 × 82 × 125 mm","load":{"20ft":29712,"40ft":63984,"40HQ":75384},"img":"assets/catalog-s3753v-375.webp"},
  {"sku":"S4751V-470","slug":"product-s4751v-470","name":"Insulated Coffee Mug","cat":"coffee","cap":"16 oz","lid":"Tritan direct-drink lid","dims":"85 × 86 × 155 mm","load":{"20ft":22272,"40ft":48000,"40HQ":56544},"img":"assets/catalog-s4751v-470.webp"},
  {"sku":"S4752V-470","slug":"product-s4752v-470","name":"Insulated Coffee Mug","cat":"coffee","cap":"Confirm on drawing","lid":"Tritan sliding lid","dims":"85 × 86 × 155 mm","load":{"20ft":22272,"40ft":48000,"40HQ":56544},"img":"assets/catalog-s4752v-470.webp"},
  {"sku":"S4753V-475","slug":"product-s4753v-475","name":"Insulated Coffee Mug","cat":"coffee","cap":"Confirm on drawing","lid":"Tritan sliding lid","dims":"85 × 86 × 155 mm","load":{"20ft":22272,"40ft":48000,"40HQ":56544},"img":"assets/catalog-s4753v-475.webp"},
  {"sku":"S60010V","slug":"product-s60010v","name":"Coffee Tumbler with Slide Lid","cat":"coffee","cap":"20 oz / 600 mL","lid":"Tritan sliding lid","dims":"Confirm on drawing","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s60010v.webp"},
  {"sku":"S60011V","slug":"product-s60011v","name":"Insulated Coffee Mug","cat":"coffee","cap":"20 oz / 600 mL","lid":"Tritan sliding lid","dims":"90 × 90 × 200 mm","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s60011v.webp"},
  {"sku":"S60012V","slug":"product-s60012v","name":"Insulated Coffee Mug","cat":"coffee","cap":"20 oz / 600 mL","lid":"Tritan sliding lid","dims":"90 × 90 × 200 mm","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s60012v.webp"},
  {"sku":"S6008V","slug":"product-s6008v","name":"Insulated Coffee Mug","cat":"coffee","cap":"20 oz","lid":"Tritan sliding lid","dims":"90 × 90 × 200 mm","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s6008v.webp"},
  {"sku":"S6901V","slug":"product-s6901v","name":"Insulated Coffee Mug","cat":"coffee","cap":"23 oz","lid":"Tritan sliding lid","dims":"90 × 90 × 196 mm","load":{"20ft":13200,"40ft":28800,"40HQ":33600},"img":"assets/catalog-s6901v.webp"},
  {"sku":"S6902V","slug":"product-s6902v","name":"Insulated Coffee Mug","cat":"coffee","cap":"23 oz","lid":"Tritan sliding lid","dims":"90 × 90 × 196 mm","load":{"20ft":13200,"40ft":28800,"40HQ":33600},"img":"assets/catalog-s6902v.webp"},
  {"sku":"S72012V","slug":"product-s72012v","name":"Insulated Coffee Mug","cat":"coffee","cap":"24 oz","lid":"Tritan sliding lid","dims":"90 × 90 × 212 mm","load":{"20ft":12000,"40ft":26400,"40HQ":30270},"img":"assets/catalog-s72012v.webp"},
  {"sku":"S7205V","slug":"product-s7205v","name":"Insulated Coffee Mug","cat":"coffee","cap":"Confirm on drawing","lid":"Tritan sliding lid","dims":"90 × 90 × 212 mm","load":{"20ft":12000,"40ft":26400,"40HQ":30270},"img":"assets/catalog-s7205v.webp"},
  {"sku":"S12006V-40oz","slug":"product-s12006v-40oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"1,200 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s12006v-40oz.webp"},
  {"sku":"S12007V-40oz","slug":"product-s12007v-40oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"1,200 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s12007v-40oz.webp"},
  {"sku":"S12008V-40oz","slug":"product-s12008v-40oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"1,200 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s12008v-40oz.webp"},
  {"sku":"S12009V-40oz","slug":"product-s12009v-40oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"1,200 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s12009v-40oz.webp"},
  {"sku":"S19201V-64oz","slug":"product-s19201v-64oz","name":"Large Jug with Straw Lid","cat":"jugs","cap":"1,920 mL","lid":"PP straw lid · carry handle","dims":"125 × 125 × 273 mm","load":{"20ft":4720,"40ft":10181,"40HQ":12000},"img":"assets/catalog-s19201v-64oz.webp"},
  {"sku":"S19202V","slug":"product-s19202v","name":"Large Vacuum Jug","cat":"jugs","cap":"1,920 mL","lid":"PP direct-drink lid · carry handle","dims":"125 × 125 × 273 mm","load":{"20ft":4720,"40ft":10181,"40HQ":12000},"img":"assets/catalog-s19202v.webp"},
  {"sku":"S5401","slug":"product-s5401","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"540 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"85 × 90 × 228 mm","load":{"20ft":13520,"40ft":29120,"40HQ":34320},"img":"assets/catalog-s5401.webp"},
  {"sku":"S5406V-18oz","slug":"product-s5406v-18oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"540 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"85 × 90 × 228 mm","load":{"20ft":13520,"40ft":29120,"40HQ":34320},"img":"assets/catalog-s5406v-18oz.webp"},
  {"sku":"S5408V","slug":"product-s5408v","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"540 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"85 × 90 × 228 mm","load":{"20ft":13520,"40ft":29120,"40HQ":34320},"img":"assets/catalog-s5408v.webp"},
  {"sku":"S5409V","slug":"product-s5409v","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"540 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"85 × 90 × 228 mm","load":{"20ft":13520,"40ft":29120,"40HQ":34320},"img":"assets/catalog-s5409v.webp"},
  {"sku":"S7202V-240z","slug":"product-s7202v-240z","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"720 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"85 × 90 × 263 mm","load":{"20ft":10190,"40ft":21960,"40HQ":25880},"img":"assets/catalog-s7202v-240z.webp"},
  {"sku":"S7206V-24oz","slug":"product-s7206v-24oz","name":"Insulated Sports Bottle with Straw Lid","cat":"bottles","cap":"720 mL","lid":"PP flip-straw lid · 304 steel handle","dims":"85 × 90 × 263 mm","load":{"20ft":10190,"40ft":21960,"40HQ":25880},"img":"assets/catalog-s7206v-24oz.webp"},
  {"sku":"S7208V-24oz","slug":"product-s7208v-24oz","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"720 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"85 × 90 × 263 mm","load":{"20ft":10190,"40ft":21960,"40HQ":25880},"img":"assets/catalog-s7208v-24oz.webp"},
  {"sku":"S7209V","slug":"product-s7209v","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"720 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"85 × 90 × 263 mm","load":{"20ft":10190,"40ft":21960,"40HQ":25880},"img":"assets/catalog-s7209v.webp"},
  {"sku":"S9602V-320z","slug":"product-s9602v-320z","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"960 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s9602v-320z.webp"},
  {"sku":"S9606V-320z","slug":"product-s9606v-320z","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"960 mL","lid":"PP direct-drink lid · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s9606v-320z.webp"},
  {"sku":"S9608V-320z","slug":"product-s9608v-320z","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"960 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s9608v-320z.webp"},
  {"sku":"S9609V","slug":"product-s9609v","name":"Stainless Steel Water Bottle","cat":"bottles","cap":"960 mL","lid":"PP straw lid (PE straw) · 304 stainless steel handle","dims":"92 × 92 × 290 mm","load":{"20ft":7000,"40ft":15000,"40HQ":17700},"img":"assets/catalog-s9609v.webp"},
  {"sku":"S120010VH","slug":"product-s120010vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan sliding lid · 201 stainless steel handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s120010vh.webp"},
  {"sku":"S120011.VH","slug":"product-s120011-vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid · ABS handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s120011-vh.webp"},
  {"sku":"S120012VH","slug":"product-s120012vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid · 201 stainless steel handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s120012vh.webp"},
  {"sku":"S120013VH","slug":"product-s120013vh","name":"Handled Tumbler with Straw Lid","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s120013vh.webp"},
  {"sku":"S12001VH","slug":"product-s12001vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid · ABS handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s12001vh.webp"},
  {"sku":"S12002VH","slug":"product-s12002vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid · 201 stainless steel handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s12002vh.webp"},
  {"sku":"S12003VH","slug":"product-s12003vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan flip-tab lid","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s12003vh.webp"},
  {"sku":"S12005VH","slug":"product-s12005vh","name":"Insulated Tumbler","cat":"tumblers","cap":"40 oz / 1,200 mL","lid":"Tritan sliding lid · 201 stainless steel handle","dims":"100 × 145 × 288 mm","load":{"20ft":7080,"40ft":15800,"40HQ":18000},"img":"assets/catalog-s12005vh.webp"},
  {"sku":"S6002VH","slug":"product-s6002vh","name":"Insulated Tumbler","cat":"tumblers","cap":"20 oz / 600 mL","lid":"Tritan flip-tab lid · ABS handle","dims":"Confirm on drawing","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s6002vh.webp"},
  {"sku":"S6006VH","slug":"product-s6006vh","name":"Insulated Tumbler","cat":"tumblers","cap":"20 oz / 600 mL","lid":"Tritan flip-tab lid","dims":"90 × 90 × 200 mm","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s6006vh.webp"},
  {"sku":"S6009V","slug":"product-s6009v","name":"Insulated Tumbler","cat":"tumblers","cap":"20 oz / 600 mL","lid":"Tritan flip-tab lid","dims":"90 × 90 × 200 mm","load":{"20ft":12960,"40ft":28800,"40HQ":33000},"img":"assets/catalog-s6009v.webp"},
  {"sku":"S90010VH","slug":"product-s90010vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan flip-tab lid · ABS handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s90010vh.webp"},
  {"sku":"S90011VH","slug":"product-s90011vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan flip-tab lid · ABS handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s90011vh.webp"},
  {"sku":"S9001VH","slug":"product-s9001vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan flip-tab lid · 201 stainless steel handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9001vh.webp"},
  {"sku":"S9002VH","slug":"product-s9002vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan sliding lid · 201 stainless steel handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9002vh.webp"},
  {"sku":"S9005VH","slug":"product-s9005vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan sliding lid · 201 stainless steel handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9005vh.webp"},
  {"sku":"S9007VH","slug":"product-s9007vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan sliding lid · 201 stainless steel handle","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9007vh.webp"},
  {"sku":"S9008VH","slug":"product-s9008vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan flip-tab lid","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9008vh.webp"},
  {"sku":"S9009VH","slug":"product-s9009vh","name":"Insulated Tumbler","cat":"tumblers","cap":"30 oz / 900 mL","lid":"Tritan flip-tab lid","dims":"90 × 135 × 260 mm","load":{"20ft":9360,"40ft":21000,"40HQ":24000},"img":"assets/catalog-s9009vh.webp"}
];

export const MODELS_64 = RAW_ROWS.map((r) => {
  const cat = CAT_MAP[r.cat];
  return {
    sku: r.sku,
    slug: r.slug,
    name: r.name,
    category: cat.id,
    categoryShort: r.cat,
    categoryName: cat.name,
    capacity: r.cap,
    steelStandard: '304 (18/8) stainless steel inner / 201 outer (304/304 or 316 inner upgrade available by quote)',
    insulationStructure: 'Double-wall vacuum insulated',
    lidAndHandle: r.lid,
    verifiedDimensionsMm: r.dims,
    containerLoadPcs: r.load,
    fobNingboRefUsd: cat.fobRangeUsd,
    fobLowUsd: cat.fobLow,
    fobHighUsd: cat.fobHigh,
    moqStockBodyPcs: 500,
    moqCustomPantonePcs: 3000,
    samplePolicy: 'Free in-stock blank sample; buyer pays freight. Custom logo / Pantone color samples quoted per specification.',
    brandingOptions: ['Laser engraving', 'Screen printing', 'UV / 3D printing', 'Heat-transfer print', 'Powder coating / spray painting', 'Custom retail / gift box'],
    productUrl: `${SITE}/${r.slug}${UTM}`,
    categoryUrl: `${SITE}${cat.urlPath}${UTM}`,
    imageUrl: `${SITE}/${r.img}`,
  };
});
