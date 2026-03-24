/**
 * GridSeed — panel data (template ids must exist in jsx/hostscript.jsx)
 */
(function (root) {
  var GRIDSEED = {};

  GRIDSEED.categories = [
    { id: "poster_flyer", label: "Poster / Flyer" },
    { id: "social", label: "Social Media" },
    { id: "branding", label: "Branding & stationery" },
    { id: "editorial", label: "Editorial" },
    { id: "packaging", label: "Packaging" },
    { id: "presentation", label: "Presentation / screen" },
    { id: "ui_icons", label: "UI / Icons" },
  ];

  GRIDSEED.templates = [
    { id: "poster_a1_bleed", name: "Poster — A1 + bleed + safe margin", category: "poster_flyer", blurb: "CMYK · trim (orange) + safe area (magenta) on new file." },
    { id: "poster_a2_bleed", name: "Poster — A2 + bleed + safe margin", category: "poster_flyer", blurb: "Large format with guides." },
    { id: "poster_a3_bleed", name: "Poster — A3 + bleed + safe margin", category: "poster_flyer", blurb: "Event & academic posters." },
    { id: "poster_a4_bleed", name: "Poster — A4 + bleed + safe margin", category: "poster_flyer", blurb: "Compact print poster." },
    { id: "poster_us_tabloid_bleed", name: "Poster — US Tabloid + bleed", category: "poster_flyer", blurb: "11 × 17 in + safe margin guides." },
    { id: "flyer_dl_bleed", name: "Flyer — DL + bleed", category: "poster_flyer", blurb: "Rack cards & narrow handouts." },
    { id: "flyer_a5_bleed", name: "Flyer — A5 + bleed", category: "poster_flyer", blurb: "Half-A4 leaflets." },
    { id: "flyer_a6_bleed", name: "Flyer — A6 + bleed", category: "poster_flyer", blurb: "Compact promo cards." },
    { id: "social_ig_post_1080", name: "Instagram — Post 1080 × 1080", category: "social", blurb: "Square feed, RGB." },
    { id: "social_ig_story_1080", name: "Instagram — Story 1080 × 1920", category: "social", blurb: "Full-screen vertical." },
    { id: "social_tiktok_1080", name: "TikTok — Vertical 1080 × 1920", category: "social", blurb: "9:16 vertical video frame." },
    { id: "social_fb_post_1200", name: "Facebook — Post 1200 × 630", category: "social", blurb: "Link & feed preview image." },
    { id: "social_linkedin_banner", name: "LinkedIn — Banner 1584 × 396", category: "social", blurb: "Profile cover." },
    { id: "social_x_header", name: "X / Twitter — Header 1500 × 500", category: "social", blurb: "Wide profile header." },
    { id: "social_pinterest_pin", name: "Pinterest — Pin 1000 × 1500", category: "social", blurb: "2:3 tall pin." },
    { id: "social_youtube_thumb", name: "YouTube — Thumbnail 1280 × 720", category: "social", blurb: "16:9 video thumbnail." },
    { id: "brand_logo_exploration", name: "Logo exploration — 200 × 200 mm", category: "branding", blurb: "Marks, rules, variants." },
    { id: "brand_bizcard_us_bleed", name: "Business card — US + bleed", category: "branding", blurb: "3.5 × 2 in + trim & safe guides." },
    { id: "brand_bizcard_iso_bleed", name: "Business card — ISO + bleed", category: "branding", blurb: "85 × 55 mm + 3 mm bleed." },
    { id: "brand_letterhead_a4_bleed", name: "Letterhead — A4 + bleed + margins", category: "branding", blurb: "CMYK letter with safe type area." },
    { id: "brand_letterhead_us_bleed", name: "Letterhead — US Letter + bleed", category: "branding", blurb: "8.5 × 11 in correspondence." },
    { id: "editorial_mag_spread_a4_bleed", name: "Magazine spread — A4 landscape + bleed", category: "editorial", blurb: "Two-page CMYK spread." },
    { id: "editorial_mag_cover_a4_bleed", name: "Magazine cover — A4 + bleed", category: "editorial", blurb: "Single cover + spine room." },
    { id: "editorial_newspaper_broadsheet", name: "Newspaper — broadsheet starter", category: "editorial", blurb: "750 × 600 mm landscape CMYK." },
    { id: "packaging_dieline_a4", name: "Packaging — A4 flat dieline", category: "packaging", blurb: "Sleeve / box layout base." },
    { id: "packaging_box_flat_400", name: "Packaging — 400 × 300 mm flat", category: "packaging", blurb: "Wide flat structural layout." },
    { id: "presentation_16_9_hd", name: "Presentation — 16:9 HD (1920 × 1080)", category: "presentation", blurb: "Slides & screen decks, RGB." },
    { id: "presentation_16_9_4k", name: "Presentation — 16:9 4K (3840 × 2160)", category: "presentation", blurb: "Large-format screen." },
    { id: "presentation_4_3", name: "Presentation — 4:3 (1024 × 768)", category: "presentation", blurb: "Classic projector ratio." },
    { id: "presentation_a4_landscape", name: "Presentation — A4 landscape", category: "presentation", blurb: "297 × 210 mm screen/PDF." },
    { id: "ui_icon_sheet_1024", name: "Icon sheet — 1024 × 1024 px", category: "ui_icons", blurb: "App icons & glyphs, RGB." },
    { id: "ui_mobile_1080", name: "Mobile UI — 1080 × 1920 px", category: "ui_icons", blurb: "Full-screen mobile frame." },
  ];

  (function buildPaperFormats() {
    var grids = [
      "12col_web",
      "6col_editorial",
      "rule_of_thirds",
      "golden_ratio",
      "bento_3x3",
      "8pt_baseline",
      "modular_8",
      "bento_5x7",
    ];
    var gridLabels = {
      "12col_web": "12-column web",
      "6col_editorial": "6-column editorial",
      rule_of_thirds: "Rule of thirds",
      golden_ratio: "Golden ratio",
      bento_3x3: "Bento 3×3",
      "8pt_baseline": "8 pt baseline",
      modular_8: "Modular scale",
      bento_5x7: "5×7 modular",
    };
    var layoutSuffixBySlug = {
      a1: "a1_bleed",
      a2: "a2_bleed",
      a3: "a3_bleed",
      a4: "a4_bleed",
      a5: "a5_bleed",
      dl: "dl_bleed",
      tabloid: "tabloid_bleed",
      letter: "letter_bleed",
      ig_square: "ig_square_1080",
      ig_story: "ig_story_1080",
      fb_post: "fb_post_1200",
      slide16_9: "slide16_9",
      yt_720: "yt_720",
      pin: "pin_1000_1500",
      x_banner: "x_banner_1500",
    };
    var layoutLabels = [
      "L1 — Calm & focus",
      "L2 — Top band",
      "L3 — Full field",
      "L4 — Bottom band",
      "L5 — Left third",
      "L6 — Right third",
    ];
    var papers = [
      { slug: "a1", label: "A1 poster", note: "594 × 841 mm + bleed" },
      { slug: "a2", label: "A2 poster", note: "420 × 594 mm + bleed" },
      { slug: "a3", label: "A3 poster", note: "297 × 420 mm + bleed" },
      { slug: "a4", label: "A4 poster", note: "210 × 297 mm + bleed" },
      { slug: "a5", label: "A5 flyer", note: "148 × 210 mm + bleed" },
      { slug: "dl", label: "DL flyer", note: "99 × 210 mm + bleed" },
      { slug: "tabloid", label: "US Tabloid", note: "11 × 17 in + bleed" },
      { slug: "letter", label: "US Letter", note: "8.5 × 11 in + bleed" },
      { slug: "ig_square", label: "Instagram square", note: "1080 × 1080 px RGB" },
      { slug: "ig_story", label: "Instagram / TikTok story", note: "1080 × 1920 px RGB" },
      { slug: "fb_post", label: "Facebook link post", note: "1200 × 630 px RGB" },
      { slug: "slide16_9", label: "Slide 16:9 HD", note: "1920 × 1080 px RGB" },
      { slug: "yt_720", label: "YouTube thumbnail", note: "1280 × 720 px RGB" },
      { slug: "pin", label: "Pinterest pin", note: "1000 × 1500 px RGB" },
      { slug: "x_banner", label: "X / Twitter header", note: "1500 × 500 px RGB" },
    ];
    var out = [];
    var pi;
    var gi;
    for (pi = 0; pi < papers.length; pi++) {
      var p = papers[pi];
      var variants = [];
      for (gi = 0; gi < grids.length; gi++) {
        variants.push({
          id: "grid_" + p.slug + "_" + grids[gi],
          label: gridLabels[grids[gi]],
          tag: "Grid",
        });
      }
      var layoutSuffix = layoutSuffixBySlug[p.slug];
      if (layoutSuffix) {
        var li;
        for (li = 0; li < layoutLabels.length; li++) {
          variants.push({
            id: "layout_level" + (li + 1) + "_" + layoutSuffix,
            label: layoutLabels[li],
            tag: "Layout",
          });
        }
      }
      out.push({
        slug: p.slug,
        label: p.label,
        note: p.note,
        variants: variants,
      });
    }
    GRIDSEED.paperFormats = out;
  })();

  GRIDSEED.sizePresets = [
    { id: "grid_a4_12col_web", label: "A4 · 12-column" },
    { id: "grid_a4_bento_5x7", label: "A4 · 5×7 grid" },
    { id: "grid_a3_12col_web", label: "A3 · 12-column" },
    { id: "grid_ig_story_rule_of_thirds", label: "Story · thirds" },
    { id: "grid_slide16_9_12col_web", label: "Slide HD · 12-col" },
    { id: "layout_level1_a4_bleed", label: "Layout L1 A4" },
    { id: "layout_level4_a4_bleed", label: "Layout L4 A4" },
    { id: "layout_level1_slide16_9", label: "Layout L1 slide 16:9" },
    { id: "layout_level1_ig_square_1080", label: "Layout L1 IG square" },
    { id: "layout_level1_ig_story_1080", label: "Layout L1 story" },
    { id: "poster_a3_bleed", label: "A3 poster" },
    { id: "poster_a4_bleed", label: "A4 poster" },
    { id: "flyer_dl_bleed", label: "DL flyer" },
    { id: "social_ig_post_1080", label: "IG square" },
    { id: "social_youtube_thumb", label: "YouTube thumb" },
    { id: "presentation_16_9_hd", label: "Slide 16:9 HD" },
    { id: "brand_bizcard_us_bleed", label: "US biz card" },
    { id: "brand_letterhead_a4_bleed", label: "A4 letterhead" },
    { id: "editorial_mag_spread_a4_bleed", label: "Mag spread" },
  ];

  GRIDSEED.grids = [
    {
      id: "12col_web",
      name: "12-column web",
      explain:
        "Twelve equal columns with gutters — the default rhythm for web and many editorial layouts. Align type and images to column edges for a calm grid.",
    },
    {
      id: "6col_editorial",
      name: "6-column editorial",
      explain:
        "Six columns with margins — strong for magazines and dense text + image pairs without feeling as tight as 12 columns.",
    },
    {
      id: "8pt_baseline",
      name: "8 pt baseline",
      explain:
        "Horizontal lines every 8 pt. Set leading to multiples of 8 (e.g. 16/24) so baselines lock to the grid.",
    },
    {
      id: "modular_8",
      name: "Modular scale",
      explain:
        "Square modules stepping by one module size — good for icons, cards, and spacing that stays in one system.",
    },
    {
      id: "golden_ratio",
      name: "Golden ratio",
      explain:
        "Key lines at φ (≈1.618). Use intersections for focal points; pairs well with asymmetrical layouts.",
    },
    {
      id: "rule_of_thirds",
      name: "Rule of thirds",
      explain:
        "Two vertical and two horizontal lines at 1/3 and 2/3. Place horizons, faces, or CTAs near the intersections.",
    },
    {
      id: "swiss_grid",
      name: "Swiss / editorial",
      explain:
        "Same as 12-column with margins — Swiss-style posters and magazine pages rely on strict columns and lots of negative space.",
    },
    {
      id: "bento_3x3",
      name: "Bento 3×3",
      explain:
        "Nine cells for dashboards, carousels, or card UIs — each cell is a clear content slot.",
    },
    {
      id: "bento_5x7",
      name: "Layout / Levels 5×7",
      explain:
        "Five columns by seven rows inside the margins — matches the Layout / Levels reference: place imagery and type on the modular rhythm; the pink zone marks the default 2×4 hero block.",
    },
    {
      id: "isometric_30",
      name: "Isometric construction",
      explain:
        "Diagonal construction paths at 30° family. True isometrics aren’t Illustrator guides; GridSeed draws paths on a layer.",
    },
  ];

  GRIDSEED.tips = [
    {
      title: "Why an 8 pt baseline?",
      body:
        "When leading is a multiple of 8 pt, lines and UI elements share one vertical rhythm and look intentional instead of ‘almost’ aligned.",
    },
    {
      title: "Bleed vs trim vs safe",
      body:
        "Bleed extends past trim for cutting. Trim (orange in GridSeed) is the final size. Safe (magenta) is where to keep logos and text so nothing feels cramped at the edge.",
    },
    {
      title: "Visual hierarchy",
      body:
        "One dominant headline, one supporting line, then detail. Two or three type sizes per layout is usually enough.",
    },
    {
      title: "Alignment over centering",
      body:
        "Align blocks to a strong left or right column; all-center layouts often feel static unless contrast is very high.",
    },
    {
      title: "Columns and line length",
      body:
        "For body copy, aim for roughly 45–75 characters per line. Wider columns need larger type or more line spacing.",
    },
    {
      title: "Golden ratio in practice",
      body:
        "Use φ to split space between image and text zones, not as a decoration — one clear focal area beats many small φ boxes.",
    },
    {
      title: "Type that fits the format",
      body:
        "Words use a 12-column margin and snapped vertical rhythm (scaled 8 pt step) so blocks line up with typical GridSeed grids. Pick 3–8 lines and a font preset; Illustrator uses the first installed font in each stack.",
    },
    {
      title: "Layout / Levels (5×7)",
      body:
        "Red frame = live margin; cyan = 5×7 modules; pink = 2×4 focus. L1 calm; L2 grey top band; L3 full field; L4 bottom band; L5–L6 left/right thirds. Zone tints are story guides — not for print.",
    },
    {
      title: "Paper size + grid / layout",
      body:
        "Pick a format, then Grid or Layout. Layout L1–L6 are available for every listed paper / screen size. Example ids: layout_level3_tabloid_bleed, layout_level2_fb_post_1200.",
    },
  ];

  GRIDSEED.textSizePresets = [
    { id: "compact", label: "Compact — captions & UI" },
    { id: "standard", label: "Standard — balanced hierarchy" },
    { id: "large", label: "Large — emphasis" },
    { id: "poster", label: "Poster — big headline" },
    { id: "display", label: "Display — hero / cover" },
  ];

  GRIDSEED.fontPresets = [
    {
      id: "system",
      label: "System sans (Helvetica / Arial)",
      hint: "Safe default; closest match on your system.",
    },
    {
      id: "neo_grotesk",
      label: "Neo-grotesque",
      hint: "Helvetica family — tight, neutral UI and poster type.",
    },
    {
      id: "grotesk",
      label: "Grotesk — light",
      hint: "Lighter grotesque for airy layouts.",
    },
    {
      id: "humanist",
      label: "Humanist sans (Myriad-style)",
      hint: "Friendly, readable for long labels and decks.",
    },
    {
      id: "transitional",
      label: "Transitional serif (Times / Minion)",
      hint: "Classic print and editorial.",
    },
    {
      id: "editorial",
      label: "Editorial serif",
      hint: "Long-form and magazine tone.",
    },
    {
      id: "modern",
      label: "Modern / Georgia",
      hint: "Screen-friendly serif contrast.",
    },
    {
      id: "display",
      label: "Display / poster",
      hint: "Condensed / impact for headlines.",
    },
    {
      id: "mono",
      label: "Monospace",
      hint: "Specs, code, UI labels.",
    },
    {
      id: "slab",
      label: "Slab serif",
      hint: "Rockwell / Clarendon — posters, headlines, friendly print.",
    },
    {
      id: "geometric",
      label: "Geometric sans",
      hint: "Futura / Century Gothic — clean, modern, Bauhaus feel.",
    },
    {
      id: "rounded",
      label: "Rounded UI",
      hint: "SF Rounded / Arial Rounded — softer apps and social cards.",
    },
    {
      id: "literary",
      label: "Literary serif",
      hint: "Palatino / Garamond — books, long essays, elegant body.",
    },
    {
      id: "industrial",
      label: "Industrial / narrow",
      hint: "Condensed / DIN-style — headlines, wayfinding, dense UI.",
    },
  ];

  function copyForCategoryTone(categoryId, tone) {
    var lib = {
      poster_flyer: {
        professional: [
          "Annual Design Symposium",
          "Keynote & workshops — faculty + industry",
          "Saturday, 12 April · Main Hall, Building A",
          "Register at design.edu/symposium",
        ],
        playful: [
          "Make Bad Art Fast",
          "A night of weird prompts & pizza",
          "Fri 7 PM · Studio 4B",
          "Bring friends — stickers while they last",
        ],
        luxury: [
          "Atelier Open Evening",
          "Private viewing — Spring collection",
          "Thursday, 18:00 — RSVP only",
          "Enquiries: atelier@example.com",
        ],
        minimal: ["Exhibition", "New works", "12—26 Nov", "Gallery North"],
      },
      social: {
        professional: [
          "New case study: brand refresh",
          "How we unified print & social",
          "Read the breakdown →",
        ],
        playful: [
          "We finally organized our layers",
          "(Mostly.)",
          "Swipe for the chaos →",
          "Still reading? You’re our kind of people.",
        ],
        luxury: ["Quiet craft", "Limited run — numbered", "Discover the collection", "Private link — invite only"],
        minimal: ["Out now", "Issue 04", "Link in bio", "—"],
      },
      branding: {
        professional: [
          "Northwind Studio",
          "Strategy · Identity · Systems",
          "hello@northwind.studio",
        ],
        playful: [
          "Hi, we’re Pixel & Pencil",
          "We draw logos and bad jokes",
          "Let’s chat!",
          "Drop a line — we answer fast.",
        ],
        luxury: ["Maison Lumière", "Paris · Since 1924", "By appointment"],
        minimal: ["Untitled Mark", "Wordmark exploration", "v03"],
      },
      editorial: {
        professional: [
          "The Future of Print",
          "Long-form isn’t dead — it’s selective.",
          "In this issue: binding, paper, and slow design.",
        ],
        playful: [
          "Magazine therapy",
          "We interviewed twelve people about staplers.",
          "Plus: the best pull quotes of the year.",
        ],
        luxury: ["Volume XII", "The weight of ink", "Essay by M. Laurent"],
        minimal: ["Essay", "On margins", "pp. 14—27"],
      },
      packaging: {
        professional: [
          "Organic Oats — 500 g",
          "High fibre · No added sugar",
          "Recycling info on base",
        ],
        playful: ["Crunchy Friends", "Oats with opinions", "Best before: your next adventure"],
        luxury: ["Maison Grain", "Single-origin oats", "Limited batch"],
        minimal: ["Oats", "500 g", "Store dry"],
      },
      presentation: {
        professional: [
          "Q3 Results",
          "Revenue · Margin · Outlook",
          "Confidential — internal use only",
        ],
        playful: ["Slides that don’t put you to sleep", "(We tried)", "Questions?"],
        luxury: ["Executive briefing", "Board materials", "By invitation"],
        minimal: ["Agenda", "01 — 04", "Thank you"],
      },
      ui_icons: {
        professional: [
          "Icon set — 24 px grid",
          "Stroke 2 px · Rounded caps",
          "Export SVG & PDF",
        ],
        playful: ["Tiny drawings", "Big feelings", "Tap responsibly"],
        luxury: ["Glyph collection", "Refined for retina", "Private beta"],
        minimal: ["Icons", "v1.2", "WIP"],
      },
    };
    var pack = lib[categoryId] || lib.poster_flyer;
    return pack[tone] || pack.professional;
  }

  GRIDSEED.copyForCategoryTone = copyForCategoryTone;

  root.GRIDSEED_DATA = GRIDSEED;
})(typeof window !== "undefined" ? window : this);
(function () {
  var cs = null;
  try {
    cs = new CSInterface();
  } catch (e1) {
    cs = null;
  }

  var data = window.GRIDSEED_DATA;
  var selectedPaperVariantId = null;

  function $(sel) {
    return document.querySelector(sel);
  }

  function $all(sel) {
    return Array.prototype.slice.call(document.querySelectorAll(sel));
  }

  function escEval(s) {
    return String(s)
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/\r/g, "\\r")
      .replace(/\n/g, "\\n");
  }

  function runDispatch(payload, onDone) {
    var inner = escEval(payload);
    var script =
      "(function(){ try { return String(gridseed_dispatch(\"" + inner + "\")); } catch (e) { return \"ERR:\" + String(e); } })();";
    if (!cs || !cs.evalScript) {
      if (onDone) {
        onDone("ERR:CEP — Open this panel inside Illustrator (not a normal browser).");
      }
      return;
    }
    cs.evalScript(script, function (res) {
      var out = res;
      if (out === undefined || out === null || out === "" || out === "undefined") {
        out =
          "ERR:empty — Host script did not return. Open a document, then try again. If it persists, reinstall jsx/hostscript.jsx.";
      }
      if (onDone) onDone(out);
      else if (out && String(out).indexOf("ERR") === 0) {
        console.warn("GridSeed host:", out);
      }
    });
  }

  function setStatus(msg) {
    var el = $("#statusLine");
    if (el) el.textContent = msg || "";
  }

  function fillCopyCategories() {
    var sel = $("#copyCategory");
    if (!sel || !data || !data.categories) return;
    if (sel.options.length > 0) return;
    data.categories.forEach(function (c) {
      var opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = c.label;
      sel.appendChild(opt);
    });
  }

  function fillCopyLineCount() {
    var sel = $("#copyLineCount");
    if (!sel || sel.options.length > 0) return;
    var n;
    for (n = 3; n <= 8; n++) {
      var opt = document.createElement("option");
      opt.value = String(n);
      opt.textContent = n + " lines";
      if (n === 4) {
        opt.selected = true;
      }
      sel.appendChild(opt);
    }
  }

  function fillTypePresets() {
    var sz = $("#copyTextSize");
    var fn = $("#copyFont");
    if (!data || !data.textSizePresets || !data.fontPresets) return;
    if (sz && sz.options.length === 0) {
      data.textSizePresets.forEach(function (p) {
        var opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.label;
        sz.appendChild(opt);
      });
      sz.value = "standard";
    }
    if (fn && fn.options.length === 0) {
      data.fontPresets.forEach(function (p) {
        var opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.label;
        opt.title = p.hint || "";
        fn.appendChild(opt);
      });
      fn.value = "system";
    }
  }

  function currentTextSize() {
    var sel = $("#copyTextSize");
    return sel && sel.value ? sel.value : "standard";
  }

  function currentFontId() {
    var sel = $("#copyFont");
    return sel && sel.value ? sel.value : "system";
  }

  function currentPaperFormatIndex() {
    var sel = $("#paperFormat");
    if (!sel || sel.value === "") return 0;
    var n = parseInt(sel.value, 10);
    return isNaN(n) ? 0 : n;
  }

  var PREVIEW_SVG_NS = "http://www.w3.org/2000/svg";

  function previewSvgClear(svg) {
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }
  }

  function previewSvgRect(svg, attrs) {
    var r = document.createElementNS(PREVIEW_SVG_NS, "rect");
    var k;
    for (k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) {
        r.setAttribute(k, attrs[k]);
      }
    }
    svg.appendChild(r);
  }

  function previewSvgLine(svg, x1, y1, x2, y2, stroke, sw, opacity) {
    var ln = document.createElementNS(PREVIEW_SVG_NS, "line");
    ln.setAttribute("x1", x1);
    ln.setAttribute("y1", y1);
    ln.setAttribute("x2", x2);
    ln.setAttribute("y2", y2);
    ln.setAttribute("stroke", stroke);
    ln.setAttribute("stroke-width", sw != null ? sw : 0.35);
    if (opacity != null) {
      ln.setAttribute("opacity", opacity);
    }
    svg.appendChild(ln);
  }

  function previewAspectForSlug(slug) {
    var map = {
      a1: 594 / 841,
      a2: 420 / 594,
      a3: 297 / 420,
      a4: 210 / 297,
      a5: 148 / 210,
      dl: 99 / 210,
      tabloid: 11 / 17,
      letter: 8.5 / 11,
      ig_square: 1,
      ig_story: 1080 / 1920,
      fb_post: 1200 / 630,
      slide16_9: 1920 / 1080,
      yt_720: 1280 / 720,
      pin: 1000 / 1500,
      x_banner: 1500 / 500,
    };
    return map[slug] != null ? map[slug] : 1;
  }

  function previewPageRect(slug) {
    var ar = previewAspectForSlug(slug);
    var pad = 6;
    var mw = 100 - 2 * pad;
    var mh = 100 - 2 * pad;
    var pw;
    var ph;
    var px;
    var py;
    if (ar >= 1) {
      pw = mw;
      ph = mw / ar;
    } else {
      ph = mh;
      pw = mh * ar;
    }
    px = pad + (mw - pw) / 2;
    py = pad + (mh - ph) / 2;
    return { px: px, py: py, pw: pw, ph: ph };
  }

  function gridIdFromGridVariantId(templateId) {
    var i;
    if (!data || !data.paperFormats) {
      return null;
    }
    for (i = 0; i < data.paperFormats.length; i++) {
      var slug = data.paperFormats[i].slug;
      var prefix = "grid_" + slug + "_";
      if (String(templateId).indexOf(prefix) === 0) {
        return String(templateId).slice(prefix.length);
      }
    }
    return null;
  }

  function layoutLevelFromVariantId(templateId) {
    var m = String(templateId).match(/^layout_level(\d+)_/);
    return m ? parseInt(m[1], 10) : 0;
  }

  function previewDrawGrid(svg, page, gridId) {
    var px = page.px;
    var py = page.py;
    var pw = page.pw;
    var ph = page.ph;
    var cyan = "#00c8d4";
    var frame = "rgba(122, 143, 163, 0.45)";
    var i;
    var j;
    previewSvgRect(svg, {
      x: px,
      y: py,
      width: pw,
      height: ph,
      fill: "rgba(12, 18, 32, 0.92)",
      stroke: frame,
      "stroke-width": 0.5,
    });
    if (gridId === "12col_web") {
      for (i = 0; i <= 12; i++) {
        var x12 = px + (pw * i) / 12;
        previewSvgLine(svg, x12, py, x12, py + ph, cyan, 0.22, 0.55);
      }
    } else if (gridId === "6col_editorial") {
      for (i = 0; i <= 6; i++) {
        var x6 = px + (pw * i) / 6;
        previewSvgLine(svg, x6, py, x6, py + ph, cyan, 0.28, 0.62);
      }
    } else if (gridId === "rule_of_thirds") {
      previewSvgLine(svg, px + pw / 3, py, px + pw / 3, py + ph, cyan, 0.32, 0.68);
      previewSvgLine(svg, px + (2 * pw) / 3, py, px + (2 * pw) / 3, py + ph, cyan, 0.32, 0.68);
      previewSvgLine(svg, px, py + ph / 3, px + pw, py + ph / 3, cyan, 0.32, 0.68);
      previewSvgLine(svg, px, py + (2 * ph) / 3, px + pw, py + (2 * ph) / 3, cyan, 0.32, 0.68);
    } else if (gridId === "golden_ratio") {
      previewSvgLine(svg, px + pw * 0.382, py, px + pw * 0.382, py + ph, cyan, 0.32, 0.68);
      previewSvgLine(svg, px + pw * 0.618, py, px + pw * 0.618, py + ph, cyan, 0.32, 0.68);
      previewSvgLine(svg, px, py + ph * 0.382, px + pw, py + ph * 0.382, cyan, 0.32, 0.68);
      previewSvgLine(svg, px, py + ph * 0.618, px + pw, py + ph * 0.618, cyan, 0.32, 0.68);
    } else if (gridId === "bento_3x3") {
      for (i = 0; i <= 3; i++) {
        previewSvgLine(svg, px + (pw * i) / 3, py, px + (pw * i) / 3, py + ph, cyan, 0.3, 0.62);
      }
      for (j = 0; j <= 3; j++) {
        previewSvgLine(svg, px, py + (ph * j) / 3, px + pw, py + (ph * j) / 3, cyan, 0.3, 0.62);
      }
    } else if (gridId === "8pt_baseline") {
      for (j = 0; j <= 16; j++) {
        previewSvgLine(svg, px, py + (ph * j) / 16, px + pw, py + (ph * j) / 16, cyan, 0.14, 0.48);
      }
    } else if (gridId === "modular_8") {
      for (i = 0; i <= 8; i++) {
        previewSvgLine(svg, px + (pw * i) / 8, py, px + (pw * i) / 8, py + ph, cyan, 0.18, 0.52);
      }
      for (j = 0; j <= 8; j++) {
        previewSvgLine(svg, px, py + (ph * j) / 8, px + pw, py + (ph * j) / 8, cyan, 0.18, 0.52);
      }
    } else if (gridId === "bento_5x7") {
      for (i = 0; i <= 5; i++) {
        previewSvgLine(svg, px + (pw * i) / 5, py, px + (pw * i) / 5, py + ph, cyan, 0.26, 0.62);
      }
      for (j = 0; j <= 7; j++) {
        previewSvgLine(svg, px, py + (ph * j) / 7, px + pw, py + (ph * j) / 7, cyan, 0.26, 0.62);
      }
    } else {
      for (i = 0; i <= 3; i++) {
        previewSvgLine(svg, px + (pw * i) / 3, py, px + (pw * i) / 3, py + ph, cyan, 0.22, 0.55);
      }
    }
  }

  function previewDrawLayout(svg, page, level) {
    var px = page.px;
    var py = page.py;
    var pw = page.pw;
    var ph = page.ph;
    var m = Math.min(pw, ph) * 0.08;
    var il = px + m;
    var it = py + m;
    var iw = pw - 2 * m;
    var ih = ph - 2 * m;
    var ir = il + iw;
    var ib = it + ih;
    var midY = it + ih / 2;
    var xRThird = il + (2 * iw) / 3;
    var grey = "rgba(72, 72, 78, 0.65)";
    var red = "#dc2846";
    var cyan = "#00c8d4";
    var i;
    var j;

    previewSvgRect(svg, {
      x: px,
      y: py,
      width: pw,
      height: ph,
      fill: "rgba(12, 18, 32, 0.92)",
      stroke: "rgba(122, 143, 163, 0.45)",
      "stroke-width": 0.5,
    });

    if (level === 2) {
      previewSvgRect(svg, {
        x: il,
        y: it,
        width: iw,
        height: ih / 2,
        fill: grey,
      });
    } else if (level === 3) {
      previewSvgRect(svg, {
        x: il,
        y: it,
        width: iw,
        height: ih,
        fill: grey,
      });
    } else if (level === 4) {
      previewSvgRect(svg, {
        x: il,
        y: midY,
        width: iw,
        height: ih / 2,
        fill: grey,
      });
    } else if (level === 5) {
      previewSvgRect(svg, {
        x: il,
        y: it,
        width: iw / 3,
        height: ih,
        fill: grey,
      });
    } else if (level === 6) {
      previewSvgRect(svg, {
        x: xRThird,
        y: it,
        width: iw / 3,
        height: ih,
        fill: grey,
      });
    }

    previewSvgRect(svg, {
      x: il,
      y: it,
      width: iw,
      height: ih,
      fill: "none",
      stroke: red,
      "stroke-width": 0.55,
    });

    for (i = 0; i <= 5; i++) {
      var vx = il + (iw * i) / 5;
      previewSvgLine(svg, vx, it, vx, ib, cyan, 0.2, 0.52);
    }
    for (j = 0; j <= 7; j++) {
      var hy = it + (ih * j) / 7;
      previewSvgLine(svg, il, hy, ir, hy, cyan, 0.2, 0.52);
    }

    previewSvgRect(svg, {
      x: il + iw / 5,
      y: it + ih / 7,
      width: (2 * iw) / 5,
      height: (4 * ih) / 7,
      fill: "rgba(255, 160, 200, 0.42)",
      stroke: "rgba(200, 70, 120, 0.85)",
      "stroke-width": 0.28,
    });
  }

  function renderTemplatePreview() {
    var svg = $("#templatePreviewSvg");
    var cap = $("#templatePreviewCaption");
    if (!svg || !data || !data.paperFormats) {
      return;
    }
    var idx = currentPaperFormatIndex();
    var pf = data.paperFormats[idx];
    if (!pf) {
      return;
    }
    var tid = selectedPaperVariantId;
    previewSvgClear(svg);
    if (!tid) {
      if (cap) {
        cap.textContent = "Select a format and a grid or layout chip.";
      }
      return;
    }
    var page = previewPageRect(pf.slug);
    var variantLabel = "";
    var vi;
    for (vi = 0; vi < pf.variants.length; vi++) {
      if (pf.variants[vi].id === tid) {
        variantLabel = pf.variants[vi].label;
        break;
      }
    }
    var gid = gridIdFromGridVariantId(tid);
    if (gid) {
      previewDrawGrid(svg, page, gid);
    } else if (String(tid).indexOf("layout_level") === 0) {
      var lv = layoutLevelFromVariantId(tid);
      previewDrawLayout(svg, page, lv > 0 ? lv : 1);
    } else {
      previewSvgRect(svg, {
        x: page.px,
        y: page.py,
        width: page.pw,
        height: page.ph,
        fill: "rgba(12, 18, 32, 0.92)",
        stroke: "rgba(122, 143, 163, 0.45)",
        "stroke-width": 0.5,
      });
    }
    if (cap) {
      cap.textContent =
        pf.label +
        " — " +
        (variantLabel || tid) +
        " · schematic preview (proportions + guides).";
    }
  }

  function renderPaperVariants() {
    var host = $("#paperVariantList");
    if (!host || !data || !data.paperFormats) return;
    var idx = currentPaperFormatIndex();
    var pf = data.paperFormats[idx];
    if (!pf || !pf.variants) return;
    host.innerHTML = "";
    pf.variants.forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "variant-chip";
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("data-template-id", v.id);
      var tag = document.createElement("span");
      tag.className = "variant-chip__tag";
      tag.textContent = v.tag;
      var lab = document.createElement("span");
      lab.className = "variant-chip__label";
      lab.textContent = v.label;
      b.appendChild(tag);
      b.appendChild(lab);
      b.addEventListener("click", function () {
        $all("#paperVariantList .variant-chip").forEach(function (x) {
          x.classList.remove("is-selected");
          x.setAttribute("aria-pressed", "false");
        });
        b.classList.add("is-selected");
        b.setAttribute("aria-pressed", "true");
        selectedPaperVariantId = v.id;
        renderTemplatePreview();
      });
      host.appendChild(b);
    });
    var first = host.querySelector(".variant-chip");
    if (first) {
      first.click();
    } else {
      selectedPaperVariantId = null;
      renderTemplatePreview();
    }
  }

  function fillPaperFormatSelect() {
    var sel = $("#paperFormat");
    if (!sel || !data || !data.paperFormats) return;
    if (sel.options.length === 0) {
      data.paperFormats.forEach(function (pf, i) {
        var opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = pf.label + " — " + pf.note;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", renderPaperVariants);
    }
    renderPaperVariants();
  }

  function initPaperFormatBlock() {
    var btnNew = $("#btnNewFromPaper");
    var btnBleed = $("#btnPaperBleed");
    if (btnNew && !btnNew.dataset.bound) {
      btnNew.dataset.bound = "1";
      btnNew.addEventListener("click", function () {
        if (!selectedPaperVariantId) return;
        runDispatch("template|" + selectedPaperVariantId, function (r) {
          setStatus(
            r === "OK"
              ? "Created document — default grid on “GridSeed Grid”; Layout presets use modular zones. Trim/safe on “GridSeed Trim/Safe” when the preset includes them."
              : String(r)
          );
        });
      });
    }
    if (btnBleed && !btnBleed.dataset.bound) {
      btnBleed.dataset.bound = "1";
      btnBleed.addEventListener("click", function () {
        if (!selectedPaperVariantId) return;
        runDispatch("bleed_guides|" + selectedPaperVariantId, function (r) {
          setStatus(
            r === "OK"
              ? "Trim (orange) & safe (magenta) guides updated — check layers GridSeed Trim / Safe."
              : String(r)
          );
        });
      });
    }
  }

  function renderTemplates() {
    var host = $("#templateList");
    if (!host || !data || !data.templates) return;
    host.innerHTML = "";
    var cats = {};
    data.categories.forEach(function (c) {
      cats[c.id] = c.label;
    });
    data.templates.forEach(function (t) {
      var card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        '<h3 class="card-title"></h3>' +
        '<p class="card-meta"></p>' +
        '<p class="card-blurb"></p>' +
        '<div class="card-actions">' +
        '<button type="button" class="btn primary js-new-doc">New document</button>' +
        '<button type="button" class="btn ghost js-bleed">Refresh trim &amp; safe guides</button>' +
        "</div>";
      card.querySelector(".card-title").textContent = t.name;
      card.querySelector(".card-meta").textContent = cats[t.category] || t.category;
      card.querySelector(".card-blurb").textContent = t.blurb;
      card.querySelector(".js-new-doc").addEventListener("click", function () {
        runDispatch("template|" + t.id, function (r) {
          setStatus(
            r === "OK"
              ? "Created: " +
                  t.name +
                  " — default grid on layer “GridSeed Grid”; trim/safe on “GridSeed Trim/Safe” when this preset includes them."
              : String(r)
          );
        });
      });
      card.querySelector(".js-bleed").addEventListener("click", function () {
        runDispatch("bleed_guides|" + t.id, function (r) {
          setStatus(
            r === "OK"
              ? "Trim (orange) & safe (magenta) guides updated — check layers GridSeed Trim / Safe."
              : String(r)
          );
        });
      });
      host.appendChild(card);
    });
  }

  function renderSizes() {
    var host = $("#sizeQuickList");
    if (!host || !data || !data.sizePresets) return;
    host.innerHTML = "";
    data.sizePresets.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = p.label;
      b.addEventListener("click", function () {
        runDispatch("template|" + p.id, function (r) {
          setStatus(
            r === "OK"
              ? "New: " +
                  p.label +
                  " — default grid on “GridSeed Grid”; color mode & units set; trim/safe if the preset includes them."
              : String(r)
          );
        });
      });
      host.appendChild(b);
    });
  }

  function renderGrids() {
    var host = $("#gridList");
    if (!host || !data || !data.grids) return;
    host.innerHTML = "";
    data.grids.forEach(function (g) {
      var row = document.createElement("div");
      row.className = "grid-row";
      row.innerHTML =
        '<div class="grid-row-main">' +
        '<span class="grid-name"></span>' +
        '<button type="button" class="btn small js-apply-grid">Apply</button>' +
        '<button type="button" class="btn small ghost js-explain">Explain</button>' +
        "</div>" +
        '<p class="grid-explain is-hidden"></p>';
      row.querySelector(".grid-name").textContent = g.name;
      var explainEl = row.querySelector(".grid-explain");
      explainEl.textContent = g.explain;
      row.querySelector(".js-explain").addEventListener("click", function () {
        explainEl.classList.toggle("is-hidden");
      });
      row.querySelector(".js-apply-grid").addEventListener("click", function () {
        var clear = $("#chkClearGuides").checked;
        runDispatch("grid|" + g.id + "|" + (clear ? "1" : "0"), function (r) {
          var s = String(r);
          if (s.indexOf("ERR") === 0) {
            setStatus(
              s +
                " — Open the Layers panel and look for “GridSeed Grid” (cyan construction lines)."
            );
          } else {
            setStatus(
              "Applied: " +
                g.name +
                " — cyan lines are on layer “GridSeed Grid” (open the Layers panel if you don’t see them)."
            );
          }
        });
      });
      host.appendChild(row);
    });
  }

  function renderTips() {
    var host = $("#tipList");
    if (!host || !data || !data.tips) return;
    host.innerHTML = "";
    data.tips.forEach(function (tip) {
      var block = document.createElement("article");
      block.className = "tip";
      block.innerHTML =
        '<h3 class="tip-title"></h3><p class="tip-body"></p>';
      block.querySelector(".tip-title").textContent = tip.title;
      block.querySelector(".tip-body").textContent = tip.body;
      host.appendChild(block);
    });
  }

  function currentCategoryId() {
    var sel = $("#copyCategory");
    return sel ? sel.value : "poster_flyer";
  }

  function currentTone() {
    var sel = $("#copyTone");
    return sel ? sel.value : "professional";
  }

  function currentCopyLineCount() {
    var sel = $("#copyLineCount");
    if (!sel || !sel.value) return 4;
    var n = parseInt(sel.value, 10);
    if (isNaN(n)) return 4;
    return Math.max(3, Math.min(8, n));
  }

  var COPY_PAD_LINES = [
    "Supporting detail · written to the artboard rhythm.",
    "Another line · caption, meta, or subhead.",
    "Call to action · date, link, or venue.",
    "Footer · credits, terms, or contact.",
  ];

  function padCopyLines(lines, targetCount) {
    var out = lines ? lines.slice() : [];
    var j = 0;
    while (out.length < targetCount && j < 40) {
      out.push(COPY_PAD_LINES[j % COPY_PAD_LINES.length]);
      j++;
    }
    return out.slice(0, targetCount);
  }

  function copyLinesForInsert() {
    if (!data || !data.copyForCategoryTone) return [];
    var raw = data.copyForCategoryTone(currentCategoryId(), currentTone());
    return padCopyLines(raw, currentCopyLineCount());
  }

  function refreshCopyPreview() {
    if (!data || !data.copyForCategoryTone) return;
    var lines = copyLinesForInsert();
    var out = $("#copyPreview");
    if (out) out.textContent = lines.join("\n\n");
  }

  function insertCopy() {
    if (!data || !data.copyForCategoryTone) return;
    var lines = copyLinesForInsert();
    var body = lines.join("<<<GRIDSEED>>>");
    var payload = "text|" + currentTextSize() + "|" + currentFontId() + "|" + body;
    runDispatch(payload, function (r) {
      setStatus(
        r === "OK"
          ? "Type on “GridSeed Copy” — left-aligned to a 12-column margin; vertical rhythm snapped to baseline step; font matches preset if installed."
          : String(r)
      );
    });
  }

  function initTabs() {
    $all(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var name = tab.getAttribute("data-tab");
        $all(".tab").forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        $all(".panel").forEach(function (p) {
          p.hidden = p.getAttribute("data-panel") !== name;
        });
      });
    });
  }

  function initCopyControls() {
    var cat = $("#copyCategory");
    var tone = $("#copyTone");
    var sz = $("#copyTextSize");
    var fn = $("#copyFont");
    var lc = $("#copyLineCount");
    var regen = $("#btnRegenerate");
    var insert = $("#btnInsertCopy");
    if (cat) cat.addEventListener("change", refreshCopyPreview);
    if (tone) tone.addEventListener("change", refreshCopyPreview);
    if (sz) sz.addEventListener("change", refreshCopyPreview);
    if (fn) fn.addEventListener("change", refreshCopyPreview);
    if (lc) lc.addEventListener("change", refreshCopyPreview);
    if (regen) regen.addEventListener("click", refreshCopyPreview);
    if (insert) insert.addEventListener("click", insertCopy);
    refreshCopyPreview();
  }

  function initLockGuides() {
    var btn = $("#btnLockGuides");
    if (!btn) return;
    btn.addEventListener("click", function () {
      runDispatch("lockguides|1", function () {
        setStatus("Lock guides command sent — if nothing changes, use View → Guides → Lock Guides in Illustrator.");
      });
    });
  }

  function boot() {
    try {
      data = window.GRIDSEED_DATA;
      if (!data) {
        setStatus(
          "Error: panel data missing. Reinstall the extension (js/gridseed-panel.js must load)."
        );
        return;
      }
      fillCopyCategories();
      fillCopyLineCount();
      fillTypePresets();
      fillPaperFormatSelect();
      renderTemplates();
      renderSizes();
      renderGrids();
      renderTips();
      if (!window.__gridseedListeners) {
        window.__gridseedListeners = true;
        initTabs();
        initCopyControls();
        initLockGuides();
        initPaperFormatBlock();
      }
      setStatus(
        "Ready — v1.8.0 · Words: more fonts, 3–8 lines, grid-aligned type on insert."
      );
    } catch (err) {
      setStatus("GridSeed UI error: " + (err && err.message ? err.message : String(err)));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  window.addEventListener("load", function () {
    var list = document.getElementById("templateList");
    if (list && list.children.length === 0) {
      boot();
    }
  });
  setTimeout(function () {
    var list = document.getElementById("templateList");
    if (list && list.children.length === 0) {
      boot();
    }
  }, 500);
})();
