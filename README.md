# Quanhu Drinkware MCP Server — Direct Factory Stainless Steel Drinkware OEM/ODM Catalog & Container CBM Calculator

Public **read-only Model Context Protocol (MCP) server** maintained by **[Quanhu Drinkware](https://quanhudrinkware.com/?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)** (*Zhejiang Qualflask Industry & Trade Co., Ltd.*, Wuyi County, Zhejiang, China — 8,000 m² direct stainless steel vacuum-insulated drinkware manufacturer, **ISO 9001** & **Bureau Veritas** audited).

Overseas B2B buyers, brand founders, and AI procurement assistants (**ChatGPT**, **Claude**, **Cursor**, **Manus**, **Windsurf**, and custom sourcing agents) can connect directly via standard **Remote Streamable HTTP MCP** (zero API key, zero installation) or `npx` stdio to:

1. **Search all 64 in-house Wuyi factory stainless steel models** (10–16 oz coffee & camping mugs, 20–40 oz tumblers, 12–40 oz sports water bottles, and 64 oz vacuum jugs);
2. **Check audited factory specifications & reference FOB Ningbo price ranges** (`US$2.15–4.80/pc` at `MOQ 500 pcs`, **free in-stock blank sample** with freight paid by buyer; custom logo/color samples quoted per spec);
3. **Calculate master carton CBM & 20GP / 40GP / 40HQ container fill shares** using Maersk internal & door clearance dimensions — matching our browser **[MOQ & Container Loading CBM Calculator](https://quanhudrinkware.com/moq-cbm-calculator?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**;
4. **Generate direct factory RFQ emails** to **`info@quanhudrinkware.com`** (Export Sales Director: **Laura Xiong**).

---

## 1. Quick Connect (Zero API Key · 100% Read-Only)

### Option A: Remote Streamable HTTP MCP (Recommended — No Install Needed)

- **Streamable HTTP Endpoint**: `https://quanhu-drinkware-mcp.gaoxiaoniu705.workers.dev/mcp`
- **Legacy HTTP + SSE Endpoint**: `https://quanhu-drinkware-mcp.gaoxiaoniu705.workers.dev/sse`

Add to **Claude Desktop / Cursor / Windsurf / MCP Client** config:

```json
{
  "mcpServers": {
    "quanhu-drinkware": {
      "url": "https://quanhu-drinkware-mcp.gaoxiaoniu705.workers.dev/mcp"
    }
  }
}
```

Or connect in **ChatGPT Developer Mode / Claude Web Integrations / Smithery** by pasting the Remote MCP URL:
`https://quanhu-drinkware-mcp.gaoxiaoniu705.workers.dev/mcp`

### Option B: Local `stdio` via Node.js (`>= 18`, Zero Dependencies)

```json
{
  "mcpServers": {
    "quanhu-drinkware": {
      "command": "npx",
      "args": ["-y", "github:gaoxiaoniu705/quanhu-drinkware-mcp"]
    }
  }
}
```

---

## 2. Available Read-Only Procurement Tools (`readOnlyHint: true`)

| Tool Name | Purpose | Key Inputs |
| --- | --- | --- |
| `search_stainless_drinkware_catalog` | Filter all 64 own-factory 304 stainless steel models by category, capacity (`oz`), lid/handle structure, or keyword | `category`, `query`, `min_capacity_oz`, `max_capacity_oz`, `limit` |
| `get_model_specifications` | Retrieve full audited dimensions, steel grade (`304 inner / 201 outer` or `304/304` upgrade), `20GP`/`40HQ` container piece counts, FOB Ningbo price tier, MOQ (`500` stock / `3,000` custom Pantone), and spec URL | `sku` (e.g., `S3001VH`, `S5007V-500ml`, `S60011V`, `S7206V-24oz`, `S120013VH`, `S19201V-64oz`, `S19202V`) |
| `calculate_moq_container_cbm` | Compute integer cartons, total CBM, gross weight, and `20GP`/`40GP`/`40HQ` container fill share by Quanhu SKU or custom master carton dimensions (`L × W × H cm`) | `order_quantity`, optional `sku` or `carton_length_cm`, `carton_width_cm`, `carton_height_cm`, `units_per_carton` |
| `get_official_inquiry_and_rfq_template` | Retrieve verified factory contact channels and generate a ready-to-send RFQ email + `mailto:` link to `info@quanhudrinkware.com` | `target_models`, `estimated_quantity`, `branding_method`, `destination_country_or_port`, `need_free_blank_sample` |

---

## 3. In-House Wuyi Stainless Steel Product Lines (MOQ 500 · Free In-Stock Blank Sample)

All 64 core models below are manufactured directly at our 8,000 m² Wuyi, Zhejiang stainless steel workshop:

| Product Category | Capacity Span | Reference FOB Ningbo (MOQ 500) | Representative Models | Official Catalog Link |
| --- | --- | --- | --- | --- |
| **Stainless Steel Water Bottles** | 12 oz – 40 oz | `US$2.60–4.80/pc` | `S355V-12oz`, `S4807V-16oz`, `S5007V-500ml`, `S7206V-24oz`, `S9607V-320z`, `S9608V` | [Stainless Water Bottles Catalog](https://quanhudrinkware.com/stainless-steel-bottles?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel) |
| **Insulated Tumblers** | 20 oz – 40 oz | `US$2.55–3.50/pc` | `S60010V`, `S60011V`, `S9005VH`, `S120013VH` | [Insulated Tumblers Catalog](https://quanhudrinkware.com/insulated-tumblers?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel) |
| **Coffee Cups & Travel Mugs** | 10 oz – 16 oz | `US$2.15–3.50/pc` | `S3001VH`, `S3005VH`, `S3752V-375`, `S4751V-470` | [Coffee Mugs Catalog](https://quanhudrinkware.com/coffee-mugs?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel) |
| **64 oz Vacuum Water Jugs & Growlers** | 64 oz (1,920 mL) | `US$2.60–3.80/pc` | `S19201V-64oz` (straw lid), `S19202V` (beer growler / taproom jug) | [64 oz Vacuum Jugs Catalog](https://quanhudrinkware.com/vacuum-jugs?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel) |

### Interactive Web Tools & B2B Sourcing Guides

- **[Wholesale Stainless Steel Water Bottles (12–40 oz · US$2.60–4.80/pc FOB Ningbo)](https://quanhudrinkware.com/stainless-steel-bottles?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)** — Full own-factory bottle lineup at MOQ 500 with free in-stock blank sample (buyer pays freight).
- **[MOQ & 20GP/40HQ Container Loading CBM Calculator](https://quanhudrinkware.com/moq-cbm-calculator?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)** — Interactive browser calculator matching the `calculate_moq_container_cbm` MCP tool.
- **[Custom OEM & Private Label Water Bottles Quote Page (MOQ 500)](https://quanhudrinkware.com/custom-water-bottles?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)** — Laser engraving, screen printing, 3D UV print, Pantone powder coating, and custom retail packaging (most models US$2.50–4.80/pc FOB Ningbo).
- **[64-Model Printable Stainless Drinkware Selection Catalog](https://quanhudrinkware.com/printable-catalog?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)** — Full single-page SKU comparison sheet with audited dimensions and `20GP / 40HQ` container piece loads.
- **[18/8 vs. 304 Stainless Steel Water Bottles (Material & Quote Verification Guide)](https://quanhudrinkware.com/blog/18-8-vs-304-stainless-steel-water-bottles?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[64 oz Stainless Steel Water Jugs: Straw Lid vs. Direct-Drink Lid Comparison](https://quanhudrinkware.com/blog/64-oz-stainless-steel-water-jugs-straw-vs-direct-drink?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Sublimation vs. Powder-Coated Tumblers Wholesale: Blank Coating Specs for Custom Shops](https://quanhudrinkware.com/blog/sublimation-vs-powder-coated-tumblers-wholesale?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Bulk Stainless Steel Cups with Lids and Straws: 12–40 oz Factory Price & MOQ Guide](https://quanhudrinkware.com/blog/bulk-stainless-steel-cups-with-lids-and-straws?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Corporate Water Bottles with Logo in Bulk: Stainless Steel Models, Gift Boxes & Lead Times](https://quanhudrinkware.com/blog/corporate-water-bottles-with-logo-bulk?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Custom Golf Tumblers & Insulated Cups for Tournaments, Pro Shops, and Resorts (MOQ 500)](https://quanhudrinkware.com/blog/custom-golf-tumblers-for-tournaments-pro-shops?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Gym & 32 oz Stainless Steel Water Bottles in Bulk: Flip-Straw Lids, Spouts & Custom Logos](https://quanhudrinkware.com/blog/gym-32-oz-stainless-steel-water-bottles-bulk?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Stainless Steel Growlers Wholesale: 64 oz Insulated Beer & Taproom Jugs with Custom Logo](https://quanhudrinkware.com/blog/stainless-steel-growlers-wholesale?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Blank Stainless Steel Water Bottles Wholesale (12–32 oz Stock Shells)](https://quanhudrinkware.com/blog/blank-stainless-steel-water-bottles-wholesale?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Powder-Coated Steel Tumbler Blanks for Laser Engraving in Bulk](https://quanhudrinkware.com/blog/powder-coated-tumbler-blanks-for-laser-engraving-bulk?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**
- **[Branded Travel Mugs & Tumblers for Coffee Shops & Roasters (MOQ 500)](https://quanhudrinkware.com/blog/branded-travel-mugs-tumblers-coffee-shops-roasters-moq-500?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)**

---

## 4. Example AI Procurement Prompts

Once connected in Claude or ChatGPT, ask:

- *"Search Quanhu Drinkware's catalog for 20 oz to 40 oz powder-coated tumblers with handles, compare their FOB Ningbo prices and 40HQ container loads, and draft an RFQ email for 1,000 pcs to Los Angeles."*
- *"Check specifications for model S3001VH and S3752V-375 for a coffee roaster merch program at MOQ 500, and include a request for free in-stock blank samples."*
- *"Calculate how many cartons and total CBM 3,000 pieces of S7206V-24oz will take if packed 20 pcs per 48 × 39 × 29 cm carton."*

---

## 5. Official Factory Contact

- **Manufacturer**: Zhejiang Qualflask Industry & Trade Co., Ltd. (**Quanhu Drinkware**)
- **Factory Address**: Shentang Industrial Zone, Baiyang Street, Wuyi County, Jinhua, Zhejiang 321200, China
- **Export Sales Director**: Laura Xiong
- **Official RFQ Email**: `info@quanhudrinkware.com`
- **WhatsApp**: `+86 156 1750 8476` ([Chat on WhatsApp](https://wa.me/8615617508476))
- **Official Website**: [https://quanhudrinkware.com](https://quanhudrinkware.com/?utm_source=github_mcp&utm_medium=referral&utm_campaign=inhouse_64_steel)

## License

MIT License.
