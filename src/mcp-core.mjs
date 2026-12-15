import { FACTORY_PROFILE, CATEGORIES, MODELS_64 } from './catalog-data.mjs';

export const SERVER_INFO = {
  name: 'quanhu-drinkware-mcp',
  title: 'Quanhu Drinkware OEM/ODM Factory Catalog & Container CBM Calculator',
  version: '1.0.0',
  websiteUrl: 'https://quanhudrinkware.com/?utm_source=mcp&utm_medium=ai_agent&utm_campaign=inhouse_64_steel',
};

const SUPPORTED_VERSIONS = ['2025-06-18', '2025-03-26', '2024-11-05'];

// Maersk equipment internal dimensions (cm): [length, width, height]; door = [width, height].
const CONTAINERS = {
  '20ft': { label: "20' Standard (20GP)", inner: [589.8, 235.2, 239.3], door: [234.0, 228.0] },
  '40ft': { label: "40' Standard (40GP)", inner: [1203.2, 235.2, 239.3], door: [234.0, 228.0] },
  '40HQ': { label: "40' High Cube (40HQ)", inner: [1203.2, 235.2, 269.8], door: [234.0, 258.5] },
};

function fitContainerGrid(L, W, H, containerKey, allowSideLay = false) {
  const c = CONTAINERS[containerKey];
  if (!c) return null;
  const [cL, cW, cH] = c.inner;
  const [dW, dH] = c.door;
  const orientations = [
    { dims: [L, W, H], label: 'upright (L×W×H)' },
    { dims: [W, L, H], label: 'upright rotated 90° (W×L×H)' },
  ];
  if (allowSideLay) {
    orientations.push(
      { dims: [L, H, W], label: 'side-laid (L×H×W)' },
      { dims: [H, L, W], label: 'side-laid (H×L×W)' },
      { dims: [W, H, L], label: 'side-laid (W×H×L)' },
      { dims: [H, W, L], label: 'side-laid (H×W×L)' }
    );
  }
  let best = { perContainer: 0, grid: [0, 0, 0], orientation: null, anyDoorOk: false };
  for (const o of orientations) {
    const [x, y, z] = o.dims;
    const doorOk = y <= dW && z <= dH;
    if (!doorOk) continue;
    best.anyDoorOk = true;
    const nx = Math.floor(cL / x);
    const ny = Math.floor(cW / y);
    const nz = Math.floor(cH / z);
    const count = nx * ny * nz;
    if (count > best.perContainer) {
      best = { perContainer: count, grid: [nx, ny, nz], orientation: o.label, anyDoorOk: true };
    }
  }
  return best;
}

function parseOzNumber(capStr) {
  if (!capStr) return null;
  const m = /(\d+(?:\.\d+)?)\s*oz/i.exec(String(capStr));
  if (m) return Number(m[1]);
  const ml = /(\d+(?:,\d+)?(?:\.\d+)?)\s*ml/i.exec(String(capStr));
  if (ml) return Math.round((Number(ml[1].replace(/,/g, '')) / 29.5735) * 10) / 10;
  return null;
}

export const TOOLS = [
  {
    name: 'search_stainless_drinkware_catalog',
    title: 'Search 64 In-House Stainless Steel Drinkware Models',
    description:
      'Search and filter Quanhu Drinkware’s 64 in-house Wuyi factory double-wall vacuum-insulated stainless steel models (10–16 oz coffee & camping mugs, 20–40 oz tumblers, 12–40 oz sports water bottles, 64 oz vacuum jugs). Returns audited SKUs, capacities, lid/handle types, dimensions, 20GP/40HQ container loads, reference FOB Ningbo price ranges (MOQ 500, free in-stock blank sample), and official spec sheet URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional category filter: "coffee-mugs", "insulated-tumblers", "stainless-steel-bottles", "vacuum-jugs", or "all".',
          enum: ['all', 'coffee-mugs', 'insulated-tumblers', 'stainless-steel-bottles', 'vacuum-jugs'],
        },
        query: {
          type: 'string',
          description: 'Optional keyword, feature, or SKU filter (e.g., "handle", "straw", "sliding", "32 oz", "40 oz", "camping", "S3001VH").',
        },
        min_capacity_oz: {
          type: 'number',
          description: 'Optional minimum capacity in fluid ounces (e.g., 12, 20, 30, 32, 40, 64).',
        },
        max_capacity_oz: {
          type: 'number',
          description: 'Optional maximum capacity in fluid ounces.',
        },
        limit: {
          type: 'integer',
          description: 'Maximum number of models to return (1 to 64, default 20).',
          minimum: 1,
          maximum: 64,
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: 'Search Stainless Drinkware Catalog',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_model_specifications',
    title: 'Get Detailed Drinkware SKU Specifications & FOB Terms',
    description:
      'Retrieve full audited engineering specifications, steel grade (304 inner / 201 outer or 304/304 upgrade), lid/handle structure, dimensions, 20GP/40GP/40HQ container piece capacities, MOQ tiers (500 stock body / 3,000 custom Pantone), reference FOB Ningbo pricing, free blank sample policy, and direct inquiry URL for a specific Quanhu Drinkware SKU (e.g., "S3001VH", "S60011V", "S7206V-24oz", "S9608V", "S120013VH", "S19201V-64oz").',
    inputSchema: {
      type: 'object',
      properties: {
        sku: {
          type: 'string',
          description: 'Exact or partial model SKU code (e.g., "S3001VH", "S4807V-16oz", "S120013VH", "S19201V-64oz").',
        },
      },
      required: ['sku'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Get Drinkware SKU Specifications',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'calculate_moq_container_cbm',
    title: 'Calculate Order Cartons, CBM & 20GP/40HQ Container Fill',
    description:
      'Calculate ocean freight container loading for bulk drinkware orders from Ningbo. Supports two modes: (1) By Quanhu SKU + order_quantity (uses audited factory 20GP/40GP/40HQ container piece counts); or (2) By master carton dimensions (carton_length_cm, carton_width_cm, carton_height_cm, units_per_carton, order_quantity, optional gross_kg_per_carton) using Maersk container inner & door clearance dimensions.',
    inputSchema: {
      type: 'object',
      properties: {
        sku: {
          type: 'string',
          description: 'Optional Quanhu Drinkware model SKU (e.g., "S3001VH", "S7206V-24oz", "S120013VH", "S19201V-64oz") for model-based container fill calculation.',
        },
        order_quantity: {
          type: 'integer',
          description: 'Target order quantity in pieces (e.g., 500, 1000, 3000, 5000, 10000).',
          minimum: 1,
        },
        carton_length_cm: {
          type: 'number',
          description: 'Optional master carton outer length in cm (for custom carton CBM grid calculation).',
        },
        carton_width_cm: {
          type: 'number',
          description: 'Optional master carton outer width in cm.',
        },
        carton_height_cm: {
          type: 'number',
          description: 'Optional master carton outer height in cm.',
        },
        units_per_carton: {
          type: 'integer',
          description: 'Optional pieces packed per master carton (e.g., 24, 25, 30, 48, 50).',
        },
        gross_kg_per_carton: {
          type: 'number',
          description: 'Optional gross weight per master carton in kg.',
        },
        allow_side_lay: {
          type: 'boolean',
          description: 'Optional: allow side-laying master cartons inside the container (default false / upright only).',
        },
      },
      required: ['order_quantity'],
      additionalProperties: false,
    },
    annotations: {
      title: 'Calculate MOQ & Container CBM',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_official_inquiry_and_rfq_template',
    title: 'Get Official Factory Contact & Ready-to-Send RFQ Email Template',
    description:
      'Returns Quanhu Drinkware’s verified direct-factory contact channels (official email info@quanhudrinkware.com, Export Sales Director Laura Xiong, WhatsApp +86 156 1750 8476, Wuyi Zhejiang factory address, ISO 9001 & Bureau Veritas audit info, online quote form URL) and generates a pre-formatted RFQ email + mailto: link tailored to the buyer’s target models, quantity, branding method, and destination country.',
    inputSchema: {
      type: 'object',
      properties: {
        target_models: {
          type: 'string',
          description: 'Optional SKU(s) or product description (e.g., "S3001VH 10 oz camp mug and S60011V 20 oz tumbler").',
        },
        estimated_quantity: {
          type: 'string',
          description: 'Optional target order quantity (e.g., "500 pcs trial order" or "3,000 pcs custom Pantone").',
        },
        branding_method: {
          type: 'string',
          description: 'Optional logo/finish requirement (e.g., "Laser engraving on matte black powder coat", "1-color screen print", "Blank stock shells").',
        },
        destination_country_or_port: {
          type: 'string',
          description: 'Optional destination country or port (e.g., "USA / Los Angeles", "UK", "Germany", "Australia").',
        },
        need_free_blank_sample: {
          type: 'boolean',
          description: 'Optional: whether the buyer wants to request a free in-stock blank sample (buyer pays courier freight).',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      title: 'Get Official Factory Inquiry & RFQ Email',
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];

export const RESOURCES = [
  {
    uri: 'quanhu://catalog/inhouse-64-stainless',
    name: 'Quanhu 64-Model Wuyi In-House Stainless Steel Drinkware Catalog',
    description: 'Complete machine-readable JSON catalog of all 64 own-factory vacuum-insulated stainless steel drinkware models with FOB Ningbo price ranges, MOQ 500 terms, dimensions, and 20GP/40HQ container loads.',
    mimeType: 'application/json',
  },
  {
    uri: 'quanhu://factory/profile-and-certifications',
    name: 'Quanhu Drinkware Factory Profile, Certifications & Procurement Guides',
    description: 'Verified Wuyi factory capabilities (8,000 m², ISO 9001, Bureau Veritas audited), MOQ & free blank sample policy, and B2B procurement guides.',
    mimeType: 'application/json',
  },
  {
    uri: 'quanhu://inquiry/official-contact',
    name: 'Official Quanhu Drinkware Factory Inquiry Channels',
    description: 'Direct email (info@quanhudrinkware.com), WhatsApp (+86 156 1750 8476), and official online RFQ URLs for Laura Xiong (Export Sales Director).',
    mimeType: 'text/markdown',
  },
];

export const PROMPTS = [
  {
    name: 'draft_drinkware_rfq_email',
    title: 'Draft Bulk Stainless Drinkware RFQ Email to Quanhu Factory',
    description: 'Compare matching Quanhu in-house 304 stainless steel models, estimate CBM/container share, and draft a ready-to-send RFQ email to info@quanhudrinkware.com.',
    arguments: [
      { name: 'product_requirement', description: 'What drinkware type, capacity, or lid/handle you need (e.g., 20 oz powder-coated tumbler or 32 oz sports bottle)', required: true },
      { name: 'quantity', description: 'Estimated order quantity in pieces (e.g., 500 or 3000)', required: false },
      { name: 'destination', description: 'Destination country or port', required: false },
    ],
  },
];

function runSearchCatalog(args = {}) {
  const catFilter = (args.category || 'all').toLowerCase().trim();
  const q = (args.query || '').toLowerCase().trim();
  const minOz = typeof args.min_capacity_oz === 'number' ? args.min_capacity_oz : null;
  const maxOz = typeof args.max_capacity_oz === 'number' ? args.max_capacity_oz : null;
  const limit = Math.min(64, Math.max(1, Number(args.limit) || 20));
  const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

  const matched = MODELS_64.filter((m) => {
    if (catFilter && catFilter !== 'all') {
      if (m.category !== catFilter && m.categoryShort !== catFilter) return false;
    }
    if (minOz !== null || maxOz !== null) {
      const oz = parseOzNumber(m.capacity);
      if (oz === null) return false;
      if (minOz !== null && oz < minOz) return false;
      if (maxOz !== null && oz > maxOz) return false;
    }
    if (tokens.length > 0) {
      const hay = `${m.sku} ${m.name} ${m.category} ${m.categoryName} ${m.capacity} ${m.lidAndHandle} ${m.verifiedDimensionsMm}`.toLowerCase();
      if (!tokens.every((tk) => hay.includes(tk))) return false;
    }
    return true;
  });

  const slice = matched.slice(0, limit);
  return JSON.stringify({
    manufacturer: FACTORY_PROFILE.brandName,
    legalEntity: FACTORY_PROFILE.legalEntity,
    totalInHouseModels: MODELS_64.length,
    matchedCount: matched.length,
    returnedCount: slice.length,
    pricingAndSampleNote: `${FACTORY_PROFILE.generalFobReference} ${FACTORY_PROFILE.samplePolicy}`,
    officialInquiryEmail: FACTORY_PROFILE.officialContacts.officialEmail,
    printableCatalogUrl: FACTORY_PROFILE.officialContacts.printable64ModelCatalogUrl,
    models: slice,
  }, null, 2);
}

function runGetModelSpecs(args = {}) {
  const rawSku = String(args.sku || '').trim();
  if (!rawSku) {
    return JSON.stringify({ error: 'Please provide a model SKU (e.g., "S3001VH", "S60011V", "S7206V-24oz", "S19201V-64oz").' });
  }
  const norm = rawSku.toLowerCase().replace(/^product-/, '');
  let exact = MODELS_64.find((m) => m.sku.toLowerCase() === norm || m.slug.toLowerCase() === `product-${norm}`);
  if (!exact) {
    exact = MODELS_64.find((m) => m.sku.toLowerCase().includes(norm) || norm.includes(m.sku.toLowerCase()));
  }
  if (!exact) {
    const suggestions = MODELS_64.slice(0, 12).map((m) => `${m.sku} (${m.capacity} ${m.categoryName.split(' (')[0]})`);
    return JSON.stringify({
      found: false,
      requestedSku: rawSku,
      message: `No exact match found for "${rawSku}" among the 64 own-factory stainless models. Use search_stainless_drinkware_catalog to browse all 64 models.`,
      sampleAvailableSkus: suggestions,
      fullPrintableCatalogUrl: FACTORY_PROFILE.officialContacts.printable64ModelCatalogUrl,
    }, null, 2);
  }

  const mailSubject = encodeURIComponent(`RFQ: Model ${exact.sku} (${exact.capacity}) - Bulk Quote & Sample Inquiry`);
  const mailtoUrl = `mailto:${FACTORY_PROFILE.officialContacts.officialEmail}?subject=${mailSubject}`;

  return JSON.stringify({
    found: true,
    model: exact,
    factoryTerms: {
      exportPort: FACTORY_PROFILE.exportPort,
      moqStockBodyPcs: exact.moqStockBodyPcs,
      moqCustomPantonePcs: exact.moqCustomPantonePcs,
      samplePolicy: exact.samplePolicy,
      leadTimeReference: FACTORY_PROFILE.leadTimeReference,
      certificationsAndAudits: FACTORY_PROFILE.certificationsAndAudits,
    },
    directInquiryActions: {
      contactPerson: FACTORY_PROFILE.officialContacts.contactPerson,
      email: FACTORY_PROFILE.officialContacts.officialEmail,
      mailtoLink: mailtoUrl,
      whatsapp: FACTORY_PROFILE.officialContacts.whatsappNumber,
      whatsappLink: FACTORY_PROFILE.officialContacts.whatsappUrl,
      productQuotePageUrl: exact.productUrl,
      cbmCalculatorUrl: FACTORY_PROFILE.officialContacts.moqCbmCalculatorUrl,
    },
  }, null, 2);
}

function runCalculateCbm(args = {}) {
  const qty = Math.round(Number(args.order_quantity) || 0);
  if (qty <= 0 || qty > 1e8) {
    return JSON.stringify({ error: 'order_quantity must be a positive integer between 1 and 100,000,000.' });
  }

  const result = {
    orderQuantityPcs: qty,
    moqAssessment:
      qty >= 3000
        ? 'Meets both 500-pc stock-body MOQ and 3,000-pc custom Pantone spray/powder-coat MOQ.'
        : qty >= 500
          ? 'Meets 500-pc in-stock standard body MOQ (laser/print logo + custom box supported; custom Pantone body finish typically starts at 3,000 pcs).'
          : 'Below standard 500-pc bulk MOQ; recommend requesting a free in-stock blank sample first or confirming stock availability for trial run.',
    interactiveCalculatorUrl: FACTORY_PROFILE.officialContacts.moqCbmCalculatorUrl,
    officialInquiryEmail: FACTORY_PROFILE.officialContacts.officialEmail,
  };

  if (args.sku) {
    const norm = String(args.sku).trim().toLowerCase().replace(/^product-/, '');
    const m =
      MODELS_64.find((x) => x.sku.toLowerCase() === norm || x.slug.toLowerCase() === `product-${norm}`) ||
      MODELS_64.find((x) => x.sku.toLowerCase().includes(norm));
    if (m) {
      result.modelReference = {
        sku: m.sku,
        capacity: m.capacity,
        fobNingboRefUsd: m.fobNingboRefUsd,
        estimatedOrderFobRangeUsd: `US$${(qty * m.fobLowUsd).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}–$${(qty * m.fobHighUsd).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} FOB Ningbo (reference before logo/packaging quote)`,
        productUrl: m.productUrl,
      };
      if (m.containerLoadPcs && typeof m.containerLoadPcs === 'object') {
        const containerBreakdown = {};
        for (const key of ['20ft', '40ft', '40HQ']) {
          const cap = m.containerLoadPcs[key];
          if (cap && cap > 0) {
            const sharePct = Math.round((qty / cap) * 1000) / 10;
            containerBreakdown[key] = {
              containerLabel: CONTAINERS[key].label,
              fullContainerReferencePcs: cap,
              orderFillSharePercent: `${sharePct}%`,
              containersNeeded: Math.ceil(qty / cap),
              shippingRecommendation:
                sharePct < 45
                  ? 'LCL (Less than Container Load) or combine multiple Quanhu SKUs into a mixed 20GP'
                  : sharePct <= 105
                    ? `Good fit for 1 × ${CONTAINERS[key].label}`
                    : 'Multi-container or step up to larger container',
            };
          }
        }
        result.byModelContainerEstimate = containerBreakdown;
      } else {
        result.byModelContainerEstimate = 'Master carton dimensions & container load confirmed on formal engineering drawing / quotation.';
      }
    } else {
      result.skuWarning = `SKU "${args.sku}" was not matched; use search_stainless_drinkware_catalog to view exact SKU codes.`;
    }
  }

  const L = Number(args.carton_length_cm);
  const W = Number(args.carton_width_cm);
  const H = Number(args.carton_height_cm);
  const upc = Math.round(Number(args.units_per_carton) || 0);

  if (L > 0 && W > 0 && H > 0 && upc > 0) {
    const cartons = Math.ceil(qty / upc);
    const perCartonCbm = (L * W * H) / 1e6;
    const totalCbm = Math.round(perCartonCbm * cartons * 1000) / 1000;
    const allowSideLay = Boolean(args.allow_side_lay);
    const gridContainers = {};
    for (const key of ['20ft', '40ft', '40HQ']) {
      const fit = fitContainerGrid(L, W, H, key, allowSideLay);
      if (fit && fit.perContainer > 0) {
        gridContainers[key] = {
          containerLabel: CONTAINERS[key].label,
          maxCartonsPerContainer: fit.perContainer,
          maxUnitsPerContainer: fit.perContainer * upc,
          gridLayoutLxWxH: fit.grid.join(' × '),
          orientation: fit.orientation,
          orderFillSharePercent: `${Math.round((cartons / fit.perContainer) * 1000) / 10}%`,
          containersNeeded: Math.ceil(cartons / fit.perContainer),
        };
      } else {
        gridContainers[key] = { fitsDoorAndInner: false };
      }
    }
    const grossPer = Number(args.gross_kg_per_carton);
    result.byCartonCalculation = {
      cartonDimensionsCm: `${L} × ${W} × ${H} cm`,
      unitsPerCarton: upc,
      integerCartonsRequired: cartons,
      cbmPerCarton: Math.round(perCartonCbm * 10000) / 10000,
      totalOrderCbm: totalCbm,
      ...(grossPer > 0 ? { grossKgPerCarton: grossPer, estimatedTotalGrossKg: Math.round(grossPer * cartons * 100) / 100 } : {}),
      maerskUniformGridFit: gridContainers,
      methodologyNote: 'Uniform same-orientation grid fit inside Maersk standard internal & door opening dimensions (excludes pallets and weight limits; confirm final loading plan with Quanhu factory).',
    };
  }

  return JSON.stringify(result, null, 2);
}

function runGetOfficialInquiry(args = {}) {
  const models = args.target_models || '[Specify Model SKU(s), e.g., S3001VH / S60011V / S9608V]';
  const qty = args.estimated_quantity || '500 pcs (or 3,000 pcs tier comparison)';
  const branding = args.branding_method || 'Custom logo (laser engraving / screen print) + standard packaging';
  const dest = args.destination_country_or_port || '[Your Destination Country / Port]';
  const wantSample = args.need_free_blank_sample !== false;

  const subject = `RFQ: Quanhu Stainless Drinkware (${models}) - ${qty}`;
  const bodyLines = [
    'Hi Laura,',
    '',
    'We are sourcing stainless steel vacuum-insulated drinkware direct from your Wuyi factory and would like a formal quotation:',
    '',
    `- Target Model(s): ${models}`,
    `- Estimated Quantity: ${qty}`,
    `- Branding & Finish: ${branding}`,
    '- Packaging Requirement: Standard white box / custom retail gift box (please quote options)',
    `- Delivery Terms & Destination: FOB Ningbo (or DDP/CIF to ${dest})`,
    wantSample
      ? '- Sample Request: Please confirm availability of a FREE in-stock blank sample (we will cover courier freight / provide collect account).'
      : '- Sample Request: Please quote custom pre-production sample lead time and cost.',
    '',
    'Please share your 64-model FOB Ningbo price sheet, master carton specs (L×W×H cm, pcs/carton, G.W.), and production lead time.',
    '',
    'Best regards,',
    '[Your Name / Company / Website]',
  ];
  const emailBody = bodyLines.join('\n');
  const mailtoUrl = `mailto:${FACTORY_PROFILE.officialContacts.officialEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

  return JSON.stringify(
    {
      factory: {
        brandName: FACTORY_PROFILE.brandName,
        legalEntity: FACTORY_PROFILE.legalEntity,
        factoryLocation: FACTORY_PROFILE.location,
        factoryAreaSqm: FACTORY_PROFILE.factoryAreaSqm,
        certificationsAndAudits: FACTORY_PROFILE.certificationsAndAudits,
        pricingSummary: FACTORY_PROFILE.generalFobReference,
        samplePolicy: FACTORY_PROFILE.samplePolicy,
      },
      officialInquiryChannels: {
        primaryEmail: FACTORY_PROFILE.officialContacts.officialEmail,
        contactPerson: FACTORY_PROFILE.officialContacts.contactPerson,
        whatsapp: FACTORY_PROFILE.officialContacts.whatsappNumber,
        whatsappDirectUrl: FACTORY_PROFILE.officialContacts.whatsappUrl,
        onlineQuoteAndSampleFormUrl: FACTORY_PROFILE.officialContacts.customOemQuoteUrl,
        printable64ModelCatalogUrl: FACTORY_PROFILE.officialContacts.printable64ModelCatalogUrl,
        moqCbmCalculatorUrl: FACTORY_PROFILE.officialContacts.moqCbmCalculatorUrl,
      },
      readyToSendRfqEmail: {
        to: FACTORY_PROFILE.officialContacts.officialEmail,
        subject,
        body: emailBody,
        oneClickMailtoUrl: mailtoUrl,
      },
    },
    null,
    2
  );
}

export function callToolByName(name, args = {}) {
  switch (name) {
    case 'search_stainless_drinkware_catalog':
      return { content: [{ type: 'text', text: runSearchCatalog(args) }], isError: false };
    case 'get_model_specifications':
      return { content: [{ type: 'text', text: runGetModelSpecs(args) }], isError: false };
    case 'calculate_moq_container_cbm':
      return { content: [{ type: 'text', text: runCalculateCbm(args) }], isError: false };
    case 'get_official_inquiry_and_rfq_template':
      return { content: [{ type: 'text', text: runGetOfficialInquiry(args) }], isError: false };
    default:
      return {
        content: [{ type: 'text', text: `Unknown tool "${name}". Available tools: ${TOOLS.map((t) => t.name).join(', ')}` }],
        isError: true,
      };
  }
}

export function readResourceByUri(uri) {
  if (uri === 'quanhu://catalog/inhouse-64-stainless') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify({ factory: FACTORY_PROFILE.brandName, categories: CATEGORIES, models: MODELS_64 }, null, 2),
        },
      ],
    };
  }
  if (uri === 'quanhu://factory/profile-and-certifications') {
    return {
      contents: [
        {
          uri,
          mimeType: 'application/json',
          text: JSON.stringify(FACTORY_PROFILE, null, 2),
        },
      ],
    };
  }
  if (uri === 'quanhu://inquiry/official-contact') {
    const md = [
      '# Quanhu Drinkware — Official Direct-Factory Inquiry Channels',
      '',
      `- **Manufacturer**: ${FACTORY_PROFILE.legalEntity} (${FACTORY_PROFILE.brandName})`,
      '- **Workshop**: 8,000 m² stainless steel vacuum drinkware factory in Wuyi County, Jinhua, Zhejiang, China (ISO 9001 & Bureau Veritas audited)',
      `- **Export Sales Director**: ${FACTORY_PROFILE.officialContacts.contactPerson}`,
      `- **Official RFQ Email**: \`${FACTORY_PROFILE.officialContacts.officialEmail}\``,
      `- **WhatsApp**: \`${FACTORY_PROFILE.officialContacts.whatsappNumber}\` (${FACTORY_PROFILE.officialContacts.whatsappUrl})`,
      `- **Reference FOB Ningbo Pricing**: ${FACTORY_PROFILE.generalFobReference}`,
      `- **Sample Policy**: ${FACTORY_PROFILE.samplePolicy}`,
      `- **Online Quote & Sample Form**: ${FACTORY_PROFILE.officialContacts.customOemQuoteUrl}`,
      `- **64-Model Printable Catalog**: ${FACTORY_PROFILE.officialContacts.printable64ModelCatalogUrl}`,
      `- **MOQ & 20GP/40HQ Container CBM Calculator**: ${FACTORY_PROFILE.officialContacts.moqCbmCalculatorUrl}`,
    ].join('\n');
    return { contents: [{ uri, mimeType: 'text/markdown', text: md }] };
  }
  return null;
}

export function getPromptByName(name, args = {}) {
  if (name !== 'draft_drinkware_rfq_email') return null;
  const req = args.product_requirement || 'custom 304 stainless steel vacuum-insulated tumblers / water bottles';
  const qty = args.quantity || '500 pcs';
  const dest = args.destination || 'our destination port';
  return {
    description: 'Find matching Quanhu in-house 304 stainless steel drinkware SKUs and prepare a direct factory RFQ email.',
    messages: [
      {
        role: 'user',
        content: {
          type: 'text',
          text: `Please search Quanhu Drinkware's 64 in-house stainless steel models for "${req}", calculate the container CBM share for ${qty}, and call get_official_inquiry_and_rfq_template to generate a ready-to-send RFQ email to info@quanhudrinkware.com for delivery to ${dest} (including a free in-stock blank sample request).`,
        },
      },
    ],
  };
}

export function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: msg && 'id' in msg ? msg.id : null,
      error: { code: -32600, message: 'Invalid Request: expected JSON-RPC 2.0 object.' },
    };
  }

  const isNotification = !('id' in msg) || msg.id === undefined;
  const { id, method, params } = msg;

  if (isNotification) return null;

  try {
    if (method === 'initialize') {
      const requested = params?.protocolVersion;
      const negotiated = SUPPORTED_VERSIONS.includes(requested) ? requested : '2025-03-26';
      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: negotiated,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: SERVER_INFO,
          instructions:
            'Read-only B2B procurement MCP server for Quanhu Drinkware (Zhejiang Qualflask Industry & Trade Co., Ltd., Wuyi, Zhejiang, China — 8,000 m² direct stainless steel vacuum drinkware manufacturer, ISO 9001 & Bureau Veritas audited). Query all 64 in-house stainless models (10–64 oz bottles, tumblers, coffee mugs, vacuum jugs; US$2.15–4.80/pc FOB Ningbo at MOQ 500; free in-stock blank sample), calculate 20GP/40HQ container CBM, and retrieve official RFQ email templates for info@quanhudrinkware.com.',
        },
      };
    }

    if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
    if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: TOOLS } };

    if (method === 'tools/call') {
      const toolName = params?.name;
      const toolArgs = params?.arguments || {};
      if (!toolName || typeof toolName !== 'string') {
        return { jsonrpc: '2.0', id, error: { code: -32602, message: 'Invalid params: missing tool name.' } };
      }
      return { jsonrpc: '2.0', id, result: callToolByName(toolName, toolArgs) };
    }

    if (method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: RESOURCES } };
    if (method === 'resources/templates/list') return { jsonrpc: '2.0', id, result: { resourceTemplates: [] } };

    if (method === 'resources/read') {
      const uri = params?.uri;
      const res = readResourceByUri(uri);
      if (!res) return { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown resource URI: ${uri}` } };
      return { jsonrpc: '2.0', id, result: res };
    }

    if (method === 'prompts/list') return { jsonrpc: '2.0', id, result: { prompts: PROMPTS } };

    if (method === 'prompts/get') {
      const p = getPromptByName(params?.name, params?.arguments || {});
      if (!p) return { jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown prompt: ${params?.name}` } };
      return { jsonrpc: '2.0', id, result: p };
    }

    return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } };
  } catch (err) {
    return { jsonrpc: '2.0', id, error: { code: -32603, message: `Internal error: ${err?.message || String(err)}` } };
  }
}
