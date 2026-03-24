/**
 * GridSeed — Illustrator host script (ExtendScript)
 * Creates documents, artboards, guides, and text frames.
 */

#target illustrator

var GRIDSEED_MM_TO_PT = 2.83464566929134;
var GRIDSEED_IN_TO_PT = 72;

function gridseed_mmToPt(mm) {
  return mm * GRIDSEED_MM_TO_PT;
}

function gridseed_inToPt(inches) {
  return inches * GRIDSEED_IN_TO_PT;
}

function gridseed_artboardRectFromSizePt(widthPt, heightPt) {
  return [0, heightPt, widthPt, 0];
}

function gridseed_applyDocPrefs(doc, colorSpace, units) {
  if (colorSpace === "RGB") {
    doc.documentColorSpace = DocumentColorSpace.RGB;
  } else {
    doc.documentColorSpace = DocumentColorSpace.CMYK;
  }
  if (units === "MM") {
    doc.rulerUnits = RulerUnits.Millimeters;
  } else if (units === "IN") {
    doc.rulerUnits = RulerUnits.Inches;
  } else if (units === "Pixels") {
    try {
      doc.rulerUnits = RulerUnits.Pixels;
    } catch (e) {
      doc.rulerUnits = RulerUnits.Points;
    }
  } else {
    doc.rulerUnits = RulerUnits.Points;
  }
}

function gridseed_setActiveArtboardRect(doc, rect) {
  var ab = doc.artboards[doc.artboards.getActiveArtboardIndex()];
  ab.artboardRect = rect;
}

function gridseed_artboardBounds(doc) {
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  return {
    left: r[0],
    top: r[1],
    right: r[2],
    bottom: r[3],
  };
}

function gridseed_getOrCreateLayer(doc, name) {
  var i;
  for (i = 0; i < doc.layers.length; i++) {
    if (doc.layers[i].name === name) {
      return doc.layers[i];
    }
  }
  var layer = doc.layers.add();
  layer.name = name;
  return layer;
}

function gridseed_removeLayerByName(doc, name) {
  var j;
  for (j = doc.layers.length - 1; j >= 0; j--) {
    if (doc.layers[j].name === name) {
      try {
        doc.layers[j].remove();
      } catch (e) {}
    }
  }
}

function gridseed_getGridFallbackLayer(doc) {
  return gridseed_getOrCreateLayer(doc, "GridSeed Grid");
}

function gridseed_addColoredLine(doc, layerName, vertical, coordPt, rr, gg, bb) {
  var b = gridseed_artboardBounds(doc);
  try {
    var layer = gridseed_getOrCreateLayer(doc, layerName);
    var p = layer.pathItems.add();
    if (vertical) {
      p.setEntirePath([
        [coordPt, b.top],
        [coordPt, b.bottom],
      ]);
    } else {
      p.setEntirePath([
        [b.left, coordPt],
        [b.right, coordPt],
      ]);
    }
    p.stroked = true;
    p.strokeWidth = 0.75;
    p.filled = false;
    var rgb = new RGBColor();
    rgb.red = rr;
    rgb.green = gg;
    rgb.blue = bb;
    p.strokeColor = rgb;
  } catch (e) {}
}

/**
 * Trim (orange) = final cut line inside bleed. Safe (magenta) = live area inside trim.
 */
function gridseed_drawTrimAndSafeGuides(doc, spec) {
  gridseed_removeLayerByName(doc, "GridSeed Trim");
  gridseed_removeLayerByName(doc, "GridSeed Safe");
  var b = gridseed_artboardBounds(doc);
  var left = b.left;
  var top = b.top;
  var right = b.right;
  var bottom = b.bottom;
  var bleed = spec.bleedPt || 0;
  var m = spec.marginMm ? gridseed_mmToPt(spec.marginMm) : 0;
  if (bleed > 0) {
    gridseed_addColoredLine(doc, "GridSeed Trim", true, left + bleed, 255, 120, 0);
    gridseed_addColoredLine(doc, "GridSeed Trim", true, right - bleed, 255, 120, 0);
    gridseed_addColoredLine(doc, "GridSeed Trim", false, top - bleed, 255, 120, 0);
    gridseed_addColoredLine(doc, "GridSeed Trim", false, bottom + bleed, 255, 120, 0);
  }
  if (m > 0) {
    var ins = bleed + m;
    gridseed_addColoredLine(doc, "GridSeed Safe", true, left + ins, 220, 100, 255);
    gridseed_addColoredLine(doc, "GridSeed Safe", true, right - ins, 220, 100, 255);
    gridseed_addColoredLine(doc, "GridSeed Safe", false, top - ins, 220, 100, 255);
    gridseed_addColoredLine(doc, "GridSeed Safe", false, bottom + ins, 220, 100, 255);
  }
}

function gridseed_strokeGridLine(pathItem) {
  try {
    var rgb = new RGBColor();
    rgb.red = 0;
    rgb.green = 210;
    rgb.blue = 255;
    pathItem.strokeColor = rgb;
  } catch (e) {}
}

/**
 * Draws layout lines as paths on "GridSeed Grid".
 * Native doc.guides + Orientation is unreliable on many Illustrator builds; paths always show.
 */
function gridseed_addGuide(doc, vertical, coordPt) {
  var b = gridseed_artboardBounds(doc);
  try {
    var layer = gridseed_getGridFallbackLayer(doc);
    var p = layer.pathItems.add();
    if (vertical) {
      p.setEntirePath([
        [coordPt, b.top],
        [coordPt, b.bottom],
      ]);
    } else {
      p.setEntirePath([
        [b.left, coordPt],
        [b.right, coordPt],
      ]);
    }
    p.stroked = true;
    p.strokeWidth = 1.25;
    p.filled = false;
    gridseed_strokeGridLine(p);
  } catch (e) {}
}

function gridseed_clearGuides(doc) {
  var n = doc.guides.length;
  var i;
  for (i = n - 1; i >= 0; i--) {
    try {
      doc.guides[i].remove();
    } catch (e) {}
  }
}

function gridseed_clearGridSeedConstructionLayers(doc) {
  var names = [
    "GridSeed Isometric",
    "GridSeed Grid",
    "GridSeed Layout Margin",
    "GridSeed Focus Zone",
    "GridSeed Zones",
  ];
  var j;
  for (j = doc.layers.length - 1; j >= 0; j--) {
    var k;
    for (k = 0; k < names.length; k++) {
      if (doc.layers[j].name === names[k]) {
        try {
          doc.layers[j].remove();
        } catch (e) {}
      }
    }
  }
}

function gridseed_safeMarginPt(doc, marginPt) {
  var b = gridseed_artboardBounds(doc);
  var w = b.right - b.left;
  var h = b.top - b.bottom;
  var minDim = Math.min(w, h);
  var m = Math.min(marginPt, minDim * 0.12);
  return Math.max(2, m);
}

function gridseed_safeGutterPt(doc, gutterPt) {
  var b = gridseed_artboardBounds(doc);
  var w = b.right - b.left;
  var g = Math.min(gutterPt, w * 0.04);
  return Math.max(1, g);
}

/** Copy a base spec and pin which grid applies on “New document” (cyan construction). */
function gridseed_specWithGrid(base, gridId) {
  return {
    wPt: base.wPt,
    hPt: base.hPt,
    bleedPt: base.bleedPt,
    color: base.color,
    units: base.units,
    marginMm: base.marginMm,
    defaultGrid: gridId,
  };
}

/**
 * Template specs: wPt, hPt, bleedPt, color, units, marginMm (optional safe area inside trim)
 * Optional defaultGrid: host applies this grid id instead of the heuristic in gridseed_defaultGridIdForTemplate.
 */
function gridseed_getTemplateSpec(id) {
  var specs = {};
  var T = function (wMm, hMm, bleedMm, color, units, marginMm) {
    return {
      wPt: gridseed_mmToPt(wMm),
      hPt: gridseed_mmToPt(hMm),
      bleedPt: bleedMm ? gridseed_mmToPt(bleedMm) : 0,
      color: color,
      units: units || "MM",
      marginMm: marginMm || 0,
    };
  };
  var Tin = function (wIn, hIn, bleedIn, color, units, marginMm) {
    return {
      wPt: gridseed_inToPt(wIn),
      hPt: gridseed_inToPt(hIn),
      bleedPt: bleedIn ? gridseed_inToPt(bleedIn) : 0,
      color: color,
      units: units || "IN",
      marginMm: marginMm || 0,
    };
  };
  var Px = function (w, h, marginMm) {
    return {
      wPt: w,
      hPt: h,
      bleedPt: 0,
      color: "RGB",
      units: "Pixels",
      marginMm: marginMm || 0,
    };
  };

  // Poster / Flyer
  specs["poster_a1_bleed"] = T(594, 841, 3, "CMYK", "MM", 15);
  specs["poster_a2_bleed"] = T(420, 594, 3, "CMYK", "MM", 12);
  specs["poster_a3_bleed"] = T(297, 420, 3, "CMYK", "MM", 10);
  specs["poster_a4_bleed"] = T(210, 297, 3, "CMYK", "MM", 10);
  specs["poster_us_tabloid_bleed"] = Tin(11, 17, 0.125, "CMYK", "IN", 12.7);
  specs["flyer_dl_bleed"] = T(99, 210, 3, "CMYK", "MM", 8);
  specs["flyer_a5_bleed"] = T(148, 210, 3, "CMYK", "MM", 8);
  specs["flyer_a6_bleed"] = T(105, 148, 3, "CMYK", "MM", 6);

  // Social (RGB)
  specs["social_ig_post_1080"] = Px(1080, 1080, 0);
  specs["social_ig_story_1080"] = Px(1080, 1920, 0);
  specs["social_linkedin_banner"] = Px(1584, 396, 0);
  specs["social_x_header"] = Px(1500, 500, 0);
  specs["social_fb_post_1200"] = Px(1200, 630, 0);
  specs["social_pinterest_pin"] = Px(1000, 1500, 0);
  specs["social_youtube_thumb"] = Px(1280, 720, 0);
  specs["social_tiktok_1080"] = Px(1080, 1920, 0);

  // Branding
  specs["brand_logo_exploration"] = T(200, 200, 0, "RGB", "MM", 0);
  specs["brand_bizcard_us_bleed"] = Tin(3.5, 2, 0.125, "CMYK", "IN", 3.2);
  specs["brand_bizcard_iso_bleed"] = T(85, 55, 3, "CMYK", "MM", 3);
  specs["brand_letterhead_a4_bleed"] = T(210, 297, 3, "CMYK", "MM", 20);
  specs["brand_letterhead_us_bleed"] = Tin(8.5, 11, 0.125, "CMYK", "IN", 12.7);

  // Editorial
  specs["editorial_mag_spread_a4_bleed"] = T(420, 297, 3, "CMYK", "MM", 12);
  specs["editorial_mag_cover_a4_bleed"] = T(220, 297, 3, "CMYK", "MM", 12);
  specs["editorial_newspaper_broadsheet"] = T(750, 600, 0, "CMYK", "MM", 15);

  // Packaging
  specs["packaging_dieline_a4"] = T(210, 297, 0, "CMYK", "MM", 10);
  specs["packaging_box_flat_400"] = T(400, 300, 0, "CMYK", "MM", 8);

  // Presentation / screen
  specs["presentation_16_9_hd"] = Px(1920, 1080, 0);
  specs["presentation_16_9_4k"] = Px(3840, 2160, 0);
  specs["presentation_4_3"] = Px(1024, 768, 0);
  specs["presentation_a4_landscape"] = T(297, 210, 0, "RGB", "MM", 12);

  // UI / icons
  specs["ui_icon_sheet_1024"] = Px(1024, 1024, 0);
  specs["ui_mobile_1080"] = Px(1080, 1920, 0);

  // Layout / Levels — same artboard specs as paper-grid list; L1–L6 per format
  (function gridseed_registerLayoutLevelTemplates() {
    var layouts = [
      { layoutSlug: "a1_bleed", fn: function () { return T(594, 841, 3, "CMYK", "MM", 15); } },
      { layoutSlug: "a2_bleed", fn: function () { return T(420, 594, 3, "CMYK", "MM", 12); } },
      { layoutSlug: "a3_bleed", fn: function () { return T(297, 420, 3, "CMYK", "MM", 10); } },
      { layoutSlug: "a4_bleed", fn: function () { return T(210, 297, 3, "CMYK", "MM", 10); } },
      { layoutSlug: "a5_bleed", fn: function () { return T(148, 210, 3, "CMYK", "MM", 8); } },
      { layoutSlug: "dl_bleed", fn: function () { return T(99, 210, 3, "CMYK", "MM", 8); } },
      { layoutSlug: "tabloid_bleed", fn: function () { return Tin(11, 17, 0.125, "CMYK", "IN", 12.7); } },
      { layoutSlug: "letter_bleed", fn: function () { return Tin(8.5, 11, 0.125, "CMYK", "IN", 12.7); } },
      { layoutSlug: "ig_square_1080", fn: function () { return Px(1080, 1080, 0); } },
      { layoutSlug: "ig_story_1080", fn: function () { return Px(1080, 1920, 0); } },
      { layoutSlug: "fb_post_1200", fn: function () { return Px(1200, 630, 0); } },
      { layoutSlug: "slide16_9", fn: function () { return Px(1920, 1080, 0); } },
      { layoutSlug: "yt_720", fn: function () { return Px(1280, 720, 0); } },
      { layoutSlug: "pin_1000_1500", fn: function () { return Px(1000, 1500, 0); } },
      { layoutSlug: "x_banner_1500", fn: function () { return Px(1500, 500, 0); } },
    ];
    var li;
    var lv;
    for (li = 0; li < layouts.length; li++) {
      for (lv = 1; lv <= 6; lv++) {
        specs["layout_level" + lv + "_" + layouts[li].layoutSlug] = layouts[li].fn();
      }
    }
  })();

  (function gridseed_registerPaperGridTemplates() {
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
    var papers = [
      { slug: "a1", fn: function () { return T(594, 841, 3, "CMYK", "MM", 15); } },
      { slug: "a2", fn: function () { return T(420, 594, 3, "CMYK", "MM", 12); } },
      { slug: "a3", fn: function () { return T(297, 420, 3, "CMYK", "MM", 10); } },
      { slug: "a4", fn: function () { return T(210, 297, 3, "CMYK", "MM", 10); } },
      { slug: "a5", fn: function () { return T(148, 210, 3, "CMYK", "MM", 8); } },
      { slug: "dl", fn: function () { return T(99, 210, 3, "CMYK", "MM", 8); } },
      { slug: "tabloid", fn: function () { return Tin(11, 17, 0.125, "CMYK", "IN", 12.7); } },
      { slug: "letter", fn: function () { return Tin(8.5, 11, 0.125, "CMYK", "IN", 12.7); } },
      { slug: "ig_square", fn: function () { return Px(1080, 1080, 0); } },
      { slug: "ig_story", fn: function () { return Px(1080, 1920, 0); } },
      { slug: "fb_post", fn: function () { return Px(1200, 630, 0); } },
      { slug: "slide16_9", fn: function () { return Px(1920, 1080, 0); } },
      { slug: "yt_720", fn: function () { return Px(1280, 720, 0); } },
      { slug: "pin", fn: function () { return Px(1000, 1500, 0); } },
      { slug: "x_banner", fn: function () { return Px(1500, 500, 0); } },
    ];
    var pi;
    var gi;
    for (pi = 0; pi < papers.length; pi++) {
      for (gi = 0; gi < grids.length; gi++) {
        specs["grid_" + papers[pi].slug + "_" + grids[gi]] = gridseed_specWithGrid(
          papers[pi].fn(),
          grids[gi]
        );
      }
    }
  })();

  return specs[id] || null;
}

function gridseed_isLayoutLevelsTemplate(templateId) {
  return String(templateId).indexOf("layout_level") === 0;
}

function gridseed_layoutLevelFromTemplateId(templateId) {
  var s = String(templateId);
  if (s.indexOf("layout_level6") === 0) {
    return 6;
  }
  if (s.indexOf("layout_level5") === 0) {
    return 5;
  }
  if (s.indexOf("layout_level4") === 0) {
    return 4;
  }
  if (s.indexOf("layout_level3") === 0) {
    return 3;
  }
  if (s.indexOf("layout_level2") === 0) {
    return 2;
  }
  return 1;
}

function gridseed_layoutInsetPtFromSpec(spec) {
  var bleed = spec.bleedPt || 0;
  var m = spec.marginMm ? gridseed_mmToPt(spec.marginMm) : 0;
  return bleed + m;
}

function gridseed_addStrokedRect(doc, layerName, left, top, right, bottom, rr, gg, bb, sw) {
  var layer = gridseed_getOrCreateLayer(doc, layerName);
  var w = right - left;
  var h = top - bottom;
  var p = layer.pathItems.rectangle(top, left, w, h);
  p.filled = false;
  p.stroked = true;
  p.strokeWidth = sw;
  var rgb = new RGBColor();
  rgb.red = rr;
  rgb.green = gg;
  rgb.blue = bb;
  p.strokeColor = rgb;
  try {
    layer.printable = false;
  } catch (e0) {}
  return p;
}

function gridseed_addFilledRect(doc, layerName, left, top, right, bottom, rr, gg, bb, opacityPct) {
  var layer = gridseed_getOrCreateLayer(doc, layerName);
  var w = right - left;
  var h = top - bottom;
  var p = layer.pathItems.rectangle(top, left, w, h);
  p.filled = true;
  p.stroked = false;
  var rgb = new RGBColor();
  rgb.red = rr;
  rgb.green = gg;
  rgb.blue = bb;
  p.fillColor = rgb;
  try {
    p.opacity = opacityPct;
  } catch (e1) {}
  try {
    layer.printable = false;
  } catch (e2) {}
  return p;
}

function gridseed_addFocusZoneRect(doc, left, top, right, bottom) {
  var layer = gridseed_getOrCreateLayer(doc, "GridSeed Focus Zone");
  var w = right - left;
  var h = top - bottom;
  var p = layer.pathItems.rectangle(top, left, w, h);
  p.filled = true;
  p.stroked = true;
  p.strokeWidth = 1;
  var fillRgb = new RGBColor();
  fillRgb.red = 255;
  fillRgb.green = 160;
  fillRgb.blue = 200;
  p.fillColor = fillRgb;
  var strokeRgb = new RGBColor();
  strokeRgb.red = 220;
  strokeRgb.green = 60;
  strokeRgb.blue = 120;
  p.strokeColor = strokeRgb;
  try {
    p.opacity = 28;
  } catch (e3) {}
  try {
    layer.printable = false;
  } catch (e4) {}
  return p;
}

/**
 * “Layout / Levels” — red margin frame, 5×7 modular grid, pink 2×4 focus; L2–L6 add grey story zones (top, full, bottom, left third, right third).
 */
function gridseed_applyLayoutLevels(doc, spec, templateId) {
  try {
    doc.activate();
  } catch (eA) {}
  var level = gridseed_layoutLevelFromTemplateId(templateId);
  gridseed_removeLayerByName(doc, "GridSeed Layout Margin");
  gridseed_removeLayerByName(doc, "GridSeed Focus Zone");
  gridseed_removeLayerByName(doc, "GridSeed Zones");
  gridseed_removeLayerByName(doc, "GridSeed Grid");

  var b = gridseed_artboardBounds(doc);
  var left = b.left;
  var top = b.top;
  var right = b.right;
  var bottom = b.bottom;
  var aw = right - left;
  var ah = top - bottom;
  var minSide0 = Math.min(aw, ah);
  var marginPt = gridseed_layoutInsetPtFromSpec(spec);
  if (spec.units === "Pixels") {
    var pxIn = Math.max(48, minSide0 * 0.065);
    if (marginPt < pxIn) {
      marginPt = pxIn;
    }
  }
  var innerL = left + marginPt;
  var innerR = right - marginPt;
  var innerT = top - marginPt;
  var innerB = bottom + marginPt;
  var innerW = innerR - innerL;
  var innerH = innerT - innerB;
  if (innerW <= 0 || innerH <= 0) {
    return "ERR:layout_margin_too_large";
  }

  if (level === 2) {
    var midY2 = innerT - innerH / 2;
    gridseed_addFilledRect(doc, "GridSeed Zones", innerL, innerT, innerR, midY2, 55, 55, 58, 22);
  } else if (level === 3) {
    gridseed_addFilledRect(doc, "GridSeed Zones", innerL, innerT, innerR, innerB, 45, 45, 48, 28);
  } else if (level === 4) {
    var midY4 = innerT - innerH / 2;
    gridseed_addFilledRect(doc, "GridSeed Zones", innerL, midY4, innerR, innerB, 55, 55, 58, 22);
  } else if (level === 5) {
    var xSplitL = innerL + innerW / 3;
    gridseed_addFilledRect(doc, "GridSeed Zones", innerL, innerT, xSplitL, innerB, 52, 52, 56, 22);
  } else if (level === 6) {
    var xSplitR = innerL + (2 * innerW) / 3;
    gridseed_addFilledRect(doc, "GridSeed Zones", xSplitR, innerT, innerR, innerB, 52, 52, 56, 22);
  }

  gridseed_addStrokedRect(doc, "GridSeed Layout Margin", innerL, innerT, innerR, innerB, 220, 30, 40, 1.5);

  var gutter = gridseed_safeGutterPt(doc, 10);
  var cols = 5;
  var rows = 7;
  var cw = (innerW - (cols - 1) * gutter) / cols;
  var rh = (innerH - (rows - 1) * gutter) / rows;
  if (isNaN(cw) || cw <= 0 || isNaN(rh) || rh <= 0) {
    return "ERR:layout_grid_fit";
  }

  var docRef = app.activeDocument;
  if (!docRef) {
    return "ERR:no_document";
  }
  try {
    docRef.activate();
  } catch (eB) {}
  gridseed_gridBento(cols, rows, gutter, marginPt);

  var startCol = 1;
  var startRow = 1;
  var spanCols = 2;
  var spanRows = 4;
  var fl = innerL + startCol * (cw + gutter);
  var fr = fl + spanCols * cw + (spanCols - 1) * gutter;
  var ft = innerT - startRow * (rh + gutter);
  var fb = ft - (spanRows * rh + (spanRows - 1) * gutter);
  gridseed_addFocusZoneRect(doc, fl, ft, fr, fb);

  try {
    app.redraw();
  } catch (eR) {}
  return "OK";
}

/**
 * Default layout grid for new template documents (cyan paths on "GridSeed Grid").
 */
function gridseed_defaultGridIdForTemplate(templateId) {
  if (gridseed_isLayoutLevelsTemplate(templateId)) {
    return "bento_5x7";
  }
  var spec = gridseed_getTemplateSpec(templateId);
  if (!spec) {
    return "rule_of_thirds";
  }
  var w = spec.wPt;
  var h = spec.hPt;
  var minSide = Math.min(w, h);
  var u = spec.units || "Points";
  if (u === "Pixels") {
    if (minSide < 900) {
      return "rule_of_thirds";
    }
    if (minSide < 1600) {
      return "6col_editorial";
    }
    return "12col_web";
  }
  if (minSide < 220) {
    return "rule_of_thirds";
  }
  if (minSide < 420) {
    return "6col_editorial";
  }
  return "12col_web";
}

function gridseed_applyTemplate(templateId) {
  var spec = gridseed_getTemplateSpec(templateId);
  if (!spec) {
    return "ERR:unknown_template";
  }
  var colorSpace =
    spec.color === "RGB" ? DocumentColorSpace.RGB : DocumentColorSpace.CMYK;
  var doc = app.documents.add(colorSpace);
  try {
    doc.activate();
  } catch (eAct) {}
  gridseed_applyDocPrefs(doc, spec.color, spec.units);
  var rect = gridseed_artboardRectFromSizePt(spec.wPt, spec.hPt);
  gridseed_setActiveArtboardRect(doc, rect);
  gridseed_drawTrimAndSafeGuides(doc, spec);
  if (gridseed_isLayoutLevelsTemplate(templateId)) {
    try {
      gridseed_applyLayoutLevels(doc, spec, templateId);
    } catch (eLayout) {}
  } else {
    var gid = spec.defaultGrid ? spec.defaultGrid : gridseed_defaultGridIdForTemplate(templateId);
    try {
      gridseed_applyGrid(gid, false);
    } catch (eGrid) {}
  }
  try {
    app.redraw();
  } catch (e) {}
  return "OK";
}

function gridseed_addBleedMarginGuides(templateId) {
  var doc = app.activeDocument;
  if (!doc) {
    return "ERR:no_document";
  }
  var spec = gridseed_getTemplateSpec(templateId);
  if (!spec) {
    return "ERR:unknown_template";
  }
  gridseed_drawTrimAndSafeGuides(doc, spec);
  try {
    app.redraw();
  } catch (e) {}
  return "OK";
}

function gridseed_grid12Column(gutterPt, marginPt) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var innerL = left + marginPt;
  var innerR = right - marginPt;
  var innerT = top - marginPt;
  var innerB = bottom + marginPt;
  var innerW = innerR - innerL;
  var innerH = innerT - innerB;
  if (innerW <= 0 || innerH <= 0) {
    return "ERR:margin_too_large_for_artboard";
  }
  var colW = (innerW - 11 * gutterPt) / 12;
  if (isNaN(colW) || colW <= 0) {
    return "ERR:gutter_too_large_for_columns";
  }
  var x;
  var i;
  for (i = 0; i <= 12; i++) {
    x = innerL + i * (colW + gutterPt);
    gridseed_addGuide(doc, true, x);
  }
  gridseed_addGuide(doc, false, innerT);
  gridseed_addGuide(doc, false, innerB);
  return "OK";
}

function gridseed_grid8ptBaseline(stepPt, marginPt) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var y = top - marginPt;
  while (y > bottom + marginPt) {
    gridseed_addGuide(doc, false, y);
    y -= stepPt;
  }
  gridseed_addGuide(doc, true, left + marginPt);
  gridseed_addGuide(doc, true, right - marginPt);
  return "OK";
}

function gridseed_gridModular(modulePt, marginPt) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var x = left + marginPt;
  while (x < right - marginPt) {
    gridseed_addGuide(doc, true, x);
    x += modulePt;
  }
  var y = top - marginPt;
  while (y > bottom + marginPt) {
    gridseed_addGuide(doc, false, y);
    y -= modulePt;
  }
  return "OK";
}

function gridseed_gridGolden() {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var w = right - left;
  var h = top - bottom;
  var phi = 1.61803398875;
  var x1 = left + w / phi;
  var y1 = top - h / phi;
  gridseed_addGuide(doc, true, x1);
  gridseed_addGuide(doc, false, y1);
  gridseed_addGuide(doc, true, left + w / 2);
  gridseed_addGuide(doc, false, top - h / 2);
  return "OK";
}

function gridseed_gridRuleOfThirds() {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var w = right - left;
  var h = top - bottom;
  gridseed_addGuide(doc, true, left + w / 3);
  gridseed_addGuide(doc, true, left + (2 * w) / 3);
  gridseed_addGuide(doc, false, top - h / 3);
  gridseed_addGuide(doc, false, top - (2 * h) / 3);
  return "OK";
}

function gridseed_grid6Column(gutterPt, marginPt) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var innerL = left + marginPt;
  var innerR = right - marginPt;
  var innerT = top - marginPt;
  var innerB = bottom + marginPt;
  var innerW = innerR - innerL;
  var innerH = innerT - innerB;
  if (innerW <= 0 || innerH <= 0) {
    return "ERR:margin_too_large_for_artboard";
  }
  var colW = (innerW - 5 * gutterPt) / 6;
  if (isNaN(colW) || colW <= 0) {
    return "ERR:gutter_too_large_for_columns";
  }
  var i;
  var x;
  for (i = 0; i <= 6; i++) {
    x = innerL + i * (colW + gutterPt);
    gridseed_addGuide(doc, true, x);
  }
  gridseed_addGuide(doc, false, innerT);
  gridseed_addGuide(doc, false, innerB);
  return "OK";
}

function gridseed_gridSwiss(marginPt) {
  return gridseed_grid12Column(12, marginPt);
}

function gridseed_gridBento(cols, rows, gutterPt, marginPt) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var innerL = left + marginPt;
  var innerR = right - marginPt;
  var innerT = top - marginPt;
  var innerB = bottom + marginPt;
  var innerW = innerR - innerL;
  var innerH = innerT - innerB;
  var cw = (innerW - (cols - 1) * gutterPt) / cols;
  var rh = (innerH - (rows - 1) * gutterPt) / rows;
  var i;
  var j;
  var x;
  var y;
  for (i = 0; i <= cols; i++) {
    x = innerL + i * (cw + gutterPt);
    gridseed_addGuide(doc, true, x);
  }
  for (j = 0; j <= rows; j++) {
    y = innerT - j * (rh + gutterPt);
    gridseed_addGuide(doc, false, y);
  }
  return "OK";
}

function gridseed_constructionLayer(doc, name) {
  var layer = doc.layers.add();
  layer.name = name;
  return layer;
}

function gridseed_addLine(layer, x1, y1, x2, y2) {
  var p = layer.pathItems.add();
  p.setEntirePath([
    [x1, y1],
    [x2, y2],
  ]);
  p.stroked = true;
  p.strokeWidth = 0.25;
  p.filled = false;
  gridseed_strokeGridLine(p);
}

function gridseed_gridIsometric(angleDeg) {
  var doc = app.activeDocument;
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var layer = gridseed_constructionLayer(doc, "GridSeed Isometric");
  var rad = (angleDeg * Math.PI) / 180;
  var rad2 = rad + Math.PI / 3;
  var rad3 = rad - Math.PI / 3;
  var cx = (left + right) / 2;
  var cy = (top + bottom) / 2;
  var span = Math.max(right - left, top - bottom) * 1.2;
  var i;
  var t;
  var x1;
  var y1;
  var x2;
  var y2;
  for (i = -6; i <= 6; i++) {
    t = i * (span / 8);
    x1 = cx + t * Math.cos(rad) - span * Math.sin(rad);
    y1 = cy + t * Math.sin(rad) + span * Math.cos(rad);
    x2 = cx + t * Math.cos(rad) + span * Math.sin(rad);
    y2 = cy + t * Math.sin(rad) - span * Math.cos(rad);
    gridseed_addLine(layer, x1, y1, x2, y2);
    x1 = cx + t * Math.cos(rad2) - span * Math.sin(rad2);
    y1 = cy + t * Math.sin(rad2) + span * Math.cos(rad2);
    x2 = cx + t * Math.cos(rad2) + span * Math.sin(rad2);
    y2 = cy + t * Math.sin(rad2) - span * Math.cos(rad2);
    gridseed_addLine(layer, x1, y1, x2, y2);
    x1 = cx + t * Math.cos(rad3) - span * Math.sin(rad3);
    y1 = cy + t * Math.sin(rad3) + span * Math.cos(rad3);
    x2 = cx + t * Math.cos(rad3) + span * Math.sin(rad3);
    y2 = cy + t * Math.sin(rad3) - span * Math.cos(rad3);
    gridseed_addLine(layer, x1, y1, x2, y2);
  }
  try {
    layer.printable = false;
  } catch (e4) {}
  return "OK";
}

function gridseed_applyGrid(gridId, clearFirst) {
  var doc = app.activeDocument;
  if (!doc) {
    return "ERR:no_document";
  }
  try {
    doc.activate();
  } catch (eAct) {}
  if (clearFirst) {
    gridseed_clearGuides(doc);
    gridseed_clearGridSeedConstructionLayers(doc);
  }
  var margin = gridseed_safeMarginPt(doc, 36);
  var gutter = gridseed_safeGutterPt(doc, 12);
  var eightPt = 8;
  var b = gridseed_artboardBounds(doc);
  var minDim = Math.min(b.right - b.left, b.top - b.bottom);
  var module = Math.min(48, Math.max(8, minDim / 14));
  var res;
  if (gridId === "12col_web") {
    res = gridseed_grid12Column(gutter, margin);
  } else if (gridId === "8pt_baseline") {
    res = gridseed_grid8ptBaseline(eightPt, margin);
  } else if (gridId === "modular_8") {
    res = gridseed_gridModular(module, margin);
  } else if (gridId === "golden_ratio") {
    res = gridseed_gridGolden();
  } else if (gridId === "rule_of_thirds") {
    res = gridseed_gridRuleOfThirds();
  } else if (gridId === "6col_editorial") {
    res = gridseed_grid6Column(gutter, margin);
  } else if (gridId === "swiss_grid") {
    res = gridseed_gridSwiss(margin);
  } else if (gridId === "bento_3x3") {
    res = gridseed_gridBento(3, 3, gutter, margin);
  } else if (gridId === "bento_5x7") {
    res = gridseed_gridBento(5, 7, gutter, margin);
  } else if (gridId === "isometric_30") {
    res = gridseed_gridIsometric(30);
  } else {
    return "ERR:unknown_grid";
  }
  try {
    app.redraw();
  } catch (r) {}
  return res;
}

function gridseed_lockGuides() {
  try {
    app.executeMenuCommand("lockGuide");
  } catch (e) {}
  return "OK";
}

function gridseed_makeRectPath(doc, left, top, width, height) {
  try {
    return doc.pathItems.rectangle(top, left, width, height);
  } catch (e1) {
    var p = doc.pathItems.add();
    var bottom = top - height;
    var right = left + width;
    p.setEntirePath([
      [left, top],
      [right, top],
      [right, bottom],
      [left, bottom],
    ]);
    p.closed = true;
    return p;
  }
}

/**
 * Scales type to artboard: ~560 pt min side = “reference” A4-ish short edge.
 * Softer than linear (exponent) so posters don’t explode and cards stay readable.
 */
function gridseed_typographyScale(minSidePt) {
  var ref = 560;
  var t = minSidePt / ref;
  if (t < 0.36) {
    t = 0.36;
  }
  if (t > 2.4) {
    t = 2.4;
  }
  return Math.pow(t, 0.9);
}

function gridseed_textSizeProfile(sizeKey) {
  var k = sizeKey || "standard";
  var headM = 1;
  var bodyM = 1;
  var gapM = 1;
  var boxH = 0.068;
  if (k === "compact") {
    headM = 0.72;
    bodyM = 0.76;
    gapM = 0.8;
    boxH = 0.054;
  } else if (k === "large") {
    headM = 1.2;
    bodyM = 1.1;
    gapM = 1.08;
    boxH = 0.076;
  } else if (k === "poster") {
    headM = 1.45;
    bodyM = 1.08;
    gapM = 1.14;
    boxH = 0.086;
  } else if (k === "display") {
    headM = 1.9;
    bodyM = 1.06;
    gapM = 1.22;
    boxH = 0.096;
  }
  return { headM: headM, bodyM: bodyM, gapM: gapM, boxH: boxH };
}

function gridseed_findTextFont(names) {
  var i;
  for (i = 0; i < names.length; i++) {
    try {
      var tf = app.textFonts.getByName(names[i]);
      if (tf) {
        return tf;
      }
    } catch (e0) {}
  }
  return null;
}

function gridseed_fontStacks() {
  return {
    system: {
      head: [
        "Helvetica-Bold",
        "HelveticaBold",
        "Arial-BoldMT",
        "Arial-BoldMT",
        "HelveticaNeue-Bold",
        "Helvetica",
      ],
      body: ["Helvetica", "HelveticaNeue", "ArialMT", "Arial", "HelveticaNeue-Light"],
    },
    neo_grotesk: {
      head: [
        "HelveticaNeue-Bold",
        "Helvetica-Bold",
        "Arial-BoldMT",
        "HelveticaNeue-Medium",
        "Helvetica",
      ],
      body: ["HelveticaNeue", "Helvetica", "ArialMT", "HelveticaNeue-Light"],
    },
    grotesk: {
      head: ["Helvetica-Light", "HelveticaNeue-Light", "ArialMT", "Helvetica"],
      body: ["Helvetica", "HelveticaNeue", "ArialMT", "HelveticaNeue-Light"],
    },
    humanist: {
      head: [
        "MyriadPro-Semibold",
        "MyriadPro-Bold",
        "MyriadPro-Regular",
        "SegoeUI-Semibold",
        "Arial-BoldMT",
      ],
      body: ["MyriadPro-Regular", "MyriadPro-Light", "SegoeUI", "ArialMT", "Helvetica"],
    },
    transitional: {
      head: ["Times-Bold", "Times-Roman", "TimesNewRomanPS-BoldMT", "MinionPro-Semibold"],
      body: ["Times-Roman", "TimesNewRomanPSMT", "MinionPro-Regular", "Georgia"],
    },
    editorial: {
      head: ["MinionPro-Semibold", "MinionPro-Medium", "MinionPro-Regular", "Times-Roman"],
      body: ["MinionPro-Regular", "MinionPro-Medium", "Times-Roman", "Georgia"],
    },
    modern: {
      head: ["Georgia-Bold", "Georgia", "Times-Bold", "Times-Roman"],
      body: ["Georgia", "Times-Roman", "TimesNewRomanPSMT"],
    },
    display: {
      head: [
        "Impact",
        "HelveticaNeue-CondensedBlack",
        "Arial-BoldMT",
        "Helvetica-Bold",
        "HelveticaNeue-Bold",
      ],
      body: ["HelveticaNeue-Medium", "Helvetica", "ArialMT", "Arial-BoldMT"],
    },
    mono: {
      head: ["Courier-Bold", "Courier", "CourierNewPS-BoldMT", "CourierNewPSMT"],
      body: ["Courier", "CourierNewPSMT", "Menlo-Regular"],
    },
    slab: {
      head: [
        "Rockwell-Bold",
        "Rockwell-ExtraBold",
        "Rockwell",
        "Clarendon-Bold",
        "ClarendonBT-Bold",
        "Arial-BoldMT",
      ],
      body: ["Rockwell", "Rockwell-Light", "Clarendon-Roman", "Georgia", "Times-Roman"],
    },
    geometric: {
      head: [
        "Futura-Medium",
        "Futura-Bold",
        "Futura-CondensedExtraBold",
        "CenturyGothic-Bold",
        "AvantGardeGothicITC-Bold",
        "Helvetica-Bold",
      ],
      body: ["Futura-Medium", "Futura-Book", "CenturyGothic", "AvantGardeGothicITC-Book", "Helvetica"],
    },
    rounded: {
      head: [
        "SFProRounded-Bold",
        "SFProRounded-Semibold",
        "ArialRoundedMTBold",
        "HelveticaRounded-Bold",
        "Arial-BoldMT",
      ],
      body: [
        "SFProRounded-Regular",
        "ArialRoundedMTBold",
        "HelveticaRounded-Bold",
        "Helvetica",
        "ArialMT",
      ],
    },
    literary: {
      head: [
        "Palatino-Bold",
        "Palatino-Roman",
        "BookAntiqua-Bold",
        "Garamond-Bold",
        "Times-Bold",
      ],
      body: ["Palatino-Roman", "BookAntiqua", "Garamond", "Times-Roman", "Georgia"],
    },
    industrial: {
      head: [
        "HelveticaNeue-CondensedBold",
        "HelveticaNeue-CondensedBlack",
        "ArialNarrow-Bold",
        "DINAlternate-Bold",
        "Impact",
        "Helvetica-Bold",
      ],
      body: [
        "HelveticaNeue-CondensedMedium",
        "ArialNarrow",
        "HelveticaNeue",
        "Helvetica",
        "ArialMT",
      ],
    },
  };
}

function gridseed_fontForRole(fontKey, headline) {
  var stacks = gridseed_fontStacks();
  var key = fontKey || "system";
  var stack = stacks[key] || stacks.system;
  var names = headline ? stack.head : stack.body;
  return gridseed_findTextFont(names);
}

function gridseed_applyTypeStyle(tf, fontKey, isHeadline, sizePt, gapLeading) {
  var ca = tf.textRange.characterAttributes;
  ca.size = sizePt;
  try {
    ca.autoLeading = false;
  } catch (e1) {}
  try {
    ca.leading = gapLeading;
  } catch (e2) {}
  var tfnt = gridseed_fontForRole(fontKey, isHeadline);
  if (tfnt) {
    try {
      ca.textFont = tfnt;
    } catch (e3) {}
  }
  try {
    var pi;
    for (pi = 0; pi < tf.paragraphs.length; pi++) {
      tf.paragraphs[pi].paragraphAttributes.justification = Justification.LEFT;
    }
  } catch (e4) {}
}

/**
 * Margins & vertical rhythm aligned to a 12-column width and 8 pt–scaled baseline step
 * (matches common GridSeed grid margins on the artboard).
 */
function gridseed_copyLayoutMetrics(w, h, minSide, scale) {
  var marginX = w / 12;
  var contentW = w - 2 * marginX;
  var topMargin = h / 12;
  var rhythm = Math.max(4, Math.round(8 * scale * 10) / 10);
  var topSnap = Math.ceil(topMargin / rhythm) * rhythm;
  return { marginX: marginX, contentW: contentW, topSnap: topSnap, rhythm: rhythm };
}

function gridseed_parseTextPayload(rest) {
  var sizes = {};
  sizes.compact = true;
  sizes.standard = true;
  sizes.large = true;
  sizes.poster = true;
  sizes.display = true;
  var fonts = {};
  fonts.system = true;
  fonts.neo_grotesk = true;
  fonts.grotesk = true;
  fonts.humanist = true;
  fonts.transitional = true;
  fonts.editorial = true;
  fonts.modern = true;
  fonts.display = true;
  fonts.mono = true;
  fonts.slab = true;
  fonts.geometric = true;
  fonts.rounded = true;
  fonts.literary = true;
  fonts.industrial = true;
  var parts = rest.split("|");
  if (parts.length === 1) {
    return { sizeKey: "standard", fontKey: "system", body: rest };
  }
  var p0 = parts[0];
  if (!sizes[p0]) {
    return { sizeKey: "standard", fontKey: "system", body: rest };
  }
  if (parts.length === 2) {
    return { sizeKey: p0, fontKey: "system", body: parts[1] };
  }
  var p1 = parts[1];
  if (fonts[p1]) {
    return { sizeKey: p0, fontKey: p1, body: parts.slice(2).join("|") };
  }
  return { sizeKey: p0, fontKey: "system", body: parts.slice(1).join("|") };
}

function gridseed_insertTextBlocks(jsonStr, sizeKey, fontKey) {
  var doc = app.activeDocument;
  if (!doc) {
    return "ERR:no_document";
  }
  var sk = sizeKey || "standard";
  var fk = fontKey || "system";
  var layer = gridseed_getOrCreateLayer(doc, "GridSeed Copy");
  try {
    doc.activeLayer = layer;
  } catch (eL) {}
  var r = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
  var left = r[0];
  var top = r[1];
  var right = r[2];
  var bottom = r[3];
  var w = right - left;
  var h = top - bottom;
  var minSide = Math.min(w, h);
  var scale = gridseed_typographyScale(minSide);
  var prof = gridseed_textSizeProfile(sk);
  var headBase = 22 * scale;
  var bodyBase = 11 * scale;
  var headPt = Math.round(10 * Math.max(8, Math.min(96, headBase * prof.headM))) / 10;
  var bodyPt = Math.round(10 * Math.max(7, Math.min(44, bodyBase * prof.bodyM))) / 10;
  var gap = Math.round(10 * Math.max(7, 14 * scale * prof.gapM)) / 10;
  var parts = jsonStr.split("<<<GRIDSEED>>>");
  var gm = gridseed_copyLayoutMetrics(w, h, minSide, scale);
  var i;
  var y = top - gm.topSnap;
  var boxH = Math.max(26, h * prof.boxH);
  var tw = gm.contentW;
  var rectPath;
  var advance;
  for (i = 0; i < parts.length && i < 10; i++) {
    var text = parts[i];
    if (!text || text.length === 0) {
      continue;
    }
    var sz = i === 0 ? headPt : bodyPt;
    var lead = sz * (i === 0 ? 1.12 : 1.38);
    rectPath = gridseed_makeRectPath(doc, left + gm.marginX, y, tw, boxH);
    try {
      var tf = doc.textFrames.areaText(rectPath);
      tf.contents = text;
      gridseed_applyTypeStyle(tf, fk, i === 0, sz, lead);
    } catch (e2) {
      try {
        rectPath.remove();
      } catch (e3) {}
    }
    advance = gm.rhythm * Math.ceil((boxH + gap) / gm.rhythm);
    if (advance < gm.rhythm * 2) {
      advance = gm.rhythm * 2;
    }
    y -= advance;
  }
  try {
    app.redraw();
  } catch (eR) {}
  return "OK";
}

function gridseed_dispatch(payload) {
  try {
    var s = String(payload);
    var sep = s.indexOf("|");
    if (sep < 0) {
      return "ERR:bad_payload";
    }
    var cmd = s.substring(0, sep);
    var rest = s.substring(sep + 1);
    if (cmd === "template") {
      return gridseed_applyTemplate(rest);
    }
    if (cmd === "bleed_guides") {
      return gridseed_addBleedMarginGuides(rest);
    }
    if (cmd === "grid") {
      var gp = rest.split("|");
      var clear = gp[1] === "1";
      return gridseed_applyGrid(gp[0], clear);
    }
    if (cmd === "lockguides") {
      return gridseed_lockGuides();
    }
    if (cmd === "text") {
      var parsed = gridseed_parseTextPayload(rest);
      return gridseed_insertTextBlocks(parsed.body, parsed.sizeKey, parsed.fontKey);
    }
    return "ERR:unknown_cmd";
  } catch (err) {
    return "ERR:" + (err && err.message ? err.message : String(err));
  }
}
