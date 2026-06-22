/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/accordion-faq.js
  function parse(element, { document }) {
    const items = element.querySelectorAll(":scope > .faq-item, .faq-item");
    const cells = [];
    items.forEach((item) => {
      const question = item.querySelector(".faq-question span:not(.faq-icon), .faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!question && !answer) return;
      const titleText = (question ? question.textContent : "").trim();
      const titleEl = document.createElement("p");
      titleEl.textContent = titleText;
      const contentEl = answer || document.createElement("div");
      cells.push([titleEl, contentEl]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-steps.js
  function parse2(element, { document }) {
    const items = element.querySelectorAll(":scope > .editorial-index-item, .editorial-index-item");
    const cells = [];
    items.forEach((item) => {
      const number = item.querySelector(".editorial-index-number");
      const heading = item.querySelector("h1, h2, h3, h4, h5, h6");
      const description = item.querySelector("p");
      if (!heading && !description) return;
      const cardCell = [];
      if (number && number.textContent.trim()) {
        const numEl = document.createElement("p");
        numEl.textContent = number.textContent.trim();
        cardCell.push(numEl);
      }
      if (heading) cardCell.push(heading);
      if (description) cardCell.push(description);
      cells.push([cardCell]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-steps", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse3(element, { document }) {
    const imageWrap = element.querySelector(".featured-article-image");
    const image = imageWrap ? imageWrap.querySelector("img") : element.querySelector("img");
    const tag = element.querySelector(".tag");
    const heading = element.querySelector("h1, h2, h3, h4, h5, h6");
    const description = element.querySelector(".paragraph-lg, p.utility-text-secondary, .featured-article > div > p:not(.tag)");
    const cta = element.querySelector(".featured-article-footer a, a.button");
    const textCol = [];
    if (tag) textCol.push(tag);
    if (heading) textCol.push(heading);
    if (description && description !== tag) textCol.push(description);
    if (cta) textCol.push(cta);
    if (!image && textCol.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const imageCol = image || "";
    const cells = [];
    cells.push([imageCol, textCol]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-gallery.js
  function parse4(element, { document }) {
    const images = Array.from(element.querySelectorAll(":scope > img.gallery-img, img.gallery-img, :scope > img"));
    if (images.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    cells.push(images.map((img) => img));
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-cta.js
  function parse5(element, { document }) {
    const bgImage = element.querySelector('img[class*="background"], img[class*="bg"], .container > img, :scope > img');
    const heading = element.querySelector("h1, h2, h3, h4, h5, h6");
    const subheading = element.querySelector(".paragraph-lg, .container > p, p");
    const ctaLinks = Array.from(element.querySelectorAll('.button-group a, a.button, a[class*="button"]'));
    if (!heading && !subheading && ctaLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) cells.push([bgImage]);
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (subheading) contentCell.push(subheading);
    contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-cta", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-feature.js
  function parse6(element, { document }) {
    const bgImage = element.querySelector('.hero-bg img, img[class*="bg"], img[fetchpriority="high"]');
    const tag = element.querySelector(".hero-content .tag, .tag");
    const heading = element.querySelector(".hero-content h1, .hero-content h2, h1, h2, h3");
    const subheading = element.querySelector(".hero-lead, .hero-content .paragraph-xl, .hero-content p:not(.tag)");
    const ctaLinks = Array.from(element.querySelectorAll('.button-group a, .hero-content a[class*="button"]'));
    if (!heading && !subheading && ctaLinks.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    if (bgImage) cells.push([bgImage]);
    const contentCell = [];
    if (tag) contentCell.push(tag);
    if (heading) contentCell.push(heading);
    if (subheading) contentCell.push(subheading);
    contentCell.push(...ctaLinks);
    cells.push([contentCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-activity.js
  function parse7(element, { document }) {
    const buttons = Array.from(element.querySelectorAll(".tab-menu .tab-menu-link, .tab-menu-link"));
    const panes = Array.from(element.querySelectorAll(".tab-pane"));
    const cells = [];
    buttons.forEach((button, index) => {
      const label = (button.textContent || "").trim();
      const tabId = button.getAttribute("data-tab");
      let pane = tabId ? element.querySelector(`.tab-pane#${tabId}, #${tabId}`) : null;
      if (!pane) pane = panes[index];
      if (!label && !pane) return;
      const labelEl = document.createElement("p");
      labelEl.textContent = label;
      const contentCell = pane || document.createElement("div");
      cells.push([labelEl, contentCell]);
    });
    if (cells.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-activity", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/ticker-strip.js
  function parse8(element, { document }) {
    const track = element.querySelector(".ticker-track") || element;
    const spans = Array.from(track.querySelectorAll(":scope > span:not(.ticker-sep)"));
    const labels = [];
    const seen = /* @__PURE__ */ new Set();
    for (const span of spans) {
      const text = (span.textContent || "").trim();
      if (!text) continue;
      if (seen.has(text) && labels.length > 0 && text === labels[0]) break;
      labels.push(text);
      seen.add(text);
    }
    if (labels.length === 0) {
      element.replaceWith(...element.childNodes);
      return;
    }
    const cells = [];
    labels.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      cells.push([p]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "ticker-strip", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-adventures-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, ["a.skip-link"]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "div.navbar",
        "footer.footer"
      ]);
    }
  }

  // tools/importer/transformers/wknd-adventures-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const sections = payload && payload.template && payload.template.sections || [];
      if (sections.length < 2) return;
      const doc = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        if (!section || !section.selector) continue;
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const metadataBlock = WebImporter.Blocks.createBlock(doc, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metadataBlock);
        }
        if (i > 0) {
          sectionEl.before(doc.createElement("hr"));
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "WKND Adventures homepage with hero, featured story, activity tabs, ticker strip, content sections, FAQ accordion, process steps, image gallery, and CTA sections",
    urls: [
      "https://wknd-adventures.com/"
    ],
    blocks: [
      {
        name: "hero-feature",
        instances: ["#main-content > section.hero-section.hero-section--full"]
      },
      {
        name: "columns-feature",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(2) .featured-article"]
      },
      {
        name: "tabs-activity",
        instances: ["#main-content > section.section:nth-of-type(3) .tab-container"]
      },
      {
        name: "ticker-strip",
        instances: ["#main-content > div.ticker-strip"]
      },
      {
        name: "accordion-faq",
        instances: ["#main-content > section.section:nth-of-type(5) .faq-list"]
      },
      {
        name: "cards-steps",
        instances: ["#main-content > section.section.secondary-section:nth-of-type(6) .editorial-index"]
      },
      {
        name: "columns-gallery",
        instances: ["#main-content > section.section.inverse-section:nth-of-type(7) .grid-layout.grid-images"]
      },
      {
        name: "hero-cta",
        instances: ["#main-content > section.section.accent-section"]
      }
    ],
    sections: [
      { id: "rc2", name: "section-hero", selector: "#main-content > section.hero-section.hero-section--full", style: null, blocks: ["hero-feature"], defaultContent: [] },
      { id: "rc3", name: "section-featured", selector: "#main-content > section.section.secondary-section:nth-of-type(2)", style: "secondary", blocks: ["columns-feature"], defaultContent: [] },
      { id: "rc4", name: "section-activities", selector: "#main-content > section.section:nth-of-type(3)", style: null, blocks: ["tabs-activity"], defaultContent: ["#main-content > section.section:nth-of-type(3) .section-heading h2"] },
      { id: "rc5", name: "section-ticker", selector: "#main-content > div.ticker-strip", style: null, blocks: ["ticker-strip"], defaultContent: [] },
      { id: "rc6", name: "section-start-here", selector: "#main-content > section.section.inverse-section:nth-of-type(4)", style: "inverse", blocks: [], defaultContent: ["#main-content > section.section.inverse-section:nth-of-type(4) .container"] },
      { id: "rc7", name: "section-quick-answers", selector: "#main-content > section.section:nth-of-type(5)", style: null, blocks: ["accordion-faq"], defaultContent: ["#main-content > section.section:nth-of-type(5) .section-heading h2"] },
      { id: "rc8", name: "section-how-we-work", selector: "#main-content > section.section.secondary-section:nth-of-type(6)", style: "secondary", blocks: ["cards-steps"], defaultContent: ["#main-content > section.section.secondary-section:nth-of-type(6) .section-heading h2"] },
      { id: "rc9", name: "section-in-the-field", selector: "#main-content > section.section.inverse-section:nth-of-type(7)", style: "inverse", blocks: ["columns-gallery"], defaultContent: ["#main-content > section.section.inverse-section:nth-of-type(7) .section-heading"] },
      { id: "rc10", name: "section-cta", selector: "#main-content > section.section.accent-section", style: null, blocks: ["hero-cta"], defaultContent: [] }
    ]
  };
  var parsers = {
    "hero-feature": parse6,
    "columns-feature": parse3,
    "tabs-activity": parse7,
    "ticker-strip": parse8,
    "accordion-faq": parse,
    "cards-steps": parse2,
    "columns-gallery": parse4,
    "hero-cta": parse5
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element,
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        if (!block.element.parentNode) return;
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath || "/index");
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
